export interface Question {
  question: string
  /** Plain text. An email address becomes a link by itself. */
  answer: string
}

export const questions: readonly Question[] = [
  {
    question: 'Who can join?',
    answer: 'Every currently enrolled student of the University of Illinois Urbana-Champaign, from any major. That is what our charter and the rules of the university say.',
  },
  {
    question: 'Do I need experience?',
    answer: 'We welcome all students with a passion for music, regardless of experience. Some divisions hold auditions, and you can ask them what to prepare. The management team, which runs everything behind the stage, takes applications all year.',
  },
  {
    question: 'When do I pay, and how?',
    answer: 'Once you join, watch your email for a message about membership payment. It tells you the amount, the deadline and how to pay. You do not have to pay anything on this website.',
  },
  {
    question: 'Can I attend rehearsals before paying?',
    answer: 'Yes. New members are welcome to try out a few rehearsals before committing. We want you to feel confident about joining before you pay.',
  },
  {
    question: 'What do membership dues cover?',
    answer: 'Dues help fund rehearsal venue bookings, sheet music licensing, concert production, equipment maintenance and community events. As a student-run organization, membership dues are what keep JFO running each semester.',
  },
  {
    question: 'What if I cannot afford dues?',
    answer: 'We never want finances to be a barrier to making music. If you are experiencing financial hardship, please reach out to us at hello@jfouiuc.com to discuss options.',
  },
  {
    question: 'Are membership dues refundable?',
    answer: 'No. Dues are non-refundable once paid. That is why we encourage new members to attend a few rehearsals before paying, so you can be sure JFO is the right fit for you.',
  },
  {
    question: 'Can I be in more than one division?',
    answer: 'Yes, and quite a few members are. You can also play in a division and work in the management team at the same time.',
  },
  {
    question: 'Whom do I ask about my payment or membership?',
    answer: 'Email us at hello@jfouiuc.com.',
  },
]

/** What dues pay for. */
export const dues = [
  { title: 'Sheet music', text: 'Licensing and purchasing scores for our diverse repertoire across all divisions.' },
  { title: 'Rehearsal space', text: 'Booking and maintaining dedicated spaces for weekly rehearsals and sectionals.' },
  { title: 'Concerts and events', text: 'Performance venues, event production, marketing materials and logistics.' },
  { title: 'Equipment', text: 'Maintaining and upgrading shared instruments, stands and audio equipment.' },
]
