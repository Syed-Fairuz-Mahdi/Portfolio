// ALL site content lives here. Edit this file, commit and push to redeploy.
// Leave `email`, `linkedin` or `cvUrl` as '' to hide that link automatically.
export const profile = {
  name: 'Syed Fairuz Mahdi',
  monogram: 'SF',
  title: 'Nuclear Engineering Student · Web Developer',
  tagline: "I'm a Nuclear Engineering student at MIST who builds web applications and explores computational tools for engineering problems.",
  affiliation: 'MIST · Nuclear Engineering · since 2024',
  photo: '/photo.jpg', // put your picture at public/photo.jpg (square or portrait, 800px+)
  focus: ['Vue.js', 'Python', 'OpenMC', 'Supabase', 'OpenCV', 'Scientific Computing'],
  now: [
    'Building VueShop, a full-stack e-commerce application',
    'Working on sensing, mapping and data processing for a drone-based nuclear facility inspection project',
    'Practising reactor modelling and criticality searches with OpenMC',
  ],
  github: 'https://github.com/Syed-Fairuz-Mahdi',
  email: 'fairuzmahdi44@gmail.com',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  cvUrl: '', // e.g. '/cv.pdf' after placing the file in /public
}

export const about = [
  "I'm an undergraduate Nuclear Engineering student at the Military Institute of Science and Technology (MIST), Bangladesh. Alongside my academic studies, I enjoy building web applications and exploring how programming can be applied to engineering problems.",
  'My technical interests include reactor modelling with OpenMC, scientific computing, image processing and data visualization. I also work on software development projects, including a full-stack e-commerce application and an ongoing group project focused on drone-assisted nuclear facility inspection.',
  "I'm still developing my skills, and I see each project as an opportunity to turn what I learn into practical work. My long-term interest lies in combining nuclear engineering knowledge with computational and software technologies.",
]

export const projects = [
  {
    visual: 'shop',
    title: 'VueShop',
    subtitle: 'Full-stack e-commerce application',
    summary: 'A personal e-commerce application with a customer storefront and a separate administration interface, backed by Supabase.',
    done: [
      'Customer app: product browsing, cart, wishlist, checkout, order history, profiles, reviews and authentication',
      'Admin app: dashboard and management of products, categories, orders, customers, reviews, team members, store settings and homepage design',
      'Database migrations with Row Level Security, plus Edge Functions for order creation and admin invitations',
    ],
    planned: ['Payment processing through SSLCOMMERZ', 'Further integrations'],
    tech: ['Vue 3', 'Tailwind CSS', 'Pinia', 'Vue Router', 'Supabase', 'PostgreSQL', 'Auth', 'Storage', 'Edge Functions'],
    contribution: 'Personal project that I am designing and developing myself.',
    status: 'In development',
    github: 'https://github.com/Syed-Fairuz-Mahdi/vue-shop-supabase',
    demo: '',
  },
  {
    visual: 'openmc',
    title: 'OpenMC Reactor Modelling',
    subtitle: 'Computational nuclear engineering practice',
    summary: 'An educational project practising reactor modelling and neutron transport simulation with OpenMC. Modelling and simulation practice, not published research.',
    done: [
      'Pin-cell models and a 17×17 fuel assembly geometry',
      'Mesh-based modelling with neutron flux and other tally calculations',
      'Tally visualization and plotting, with Pandas-based data analysis',
      'Criticality searches over parameters such as boron concentration and fuel enrichment',
    ],
    planned: [],
    tech: ['OpenMC', 'Python', 'Pandas', 'NumPy'],
    contribution: 'Individual learning project: built the models, ran the simulations and analysed the results.',
    status: 'Learning project',
    github: '',
    demo: '',
  },
  {
    visual: 'drone',
    title: 'Drone-Based Nuclear Facility Inspection',
    subtitle: 'Autonomous inspection and digital twin',
    summary: 'An ongoing university group project exploring how an autonomous drone could inspect a nuclear facility and feed a 3D digital twin.',
    done: ['My area: sensing, mapping and data processing'],
    planned: [
      'Autonomous drone operation',
      '3D mapping, radiation mapping and thermal mapping of a facility',
      'AI-assisted crack detection',
      'Data fusion into a 3D digital twin',
      'Automated inspection reporting and risk assessment',
    ],
    tech: ['Drone sensing', '3D mapping', 'Radiation mapping', 'Thermal imaging', 'Data fusion', 'Python'],
    contribution: 'Group project. My main responsibility is sensing, mapping and data processing.',
    status: 'In development · group project',
    github: '',
    demo: '',
  },
  {
    visual: 'thermal',
    title: 'Thermal Hotspot Detection',
    subtitle: 'Image processing prototype',
    summary: 'A Python image processing prototype that finds temperature hotspots in thermal images.',
    done: [
      'Generates synthetic temperature maps and renders thermal images with hotspots',
      'Processes the images with OpenCV, detects contours and draws bounding boxes around detected regions',
    ],
    planned: [],
    tech: ['Python', 'OpenCV', 'NumPy'],
    contribution: 'Individual learning exercise: wrote the full pipeline.',
    status: 'Prototype',
    github: '',
    demo: '',
  },
]

