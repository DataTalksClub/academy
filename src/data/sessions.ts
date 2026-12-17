// All copy, dates, links and flags for /sessions ("Hireable With AI") live here, so
// Marketer can swap them in one file. Session titles and descriptions come verbatim from
// bots-management context/courses/academy/copy-bank/sessions.md (updated 15 November 2026).
//
// Rules: plain copy, no dashes as punctuation.
//
// The reminder and recording emails are sent by the signup Lambda (aws-infra main/academy,
// lambda/sessions_config.json), which keeps its own copy of the dates, titles and Zoom links.
// Change both when a date, title or link changes.

export const SOURCE = 'layoff_proof';
export const CAMPAIGN = 'hireable_with_ai';
export const SERIES = 'Hireable With AI';

export type SessionId = 'session-1' | 'session-2' | 'session-3';

export interface Session {
  id: SessionId;
  number: 1 | 2 | 3;
  /** Local start in Europe/Berlin, used for the label. */
  dateLabel: string;
  weekdayDate: string;
  startUtc: string;
  endUtc: string;
  title: string;
  heroTopic: string;
  shortLabel: string;
  description: string;
  zoomUrl: string;
  meetupUrl: string;
  /** Hero time label when it differs from HERO_TIME. */
  heroTime?: string;
  /** iCalendar SEQUENCE; bump it whenever a published session's date or time changes. */
  sequence?: number;
  /** Public YouTube URL, when the recording is available. */
  recording?: string;
  /** The written recap of a session that has happened. */
  recap?: { label: string; path: string };
}

export const TIME_LABEL = '17:00 to 18:00 Berlin time';
export const HERO_TIME = '17:00 Berlin';

/** Buttons "RSVP on Meetup" stay hidden until this is true (Marketer confirms the events are published). */
export const rsvp_published = false;

export const sessions: Session[] = [
  {
    id: 'session-1',
    number: 1,
    dateLabel: 'Mon 23 Nov',
    weekdayDate: 'Monday 23 November',
    startUtc: '20261123T160000Z',
    endUtc: '20261123T170000Z',
    title: 'AI Engineering vs Agentic Engineering for Experienced Developers',
    heroTopic: 'AI Engineering vs Agentic Engineering for Experienced Developers',
    shortLabel: 'Mon 23 Nov: AI Engineering vs Agentic Engineering for Experienced Developers',
    description:
      "AI engineering is building apps that use LLMs, like chatbots, search over documents or agents. Agentic engineering is using tools like Claude Code or Cursor to write and ship code faster.\n\nIn the first 15 to 20 minutes I'll explain:\n\n- how they are different\n- what companies want for each\n- which one to pick if you are a backend, frontend or data person\n- how to get a Bildungsgutschein for your training\n\nThen I'll answer your questions.",
    zoomUrl: 'https://us06web.zoom.us/j/84099607571?pwd=afNorKbnnXre2oWcsOpmrPWWKZEiHj.1',
    meetupUrl: 'https://www.meetup.com/berlin-datatalks-club/events/317427871/',
    recap: { label: 'Read the recap and answers', path: '/sessions/ai-engineering-vs-agentic-engineering/' },
  },
  {
    id: 'session-2',
    number: 2,
    dateLabel: 'Mon 30 Nov',
    weekdayDate: 'Monday 30 November',
    startUtc: '20261130T160000Z',
    endUtc: '20261130T170000Z',
    title: 'How I Build Software with Claude Code and Other Coding Agents',
    heroTopic: 'How I Build Software with Claude Code and Other Coding Agents',
    shortLabel: 'Mon 30 Nov: How I Build Software with Claude Code and Other Coding Agents',
    description:
      "Agentic engineering is using tools like Claude Code or Cursor to write most of the code, while you decide what to build and check the result.\n\nIn the first 15 to 20 minutes I'll explain:\n\n- how my work changed since I started using agents\n- what I still do myself and where agents make mistakes\n- what companies expect from developers who use them\n- how to get a Bildungsgutschein for your training\n\nThen I'll answer your questions.",
    zoomUrl: 'https://us06web.zoom.us/j/86910927132?pwd=kBoaU0pv5ATHmXH5sEyA1k1VMqPdPJ.1',
    meetupUrl: 'https://www.meetup.com/berlin-datatalks-club/events/317427748/',
    recording: 'https://www.youtube.com/watch?v=IRO1RnV5l-c',
    recap: { label: 'Read the recap and answers', path: '/sessions/how-i-build-software-with-coding-agents/' },
  },
  {
    id: 'session-3',
    number: 3,
    dateLabel: 'Tue 15 Dec',
    weekdayDate: 'Tuesday 15 December',
    heroTime: '16:30 Berlin',
    startUtc: '20261215T153000Z',
    endUtc: '20261215T163000Z',
    sequence: 1,
    title: 'AI Engineering for Experienced Developers: How to Build Apps on Top of LLMs',
    heroTopic: 'AI Engineering for Experienced Developers: How to Build Apps on Top of LLMs',
    shortLabel: 'Tue 15 Dec: AI Engineering for Experienced Developers: How to Build Apps on Top of LLMs',
    description:
      "AI engineering is building products that use LLMs, like chatbots, search over your company's documents or agents that do tasks for users.\n\nIn the first 15 to 20 minutes I'll explain:\n\n- what AI engineers build day to day\n- which skills from backend, frontend or data work you already have\n- what to learn first if you want to move into it\n- how to get a Bildungsgutschein for your training\n\nThen I'll answer your questions.",
    zoomUrl: 'https://us06web.zoom.us/j/89929618442?pwd=xjMMnER39hbJudSCMZ9bUXbCwvwrWI.1',
    meetupUrl: 'https://www.meetup.com/berlin-datatalks-club/events/317427758/',
    recording: 'https://www.youtube.com/watch?v=GUH8kAU5MRs',
    recap: { label: 'Read the recap and answers', path: '/sessions/building-apps-on-top-of-llms/' },
  },
];

