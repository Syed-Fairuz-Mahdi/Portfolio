// ALL site content lives here. Edit this file, then commit and push to redeploy.
// Leave `email`, `linkedin` or `cvUrl` as '' to hide that link automatically.
export const profile = {
  name: 'Syed Fairuz Mahdi',
  monogram: 'SF',
  title: 'Nuclear Engineering Student · Software Developer',
  tagline: 'Exploring the intersection of nuclear technology, computational science and software engineering.',
  affiliation: 'Military Institute of Science and Technology (MIST), Bangladesh',
  focus: ['Vue.js', 'Python', 'OpenMC', 'Supabase', 'OpenCV', 'Scientific Computing'],
  github: 'https://github.com/Syed-Fairuz-Mahdi',
  email: '', // e.g. 'name@example.com'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  cvUrl: '', // e.g. '/cv.pdf' after placing the file in /public
}

export const about = [
  "I'm an undergraduate Nuclear Engineering student at the Military Institute of Science and Technology (MIST) in Bangladesh, where I began my studies in 2024.",
  'My interests sit where engineering meets software. On one side I am drawn to computational nuclear engineering: reactor simulation, nuclear materials and radiation mapping. On the other I enjoy building practical web applications and using Python for image processing and data visualization.',
  'I am still learning, and I use projects to practise. My long-term goal is to combine engineering knowledge with software and computational tools to help solve real engineering problems, such as technology-assisted nuclear safety.',
]

export const projects = [
  {
    title: 'VueShop: Full-Stack E-commerce Application',
    summary:
      'A personal e-commerce application with a customer storefront and a separate administration interface, backed by Supabase.',
    details: [
      'Customer app: product browsing, cart, wishlist, checkout, order history, profiles, reviews and account authentication.',
      'Admin app: dashboard plus management of products, categories, orders, customers, reviews, team members, store settings and homepage design.',
      'Database migrations with Row Level Security policies, and Supabase Edge Functions for order creation and admin invitations.',
      'Payment processing through SSLCOMMERZ is planned and not yet complete.',
    ],
    tech: ['Vue 3', 'Tailwind CSS', 'Pinia', 'Vue Router', 'Supabase', 'PostgreSQL', 'Supabase Auth', 'Supabase Storage', 'Edge Functions'],
    contribution: 'Personal project that I am designing and developing myself.',
    status: 'In development',
    github: 'https://github.com/Syed-Fairuz-Mahdi/vue-shop-supabase',
    demo: '',
  },
  {
    title: 'Autonomous Drone-Based Nuclear Facility Inspection and Digital Twin',
    summary:
      'An ongoing university group project exploring how an autonomous drone could inspect a nuclear facility and feed a 3D digital twin.',
    details: [
      'Planned system: autonomous drone operation, 3D facility mapping, radiation mapping, thermal mapping and AI-assisted crack detection.',
      'Planned outputs: data fusion into a 3D digital twin, with automated inspection reporting and risk assessment.',
      'The project is under development; the items above describe the planned scope, not finished features.',
    ],
    tech: ['Drone sensing', '3D mapping', 'Radiation mapping', 'Thermal imaging', 'Data fusion', 'Python'],
    contribution: 'Group project. My main responsibility is sensing, mapping and data processing.',
    status: 'In development (group project)',
    github: '',
    demo: '',
  },
  {
    title: 'OpenMC Reactor Modelling and Simulation',
    summary:
      'An educational computational nuclear engineering project practising reactor modelling and neutron transport simulation with OpenMC.',
    details: [
      'Pin-cell models and a 17×17 fuel assembly geometry.',
      'Mesh-based modelling with neutron flux and other tally calculations, plus tally visualization and plotting.',
      'Pandas-based analysis and criticality searches over parameters such as boron concentration and fuel enrichment.',
      'Modelling and simulation practice, not a published research project.',
    ],
    tech: ['OpenMC', 'Python', 'Pandas', 'NumPy'],
    contribution: 'Individual learning project: built the models, ran the simulations and analysed the results.',
    status: 'Learning project',
    github: '',
    demo: '',
  },
  {
    title: 'Thermal Image Processing and Hotspot Detection',
    summary:
      'A Python image processing prototype that finds temperature hotspots in thermal images.',
    details: [
      'Generates synthetic temperature maps and renders thermal images containing hotspots.',
      'Uses OpenCV to process the images, detect contours and draw bounding boxes around detected regions.',
    ],
    tech: ['Python', 'OpenCV', 'NumPy'],
    contribution: 'Individual learning exercise: wrote the full pipeline.',
    status: 'Prototype',
    github: '',
    demo: '',
  },
]

// tier: 'hands-on' = used in my projects, 'foundational' = solid grounding, 'learning' = currently developing
export const skillGroups = [
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML', tier: 'hands-on' },
      { name: 'CSS', tier: 'hands-on' },
      { name: 'JavaScript', tier: 'hands-on' },
      { name: 'Vue.js 3', tier: 'hands-on' },
      { name: 'Tailwind CSS', tier: 'hands-on' },
      { name: 'Pinia', tier: 'hands-on' },
      { name: 'Vue Router', tier: 'hands-on' },
      { name: 'Supabase', tier: 'hands-on' },
      { name: 'Supabase Edge Functions', tier: 'learning' },
    ],
  },
  {
    title: 'Programming & Scientific Computing',
    skills: [
      { name: 'Python', tier: 'hands-on' },
      { name: 'NumPy', tier: 'hands-on' },
      { name: 'OpenCV', tier: 'hands-on' },
      { name: 'Data processing & visualization', tier: 'hands-on' },
    ],
  },
  {
    title: 'Nuclear Engineering & Simulation',
    skills: [
      { name: 'OpenMC', tier: 'hands-on' },
      { name: 'Reactor modelling & simulation', tier: 'foundational' },
      { name: 'Nuclear engineering fundamentals', tier: 'foundational' },
    ],
  },
  {
    title: 'Other',
    skills: [
      { name: 'SolidWorks (basic)', tier: 'foundational' },
      { name: 'MS Office', tier: 'hands-on' },
      { name: 'Communication & teamwork', tier: 'hands-on' },
    ],
  },
]

export const tiers = {
  'hands-on': { label: 'Hands-on', dot: 'bg-accent' },
  foundational: { label: 'Foundational', dot: 'bg-sky-400' },
  learning: { label: 'Learning', dot: 'bg-amber-400' },
}

export const activities = [
  { org: 'MIST Innovation Club', role: 'App & Web Development' },
  { org: 'IEEE', role: 'Webmaster' },
  { org: 'MIST Photographic Club', role: 'Web Development' },
]

export const education = [
  { school: 'Military Institute of Science and Technology (MIST)', program: 'Undergraduate, Nuclear Engineering', years: '2024 – Present' },
  { school: 'Dhaka College', program: 'Higher Secondary Certificate (HSC)', years: '2023' },
]

export const research = [
  'Computational nuclear engineering',
  'Reactor simulation',
  'Digital twins',
  'Radiation mapping',
  'Scientific computing',
]
