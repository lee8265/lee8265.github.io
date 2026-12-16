// ─── All portfolio content lives here so it's easy to edit ────────────────

export const profile = {
  name: 'Siphelele Khumalo',
  firstName: 'Siphelele',
  role: 'Full-Stack Developer',
  badge: 'Software Developer Intern (WIL) at ICEP · Open to opportunities',
  location: 'Witbank, Emalahleni, Mpumalanga, South Africa',
  email: 'khumalosiphelele79@gmail.com',
  phone: '078 958 1269',
  phoneHref: 'tel:+27789581269',
  linkedin: 'https://linkedin.com/in/siphelele-khumalo-b640262b9',
  github: 'https://github.com/lee8265',
  cv: './Siphelele-Khumalo-CV.pdf',
  intro:
    'I build web back-ends that hold up — and full products on the side. Currently finishing my Work Integrated Learning at ICEP, shipping Node.js + MySQL services on Microsoft Azure, and building Unistay when the clock allows.',
}

export const terminalLines = [
  { cmd: 'whoami', out: 'siphelele — full-stack developer' },
  { cmd: 'stack', out: 'react · node.js · java · sql · azure' },
  { cmd: 'status', out: 'WIL intern @ ICEP — open to opportunities' },
]

export const about = {
  paragraphs: [
    'I am a full-stack developer intern completing Work Integrated Learning (WIL) at ICEP, having finished all modules of a Diploma in Computer Science at Tshwane University of Technology.',
    'Day to day I develop the back end of web and mobile applications with Node.js and MySQL, deployed on Microsoft Azure — including multi-stage approval workflows, venue clash prevention, QR-code check-in and automated email/SMS notifications for the TUT Event and Venue Management System ("Smart Events").',
    'Before that, my academic projects took me through Java, Spring Boot, JSP, Servlets, JPA and PostgreSQL with complete CRUD functionality end to end. I care about backend development, database design, clean requirements analysis and shipping things that actually work.',
  ],
  facts: [
    { k: 'Location', v: 'Emalahleni, Mpumalanga, ZA' },
    { k: 'Education', v: 'Diploma in Computer Science, TUT' },
    { k: 'Currently', v: 'WIL Software Developer @ ICEP' },
    { k: 'Languages', v: 'English (fluent), isiZulu (native)' },
  ],
  stats: [
    { n: '3+', l: 'Projects shipped' },
    { n: '13', l: 'Entities modelled (ERD)' },
    { n: '5', l: 'User roles supported' },
  ],
  fun: 'Off the screen: competitive 8-ball pool player 🎱 — discipline, focus and a good break shot.',
}

export const skillGroups = [
  {
    title: 'Languages',
    icon: '⌘',
    items: ['Java', 'JavaScript', 'SQL', 'HTML5', 'CSS3', 'Python (basic)'],
  },
  {
    title: 'Frameworks & Tech',
    icon: '⚙',
    items: ['React', 'Node.js', 'Spring Boot', 'JSP', 'Servlets', 'JPA / JPQL', 'REST APIs'],
  },
  {
    title: 'Databases',
    icon: '🗄',
    items: ['MySQL', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'Tools & Cloud',
    icon: '🛠',
    items: ['Git', 'GitHub', 'Microsoft Azure', 'IntelliJ IDEA', 'NetBeans', 'Apache Tomcat', 'GlassFish', 'Linux'],
  },
  {
    title: 'Concepts',
    icon: '◈',
    items: ['OOP', 'CRUD Development', 'Database Design', 'SDLC', 'Requirements Analysis', 'UML / ERD', 'Software Testing', 'Debugging', 'Version Control'],
  },
]

export const featuredProject = {
  title: 'Unistay',
  tagline: 'Student accommodation, sorted.',
  status: 'In development',
  description:
    'A student accommodation finder and booking platform that helps students search, compare and book places to stay near campus — replacing endless WhatsApp groups, paper contracts and “is this place still available?” with one clean digital flow.',
  features: [
    'Smart search & filters — price, distance, amenities, availability',
    'Verified listings with photos, reviews and map views',
    'Booking & inquiry flow with live availability checks',
    'Landlord dashboard for managing listings and requests',
  ],
  tech: ['React', 'Node.js', 'PostgreSQL', 'REST APIs'],
}

export const projects = [
  {
    title: 'Smart Events — Event & Venue Management',
    subtitle: 'Back-end developer (WIL) · ICEP',
    description:
      'A centralised platform that replaces TUT’s manual, paper-based event and venue booking with a digital workflow — submission, multi-stage approval, clash-free venue booking, QR-code check-in and automated notifications.',
    highlights: [
      'Multi-stage approval workflow (Organiser → HOD → Admin → final HOD) with auto-forwarding and recorded rejections',
      'Venue clash prevention: capacity + availability checks that block overlapping confirmed bookings',
      'QR-code check-in that validates registration and prevents duplicate attendance',
      'Email & SMS notifications for approvals, rejections, updates and cancellations',
      'Requirements analysis, UML diagrams and a 13-entity ERD for the MySQL database',
    ],
    tech: ['Node.js', 'MySQL', 'React', 'Microsoft Azure'],
  },
  {
    title: 'Online Kota Ordering & Queue Management',
    subtitle: 'System Tester · Internet Programming, TUT',
    description:
      'A full-stack web app that replaces manual food queues in student residences with digital ordering and a live queue management process.',
    highlights: [
      'Designed and executed test cases, documented defects, worked with the team to resolve them',
      'Collaborative Git/GitHub workflow in a team environment',
    ],
    tech: ['React', 'Spring Boot', 'Java', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'Connect Hub System',
    subtitle: 'Full-stack developer · Team project, TUT',
    description:
      'A web platform that connects small business owners and service providers with customers — supporting youth entrepreneurship in South Africa.',
    highlights: [
      'Full CRUD for listings and user requests, front to back',
      'User registration, search features and database structure design',
    ],
    tech: ['JSP', 'Servlets', 'JPA', 'MySQL', 'GlassFish'],
  },
]

export const timeline = [
  {
    type: 'work',
    period: 'Aug 2026 — Present',
    title: 'Software Developer Intern (WIL)',
    org: 'ICEP',
    points: [
      'Develop the back end for web and mobile applications (TUT Smart Events) using Node.js and MySQL, deployed on Microsoft Azure.',
      'Built approval workflows, venue clash prevention, QR-code check-in and automated email/SMS notifications.',
      'Contributed to requirements analysis, system design, UML modelling and the MySQL ERD; presented documentation to stakeholders.',
    ],
  },
  {
    type: 'education',
    period: 'Completed — WIL in progress',
    title: 'Diploma in Computer Science',
    org: 'Tshwane University of Technology (TUT)',
    points: [
      'All modules completed: OOP, Advanced OOP, Internet Programming, Database Programming, Software Engineering, Operating Systems, Information Security, Distributed Systems, Mobile Computing, Web Server Management.',
    ],
  },
]