export const sessionById = (id: string) => sessions.find((s) => s.id === id);

/** Per-channel utm_source values used in the blurbs and links (the page records whatever it receives). */
export const CHANNELS = ['genau', 'handpicked', '20berlin', 'linkedin', 'x', 'newsletter'] as const;

export type Variant = 'a' | 'b' | 'c';

const approvedHero = {
  headline: 'Hireable With AI',
  subhead:
    'Hireable With AI is a series of three free online sessions for developers with 2+ years of experience who were laid off, are in their notice period or are looking for a job. They run on Mondays 23 Nov and 30 Nov at 17:00 and Tuesday 15 Dec 2026 at 16:30 Berlin time, on Zoom, in English. Each one is a 15 to 20 minute talk by Alexey Grigorev, then Q&A.',
};

/** Approved copy-bank hero (hero.md) for all utm_content values. */
export const variants: Record<Variant, { headline: string; subhead: string }> = {
  a: approvedHero,
  b: approvedHero,
  c: approvedHero,
};

export function variantFor(utmContent: string | null | undefined): Variant {
  const v = (utmContent || '').toLowerCase();
  return v === 'b' || v === 'c' ? v : 'a';
}

export const sessionsPage = {
  metaTitle: 'Hireable With AI: Free Sessions for Experienced Developers | DataTalks.Club',
  metaDescription:
    '3 free online sessions for developers with 2+ years of experience who were laid off, are in their notice period or are looking for a job. Mondays 23 Nov and 30 Nov at 17:00, Tuesday 15 Dec at 16:30 Berlin time, on Zoom.',
  eyebrow: 'Free online sessions for developers in Berlin and beyond',
  factLine: '',
  speakerLine:
    "I'm Alexey Grigorev, founder of DataTalks.Club. 15 years in software engineering and ML, teaching online since 2020.",
  button: 'Choose my sessions',
  underButton:
    'Your email gets you the recordings and materials. Meetup gives you the Zoom link and reminders, so RSVP there for each session you choose.',

  forHeading: 'Who these sessions are for',
  forIntro: 'I made these sessions for developers in Berlin who already write code:',
  forList: [
    "You're job hunting, laid off or in a notice period.",
    'You have a job and want to learn Cursor, Claude Code or LLM APIs.',
  ],
  forOutro:
    'Any programming language works for the first two sessions, and Python helps for 15 December. Anyone can join from anywhere, though the job market and Agentur für Arbeit parts focus on Berlin.',
  forNote: "If you've never written code, these sessions will move too fast. My free [Zoomcamps](https://datatalks.club/courses.html) are a better place to start.",

  sessionsHeading: 'Two Mondays 17:00, final Tuesday 16:30 Berlin time',
  afterSessions:
    "After the talk and Q&A I spend about ten minutes on the full-time program starting April 2027 and on how the Bildungsgutschein works. If you're not interested, you can leave before that part.",

  whoHeading: 'Who runs the sessions',
  whoText:
    "I'm Alexey Grigorev. I've worked in software engineering and machine learning for 15 years and have been teaching online since 2020, when I founded DataTalks.Club. I have taught more than 100,000 students in DataTalks.Club courses. I also wrote Machine Learning Bookcamp.",

  numbersHeading: 'Numbers behind session 1',
  numbers: [
    '10.1% of 4,820 engineering job postings at 179 tech companies list AI coding tools such as Cursor or Claude Code as a requirement. Source: [match.dev, September 2026](https://www.match.dev/post/ai-coding-tools-in-job-postings/data/).',
    'In September 2026 Berlin had 3,280 unemployed software developers and 100 open vacancies registered with the Bundesagentur für Arbeit. Source: [Stellenradar, based on BA data, September 2026](https://stellenradar.org/presse/2026-09-berlin-werbung-gastronomie-software).',
  ],

  faqHeading: 'Questions',
  faq: [
    {
      q: 'Is it really free?',
      a: 'Yes. No payment and no card. I only use your email for session links and recordings.',
    },
    {
      q: "I can't make it at 17:00. Should I still register?",
      a: 'Yes. Everyone who registers gets the recording and materials by email after each session.',
    },
    {
      q: "I don't live in Berlin. Can I join?",
      a: 'Yes. The job market and Agentur für Arbeit examples are for Germany, while the rest applies anywhere.',
    },
    {
      q: 'Is this a sales pitch for a course?',
      a: "Each session starts with a 15 to 20 minute talk and Q&A. At the end I spend about 10 minutes on the full-time program for 15 people starting April 2027. Designed for Bildungsgutschein funding (AZAV), coming soon.",
    },
    {
      q: "I've already done an AI bootcamp or a prompting course. Will this be the same?",
      a: "No. These sessions assume you write software, so there's no ChatGPT intro.",
    },
    {
      q: 'Do I need to know Python?',
      a: 'It helps for 15 December. Any language is fine for the first two.',
    },
    {
      q: 'What happens to my email?',
      a: "I send you the session links, reminders and recordings. If you tick the box in the form, I'll also write about the April 2027 program. You can unsubscribe any time. Details are in the [privacy notice](/privacy/).",
    },
  ],

  finalHeading: 'Choose your sessions',
  finalText:
    'Free and online, Mondays 23 November and 30 November at 17:00, Tuesday 15 December at 16:30 Berlin time. Recordings go to everyone who registers.',
};

