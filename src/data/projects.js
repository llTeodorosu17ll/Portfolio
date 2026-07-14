export const profile = {
  name: 'Fedir Vernyhorov',
  title: 'Applied Informatics Developer',
  subtitle: 'Software development, web/backend, Unity/C# interactive systems and a growing Vision Engineering direction',
  location: 'Nitra, Slovakia',
  email: 'fedir.vernihorov.sup@gmail.com',
  phone: '+421 952 206 531',
  linkedin: 'https://www.linkedin.com/in/fedir-vernyhorov-951601291/',
  github: 'https://github.com/llTeodorosu17ll',
  itch: 'https://llteodorosu17ll.itch.io/',
  education: 'Applied Informatics, Constantine the Philosopher University in Nitra',
  languages: 'Ukrainian native · Slovak B2 · English B1',
  availability: 'Open to developer, QA/technical support, web, Unity and Vision Engineering preparation roles'
}

export const intro = {
  lead: 'I am an Applied Informatics student in Nitra with practical experience in software projects, web/backend development and Unity/C# interactive systems.',
  story: [
    'My path started with small game prototypes and university programming tasks. Over time I moved from simply making playable ideas to understanding how software is structured: data, interfaces, APIs, testing, debugging and project organization.',
    'Unity is still an important part of my experience. It taught me how to build interactive systems, test features, work with visual feedback and solve practical technical problems. I do not want to hide this experience, but I also do not want my portfolio to look like I can only do Unity.',
    'I am now building a broader developer profile. I have projects with Vue, Laravel, SQL, REST APIs, Python and Unity, and I am learning OpenCV and image-processing fundamentals because I am interested in technical software, automation, camera systems and Vision Engineering.'
  ]
}

export const facts = [
  { label: 'Based in', value: 'Nitra, Slovakia' },
  { label: 'Education', value: 'Applied Informatics, UKF Nitra' },
  { label: 'Main stack', value: 'C#, Java, Python, Vue, Laravel, SQL' },
  { label: 'Practical experience', value: 'Unity/C#, UI, VFX, interactive prototypes, testing' },
  { label: 'Current learning', value: 'OpenCV, image processing, industrial software basics' },
  { label: 'Languages', value: 'UA native, SK B2, EN B1' }
]

export const homeHighlights = [
  { value: 'Software', label: 'Backend logic, APIs, databases and structured code' },
  { value: 'Web', label: 'Vue interfaces, routing, forms and responsive pages' },
  { value: 'Unity/C#', label: 'Practical interactive development experience' },
  { value: 'Vision', label: 'Learning OpenCV and image processing' }
]

export const capabilities = [
  {
    title: 'Software and backend logic',
    description: 'I can work with application logic, REST API structure, database models, authentication flows, CRUD features, validation and clear technical notes.',
    points: ['REST APIs', 'SQL databases', 'Laravel/PHP', 'Java/C# basics', 'Auth and roles', 'Debugging']
  },
  {
    title: 'Front-end and web interfaces',
    description: 'I can build Vue interfaces, route pages, structure components, connect data and make simple user flows understandable on desktop and mobile.',
    points: ['Vue 3', 'Vite', 'Routing', 'Reusable components', 'Forms', 'Responsive layout']
  },
  {
    title: 'Interactive systems with Unity',
    description: 'I have practical experience with gameplay logic, UI, animations, VFX, prefabs, scene setup, testing and iteration. This experience helps me understand systems, not only games.',
    points: ['Unity', 'C#', 'UI', 'VFX', 'Prefabs', 'Testing']
  },
  {
    title: 'Vision engineering direction',
    description: 'I am learning Python and OpenCV to understand frame processing, motion detection, camera logic and technical software used in automation and production environments.',
    points: ['Python', 'OpenCV', 'Image processing', 'Camera frames', 'Automation thinking', 'Learning by projects']
  },
  {
    title: 'QA, debugging and documentation',
    description: 'I like practical problem solving: reproducing bugs, checking edge cases, writing clear notes, testing changes and improving features through small iterations.',
    points: ['Bug reproduction', 'Feature testing', 'Git', 'Clear notes', 'Team communication', 'Iteration']
  }
]

