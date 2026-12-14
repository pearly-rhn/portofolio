export const PROFILE = {
  nickname: 'Shafa',
  brandMark: 'Shafa Dhiya Raihanah',
  fullName: 'Shafa Dhiya Raihanah',
  roleTitle: 'Aspiring Front-End Web Developer | UI/UX Enthusiast | Data Analyst Enthusiast',
  location: 'Bekasi, West Java, Indonesia',
  tagline:
    'Informatics Engineering undergraduate at Universitas Esa Unggul crafting warm, thoughtful web interfaces while connecting with communities through public speaking and leadership.',
  bioParagraphs: [
    'I am an Informatics Engineering student with a deep curiosity for digital product design, UI/UX craft, and front-end web development. Through four academic web builds and hands-on prototyping in Figma, I focus on turning everyday ideas into interfaces that feel clear, responsive, and welcoming.',
    'Outside the code editor, my roles as a Google Student Ambassador, Campus Ambassador, and weekly radio announcer have shaped how I listen, present, and collaborate with diverse audiences.',
  ],
  education: {
    university: 'Universitas Esa Unggul',
    major: "Bachelor's Degree in Informatics Engineering",
    period: '2024 - Present',
    gpa: '3.86 / 4.00',
  },
  social: {
    instagram: 'https://www.instagram.com/shfa.rhn?gwpx=MXZzZGswMGxkYnFoaQ==',
    instagramHandle: '@shfa.rhn',
    linkedin:
      'https://www.linkedin.com/in/shafa-raihana-1471762b1?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    linkedinLabel: 'Shafa Raihana',
    email: 'shafaraihana276@gmail.com',
    github: 'https://github.com/pearly-rhn',
    githubHandle: 'github.com/pearly-rhn',
  },
  heroPhoto: '/images/hero.jpeg',
  lanyardPhoto: '/images/GSA.jpeg',
  beyondPhoto: '/images/shafa icon.png',
  noteBackdrop: '/images/prp 1.jpg',
  bgMain: '/images/ref bg utama.jpg',
  stickers: {
    archiveClip: '/images/1092967403349805424.png',
    pinkEmail: '/images/pink email.png',
    pinkPhone: '/images/552957660537302611.png',
    starWand: '/images/1085226841493306983.png',
  },
}

export const PROJECTS = [
  {
    id: 'crocs-store',
    title: 'SwanVacation: E-Commerce Mobile App (Crocs & Jibbitz Store)',
    codeName: 'swanvacation',
    categoryLabel: 'Mobile App',
    categories: ['mobile', 'uiux'],
    role: 'Project Manager & Full-Stack/UI Developer',
    summary:
      'SwanVacation is a mobile e-commerce application for a Crocs & Jibbitz store, developed by a 4-person team for a Mobile Programming course project. Built using Flutter and Dart in Android Studio with Firebase as the database, it features catalog filters, a simulated QRIS checkout flow, and camera-assisted product discovery.',
    highlights: [
      'Collaborated in a 4-person team to deliver a Mobile Programming course project using Flutter, Dart, Android Studio, and Firebase',
      'Designed clean product browsing flows with category and color filters',
      'Built a simulated QRIS payment experience tailored for local retail transactions',
      'Prototyped camera-based item search to help shoppers find matching Jibbitz faster',
    ],
    stack: ['Flutter', 'Dart', 'Android Studio', 'Firebase', 'Figma', 'GitHub'],
    previewImage: '/images/swan.png',
    previewPosition: 'object-left-top',
    placeholderLabel: 'SwanVacation App Preview',
    githubUrl: 'https://github.com/pearly-rhn/swanvacation-mobileapp',
  },
  {
    id: 'schedule-planner',
    title: 'Schedule Planner',
    codeName: 'schedule-planner',
    categoryLabel: 'Web Development',
    categories: ['web'],
    role: 'Front-End Developer',
    summary:
      'Schedule Planner is a web application developed by a 3-person team for a Programming Languages course project, where I served as the Front-End Developer. Designed to help users, especially students, organize their schedules with ease, it features schedule editing and a countdown reminder displaying how many days remain until upcoming events.',
    highlights: [
      'Collaborated in a 3-person team for a Programming Languages course project powered by Python, HTML, and CSS',
      'Designed and built a clear, student-friendly interface for creating and editing daily schedules',
      'Added a day-countdown reminder so upcoming agendas and deadlines stay easy to track',
    ],
    stack: ['Python', 'HTML', 'CSS'],
    previewImage: '/images/SP.png',
    previewPosition: 'object-center',
    placeholderLabel: 'Schedule Planner Preview',
    githubUrl: 'https://github.com/pearly-rhn/schedule_planner_basprog',
  },
  {
    id: 'berry-photo',
    title: 'Berry Photo: Online Photobooth Website',
    codeName: 'berry-photo',
    categoryLabel: 'Web Development',
    categories: ['web'],
    role: 'Full-Stack Web Developer',
    summary:
      'Berry Photo is an online photobooth website built by a 3-person team for a Web Programming course project, allowing users to capture photo strips anytime and anywhere. Developed using Laravel and MySQL, with UI/UX designed in Figma.',
    highlights: [
      'Collaborated in a 3-person team to build a browser-based photobooth accessible anytime and anywhere',
      'Designed the interface layout and user experience in Figma before development',
      'Implemented the backend and application flow with Laravel connected to a MySQL database',
    ],
    stack: ['Laravel', 'Figma', 'MySQL'],
    previewImage: '/images/berry.png',
    previewPosition: 'object-center',
    placeholderLabel: 'Berry Photo Website Preview',
    githubUrl: null,
    liveUrl: 'https://photoberry.freehosting.dev/?i=1',
  },
]

