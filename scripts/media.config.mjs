/**
 * Every photograph of the site. To add one:
 *   1. put the original into originals/<id>.jpg (the folder is not committed),
 *   2. describe it here,
 *   3. run `pnpm media`.
 *
 * `alt` says what can be seen, for people who cannot see it, in both languages. No names of members.
 * `focus` is the point that stays visible when the picture is cropped, from 0 0 (top left) to 1 1 (bottom right).
 * `sizes` is `scene` for full-screen pictures, `poster` for posters and `photo` for all others.
 */
export const photos = {
  // The first picture of the opening film
  'house': { sizes: 'scene', focus: [0.5, 0.5], alt: { en: 'A band plays under blue and green light while the audience raises its hands', zh: '蓝绿色灯光下，一支乐队正在演出，观众举起双手' } },

  // The way from the seats to the stage
  'seats': { sizes: 'scene', focus: [0.56, 0.6], alt: { en: 'A band plays under red light in front of a bright screen, seen from the middle of a standing crowd', zh: '从站立的人群中望去，一支乐队在红色灯光和明亮的大屏幕前演出' } },
  'symphonic-wide': { sizes: 'scene', focus: [0.5, 0.62], alt: { en: 'A conductor raises the baton in front of a symphonic ensemble on a dark stage with blue curtains', zh: '挂着蓝色幕布的昏暗舞台上，指挥面向乐团举起指挥棒' } },
  'symphonic-close': { sizes: 'scene', focus: [0.46, 0.5], alt: { en: 'Two rows of violinists play with raised bows, close up', zh: '两排小提琴手运弓演奏的特写' } },
  'chinese-orchestra-wide': { sizes: 'scene', focus: [0.6, 0.62], alt: { en: 'A conductor leads a Chinese orchestra with erhu, pipa, yangqin and guzheng on a dark stage', zh: '昏暗的舞台上，指挥带领民乐团演奏，有二胡、琵琶、扬琴和古筝' } },
  'chinese-orchestra-close': { sizes: 'scene', focus: [0.42, 0.42], alt: { en: 'Pipa players with their instruments upright, a guzheng beside them', zh: '怀抱琵琶的演奏者，旁边是一架古筝' } },
  'choir-wide': { sizes: 'scene', focus: [0.6, 0.6], alt: { en: 'A choir in black stands in front of lit curtains, facing its conductor', zh: '身穿黑色礼服的合唱团站在打着灯光的幕布前，面向指挥' } },
  'choir-close': { sizes: 'scene', focus: [0.52, 0.45], alt: { en: 'Three choir singers in black sing from their folders', zh: '三位身穿黑色礼服的合唱团员捧着谱夹歌唱' } },
  'live-bands-wide': { sizes: 'scene', focus: [0.5, 0.55], alt: { en: 'White light beams fan out behind a band while the audience watches from below', zh: '白色光束在乐队身后呈扇形散开，观众在台下观看' } },
  'live-bands-close': { sizes: 'scene', focus: [0.52, 0.5], alt: { en: 'A singer in red light at the microphone, a drum kit with the letters JFO in the background', zh: '红色灯光中，一位歌手对着麦克风演唱，身后的鼓上印着 JFO' } },
  'view-from-stage': { sizes: 'scene', focus: [0.55, 0.45], alt: { en: 'A guitarist on stage, seen from the side, faces an audience that holds up phone lights', zh: '从舞台侧面看去，一位吉他手面对着举起手机灯光的观众' } },

  // Openings of the other pages
  'everyone': { sizes: 'scene', focus: [0.5, 0.96], alt: { en: 'Everybody who took part in the Annual Concert 2024, in rows on a stage under blue and orange light', zh: '2024 年度音乐会的全体演出人员在蓝色和橙色灯光下成排合影' } },
  'empty-stage': { sizes: 'scene', focus: [0.45, 0.6], alt: { en: 'A stage before the concert: grand piano, music stands, drums and empty chairs in blue light', zh: '音乐会开始前的舞台：蓝色灯光下的三角钢琴、谱架、鼓和空椅子' } },
  'drum-kit': { sizes: 'scene', focus: [0.55, 0.6], alt: { en: 'A drum kit with the letters JFO stands alone on a stage in blue light', zh: '一套印有 JFO 字样的架子鼓，独自立在蓝色灯光的舞台上' } },
  'fantasy-finale': { sizes: 'scene', focus: [0.55, 0.5], alt: { en: 'Orchestra on the stage and choir in front of it at the end of the Annual Concert 2024', zh: '2024 年度音乐会尾声，乐团在台上，合唱团站在台前' } },

  // Symphonic Division
  'symphonic-conductor-arms': { sizes: 'photo', focus: [0.5, 0.5], alt: { en: 'A conductor seen from behind, with both arms stretched out wide', zh: '指挥的背影，双臂向两侧展开' } },
  'symphonic-conductor-baton': { sizes: 'photo', focus: [0.5, 0.45], alt: { en: 'A conductor seen from behind, with the baton raised into the stage light', zh: '指挥的背影，指挥棒举向舞台灯光' } },
  'symphonic-bows-up': { sizes: 'photo', focus: [0.5, 0.55], alt: { en: 'Three violinists in black, the bows of two of them pointing straight up', zh: '三位身穿黑衣的小提琴手，其中两人的琴弓直指上方' } },
  'symphonic-violin-warm': { sizes: 'photo', focus: [0.55, 0.45], alt: { en: 'A violinist plays in warm light, close up', zh: '暖色灯光下演奏的小提琴手特写' } },
  'symphonic-clarinet': { sizes: 'photo', focus: [0.55, 0.4], alt: { en: 'A clarinet player in a dark suit among other wind players', zh: '一位穿深色西装的单簧管演奏者坐在管乐声部中' } },
  'symphonic-tutti': { sizes: 'scene', focus: [0.42, 0.55], alt: { en: 'Violins and flutes of the orchestra play together', zh: '乐团的小提琴和长笛一起演奏' } },
  'symphonic-soloist': { sizes: 'photo', focus: [0.42, 0.45], alt: { en: 'A violin soloist at the microphone in violet light', zh: '紫色灯光下，一位小提琴独奏者站在麦克风前' } },

  // Modern Chinese Orchestra
  'chinese-orchestra-duo': { sizes: 'photo', focus: [0.5, 0.4], alt: { en: 'Two guzheng players behind their instruments and music stands', zh: '两位古筝演奏者坐在琴和谱架后面' } },
  'chinese-orchestra-erhu': { sizes: 'photo', focus: [0.5, 0.4], alt: { en: 'An erhu player in a dark Chinese jacket draws the bow', zh: '一位身穿深色中式上衣的二胡演奏者正在运弓' } },
  'chinese-orchestra-section': { sizes: 'scene', focus: [0.5, 0.55], alt: { en: 'Dizi, pipa and guzheng players side by side', zh: '笛子、琵琶和古筝演奏者并排而坐' } },
  'chinese-orchestra-flutes': { sizes: 'photo', focus: [0.5, 0.45], alt: { en: 'Two dizi players in front of a wall lit in blue and pink', zh: '两位笛子演奏者，身后的墙面被照成蓝色和粉色' } },
  'chinese-orchestra-guzheng': { sizes: 'photo', focus: [0.5, 0.5], alt: { en: 'A guzheng player bends over the strings in the middle of the orchestra', zh: '乐团中央，一位古筝演奏者俯身弹奏' } },
  'chinese-orchestra-church': { sizes: 'photo', focus: [0.4, 0.6], alt: { en: 'The Chinese orchestra plays below the pipe organ of a brick church', zh: '民乐团在一座砖砌教堂的管风琴下演奏' } },
  'chinese-orchestra-conductor': { sizes: 'photo', focus: [0.5, 0.4], alt: { en: 'A conductor in profile lifts the baton', zh: '指挥的侧影，正举起指挥棒' } },

  // Choir
  'choir-tenor-hand': { sizes: 'photo', focus: [0.5, 0.4], alt: { en: 'A singer in a suit sings with one hand raised and the folder open in the other', zh: '一位穿西装的歌者抬起一只手歌唱，另一只手捧着打开的谱夹' } },
  'choir-spotlights': { sizes: 'scene', focus: [0.5, 0.62], alt: { en: 'The choir stands in one long row in front of curtains under three spotlights', zh: '三束灯光下，合唱团在幕布前站成长长的一排' } },
  'choir-duo': { sizes: 'photo', focus: [0.55, 0.4], alt: { en: 'Two singers in black smile while they sing', zh: '两位身穿黑衣的歌者微笑着歌唱' } },
  'choir-folder': { sizes: 'photo', focus: [0.5, 0.45], alt: { en: 'A singer behind an open music folder, close up', zh: '一位歌者捧着打开的谱夹歌唱的特写' } },
  'choir-silhouettes': { sizes: 'photo', focus: [0.5, 0.6], alt: { en: 'The choir on stage, seen over the dark heads of the audience', zh: '越过观众席的剪影，看到台上的合唱团' } },
  'choir-conductor': { sizes: 'photo', focus: [0.6, 0.45], alt: { en: 'The conductor of the choir from behind, in front of singers in black', zh: '合唱团指挥的背影，身穿黑衣的团员面向指挥' } },

  // Live Bands
  'live-bands-lasers': { sizes: 'photo', focus: [0.55, 0.55], alt: { en: 'A singer and a guitarist in front of a fan of white light beams', zh: '白色光束呈扇形散开，前面是一位歌手和一位吉他手' } },
  'live-bands-guitar-silhouette': { sizes: 'photo', focus: [0.5, 0.4], alt: { en: 'The silhouette of a guitarist in violet haze', zh: '紫色烟雾中一位吉他手的剪影' } },
  'live-bands-saxophone': { sizes: 'photo', focus: [0.45, 0.45], alt: { en: 'A saxophonist in a blue jacket, a bassist in the background', zh: '身穿蓝色外套的萨克斯手，身后是一位贝斯手' } },
  'live-bands-smoke': { sizes: 'photo', focus: [0.45, 0.5], alt: { en: 'A musician plays an acoustic guitar in a cloud of smoke', zh: '一位乐手在烟雾中弹奏木吉他' } },
  'live-bands-drummer': { sizes: 'photo', focus: [0.5, 0.45], alt: { en: 'A drummer in magenta light', zh: '品红色灯光下的鼓手' } },
  'live-bands-starburst': { sizes: 'scene', focus: [0.52, 0.5], alt: { en: 'A guitarist with a white guitar in front of a screen full of blue sparks', zh: '一位吉他手抱着白色吉他，身后的屏幕上满是蓝色火花' } },
  'live-bands-drumhead': { sizes: 'photo', focus: [0.5, 0.45], alt: { en: 'The bass drum of JFO in violet light', zh: '紫色灯光下 JFO 的底鼓' } },
  'live-bands-crowd': { sizes: 'photo', focus: [0.5, 0.5], alt: { en: 'Five musicians on stage in magenta light, seen over the heads of the audience', zh: '越过观众的头顶，看到品红色灯光下台上的五位乐手' } },
  'live-bands-keys': { sizes: 'photo', focus: [0.6, 0.5], alt: { en: 'A band seen from behind, with a keyboard player in the foreground', zh: '从背后看一支乐队，近处是一位键盘手' } },
  'live-bands-hall': { sizes: 'photo', focus: [0.45, 0.6], alt: { en: 'A band in violet light at the far end of a full club', zh: '坐满观众的俱乐部尽头，一支乐队在紫色灯光下演出' } },
  'live-bands-duo': { sizes: 'photo', focus: [0.55, 0.45], alt: { en: 'Two guitarists play facing each other in front of a bright screen', zh: '两位吉他手在明亮的屏幕前相对演奏' } },
  'live-bands-family': { sizes: 'photo', focus: [0.5, 0.6], alt: { en: 'All bands of the evening together on the stage in blue light', zh: '当晚所有乐队在蓝色灯光下一起站在台上' } },

  // Concerts
  'journey-choir-audience': { sizes: 'photo', focus: [0.5, 0.55], alt: { en: 'The choir sings on a stage lit in blue and pink, in front of a full room', zh: '合唱团在蓝粉相间的灯光下歌唱，台下坐满观众' } },
  'journey-pipa-guzheng': { sizes: 'photo', focus: [0.5, 0.5], alt: { en: 'Pipa and guzheng players in the front row of the orchestra', zh: '坐在乐团前排的琵琶和古筝演奏者' } },
  'journey-orchestra-silhouettes': { sizes: 'photo', focus: [0.5, 0.55], alt: { en: 'The orchestra as dark silhouettes in front of blue light', zh: '蓝色灯光前乐团的剪影' } },
  'journey-choir-row': { sizes: 'photo', focus: [0.5, 0.45], alt: { en: 'A row of choir singers in dark suits and dresses, close up', zh: '一排身穿深色西装和礼服的合唱团员特写' } },
  'mosaic-singer': { sizes: 'photo', focus: [0.55, 0.6], alt: { en: 'A singer holds the microphone with both hands, a street lamp glowing in the evening haze behind', zh: '一位歌手双手握着麦克风，身后的路灯在夜色的薄雾中发光' } },
  'mosaic-stage': { sizes: 'photo', focus: [0.45, 0.72], alt: { en: 'Two guitarists and a singer on an open-air stage at night, under a slatted wooden roof', zh: '夜晚的露天舞台上，木格顶棚下，两位吉他手和一位歌手正在演出' } },
  'mosaic-street': { sizes: 'photo', focus: [0.4, 0.6], alt: { en: 'A singer seen from behind, facing downtown Champaign at night with its street lamps and the sign of the Orpheum', zh: '歌手的背影，面对着夜晚的香槟市中心，路灯和 Orpheum 剧院的招牌亮着' } },
  'mosaic-guitars': { sizes: 'photo', focus: [0.6, 0.4], alt: { en: 'A guitarist with a black hat plays at night, an acoustic guitar on its stand in front', zh: '夜色中，一位戴黑帽的吉他手正在弹奏，前面立着一把木吉他' } },
  'mid-autumn-siebel': { sizes: 'photo', focus: [0.5, 0.6], alt: { en: 'Pipa, ruan, guitar, bamboo flutes, clarinets and trumpet in the sun in front of the Siebel Center for Design', zh: '阳光下，琵琶、阮、吉他、笛子、单簧管和小号在 Siebel Center for Design 门前合奏' } },
  'mid-autumn-conductor': { sizes: 'photo', focus: [0.5, 0.6], alt: { en: 'A conductor leads the Chinese orchestra in the open air, two guzheng in the first row', zh: '指挥在户外带领民乐团演奏，第一排是两架古筝' } },
  'mid-autumn-clarinets': { sizes: 'photo', focus: [0.55, 0.4], alt: { en: 'Keyboard, two clarinets, bass clarinet and double bass play in front of a red banner', zh: '红色横幅前，键盘、两支单簧管、低音单簧管和低音提琴正在演奏' } },
  'spring25-hall': { sizes: 'photo', focus: [0.5, 0.6], alt: { en: 'The orchestra on the wide stage of Foellinger Auditorium, the hall in deep red', zh: 'Foellinger 礼堂宽阔的舞台上，乐团正在演奏，整个大厅映着深红色' } },
  'spring25-guzheng-row': { sizes: 'photo', focus: [0.55, 0.5], alt: { en: 'Three guzheng players in a row', zh: '三位古筝演奏者坐成一排' } },
  'spring25-choir': { sizes: 'photo', focus: [0.55, 0.45], alt: { en: 'Choir singers from the side, white shirts and black dresses, folders open', zh: '从侧面看合唱团员，白衬衫、黑礼服，谱夹打开' } },
  'spring25-conductor': { sizes: 'photo', focus: [0.5, 0.45], alt: { en: 'A conductor with raised hands and baton in front of a dark hall', zh: '黑暗的大厅前，指挥双手举起，手持指挥棒' } },

  // Posters
  'poster-spotlight-november-2026': { sizes: 'poster', alt: { en: 'Poster: JFO at RSO Spotlight, November 5, 2026. Brush letters over drawn music staves on dark green', zh: '海报：JFO × RSO Spotlight，2026 年 11 月 5 日。墨绿底色上，手绘五线谱衬着毛笔字体' } },
  'poster-spotlight-october-2026': { sizes: 'poster', alt: { en: 'Poster: JFO Live Bands at RSO Spotlight, October 15, 2026. A drawn cable winds around the letters on dark green', zh: '海报：JFO Live Bands × RSO Spotlight，2026 年 10 月 15 日。墨绿底色上，一根手绘的线缆绕过字母' } },
  'poster-journey-2026': { sizes: 'poster', alt: { en: 'Poster: Journey, JFO Annual Concert 2026, May 3. Paper piano keys wind across a green field', zh: '海报：“行”，JFO 2026 年度音乐会，5 月 3 日。纸做的钢琴键盘蜿蜒穿过绿色田野' } },
  'poster-efr-2026': { sizes: 'poster', alt: { en: 'Poster: Escape From Reality, live music on March 28, 2026. A bright guitar, an amplifier and drums on dark purple', zh: '海报：“逃离现实”现场音乐，2026 年 3 月 28 日。深紫色背景上有明亮的吉他、音箱和鼓' } },
  'poster-fall-concert-2025': { sizes: 'poster', alt: { en: 'Poster: Fall Concert of VGMC and JFO on November 8, 2025. White type over a dark photograph of a conductor', zh: '海报：VGMC 与 JFO 秋季音乐会，2025 年 11 月 8 日。一张深色的指挥照片上印着白色文字' } },
  'poster-fragments-of-sound-2025': { sizes: 'poster', alt: { en: 'Poster: Fragments of Sound, live music on October 30, 2025. A saxophone and a piano on grainy bright colors', zh: '海报：Fragments of Sound 现场音乐，2025 年 10 月 30 日。带颗粒感的鲜艳色块上有萨克斯和钢琴' } },
  'poster-wind-2025': { sizes: 'poster', alt: { en: 'Poster: Roadshow Concert Wind on May 3, 2025. Blurred turquoise shapes on dark blue', zh: '海报：路演音乐会“风”，2025 年 5 月 3 日。深蓝底色上有模糊的青绿色形状' } },
  'poster-spring-concert-2025': { sizes: 'poster', alt: { en: 'Poster: JFO 2025 Spring Annual Concert on April 25. Soft green waves with clefs drawn in yellow', zh: '海报：JFO 2025 春季年度音乐会，4 月 25 日。柔和的绿色波纹上画着黄色谱号' } },
  'poster-efr-2024': { sizes: 'poster', alt: { en: 'Poster: Escape From Reality, Lost and Found, October 19, 2024. A drum and a keyboard with arms, legs and big eyes dance on orange', zh: '海报：“逃离现实：失物招领”，2024 年 10 月 19 日。橙色背景上，长着手脚和大眼睛的鼓和键盘在跳舞' } },
  'poster-wild-2024': { sizes: 'poster', alt: { en: 'Poster: Wild, Band Roadshow, spring 2024. A lonely barn in a blurred green field', zh: '海报：乐队路演“野”，2024 年春。模糊的绿色田野里有一座孤零零的谷仓' } },
  'poster-fantasy-2024': { sizes: 'poster', alt: { en: 'Poster: Fantasy, JFO Annual Concert, April 19, 2024. An ink painting with rocks, water and a string instrument in a moon gate', zh: '海报：“幻”，JFO 年度音乐会，2024 年 4 月 19 日。水墨画中的山石、流水，月亮门里有一件弦乐器' } },
}
