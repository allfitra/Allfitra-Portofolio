import { Destimate, KetemuEnak, Kmm, WorldCup } from '@/assets/images/ImagesWork';

export const homeData = {
  name: 'Alfitra Fadjri',
  title: 'Software Engineer',
  description:
    'I build full-stack web applications with React, Node.js and GraphQL. Right now that means logistics software at Mostrans.',
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/allfitra' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alfitra-fadjri/' },
  { label: 'Instagram', href: 'https://www.instagram.com/allfitra_' },
];

export const email = 'alfitrafadjri00@gmail.com';

export const featuredWork = [
  {
    name: 'World Cup 2026 Predictor',
    image: WorldCup,
    description:
      'A prediction game for the 2026 World Cup: pick the group stage and the full knockout bracket, then follow your score on a leaderboard fed by real match results.',
    stack: ['React', 'Firestore', 'Tailwind CSS'],
    href: '/world-cup-table',
    linkLabel: 'See the results',
  },
  {
    name: 'Destimate',
    image: Destimate,
    description:
      'A travel platform that shows the carbon emissions of each trip. Our team built the landing page and the CMS behind the mobile app.',
    stack: ['React', 'Tailwind CSS', 'Team project'],
    href: 'https://destimate.netlify.app/',
    linkLabel: 'Visit site',
    repo: 'https://github.com/Capstone-Tim-02/sustain-tour-frontend-landing-page',
  },
  {
    name: 'Ketemu Enak',
    image: KetemuEnak,
    description:
      'A place to find culinary events in Greater Jakarta, connecting food lovers with event organizers and local businesses.',
    stack: ['React', 'Tailwind CSS', 'Team project'],
    href: 'https://ketemu-enak.vercel.app/',
    linkLabel: 'Visit site',
    repo: 'https://github.com/KetemuEnak/KetemuEnak-FE',
  },
  {
    name: 'KMM UNJ',
    image: Kmm,
    description:
      'The website of the Minangkabau student community at Universitas Negeri Jakarta, introducing its activities and members.',
    stack: ['React', 'Tailwind CSS'],
    href: 'https://kmm-unj.vercel.app/',
    linkLabel: 'Visit site',
    repo: 'https://github.com/allfitra/KMM-UNJ_org-Profile',
  },
];

// Urutan proyek lain di bawah proyek unggulan.
export const otherWork = [
  'Balanjo - Mobile Apps',
  'CNN Model - Self-Developed',
  'YouTube Scraping - Python',
  'Open Desa',
  'Kueku - Website',
  'AiVents (Portal Event Information)',
  'Detik Finance Clone - Landing Page',
  'Simple Calculator',
];
