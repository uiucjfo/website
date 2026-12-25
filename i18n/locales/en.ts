/**
 * The texts of the pages. Texts about divisions, shows and questions are in app/data, there with both languages side by
 * side. Every key exists in zh.ts as well, the type check and the tests see to that.
 * The signs { } @ | have a meaning here: write an email address as {email} and hand it over from the page.
 */
const en = {
  // Read by the Nuxt SEO modules
  nuxtSiteConfig: {
    name: 'Jasmine Field Orchestra',
    description: 'JFO is a student-led music community at the University of Illinois Urbana-Champaign, with symphonic music, a modern Chinese orchestra, a choir and live bands.',
  },

  site: {
    status: 'JFO is a Registered Student Organization at the University of Illinois Urbana-Champaign. It is not a unit of the university.',
    made: 'Made by {name} with ❤️ for JFO',
    skip: 'Skip to content',
    home: 'Jasmine Field Orchestra, home page',
    pages: 'All pages',
    main: 'Main',
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    profile: 'JFO on {name}',
    wechat: 'WeChat: {name}',
  },

  pages: {
    divisions: 'Divisions',
    shows: 'Shows',
    about: 'About',
    membership: 'Membership',
    charter: 'Charter',
    join: 'Join JFO',
    events: 'Upcoming events',
  },

  home: {
    title: 'Jasmine Field Orchestra (JFO): student music at UIUC',
    missed: {
      title: 'What you missed',
      next: 'The next poster goes here.',
      text: 'We announce new concerts and band nights on our events page.',
      all: 'All shows',
    },
    journey: 'From the seats to the stage',
    lead: 'Symphony, modern Chinese orchestra, choir and live bands: a student-led music community at the University of Illinois Urbana-Champaign.',
    toShows: 'See the shows',
    pause: 'Pause film',
    play: 'Play film',
    seats: {
      title: 'You know this view.',
      text: 'Founded in 2012 at the University of Illinois Urbana-Champaign, the Jasmine Field Orchestra (JFO) is a vibrant, student-led music community. We are built on a foundation of inclusivity and a shared passion for music, connecting diverse cultures and people.',
    },
    meet: 'Meet the {division}',
    meetBands: 'Meet the bands',
    stage: {
      title: 'Now see it from up here.',
      text: 'JFO welcomes all students with a passion for music, regardless of experience. If you are ready to share your musical journey, we invite you to join our family.',
    },
  },

  divisions: {
    title: 'Four music divisions at UIUC',
    description: 'JFO has four divisions at UIUC: the Symphonic Division, the Modern Chinese Orchestra, the Choir and the Live Bands. See what each of them plays and how to join.',
    heading: 'Four divisions',
    lead: 'Each one rehearses on its own. At the Annual Concert they share a stage.',
    plays: 'What we play',
    sings: 'Who sings',
    pieces: 'From our programs',
    bands: 'Playing this season',
    played: 'On stage',
    write: 'Write to us',
    next: 'Next division',
  },

  shows: {
    title: 'Concerts and band nights at UIUC',
    description: 'JFO on stage: annual concerts at Foellinger Auditorium and Lincoln Hall, Escape From Reality band nights and free shows at the Illini Union. Posters and recordings.',
    heading: 'Shows',
    lead: 'An Annual Concert in spring, a band night called Escape From Reality, and free shows around the Illini Union.',
    next: 'What comes next?',
    nextText: 'We announce new concerts and band nights on our events page.',
    upcoming: 'See upcoming events',
    past: 'What you missed',
    free: 'Free',
    watch: 'Watch the recording',
    small: 'We also played here',
  },

  about: {
    title: 'About the Jasmine Field Orchestra',
    description: 'A small group of international students founded the Jasmine Field Orchestra at UIUC in 2012. Read our story, what we value and who runs JFO behind the stage.',
    heading: 'From a humble ensemble to a symphony of cultures',
    since: 'Since 2012',
    values: 'Our core values',
    team: 'Behind the music',
    teamText: 'While our musicians are on stage, a student-run management team works behind it. It handles everything from event planning and promotion to financial oversight and member coordination.',
    charter: 'How we elect, decide and spend is written down in our charter.',
    toCharter: 'Read the charter',
  },

  membership: {
    title: 'Join JFO: membership, auditions and dues',
    description: 'How UIUC students join the Jasmine Field Orchestra: write to us, meet a division, come to a rehearsal. What dues pay for, and answers to common questions.',
    heading: 'This seat is free.',
    lead: 'We welcome all students with a passion for music, regardless of experience. Write to us at any time.',
    write: 'Write to us',
    how: 'How to join',
    dues: 'What your dues support',
    team: 'You do not have to play.',
    teamText: 'The management team plans concerts, designs posters, looks after the technology and keeps the books. It takes applications all year.',
    questions: 'Questions',
  },

  charter: {
    title: 'Charter of the Jasmine Field Orchestra',
    description: 'The charter of the Jasmine Field Orchestra at UIUC: mission, membership, elections, finances, equipment, code of conduct and how the charter itself is changed.',
    heading: 'The Jasmine Field Orchestra Charter',
    version: 'Version {version}, {year}',
    author: 'Author: {author}',
    contents: 'Contents',
    print: 'Print',
  },

  missing: {
    title: 'Page not found',
    heading: 'Nobody on stage.',
    text: 'This page does not exist, or it has moved.',
    home: 'Go to the home page',
  },
}

export default en