export const form = {
  emailLabel: 'Email',
  nameLabel: 'First name (optional)',
  sessionsLabel: 'Which sessions interest you?',
  trackLabel: 'Which track interests you most?',
  tracks: [
    { value: 'agentic', label: 'Agentic Engineering' },
    { value: 'ai', label: 'AI Engineering' },
    { value: 'both', label: 'Both' },
    { value: 'not_sure', label: 'Not sure yet' },
  ],
  statusLabel: 'What describes you best?',
  statuses: [
    { value: 'job_hunting', label: 'Job hunting, laid off or in a notice period' },
    { value: 'employed_upskilling', label: 'Employed, want to upskill' },
    { value: 'other', label: 'Something else' },
  ],
  yearsLabel: 'Years as a developer',
  basedLabel: 'Where are you based?',
  based: [
    { value: 'berlin', label: 'Berlin' },
    { value: 'germany', label: 'Elsewhere in Germany' },
    { value: 'outside', label: 'Outside Germany' },
  ],
  bildungLabel: 'Interested in Bildungsgutschein funding?',
  bildung: [
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
    { value: 'dont_know', label: "I don't know what it is" },
  ],
  freeTextLabel: 'Optional: what do you want to learn?',
  optinLabel: 'Also tell me about the April 2027 full-time program',
  micro: "I'll email you the session details, a reminder before each session and the recording. Nothing else unless you tick the box above. You can unsubscribe any time.",
  button: 'Choose my sessions',
  success: {
    title: "You're in. Check your inbox.",
    text: "I've sent the details to your email. Please confirm your address with the link in that email. If it isn't there in five minutes, check your spam folder or write to alexey@datatalks.club.",
    rsvpHeading: 'RSVP on Meetup',
    rsvpText: 'The sessions are also Meetup events. RSVP there for the sessions you plan to join.',
    rsvpButton: (s: Session) => `RSVP on Meetup: ${s.dateLabel}`,
    calendarHeading: 'Add to your calendar',
    calendarAll: 'Add all three sessions',
  },
};

export const qrForm = {
  metaTitle: 'Get the recording and materials | DataTalks.Club',
  metaDescription: 'Leave your email and get the recording and the slides from the Hireable With AI session.',
  heading: 'Get the recording and materials',
  text: "Leave your email and I'll send you today's recording and the slides from the session.",
  button: 'Send me the recording',
  success: 'Done. Please confirm your email with the link I just sent, then the recording comes to your inbox.',
};

/** QR URL pattern from the final copy: slide text "Scan the code or open {shortUrl}". */
export const qrUrl = (n: number) =>
  `https://academy.datatalks.club/sessions/materials/?session=${n}&utm_source=zoom&utm_medium=qr&utm_campaign=${CAMPAIGN}&utm_content=session${n}`;
