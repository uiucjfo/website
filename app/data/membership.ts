import type { Text } from '~/utils/language'

/** From the first message to the first concert, in this order. */
export const steps: readonly { title: Text, text: Text }[] = [
  {
    title: { en: 'Write to us', zh: '写信给我们' },
    text: { en: 'Tell us what you play or sing, or that you would like to help behind the stage.', zh: '告诉我们你演奏什么乐器、唱哪个声部，或者你想在幕后帮忙。' },
  },
  {
    title: { en: 'Meet the division', zh: '和大家见面' },
    text: { en: 'The choir and the bands hold short auditions. The orchestras only ask for a video of your playing. We will let you know when.', zh: '合唱团和乐队有简短的面试，两个乐团只需要一段你的演奏视频。时间我们会通知你。' },
  },
  {
    title: { en: 'Come to a rehearsal', zh: '来参加排练' },
    text: { en: 'Try out a few rehearsals before you commit. You do not have to pay for that.', zh: '先来参加几次排练，再决定要不要加入。这个阶段不需要交费。' },
  },
  {
    title: { en: 'Watch your email', zh: '留意邮箱' },
    text: { en: 'Once you join, watch your email for a message about membership payment.', zh: '加入之后，请留意你的邮箱，我们会发邮件通知会费缴纳事宜。' },
  },
]

/** Plain texts. An email address becomes a link by itself. */
export const questions: readonly { question: Text, answer: Text }[] = [
  {
    question: { en: 'Who can join?', zh: '谁可以加入？' },
    answer: {
      en: 'Every currently enrolled student of the University of Illinois Urbana-Champaign, from any major. That is what our charter and the rules of the university say.',
      zh: '伊利诺伊大学厄巴纳-香槟分校的所有在读学生，专业不限。这是我们的章程和学校的规定。',
    },
  },
  {
    question: { en: 'Do I need experience?', zh: '需要有基础吗？' },
    answer: {
      en: 'We welcome all students with a passion for music, regardless of experience. You can join the choir without ever having sung in one. The bands have few open places, but you can also start a band of your own. The management team, which runs everything behind the stage, takes applications all year.',
      zh: '我们欢迎每一位热爱音乐的同学，不论有没有经验。从没参加过合唱，也可以加入合唱团。乐队的空位比较少，不过你也可以自己组一支新乐队。负责幕后一切工作的管理团队全年接受申请。',
    },
  },
  {
    question: { en: 'Do I have to speak Chinese?', zh: '需要会说中文吗？' },
    answer: {
      en: 'No. We mostly speak Chinese with each other, but everybody who speaks English is welcome. Just write to us in English.',
      zh: '不需要。JFO 内部大多用中文交流，但同样欢迎说英语的同学，直接用英文写信给我们就好。',
    },
  },
  {
    question: { en: 'When do I pay, and how?', zh: '会费什么时候交，怎么交？' },
    answer: {
      en: 'Once you join, watch your email for a message about membership payment. It tells you the amount, the deadline and how to pay. You do not have to pay anything on this website.',
      zh: '加入之后，请留意你的邮箱，我们会发邮件通知会费缴纳事宜，告诉你金额、截止日期和付款方式。你不需要在这个网站上支付任何费用。',
    },
  },
  {
    question: { en: 'Can I attend rehearsals before paying?', zh: '交会费之前可以参加排练吗？' },
    answer: {
      en: 'Yes. New members are welcome to try out a few rehearsals before committing. We want you to feel confident about joining before you pay.',
      zh: '可以。欢迎新成员先来参加几次排练，再做决定。我们希望你在交费之前，已经确定自己想加入。',
    },
  },
  {
    question: { en: 'What do membership dues cover?', zh: '会费用在哪里？' },
    answer: {
      en: 'Dues help fund rehearsal venue bookings, sheet music licensing, concert production, equipment maintenance and community events. As a student-run organization, membership dues are what keep JFO running each semester.',
      zh: '会费用于预订排练场地、购买乐谱版权、制作音乐会、维护设备和举办社群活动。JFO 由学生运营，每个学期都靠会费维持运转。',
    },
  },
  {
    question: { en: 'What if I cannot afford dues?', zh: '如果负担不起会费怎么办？' },
    answer: {
      en: 'We never want finances to be a barrier to making music. If you are experiencing financial hardship, please reach out to us at hello@jfouiuc.com to discuss options.',
      zh: '我们绝不希望经济条件成为做音乐的障碍。如果你有经济困难，请写信到 hello@jfouiuc.com，我们一起想办法。',
    },
  },
  {
    question: { en: 'Are membership dues refundable?', zh: '会费可以退吗？' },
    answer: {
      en: 'No. Dues are non-refundable once paid. That is why we encourage new members to attend a few rehearsals before paying, so you can be sure JFO is the right fit for you.',
      zh: '不可以，会费缴纳后不予退还。所以我们建议新成员先参加几次排练再交费，确认 JFO 真的适合你。',
    },
  },
  {
    question: { en: 'Can I be in more than one division?', zh: '可以同时参加几个团吗？' },
    answer: {
      en: 'Yes, and quite a few members are. You can also play in a division and work in the management team at the same time.',
      zh: '可以，不少成员都是这样。你也可以一边在团里演出，一边在管理团队工作。',
    },
  },
  {
    question: { en: 'Whom do I ask about my payment or membership?', zh: '会费或成员身份的问题应该问谁？' },
    answer: { en: 'Email us at hello@jfouiuc.com.', zh: '请写信到 hello@jfouiuc.com。' },
  },
]

/** What dues pay for. */
export const dues: readonly { title: Text, text: Text }[] = [
  {
    title: { en: 'Sheet music', zh: '乐谱' },
    text: { en: 'Licensing and purchasing scores for our diverse repertoire across all divisions.', zh: '为各团丰富多样的曲目购买乐谱和版权。' },
  },
  {
    title: { en: 'Rehearsal space', zh: '排练场地' },
    text: { en: 'Booking and maintaining dedicated spaces for weekly rehearsals and sectionals.', zh: '为每周的合排和分声部排练预订并维护固定场地。' },
  },
  {
    title: { en: 'Concerts and events', zh: '音乐会与活动' },
    text: { en: 'Performance venues, event production, marketing materials and logistics.', zh: '演出场地、活动制作、宣传物料和后勤。' },
  },
  {
    title: { en: 'Equipment', zh: '设备' },
    text: { en: 'Maintaining and upgrading shared instruments, stands and audio equipment.', zh: '维护和更新公用的乐器、谱架和音响设备。' },
  },
]
