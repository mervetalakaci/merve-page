/**
 * Site-wide settings.
 *
 * TODO before publishing:
 *  - Replace `url` with the real domain (used for canonical URLs + sitemap).
 *  - Keep the contact channels in `socials` in sync with the Contact page.
 */

export const site = {
  name: 'merve.page',
  /** Shown in the footer and in metadata. Add a surname if you want one. */
  fullName: 'Merve',
  role: 'Software Engineer',
  title: 'Merve, Software Engineer — merve.page',
  description:
    "Software engineer based in Ankara, building reliable backend systems and thinking about the future of AI. Outside of code: travel, design, flowers, food and books.",
  url: 'https://merve.page',
  locale: 'en',
  location: 'Ankara, Türkiye',
  themeColor: '#efefee',

  /** Yılbaşı süsleri (ışık dizisi + imleçteki ağaç). Sezon bitince `enabled: false`. */
  seasonal: {
    enabled: true,
  },
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
  { href: '/beyond-code/', label: 'Beyond Code' },
  { href: '/contact/', label: 'Contact' },
] as const;

export type SocialIcon = 'mail' | 'linkedin';

export const socials: {
  label: string;
  href: string;
  display: string;
  icon: SocialIcon;
}[] = [
  {
    label: 'Email',
    href: 'mailto:talakacimerve@gmail.com',
    display: 'talakacimerve@gmail.com',
    icon: 'mail',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mervetalakaci/',
    display: 'linkedin.com/in/mervetalakaci',
    icon: 'linkedin',
  },
];
