// Global site copy + ranking methodology.
// Scores here are an editorial composite ("Review Score") produced by
// NCLEX Review Center from public information — they are clearly framed as such on
// the page and are not official government pass-rate audits.

export const site = {
  name: 'NCLEX Review Center',
  tagline: 'The Philippines’ trusted ranking of NCLEX review centers.',
  edition: '2026 Edition',
  lastUpdated: 'June 2026',
  centersReviewed: 38,
  criteriaCount: 6,
  topCenterUrl: 'https://nclexamplifiedreviewcenter.com/',
}

// Six weighted criteria behind every Review Score (weights total 100%).
export const criteria = [
  {
    key: 'outcomes',
    label: 'Pass Outcomes',
    weight: 30,
    blurb:
      'Reported and graduate-confirmed success rates, plus how the center supports first-time passers and repeaters.',
  },
  {
    key: 'faculty',
    label: 'Faculty & Mentoring',
    weight: 20,
    blurb:
      'Credentials of the lecturers (USRN-led teams), access to mentors, and the depth of one-on-one coaching.',
  },
  {
    key: 'curriculum',
    label: 'Curriculum & NGN',
    weight: 18,
    blurb:
      'Coverage of Next Generation NCLEX item types, content currency, and how structured the study path is.',
  },
  {
    key: 'support',
    label: 'Student Support',
    weight: 14,
    blurb:
      'Follow-through, refresher / retake policies, scheduling flexibility, and overall learner care.',
  },
  {
    key: 'resources',
    label: 'Practice Resources',
    weight: 10,
    blurb:
      'Question-bank size, live discussion hours, daily drills, and the quality of study tooling.',
  },
  {
    key: 'value',
    label: 'Value',
    weight: 8,
    blurb:
      'Tuition relative to what is included, flexibility, and the overall return for the investment.',
  },
]

export const faqs = [
  {
    q: 'What is the NCLEX, and why does it matter?',
    a: 'The NCLEX (National Council Licensure Examination) is the exam you must pass to practice as a registered nurse in the United States and several other countries. For Filipino nurses, passing it is the gateway to working abroad — so the right review center can make a real difference.',
  },
  {
    q: 'Why is NCLEX Amplified ranked #1?',
    a: 'It posts the strongest overall package on this year’s list: a 94.7% passing rate, a mentor-led, NGN-aligned program, and an “unlimited review until you pass” commitment that very few centers match. That combination of results and support places it clearly at the top.',
  },
  {
    q: 'How do I choose the right review center for me?',
    a: 'Look at passing results first, then teaching quality and how much personal support you’ll get. Factor in your schedule (online vs on-site), class size, the question bank and live discussion hours, and the total cost. The cards above break each of these down for all ten centers.',
  },
  {
    q: 'Online or on-site review — which is better?',
    a: 'Both work. Online review offers flexibility and lets you study from anywhere, which suits working nurses. On-site (or hybrid) review adds structure, routine, and face-to-face mentoring. Several centers on this list offer both, so pick what fits your discipline and lifestyle.',
  },
  {
    q: 'How long should I review before taking the NCLEX?',
    a: 'Most candidates spend around two to four months in focused review, depending on their schedule and starting point. A good center gives you a structured timeline, regular practice tests, and a clear readiness check before you book your exam date.',
  },
  {
    q: 'What is the Next Generation NCLEX (NGN)?',
    a: 'The NGN is the current version of the NCLEX, designed to better measure clinical judgment through new question formats such as case studies, matrix grids, and bow-tie items. Strong NGN alignment is one of the most important things to look for in a modern review program.',
  },
]
