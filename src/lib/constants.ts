export const SITE = {
  name: 'Gabriel Silva',
  title: 'Gabriel Silva — Product & UI/UX Designer',
  description:
    'Portfolio of Gabriel Silva, product and UI/UX designer based in São Paulo, Brazil.',
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ??
    'https://resumev2.vercel.app',
  locale: 'en_US',
} as const;

export const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/articles', label: 'Articles' },
];

export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gabosilva/',
    icon: 'in',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/gaboffice/ResumeV2',
    icon: 'GH',
  },
] as const;

export const GITHUB_REPO_URL = 'https://github.com/gaboffice/ResumeV2';

export const CONTACT_EMAIL = 'gabo04.office@gmail.com';
