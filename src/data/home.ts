import type { ArtKind } from '../lib/art';

/**
 * Home page content.
 * Copy is taken from the portfolio plan — edit here, not in the page template.
 */

export const intro = {
  headline: { lead: 'Hi —', emphasis: 'Merve', tail: ' here.' },
  paragraphs: [
    "I'm a Software Engineer passionate about building meaningful things, exploring technology, and turning ideas into reality.",
    "With 6+ years of experience in software development, I enjoy solving complex problems and building reliable systems. I'm particularly interested in backend engineering, software architecture, and the evolving world of AI.",
  ],
  signOff: 'Always curious, always building.',
};

export const exploring = [
  {
    title: 'Applied AI',
    text: 'How AI models and tools fit into real product work — from retrieval and evaluation to the quiet engineering that makes them dependable.',
  },
  {
    title: 'Software architecture',
    text: 'Designing systems that stay understandable as they grow: boundaries, trade-offs, and the decisions worth defending.',
  },
  {
    title: 'Modern backend engineering',
    text: 'Event-driven design, messaging, and the data platforms that keep services fast, observable and calm in production.',
  },
];

export const interests: {
  title: string;
  caption: string;
  art: ArtKind;
}[] = [
  {
    title: 'Travel',
    caption: 'New cities, long walks, and the small details you only notice on foot.',
    art: 'travel',
  },
  {
    title: 'Piano',
    caption: 'Learning for a year now — still a beginner, happily so.',
    art: 'piano',
  },
  {
    title: 'Design & Aesthetics',
    caption: 'Type, colour and quiet spaces — the way things look when someone cared.',
    art: 'design',
  },
  {
    title: 'Amateur Photography',
    caption: 'A camera in the bag, no ambition beyond noticing things — snapshots from walks and trips.',
    art: 'photography',
  },
  {
    title: 'Food & Coffee',
    caption: 'Gluten-free eating — always trying out new gluten-free recipes, and good coffee.',
    art: 'food',
  },
  {
    title: 'Books & Culture',
    caption: 'Essays, novels, exhibitions — anything that shifts how I see things.',
    art: 'books',
  },
];
