"""
Makes the relief of a photograph for the 3D scenes. Run it once per photograph, the results are committed.

    pip install onnxruntime opencv-python-headless numpy
    python scripts/depth.py seats choir-wide ...

Reads   originals/<id>.jpg
Writes  public/media/relief/<id>.webp   four maps below each other, see `layers`
        public/media/fill/<id>.webp     the photograph with the foreground filled in from behind. It is only seen
                                        where the camera looks past somebody and uncovers something.

The model is Depth Anything V2 Small (Apache License 2.0). It is downloaded once into originals/.model.
"""
import os
import sys
import urllib.request
from pathlib import Path

import cv2
import numpy as np
import onnxruntime as ort

ROOT = Path(__file__).resolve().parent.parent
ORIGINALS = Path(os.environ.get('JFO_ORIGINALS', ROOT / 'originals'))
OUT = ROOT / 'public' / 'media'
MODEL = Path(os.environ.get('JFO_DEPTH_MODEL', ORIGINALS / '.model' / 'depth-anything-v2-small.onnx'))
MODEL_URL = 'https://huggingface.co/onnx-community/depth-anything-v2-small/resolve/main/onnx/model.onnx'

MAP_WIDTH = 768
FILL_WIDTH = 960

# All distances below are fractions of the height of the photograph.
REACH = 0.026         # how far the near layer goes on around people
UNDER = 0.13          # how far the far layer goes on behind people
JUMP = 0.055          # difference in depth that makes an outline

MEAN = np.array([0.485, 0.456, 0.406], np.float32)
DEVIATION = np.array([0.229, 0.224, 0.225], np.float32)


def load_model():
    if not MODEL.exists():
        MODEL.parent.mkdir(parents=True, exist_ok=True)
        urllib.request.urlretrieve(MODEL_URL, MODEL)
    options = ort.SessionOptions()
    options.intra_op_num_threads = 2
    return ort.InferenceSession(str(MODEL), options, providers=['CPUExecutionProvider'])


def infer(model, picture, short):
    """Raw depth of a BGR picture. The model wants multiples of 14."""
    height, width = picture.shape[:2]
    scale = short / min(height, width)
    size = (round(width * scale / 14) * 14, round(height * scale / 14) * 14)
    x = cv2.resize(picture, size, interpolation=cv2.INTER_AREA)[:, :, ::-1].astype(np.float32) / 255
    x = ((x - MEAN) / DEVIATION).transpose(2, 0, 1)[None].astype(np.float32)
    return model.run(None, {model.get_inputs()[0].name: x})[0][0].astype(np.float32)


def spread(a):
    low, high = np.percentile(a, 1), np.percentile(a, 99)
    return np.clip((a - low) / (high - low + 1e-6), 0, 1)


def guided(guide, a, radius, epsilon):
    """Smooths `a` but keeps the edges of `guide`."""
    box = lambda v: cv2.boxFilter(v, -1, (radius, radius))
    mean_g, mean_a = box(guide), box(a)
    slope = (box(guide * a) - mean_g * mean_a) / (box(guide * guide) - mean_g * mean_g + epsilon)
    return box(slope) * guide + box(mean_a - slope * mean_g)


def disc(radius):
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (radius * 2 + 1, radius * 2 + 1))


def outlines(depth):
    """Where the depth jumps. A floor that comes closer evenly is no outline, however steep it is."""
    step = cv2.dilate(depth, disc(3)) - cv2.erode(depth, disc(3))
    wide = cv2.dilate(depth, disc(11)) - cv2.erode(depth, disc(11))
    return np.clip((step - JUMP) / 0.05, 0, 1) * np.clip((step / (wide + 1e-4) - 0.5) / 0.2, 0, 1)


def crisp(depth, rounds=3):
    """Pushes half-near pixels on an outline to one side, so that nobody is glued to the background."""
    for _ in range(rounds):
        near, far = cv2.dilate(depth, disc(3)), cv2.erode(depth, disc(3))
        # A little in favour of the near side: the outline of a person belongs to the person.
        side = np.where(depth - far > (near - far) * 0.42, near, far)
        weight = outlines(depth)
        depth = depth * (1 - weight) + side * weight
        depth = cv2.medianBlur((depth * 255).astype(np.uint8), 5).astype(np.float32) / 255
    return depth


