export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  col1Images: [string, string];
  col2Image: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Hostel Connect',
    category: 'TypeScript • Web App',
    description:
      'Modern hostel management platform for students, staff, and administration featuring real-time maintenance complaint tracking, role-based workflows, and instant notifications.',
    repoUrl: 'https://github.com/akshayjais2007-ops/hostel-connect-app',
    liveUrl: 'https://hostel-connect-4029.ai.studio',
    col1Images: [
      '/assets/projects/hostel-1.jpg',
      '/assets/projects/hostel-2.jpg',
    ],
    col2Image: '/assets/projects/hostel-main.png',
  },
  {
    number: '02',
    name: 'Safar Travel Planner',
    category: 'Python • Full-Stack',
    description:
      'Full-stack Indian day-trip planning web app styled in a Swiss-Brutalist Editorial design system with deterministic ₹ ledger verification, OpenStreetMap geocoding, and transit feasibility rules.',
    repoUrl: 'https://github.com/akshayjais2007-ops/safar-travel-planner',
    liveUrl: 'https://safar-travel-planner.onrender.com',
    col1Images: [
      '/assets/projects/safar-1.jpg',
      '/assets/projects/safar-2.png',
    ],
    col2Image: '/assets/projects/safar-main.png',
  },
  {
    number: '03',
    name: 'Samadhan',
    category: 'TypeScript • Civic Tech',
    description:
      'Scroll-driven civic issue reporting and resolution tracker for Indian wards with an interactive ward map, resident confirmation flow, and role-based ward officer dashboards.',
    repoUrl: 'https://github.com/akshayjais2007-ops/samadhan-scroll-driven-app',
    col1Images: [
      '/assets/projects/samadhan-1.jpg',
      '/assets/projects/samadhan-2.png',
    ],
    col2Image: '/assets/projects/samadhan-main.png',
  },
  {
    number: '04',
    name: 'Super Mario Mobile',
    category: 'HTML5 • Game Dev',
    description:
      'Mobile-first 2D Super Mario platformer built for Vedam Bootcamp featuring Goomba stomping physics, flagpole win condition, and responsive touch controls.',
    repoUrl: 'https://github.com/akshayjais2007-ops/super-mario-mobile',
    col1Images: [
      '/assets/projects/mario-1.jpg',
      '/assets/projects/mario-2.png',
    ],
    col2Image: '/assets/projects/mario-main.png',
  },
];
