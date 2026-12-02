// Site-wide settings. Fill in the empty strings when the accounts exist;
// anything left empty is simply not rendered.
export const SITE = {
  name: 'AI Safety for Everyone',
  tagline: "You don't have to use AI to have a say in it.",
  description:
    "The hard questions about AI, broken down in plain English: what's known, what's not, and where people disagree, so anyone can take part in deciding what comes next.",
  repo: 'https://github.com/miles-howell/ai-safety',
  parent: 'https://plannedpixel.com',
  // Buttondown username (buttondown.com/<username>). Empty = form shows "coming soon".
  buttondown: '',
  // GoatCounter site code (<code>.goatcounter.com). Empty = no analytics script.
  goatcounter: '',
  // Miles's personal blog, where his own opinions live. Empty = not linked yet.
  personalBlog: '',
  // Project contact address for corrections and tips. Empty = "coming soon".
  contactEmail: '',
};

export const NAV = [
  { href: '/questions/', label: 'Questions' },
  { href: '/take-part/', label: 'Take Part' },
  { href: '/now/', label: 'Current State' },
  { href: '/about/', label: 'About' },
];

// Questions that don't have a page yet, shown as "coming up" on the index.
export const ROADMAP = [
  'Will AI take jobs around here?',
  'Can I trust what I see and hear? (Deepfakes, scams, misinformation)',
  'What happens to my data?',
  "Who's responsible when AI causes harm?",
  'Could advanced AI become hard to control?',
  'Should AI development be regulated, and by whom?',
];
