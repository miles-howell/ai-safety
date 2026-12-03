// Site-wide settings. Fill in the empty strings when the accounts exist;
// anything left empty is simply not rendered.
export const SITE = {
  name: 'AI Safety for Everyone',
  // The name is a placeholder until a new one is picked.
  tagline: 'How do you live in the age of AI?',
  description:
    'A finite set of questions about how to live in the age of AI: intelligence, trust, welfare, and what we owe each other, from someone who grew up writing code and then watched AI outpace him.',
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
  { href: '/about/', label: 'About' },
];

// Questions that don't have a page yet, shown as "Still to come" on the index.
// The project is finite: keep this list short and let it shrink.
export const ROADMAP: string[] = [];