export const skills = [
  { group: 'Languages', items: ['C#', 'Java', 'Python', 'JavaScript', 'TypeScript', 'PHP', 'SQL', 'C basics'] },
  { group: 'Web / Backend', items: ['Vue 3', 'Vite', 'Laravel', 'REST API', 'Authentication logic', 'CRUD', 'PostgreSQL / MySQL', 'Routing'] },
  { group: 'Vision / Technical direction', items: ['OpenCV basics', 'Image processing basics', 'Python scripts', 'Frame comparison', 'Motion detection learning', 'Data handling'] },
  { group: 'Unity / Interactive', items: ['Unity 2D/3D', 'C# scripting', 'UI', 'Animator', 'VFX', 'Particle System', 'Prefabs', 'Scene setup', 'Mobile builds'] },
  { group: 'Tools', items: ['Git / GitHub', 'VS Code', 'Visual Studio', 'IntelliJ IDEA', 'Blender basics', 'Photoshop basics', 'Figma basics', 'Docker basics'] },
  { group: 'AI-assisted workflow', items: ['ChatGPT', 'Cursor', 'Claude Code', 'GitHub Copilot', 'Technical research', 'Refactoring ideas', 'Manual verification'] }
]

export const projects = [
  {
    id: 1,
    title: 'Business Incubator Backend',
    category: 'Backend / API',
    year: '2026',
    context: 'University project',
    short: 'REST API backend for a business incubator platform.',
    description: 'A Laravel backend for a business incubator platform. The project included users, roles, teams, applications, invitations, notifications and admin-side management logic.',
    contribution: ['Designed structured API endpoints', 'Worked with database logic and relationships', 'Implemented role-based flows and invitation logic', 'Practiced clean backend organization'],
    tech: ['Laravel', 'PHP', 'SQL', 'REST API', 'Auth'],
    link: null,
    linkStatus: 'No public link',
    linkNote: 'Source available on request',
    featured: true
  },
  {
    id: 2,
    title: 'Kino Stranka',
    category: 'Web / Front-end',
    year: '2025',
    context: 'University project',
    short: 'Vue cinema website with multiple pages and reusable structure.',
    description: 'A Vue 3 cinema website with pages for movies, details, reviews, schedule, profile and general information. The goal was to practice routing, layout, page structure and component-based front-end work.',
    contribution: ['Built multi-page Vue structure', 'Worked with routing and reusable components', 'Created responsive layout', 'Organized front-end project logic'],
    tech: ['Vue 3', 'Vite', 'Pinia', 'Tailwind', 'Routing'],
    link: null,
    linkStatus: 'No public link',
    linkNote: 'Source available on request',
    featured: true
  },
  {
    id: 3,
    title: 'OpenCV Motion Detection',
    category: 'Vision / Learning',
    year: 'In progress',
    context: 'Personal learning project',
    short: 'Python + OpenCV project for motion detection basics.',
    description: 'A learning project focused on reading frames, comparing image differences and detecting movement. I am using it to build a foundation for Vision Engineering and camera-related software roles.',
    contribution: ['Learning camera/frame logic', 'Practicing image-processing fundamentals', 'Working with Python scripts', 'Connecting learning to industrial vision direction'],
    tech: ['Python', 'OpenCV', 'Image Processing', 'Computer Vision'],
    link: null,
    linkStatus: 'In progress',
    linkNote: 'Will be published after cleanup',
    featured: true
  },
  {
    id: 4,
    title: 'Escape Room Game',
    category: 'Interactive / Unity',
    year: '2026',
    context: 'Centurion Developers practical work',
    short: 'Unity/C# escape-room prototype with interactions, UI and visual feedback.',
    description: 'A Unity/C# escape-room style prototype built during practical work at Centurion Developers. I worked with gameplay logic, player interactions, UI, animations, VFX, audio, scene setup, debugging and testing.',
    contribution: ['Implemented interaction systems', 'Worked with UI, animations and VFX', 'Tested and improved gameplay flow', 'Used Git and practical iteration'],
    tech: ['Unity', 'C#', 'UI', 'VFX', 'Gameplay Logic', 'Git'],
    link: 'https://github.com/llTeodorosu17ll',
    linkLabel: 'GitHub profile',
    linkStatus: 'External link',
    featured: true
  },
  {
    id: 5,
    title: 'Scaletronik',
    category: 'Interactive / Game Jam',
    year: '2025',
    context: 'One-day Game Jam',
    short: 'Small Unity prototype built under time pressure.',
    description: 'A Unity prototype built with a small team during a one-day game jam. The project helped me practice quick decisions, scope control, teamwork and delivering a playable result.',
    contribution: ['Built gameplay quickly', 'Collaborated in a small team', 'Balanced scope and time', 'Delivered a playable prototype'],
    tech: ['Unity', 'C#', 'Teamwork', 'Prototype'],
    link: 'https://llteodorosu17ll.itch.io/',
    linkLabel: 'itch.io portfolio',
    linkStatus: 'Playable / external link'
  },
  {
    id: 6,
    title: 'Astro Runner 3D',
    category: 'Interactive / Unity',
    year: 'Personal project',
    context: 'Unity prototype',
    short: '3D runner prototype with random obstacles and score saving.',
    description: 'A 3D runner prototype with random obstacle generation, simple UI, character animation and a score-saving system.',
    contribution: ['Created replayable obstacle generation', 'Built score and UI flow', 'Worked with 3D assets', 'Practiced game-loop logic'],
    tech: ['Unity', 'C#', '3D', 'UI', 'Runner'],
    link: 'https://llteodorosu17ll.itch.io/',
    linkLabel: 'itch.io portfolio',
    linkStatus: 'Playable / external link'
  },
  {
    id: 7,
    title: 'Kitsune no Bōken',
    category: 'Interactive / Mobile',
    year: 'Personal project',
    context: 'Unity mobile prototype',
    short: '2D mobile platformer with touch controls and mobile UI.',
    description: 'A Unity mobile platformer where I worked with touch controls, mobile-friendly UI, save data, enemy behavior and Unity Ads integration.',
    contribution: ['Configured mobile controls', 'Improved UI flow', 'Worked with enemy behavior', 'Practiced mobile build thinking'],
    tech: ['Unity', 'C#', 'Mobile', '2D', 'Ads'],
    link: null,
    linkStatus: 'No public link',
    linkNote: 'Details available on request'
  },
  {
    id: 8,
    title: 'Procedural Animation Study',
    category: 'Technical Study',
    year: '2024',
    context: 'Personal study',
    short: 'Study of procedural movement and animation logic in Unity.',
    description: 'A small technical study focused on procedural spider-leg movement and IK-style animation thinking in Unity.',
    contribution: ['Explored procedural movement', 'Practiced vector-based animation logic', 'Improved understanding of technical animation'],
    tech: ['Unity', 'C#', 'Animation', 'Procedural'],
    link: null,
    linkStatus: 'No public link',
    linkNote: 'Details available on request'
  },
  {
    id: 9,
    title: 'Flappy Bird Clone',
    category: 'Prototype / Python',
    year: 'Learning project',
    context: 'Python + Pygame',
    short: 'Simple arcade clone built from scratch.',
    description: 'A Pygame project with random obstacle generation, mouse-based control and custom visuals. It was useful for learning basic game loops and collision logic.',
    contribution: ['Built game loop logic', 'Implemented random obstacles', 'Practiced basic control and collision'],
    tech: ['Python', 'Pygame', 'Prototype'],
    link: null,
    linkStatus: 'No public link',
    linkNote: 'Learning project'
  },
  {
    id: 10,
    title: 'Google Dino Runner Clone',
    category: 'Prototype / Python',
    year: 'Learning project',
    context: 'Python + Pygame',
    short: 'Runner prototype with obstacles and day-night cycle.',
    description: 'A Dino Runner-style prototype with keyboard controls, obstacles and a simple day-night visual cycle.',
    contribution: ['Recreated runner mechanics', 'Added dynamic visual variation', 'Practiced timing and collision'],
    tech: ['Python', 'Pygame', 'Runner'],
    link: null,
    linkStatus: 'No public link',
    linkNote: 'Learning project'
  }
]