def ease(a, low, high):
    t = np.clip((a - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def layers(depth):
    """
    Two surfaces that have no jump where they can be seen, and what to show on them:

    0  depth of the near layer: people, and a rim around them
    1  depth of the far layer: everything else, and what is behind people
    2  how opaque the near layer is
    3  where the far layer shows the filled-in picture instead of the photograph

    As long as the camera has not moved, both together are the photograph again.
    """
    height = depth.shape[0]
    high, low = cv2.dilate(depth, disc(3)), cv2.erode(depth, disc(3))
    outline = (outlines(depth) > 0.35) & (depth > (high + low) / 2)

    # For every pixel: how far away is the next outline, how near is the thing it belongs to, and what is behind it?
    # An arm in front of a body has the body behind it, even if the wall is not far.
    distance, label = cv2.distanceTransformWithLabels((~outline).astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    distance = distance / height
    sides = np.zeros((2, label.max() + 1), np.float32)
    sides[:, label[outline]] = high[outline], low[outline]
    before, behind = sides[:, label]

    beside = before - depth > JUMP * 0.7                # background next to something nearer
    covering = (depth - behind > JUMP * 0.7) & (distance < UNDER)
    near = np.where(beside & (distance < REACH), before, depth)
    far = np.where(covering, behind, depth)
    # Small leftovers of people would stick out of the background.
    far = np.minimum(far, cv2.morphologyEx(far.astype(np.float32), cv2.MORPH_OPEN, disc(max(1, round(0.022 * height)))))
    # Behind people the background goes on evenly.
    far = np.where(covering, cv2.GaussianBlur(far.astype(np.float32), (0, 0), 0.012 * height), far)

    # The near layer has faded out before its rim ends. Photographs are soft at outlines, so the far layer already shows
    # the filled-in picture right beside people. Otherwise their soft edge would stay behind as a shadow.
    opaque = np.where(beside & ~covering & (distance < REACH * 1.6), 1 - ease(distance, REACH * 0.42, REACH * 0.74), 1)
    filled = np.where(covering, 1, np.where(beside, 1 - ease(distance, REACH * 0.24, REACH * 0.6), 0))
    visible = ~covering & ~(beside & (distance < REACH * 0.6))
    maps = [cv2.GaussianBlur(m.astype(np.float32), (0, 0), blur) if blur else m.astype(np.float32)
            for m, blur in ((near, 0), (far, 0.8), (opaque, 0.8), (filled, 0.8))]
    return maps, visible


def spread_out(color, known):
    """Fills unknown pixels: averages the known ones at ever coarser sizes, then paints the fine levels over the coarse."""
    levels = []
    while min(color.shape[:2]) > 4:
        levels.append((color, known))
        size = (max(2, color.shape[1] // 2), max(2, color.shape[0] // 2))
        sum_known = cv2.resize(known, size, interpolation=cv2.INTER_AREA)
        sum_color = cv2.resize(color * known[..., None], size, interpolation=cv2.INTER_AREA)
        color = sum_color / np.maximum(sum_known, 1e-4)[..., None]
        known = np.clip(sum_known * 4, 0, 1)
    result = color
    for color, known in reversed(levels):
        result = cv2.resize(result, (color.shape[1], color.shape[0]), interpolation=cv2.INTER_LINEAR)
        result = color * known[..., None] + result * (1 - known[..., None])
    return result


def fill_in(picture, depth, far, filled, visible, slices=9):
    """
    The photograph as the far layer needs it. Behind a bow is the violin and not the curtain, so every slice of depth
    is filled in on its own, and each pixel takes the slice in which the far layer lies there.
    `visible` is what the photograph shows of the far layer.
    """
    picture = picture.astype(np.float32)
    result, total = np.zeros_like(picture), np.zeros(depth.shape, np.float32)
    for middle in np.linspace(0, 1, slices):
        width = 1 / (slices - 1)
        weight = np.clip(1 - np.abs(far - middle) / width, 0, 1)
        known = (np.clip(1.6 - np.abs(depth - middle) / width, 0, 1) * visible).astype(np.float32)
        if weight.max() == 0 or known.sum() < 30:
            continue
        result += spread_out(picture, known) * weight[..., None]
        total += weight
    result /= np.maximum(total, 1e-4)[..., None]
    # Soft, like everything that is out of focus. Then it is shifted so that it meets the photograph without a seam.
    soft = picture.shape[1] / 260
    result = cv2.GaussianBlur(result, (0, 0), soft)
    result += spread_out(picture - result, visible.astype(np.float32))
    # Where it is never seen, a blurred photograph makes the file small. The smoke takes its color from it.
    needed = cv2.GaussianBlur(cv2.dilate(filled, disc(9)), (0, 0), 3)[..., None]
    result = result * needed + cv2.GaussianBlur(picture, (0, 0), soft * 2) * (1 - needed)
    return np.clip(result, 0, 255).astype(np.uint8)


def relief(model, name):
    source = next((p for p in (ORIGINALS / f'{name}.jpg', ORIGINALS / f'{name}.png') if p.exists()), None)
    if not source:
        sys.exit(f'originals/{name}.jpg does not exist')
    picture = cv2.imread(str(source))
    height, width = picture.shape[:2]
    work = cv2.resize(picture, (1536, round(1536 * height / width)), interpolation=cv2.INTER_AREA)

    # Concerts are dark. Lift the shadows for the model, so that it sees people in front of black.
    lifted = (np.power(work.astype(np.float32) / 255, 0.55) * 255).astype(np.uint8)
    size = (work.shape[1], work.shape[0])
    rough = [cv2.resize(spread(infer(model, lifted, short)), size, interpolation=cv2.INTER_CUBIC) for short in (518, 770)]
    guide = cv2.cvtColor(lifted, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
    depth = np.clip(guided(guide, (rough[0] + rough[1]) / 2, 9, 2e-3), 0, 1)

    small = (MAP_WIDTH, round(MAP_WIDTH * height / width))
    depth = crisp(cv2.resize(depth, small, interpolation=cv2.INTER_AREA))
    maps, visible = layers(depth)

    size = (FILL_WIDTH, round(FILL_WIDTH * height / width))
    large = lambda a: cv2.resize(a.astype(np.float32), size)
    filled = fill_in(cv2.resize(picture, size, interpolation=cv2.INTER_AREA),
                     large(depth), large(maps[1]), large(maps[3]), large(visible) > 0.99)
    maps = np.vstack([(np.clip(m, 0, 1) * 255).round().astype(np.uint8) for m in maps])

    for folder, image, quality in (('relief', maps, 90), ('fill', filled, 70)):
        path = OUT / folder / f'{name}.webp'
        path.parent.mkdir(parents=True, exist_ok=True)
        cv2.imwrite(str(path), image, [cv2.IMWRITE_WEBP_QUALITY, quality])
        print(f'{path.relative_to(ROOT)}  {path.stat().st_size // 1024} KB')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    session = load_model()
    for photo in sys.argv[1:]:
        relief(session, photo)
