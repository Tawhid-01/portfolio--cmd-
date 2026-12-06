export type ProjectCategory = 'Frontend' | 'Full-stack' | 'Django' | 'Creative';

export type Project = {
  n: string;
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  thumb: 'shop' | 'dashboard' | 'three' | 'books' | 'calories' | 'portfolio';
  stack: string[];
  desc: string;
  highlights: string[];
  learned: string;
  repo: string;
  live?: string;
  featured: boolean;
  commits?: number;
};

// Everything below comes from the public GitHub repositories (README, folder
// structure, commit counts). Edit freely: add real screenshots, dates or metrics.
export const projects: Project[] = [
  {
    n: '01', slug: 'ecommerce', title: 'E-commerce Storefront', tagline: 'A complete shopping flow, from browsing to demo checkout.',
    category: 'Frontend', thumb: 'shop', stack: ['React', 'Vite', 'JavaScript', 'DummyJSON API'], featured: true, commits: 14,
    desc: 'A responsive React + Vite storefront. Products load from the DummyJSON API, and the whole buying journey is wired up on the client.',
    highlights: ['Product browsing and detail pages', 'Search, persistent cart and wishlist', 'Demo checkout that stores orders in local storage', 'Accounts kept in browser storage (demo only, not for production)'],
    learned: 'State management, working with a real REST API, and designing a flow people can actually finish.',
    repo: 'https://github.com/Tawhid-01/Ecommerce-Site', live: 'https://ecommerce-site-eight-azure.vercel.app',
  },
  {
    n: '02', slug: 'dashboard', title: 'Dashboard', tagline: 'My first project split into a real frontend and backend.',
    category: 'Full-stack', thumb: 'dashboard', stack: ['JavaScript', 'Frontend', 'Backend', 'Vercel', 'Render'], featured: true, commits: 21,
    desc: 'A dashboard project organised as separate frontend/ and backend/ folders, deployed publicly with a Render configuration for the API.',
    highlights: ['Separate frontend and backend codebases', 'Deployed live on Vercel', 'render.yaml for hosting the backend', 'The most active repository I have so far (21 commits)'],
    learned: 'How a client and a server talk to each other, and what it takes to ship both.',
    repo: 'https://github.com/Tawhid-01/Dashboard', live: 'https://dashboard-iota-beryl-40.vercel.app',
  },
  {
    n: '03', slug: '3d-portfolio', title: '3D Portfolio', tagline: 'A portfolio that is an experience, not a page.',
    category: 'Creative', thumb: 'three', stack: ['React', 'Vite', 'Three.js', 'JavaScript'], featured: true,
    desc: 'A creative portfolio experiment built around an interactive 3D scene, linked from my GitHub profile.',
    highlights: ['Interactive 3D experience in the browser', 'Built with React and Vite', 'Deployed live on Vercel'],
    learned: 'Thinking in 3D space, and keeping something heavy smooth and usable.',
    repo: 'https://github.com/Tawhid-01/3D-Portfolio', live: 'https://3-d-portfolio-eight-eta.vercel.app/',
  },
  {
    n: '04', slug: 'django-book-system', title: 'Book Sell Management', tagline: 'Django app for selling and managing books.',
    category: 'Django', thumb: 'books', stack: ['Python', 'Django'], featured: false,
    desc: 'A book selling and management system built as a Django project, where I practised models, views and templates.',
    highlights: ['Python + Django project structure', 'Book selling and management focus'],
    learned: 'Server-side thinking: models, routing and templates.',
    repo: 'https://github.com/Tawhid-01/Django--Book-Sell-Management-System-',
  },
  {
    n: '05', slug: 'calorie-counter', title: 'Calorie Counter', tagline: 'Daily nutrition tracking with Django.',
    category: 'Django', thumb: 'calories', stack: ['Python', 'Django'], featured: false,
    desc: 'A calorie-counter application built in Django around a practical, everyday idea: tracking what you eat.',
    highlights: ['Python + Django project', 'Data-entry workflow for daily intake'],
    learned: 'Turning an everyday need into forms, data and a clear screen.',
    repo: 'https://github.com/Tawhid-01/Django--Calory-Counter-',
  },
  {
    n: '06', slug: 'bootstrap-portfolio', title: 'Bootstrap Portfolio', tagline: 'My first portfolio, in plain HTML and Bootstrap.',
    category: 'Frontend', thumb: 'portfolio', stack: ['HTML', 'CSS', 'Bootstrap'], featured: false,
    desc: 'An early portfolio site built with HTML and Bootstrap, where I learned layout, responsiveness and structure.',
    highlights: ['HTML + Bootstrap layout', 'Responsive page structure'],
    learned: 'The fundamentals every later project stands on.',
    repo: 'https://github.com/Tawhid-01/Bootstrap-portfolio',
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
