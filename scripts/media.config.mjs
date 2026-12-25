/**
 * Every photograph of the site. To add one:
 *   1. put the original into originals/<id>.jpg (the folder is not committed),
 *   2. describe it here,
 *   3. run `pnpm media`.
 *
 * `alt` says what can be seen, for people who cannot see it. No names of members.
 * `focus` is the point that stays visible when the picture is cropped, from 0 0 (top left) to 1 1 (bottom right).
 * `sizes` is `scene` for full-screen pictures, `poster` for posters and `photo` for all others.
 */
export const photos = {
  // The first picture of the opening film
  'house': { sizes: 'scene', focus: [0.5, 0.5], alt: 'A band plays under blue and green light while the audience raises its hands' },

  // The way from the seats to the stage
  'seats': { sizes: 'scene', focus: [0.56, 0.6], alt: 'A band plays under red light in front of a bright screen, seen from the middle of a standing crowd' },
  'symphonic-wide': { sizes: 'scene', focus: [0.5, 0.62], alt: 'A conductor raises the baton in front of a symphonic ensemble on a dark stage with blue curtains' },
  'symphonic-close': { sizes: 'scene', focus: [0.46, 0.5], alt: 'Two rows of violinists play with raised bows, close up' },
  'chinese-orchestra-wide': { sizes: 'scene', focus: [0.6, 0.62], alt: 'A conductor leads a Chinese orchestra with erhu, pipa, yangqin and guzheng on a dark stage' },
  'chinese-orchestra-close': { sizes: 'scene', focus: [0.42, 0.42], alt: 'Pipa players with their instruments upright, a guzheng beside them' },
  'choir-wide': { sizes: 'scene', focus: [0.6, 0.6], alt: 'A choir in black stands in front of lit curtains, facing its conductor' },
  'choir-close': { sizes: 'scene', focus: [0.52, 0.45], alt: 'Three choir singers in black sing from their folders' },
  'live-bands-wide': { sizes: 'scene', focus: [0.5, 0.55], alt: 'White light beams fan out behind a band while the audience watches from below' },
  'live-bands-close': { sizes: 'scene', focus: [0.52, 0.5], alt: 'A singer in red light at the microphone, behind him a drum kit with the letters JFO' },
  'view-from-stage': { sizes: 'scene', focus: [0.55, 0.45], alt: 'A guitarist on stage, seen from the side, faces an audience that holds up phone lights' },

  // Openings of the other pages
  'everyone': { sizes: 'scene', focus: [0.5, 0.45], alt: 'Everybody who took part in the Annual Concert 2024, in rows on a stage under blue and orange light' },
  'empty-stage': { sizes: 'scene', focus: [0.45, 0.6], alt: 'A stage before the concert: grand piano, music stands, drums and empty chairs in blue light' },
  'drum-kit': { sizes: 'scene', focus: [0.55, 0.6], alt: 'A drum kit with the letters JFO stands alone on a stage in blue light' },
  'fantasy-finale': { sizes: 'scene', focus: [0.55, 0.5], alt: 'Orchestra on the stage and choir in front of it at the end of the Annual Concert 2024' },

  // Symphonic Division
  'symphonic-conductor-arms': { sizes: 'photo', focus: [0.5, 0.5], alt: 'A conductor seen from behind, with both arms stretched out wide' },
  'symphonic-conductor-baton': { sizes: 'photo', focus: [0.5, 0.45], alt: 'A conductor seen from behind, with the baton raised into the stage light' },
  'symphonic-bows-up': { sizes: 'photo', focus: [0.5, 0.55], alt: 'Three violinists in black, the bows of two of them pointing straight up' },
  'symphonic-violin-warm': { sizes: 'photo', focus: [0.55, 0.45], alt: 'A violinist plays in warm light, close up' },
  'symphonic-clarinet': { sizes: 'photo', focus: [0.55, 0.4], alt: 'A clarinet player in a dark suit among other wind players' },
  'symphonic-tutti': { sizes: 'photo', focus: [0.5, 0.55], alt: 'Violins and flutes of the orchestra play together' },
  'symphonic-soloist': { sizes: 'photo', focus: [0.42, 0.45], alt: 'A violin soloist at the microphone in violet light' },

  // Modern Chinese Orchestra
  'chinese-orchestra-duo': { sizes: 'photo', focus: [0.5, 0.4], alt: 'Two guzheng players behind their instruments and music stands' },
  'chinese-orchestra-erhu': { sizes: 'photo', focus: [0.5, 0.4], alt: 'An erhu player in a dark Chinese jacket draws the bow' },
  'chinese-orchestra-section': { sizes: 'photo', focus: [0.5, 0.5], alt: 'Dizi, pipa and guzheng players side by side' },
  'chinese-orchestra-flutes': { sizes: 'photo', focus: [0.5, 0.45], alt: 'Two dizi players in front of a wall lit in blue and pink' },
  'chinese-orchestra-guzheng': { sizes: 'photo', focus: [0.5, 0.5], alt: 'A guzheng player bends over her instrument in the middle of the orchestra' },
  'chinese-orchestra-church': { sizes: 'photo', focus: [0.4, 0.6], alt: 'The Chinese orchestra plays below the pipe organ of a brick church' },
  'chinese-orchestra-conductor': { sizes: 'photo', focus: [0.5, 0.4], alt: 'A conductor in profile lifts the baton' },

  // Choir
  'choir-tenor-hand': { sizes: 'photo', focus: [0.5, 0.4], alt: 'A singer in a suit sings with one hand raised and the folder open in the other' },
  'choir-spotlights': { sizes: 'photo', focus: [0.5, 0.65], alt: 'The choir stands in one long row in front of curtains under three spotlights' },
  'choir-duo': { sizes: 'photo', focus: [0.55, 0.4], alt: 'Two singers in black smile while they sing' },
  'choir-folder': { sizes: 'photo', focus: [0.5, 0.45], alt: 'A singer behind an open music folder, close up' },
  'choir-silhouettes': { sizes: 'photo', focus: [0.5, 0.6], alt: 'The choir on stage, seen over the dark heads of the audience' },
  'choir-conductor': { sizes: 'photo', focus: [0.6, 0.45], alt: 'The conductor of the choir from behind, singers in black facing him' },

  // Live Bands
  'live-bands-lasers': { sizes: 'photo', focus: [0.55, 0.55], alt: 'A singer and a guitarist in front of a fan of white light beams' },
  'live-bands-guitar-silhouette': { sizes: 'photo', focus: [0.5, 0.4], alt: 'The silhouette of a guitarist in violet haze' },
  'live-bands-saxophone': { sizes: 'photo', focus: [0.45, 0.45], alt: 'A saxophonist in a blue jacket, a bassist behind him' },
  'live-bands-smoke': { sizes: 'photo', focus: [0.45, 0.5], alt: 'A musician plays an acoustic guitar in a cloud of smoke' },
  'live-bands-drummer': { sizes: 'photo', focus: [0.5, 0.45], alt: 'A drummer in magenta light' },
  'live-bands-starburst': { sizes: 'photo', focus: [0.5, 0.5], alt: 'A guitarist with a white guitar in front of a screen full of blue sparks' },
  'live-bands-drumhead': { sizes: 'photo', focus: [0.5, 0.45], alt: 'The bass drum of JFO in violet light' },
  'live-bands-crowd': { sizes: 'photo', focus: [0.5, 0.5], alt: 'Five musicians on stage in magenta light, seen over the heads of the audience' },
  'live-bands-keys': { sizes: 'photo', focus: [0.6, 0.5], alt: 'A band seen from behind, with a keyboard player in the foreground' },
  'live-bands-hall': { sizes: 'photo', focus: [0.45, 0.6], alt: 'A band in violet light at the far end of a full club' },
  'live-bands-duo': { sizes: 'photo', focus: [0.55, 0.45], alt: 'Two guitarists play facing each other in front of a bright screen' },
  'live-bands-family': { sizes: 'photo', focus: [0.5, 0.6], alt: 'All bands of the evening together on the stage in blue light' },

  // Concerts
  'journey-choir-audience': { sizes: 'photo', focus: [0.5, 0.55], alt: 'The choir sings on a stage lit in blue and pink, in front of a full room' },
  'journey-pipa-guzheng': { sizes: 'photo', focus: [0.5, 0.5], alt: 'Pipa and guzheng players in the front row of the orchestra' },
  'journey-orchestra-silhouettes': { sizes: 'photo', focus: [0.5, 0.55], alt: 'The orchestra as dark silhouettes in front of blue light' },
  'journey-choir-row': { sizes: 'photo', focus: [0.5, 0.45], alt: 'A row of choir singers in dark suits and dresses, close up' },
  'spring25-hall': { sizes: 'photo', focus: [0.5, 0.6], alt: 'The orchestra on the wide stage of Foellinger Auditorium, the hall in deep red' },
  'spring25-guzheng-row': { sizes: 'photo', focus: [0.55, 0.5], alt: 'Three guzheng players in a row' },
  'spring25-choir': { sizes: 'photo', focus: [0.55, 0.45], alt: 'Choir singers from the side, white shirts and black dresses, folders open' },
  'spring25-conductor': { sizes: 'photo', focus: [0.5, 0.45], alt: 'A conductor with raised hands and baton in front of a dark hall' },
  'staircase': { sizes: 'photo', focus: [0.5, 0.5], alt: 'Players of the Chinese orchestra on a staircase before a performance' },

  // Posters
  'poster-journey-2026': { sizes: 'poster', alt: 'Poster: Journey, JFO Annual Concert 2026, May 3. Paper piano keys wind across a green field' },
  'poster-efr-2026': { sizes: 'poster', alt: 'Poster: Escape From Reality, live music on March 28, 2026. A bright guitar, an amplifier and drums on dark purple' },
  'poster-fall-concert-2025': { sizes: 'poster', alt: 'Poster: Fall Concert of VGMC and JFO on November 8, 2025. White type over a dark photograph of a conductor' },
  'poster-fragments-of-sound-2025': { sizes: 'poster', alt: 'Poster: Fragments of Sound, live music on October 30, 2025. A saxophone and a piano on grainy bright colors' },
  'poster-wind-2025': { sizes: 'poster', alt: 'Poster: Roadshow Concert Wind on May 3, 2025. Blurred turquoise shapes on dark blue' },
  'poster-spring-concert-2025': { sizes: 'poster', alt: 'Poster: JFO 2025 Spring Annual Concert on April 25. Soft green waves with clefs drawn in yellow' },
  'poster-efr-2024': { sizes: 'poster', alt: 'Poster: Escape From Reality, Lost and Found, October 19, 2024. A drum and a keyboard with arms, legs and big eyes dance on orange' },
  'poster-wild-2024': { sizes: 'poster', alt: 'Poster: Wild, Band Roadshow, spring 2024. A lonely barn in a blurred green field' },
  'poster-fantasy-2024': { sizes: 'poster', alt: 'Poster: Fantasy, JFO Annual Concert, April 19, 2024. An ink painting with rocks, water and a string instrument in a moon gate' },
}