export const timeline = [
  {
    time: '2024–2027',
    title: 'Applied Informatics student',
    place: 'Constantine the Philosopher University in Nitra',
    text: 'Studying programming, databases, software engineering, algorithms and applied informatics. Building projects in web development, backend logic, Unity, Python and practical software development.',
    tags: ['University', 'Programming', 'Software projects']
  },
  {
    time: '2024–Now',
    title: 'Unity/C# development experience',
    place: 'Personal projects, Game Jam and Centurion Developers',
    text: 'Working with Unity and C# for personal projects, prototypes, Game Jam work and practical tasks. Experience includes gameplay logic, player interactions, UI, scene setup, animations, VFX, testing and debugging.',
    tags: ['Unity', 'C#', 'UI', 'VFX', 'GameDev']
  },
  {
    time: 'Jan–Apr 2026',
    title: 'Practical Unity work',
    place: 'Centurion Developers',
    text: 'Worked on Unity/C# tasks and an escape-room style interactive prototype. Implemented interaction systems, UI, animations, VFX and improved gameplay flow through testing, debugging and iteration.',
    tags: ['Centurion Developers', 'Unity', 'Testing', 'Interactive systems']
  },
  {
    time: 'Now',
    title: 'Current developer direction',
    place: 'Self-study and portfolio rebuild',
    text: 'Expanding my portfolio from game development to a broader developer profile: software, web/backend, Python, OpenCV, testing and practical technical problem solving.',
    tags: ['OpenCV', 'Python', 'Vision Engineering', 'Portfolio']
  }
]