// tier: 'hands-on' = used in my projects, 'foundational' = solid grounding, 'learning' = currently developing
export const tiers = [
  { key: 'hands-on', label: 'Used in my projects', note: 'Tools I have built things with' },
  { key: 'foundational', label: 'Academic Foundations', note: 'Core concepts from my coursework, developed through practice.' },
  { key: 'learning', label: 'Currently learning', note: 'On my workbench right now' },
]
export const skills = [
  ['Web', 'HTML', 'hands-on'], ['Web', 'CSS', 'hands-on'], ['Web', 'JavaScript', 'hands-on'], ['Web', 'Vue.js 3', 'hands-on'],
  ['Web', 'Tailwind CSS', 'hands-on'], ['Web', 'Pinia', 'hands-on'], ['Web', 'Vue Router', 'hands-on'], ['Web', 'Supabase', 'hands-on'],
  ['Computing', 'Python', 'hands-on'], ['Computing', 'NumPy', 'hands-on'], ['Computing', 'OpenCV', 'hands-on'],
  ['Computing', 'Data processing & visualization', 'hands-on'], ['Nuclear', 'OpenMC', 'hands-on'], ['Other', 'MS Office', 'hands-on'],
  ['Other', 'Communication & teamwork', 'hands-on'],
  ['Nuclear', 'Reactor modelling & simulation', 'foundational'], ['Nuclear', 'Nuclear engineering fundamentals', 'foundational'],
  ['Other', 'SolidWorks (basic)', 'foundational'],
  ['Web', 'Supabase Edge Functions', 'learning'],
].map(([group, name, tier]) => ({ group, name, tier }))

export const activities = [
  { org: 'MIST Innovation Club', role: 'App & Web Development' },
  { org: 'IEEE MIST Student Branch', role: 'Webmaster' },
  { org: 'MIST Photographic Club', role: 'Web Development' },
]

export const education = [
  { school: 'Military Institute of Science and Technology (MIST)', program: 'Undergraduate, Nuclear Engineering', years: '2024 – Present' },
  { school: 'Dhaka College', program: 'Higher Secondary Certificate (HSC)', years: '2023' },
]

export const research = [
  ['Computational nuclear engineering', 'Using code to model and analyse nuclear systems'],
  ['Reactor simulation', 'Neutron transport, tallies and criticality studies'],
  ['Digital twins', 'Virtual models that support nuclear safety work'],
  ['Radiation mapping', 'Turning sensor readings into spatial pictures'],
  ['Scientific computing', 'Python tooling for engineering data'],
]