export const SKILL_GROUPS = [
  {
    id: 'frontend-web',
    label: 'Front-End Web Development',
    tag: 'Core Focus',
    items: [
      { name: 'HTML5', level: 'Intermediate' },
      { name: 'CSS3', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Basic' },
      { name: 'React.js', level: 'Basic' },
      { name: 'Tailwind CSS', level: 'Basic' },
    ],
  },
  {
    id: 'uiux-tools',
    label: 'UI/UX Design & Productivity',
    tag: 'Design & Soft Skills',
    items: [
      { name: 'Figma', level: 'Intermediate' },
      { name: 'Microsoft Office & Excel', level: 'Intermediate' },
      { name: 'English', level: 'Intermediate' },
    ],
  },
  {
    id: 'backend-mobile',
    label: 'Back-End, Databases & Mobile',
    tag: 'Engineering',
    items: [
      { name: 'PHP & Laravel', level: 'Basic' },
      { name: 'MySQL & PostgreSQL', level: 'Basic' },
      { name: 'Flutter & Dart', level: 'Basic' },
      { name: 'Python', level: 'Basic' },
      { name: 'C++', level: 'Basic' },
    ],
  },
]

export const ACADEMIC_HIGHLIGHTS = [
  'Selected as Campus Ambassador of Universitas Esa Unggul (2025)',
  'Appointed as Google Student Ambassador Indonesia (2026)',
  'Speaker at Coding Class, introducing programming fundamentals to beginners (2025)',
  'Awarded 3rd Place in the National Voice Over Competition at ERAFM UNJ (2024)',
]

export const BEYOND_CODE_ITEMS = [
  {
    id: 'gsa',
    period: '04/2026 - Present',
    roleType: 'Tech Ecosystem',
    title: 'Google Student Ambassador & Gemini Academy Master Trainer',
    shortDesc:
      'Representing Google student initiatives on campus and organizing hands-on technology education workshops.',
    fullDesc:
      'Representing the Google Student Ambassador program across campus communities at Universitas Esa Unggul, leading Generative AI literacy sessions and connecting students with practical Google learning programs.',
    location: 'Universitas Esa Unggul',
    docCategory: ['leadership', 'speaking'],
    charm: 'ribbon',
    tone: 'sakura',
    photos: [
      {
        id: 'gsa-1',
        src: '/images/GSA.jpeg',
        caption: 'Gemini Academy Workshop Session',
        aspect: 'aspect-[3/2]',
        width: 4608,
        height: 3072,
        pin: 'binder',
      },
      {
        id: 'gsa-2',
        src: '/images/GSA 2.jpeg',
        caption: 'Google Student Ambassador Community',
        aspect: 'aspect-[3/2]',
        width: 5720,
        height: 3813,
        pin: 'paperclip',
      },
    ],
  },
  {
    id: 'duta',
    period: '08/2025 - Present',
    roleType: 'Public Relations',
    title: 'Campus Ambassador, Universitas Esa Unggul',
    shortDesc:
      'Representing the university in public relations, official promotions, and welcoming international guests.',
    fullDesc:
      'Serving as an official Campus Ambassador for Universitas Esa Unggul, supporting university public relations, ceremonial duties, and welcoming visiting international delegates.',
    location: 'Universitas Esa Unggul',
    docCategory: ['leadership'],
    charm: 'stamp',
    tone: 'blush',
    photos: [
      {
        id: 'duta-1',
        src: '/images/Duta 1.jpeg',
        caption: 'Campus Ambassador Duties',
        aspect: 'aspect-[16/9]',
        width: 4032,
        height: 2268,
        pin: 'binder',
      },
      {
        id: 'duta-2',
        src: '/images/Duta 2.jpeg',
        caption: 'Official University Representation',
        aspect: 'aspect-[3/4]',
        width: 3000,
        height: 4000,
        pin: 'tape',
      },
    ],
  },
  {
    id: 'radio',
    period: '09/2024 - Present',
    roleType: 'Broadcasting',
    title: 'Radio Announcer, Spin The Radio FM',
    shortDesc:
      'Hosting weekly live campus broadcasts, writing show scripts, and engaging listeners on air.',
    fullDesc:
      'Hosting weekly live programs at Spin The Radio FM, crafting engaging segment concepts and broadcast scripts, and collaborating with the studio team to deliver lively campus radio shows.',
    location: 'Spin The Radio FM',
    docCategory: ['broadcast', 'leadership'],
    charm: 'cassette',
    tone: 'cream',
    photos: [
      {
        id: 'radio-1',
        src: '/images/announcer 1.jpeg',
        caption: 'Live Broadcast at Spin The Radio FM',
        aspect: 'aspect-[16/9]',
        width: 4032,
        height: 2268,
        pin: 'pushpin',
      },
      {
        id: 'radio-2',
        src: '/images/announcer 2.jpeg',
        caption: 'Behind the Mic in the Studio',
        aspect: 'aspect-[3/4]',
        width: 3024,
        height: 4032,
        pin: 'binder',
      },
    ],
  },
  {
    id: 'google-im3',
    period: '2026',
    roleType: 'Guest Speaker',
    title: 'Speaker at Google x IM3 Collaboration',
    shortDesc:
      'Shared practical AI productivity workflows and study tools during the Google x IM3 campus event.',
    fullDesc:
      'Delivered an interactive sharing session during the Google x IM3 campus collaboration, introducing students to practical AI tools and smart digital workflows.',
    location: 'Google x IM3 Campus Event',
    docCategory: ['speaking'],
    charm: 'mic',
    tone: 'sakura',
    photos: [
      {
        id: 'gim3-1',
        src: '/images/im3 x google 1.jpeg',
        caption: 'Sharing Digital Productivity Insights',
        aspect: 'aspect-[3/2]',
        width: 6048,
        height: 4024,
        pin: 'tape',
      },
      {
        id: 'gim3-2',
        src: '/images/im3 x google 2.jpeg',
        caption: 'Google x IM3 Collaboration Moment',
        aspect: 'aspect-[3/2]',
        width: 4608,
        height: 3066,
        pin: 'pushpin',
      },
    ],
  },
  {
    id: 'coding-class',
    period: '2025',
    roleType: 'Programming Mentor & MC',
    title: 'Speaker at Coding Class',
    shortDesc:
      'Introduced programming fundamentals to beginners and hosted engaging coding class sessions.',
    fullDesc:
      'Guided beginner learners through core programming logic and syntax step by step at Coding Class, while also hosting event segments as Master of Ceremonies to keep the room energized.',
    location: 'Coding Class Community',
    docCategory: ['speaking'],
    charm: 'notebook',
    tone: 'blush',
    photos: [
      {
        id: 'cc-1',
        src: '/images/coding class 1.jpeg',
        caption: 'Guiding Beginner Coding Session',
        aspect: 'aspect-[3/2]',
        width: 3456,
        height: 2304,
        pin: 'pushpin',
      },
      {
        id: 'cc-2',
        src: '/images/coding class 2.jpeg',
        caption: 'Interactive Q&A with Participants',
        aspect: 'aspect-[16/9]',
        width: 3456,
        height: 1944,
        pin: 'paperclip',
      },
      {
        id: 'cc-3',
        src: '/images/MC.jpeg',
        caption: 'Hosting & MC Moment on Stage',
        aspect: 'aspect-[16/9]',
        width: 3456,
        height: 1944,
        pin: 'binder',
      },
    ],
  },
]

export const CERTIFICATES = [
  {
    id: 'cert-coursera-web',
    title: 'Web Development Certification (HTML, CSS, JavaScript)',
    issuer: 'Coursera',
    year: '2026',
    category: 'tech',
    categoryLabel: 'Tech & Coding',
    summary:
      'Completed foundational front-end web development training covering semantic HTML structure, responsive CSS styling, and interactive JavaScript.',
    previewImage: '/images/Coursera.png',
    pdfUrl: '/images/sertif coursera.pdf',
  },
  {
    id: 'cert-dicoding-ai',
    title: 'Basics of Artificial Intelligence Certification',
    issuer: 'Dicoding Academy',
    year: '2026',
    category: 'tech',
    categoryLabel: 'Tech & Coding',
    summary:
      'Covered core Artificial Intelligence principles, data preparation, Machine Learning, Deep Learning concepts, and real-world digital applications.',
    previewImage: '/images/dicoding.png',
    pdfUrl: '/images/sertif dicoding.pdf',
  },
  {
    id: 'cert-gsa',
    title: 'Google Student Ambassador',
    issuer: 'Google Indonesia',
    year: '2026',
    category: 'leadership',
    categoryLabel: 'Leadership & Speaking',
    summary:
      'Official appointment recognizing leadership in campus technology education initiatives and representing Google student programs.',
    previewImage: '/images/GSA.png',
    pdfUrl: '/images/Google Student Ambassador.pdf',
  },
  {
    id: 'cert-announcer',
    title: 'Announcer at Spin The Radio FM',
    issuer: 'Spin The Radio FM',
    year: '2024 - Present',
    category: 'leadership',
    categoryLabel: 'Leadership & Speaking',
    summary:
      'Recognized for hosting weekly live campus radio programs, preparing broadcast scripts, and building warm audience engagement.',
    previewImage: '/images/Announcer.png',
    pdfUrl: '/images/Announcer.pdf',
  },
  {
    id: 'cert-coding-class',
    title: 'Speaker & Programming Mentor, Coding Class',
    issuer: 'Coding Class',
    year: '2025',
    category: 'leadership',
    categoryLabel: 'Leadership & Speaking',
    summary:
      'Awarded for delivering introductory programming sessions and mentoring beginners through friendly, structured coding exercises.',
    previewImage: '/images/coding class.png',
    pdfUrl: '/images/Coding Class.pdf',
  },
  {
    id: 'cert-vo-erafm',
    title: '3rd Place, National Voice Over Competition',
    issuer: 'ERAFM Universitas Negeri Jakarta',
    year: '2024',
    category: 'award',
    categoryLabel: 'Competition & Award',
    summary:
      'Earned 3rd Place in the National Voice Over Competition hosted by ERAFM UNJ for expressive vocal pacing and clear storytelling.',
    previewImage: '/images/VO.png',
    pdfUrl: '/images/juara Voice Over UNJ.pdf',
  },
  {
    id: 'cert-duta',
    title: 'Campus Ambassador, Universitas Esa Unggul',
    issuer: 'Universitas Esa Unggul',
    year: '2025 - Present',
    category: 'leadership',
    categoryLabel: 'Leadership & Speaking',
    summary:
      'Official recognition as Campus Ambassador representing Universitas Esa Unggul in public relations, campus promotions, and international guest hosting.',
    previewImage: '/images/dutaa.png',
    pdfUrl: '/images/Duta.pdf',
  },
]
