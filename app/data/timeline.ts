export type Stage = {
  id: string;
  phase: string;
  title: string;
  when?: string; // add real dates here, e.g. 'Mar 2024'; shown on the timeline when set
  summary: string;
  detail: string;
  skills: string[];
  proofs?: { label: string; href: string }[];
  state?: 'now' | 'next';
};

// Four chapters: Frontend, Backend, Full-stack, Future.
// Built from your public GitHub repos and portfolio copy. Add real dates in `when`.
export const stages: Stage[] = [
  {
    id: 'frontend', phase: 'CHAPTER 01', title: 'Frontend',
    summary: 'Where I started: building what people see.',
    detail: 'After my Diploma in CSE, I began with frontend training at WIT Institute and UY Lab: HTML, CSS and Bootstrap, then JavaScript and React. I built my first portfolio, a full React e-commerce store (product pages, search, cart, wishlist, demo checkout) and a 3D portfolio with Three.js.',
    skills: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'React', 'Vite', 'Three.js'],
    proofs: [
      { label: 'Bootstrap Portfolio', href: 'https://github.com/Tawhid-01/Bootstrap-portfolio' },
      { label: 'E-commerce Store', href: 'https://github.com/Tawhid-01/Ecommerce-Site' },
      { label: '3D Portfolio', href: 'https://github.com/Tawhid-01/3D-Portfolio' },
    ],
  },
  {
    id: 'backend', phase: 'CHAPTER 02', title: 'Backend',
    summary: 'Then I wanted to know what happens behind the screen.',
    detail: 'I studied Web Applications with Python (Level-4) and learned the server side with Django: models, views, templates and data. I turned it into two projects, a book selling and management system and a calorie counter.',
    skills: ['Python', 'Django', 'Models & views', 'Databases'],
    proofs: [
      { label: 'Book Sell Management', href: 'https://github.com/Tawhid-01/Django--Book-Sell-Management-System-' },
      { label: 'Calorie Counter', href: 'https://github.com/Tawhid-01/Django--Calory-Counter-' },
    ],
  },
  {
    id: 'fullstack', phase: 'CHAPTER 03', title: 'Full-stack',
    summary: 'Putting both sides together, and shipping.',
    detail: 'With the MERN stack (MongoDB, Express, React, Node.js) I connect a frontend to my own backend. My Dashboard project has separate frontend and backend folders, deployed on Vercel with a Render config. It is my most active repository with 21 commits.',
    skills: ['MongoDB', 'Express', 'React', 'Node.js', 'Deployment'],
    proofs: [{ label: 'Dashboard', href: 'https://github.com/Tawhid-01/Dashboard' }],
    state: 'now',
  },
  {
    id: 'future', phase: 'NEXT', title: 'Android & desktop apps',
    summary: 'My next goal: take what I know beyond the browser.',
    detail: 'I want to learn to build Android apps and desktop applications, so the software I make lives on phones and computers too. My web skills (UI, APIs, databases) are the foundation I will build on.',
    skills: ['Android', 'Desktop apps', 'Mobile UI', 'Cross-platform'],
    state: 'next',
  },
];

export const abilities = {
  can: [
    { group: 'Frontend', items: ['HTML & CSS', 'Bootstrap', 'JavaScript', 'React', 'Vite', 'Responsive UI'] },
    { group: 'Backend', items: ['Python', 'Django', 'Node.js', 'Express', 'REST APIs'] },
    { group: 'Data & ship', items: ['MongoDB', 'Git & GitHub', 'Vercel', 'Render'] },
    { group: 'Creative', items: ['Three.js', 'Animation', 'Interactive UI'] },
  ],
  next: [
    { group: 'Beyond the web', items: ['Android apps', 'Desktop apps', 'Mobile UI'] },
    { group: 'Deepen', items: ['TypeScript', 'Next.js', 'PostgreSQL', 'Testing'] },
    { group: 'Grow', items: ['Join a real engineering team', 'Build products people use'] },
  ],
};

export const stats = [
  { value: 55, label: 'public repositories' },
  { value: 6, label: 'projects highlighted' },
  { value: 3, label: 'live deployments' },
  { value: 5, label: 'stacks explored' },
];
