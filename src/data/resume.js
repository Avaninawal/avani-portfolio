// Single source of truth for every word in the book. Edit here and the pages update.

export const profile = {
  name: 'Avani Nawal',
  firstName: 'Avani',
  headline: 'AI Engineer',
  location: 'Hyderabad, India',
  email: 'avaninawal2901@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/avaninawal',
  linkedinLabel: 'linkedin.com/in/avaninawal',
}

export const chapters = [
  {
    numeral: 'I',
    label: 'Introduction',
    title: 'Once upon a time',
    script: 'Always curious. Always learning.',
    art: 'portrait',
  },
  {
    numeral: 'II',
    label: 'Education',
    title: 'The learning chapters',
    script: 'There is always more to learn.',
    art: 'book',
  },
  {
    numeral: 'III',
    label: 'Experience',
    title: 'The professional journey',
    script: 'Different tools, the same curiosity.',
    art: 'leaf',
  },
  {
    numeral: 'IV',
    label: 'Skills',
    title: 'My technical toolkit',
    script: 'Start with the problem, not the tool.',
    art: 'stack',
  },
  {
    numeral: 'V',
    label: 'Selected work',
    title: 'Stories I’ve built',
    script: 'An idea is only the first draft.',
    art: 'code',
  },
  {
    numeral: 'VI',
    label: 'Beyond the code',
    title: 'Beyond the code',
    script: 'A few things that make me, me.',
    art: 'peak',
  },
  {
    numeral: 'VII',
    label: 'Contact',
    title: 'The next page',
    script: 'Let’s write the next chapter together.',
    art: 'path',
  },
]

export const intro = {
  lede: "I'm an AI Engineer passionate about building intelligent applications that turn complex ideas into practical solutions. My work spans Generative AI, agentic systems, backend engineering, and intelligent data pipelines, backed by a foundation in immersive AR/VR development.",
  body: "With 4+ years of experience, I've worked across the technology stack — building multi-agent applications using Python, FastAPI, LangChain LangGraph, developing RAG pipelines that transform unstructured documents into actionable knowledge, and creating immersive experiences with Unity and Unreal Engine.",
  closing: 'I enjoy exploring emerging technologies, solving challenging problems, and bringing ideas to life through engineering.',
  facts: ['Hyderabad, India', 'AI Engineer', '4+ years in technology'],
  note: 'Building Intelligent Systems, One Idea at a Time',
}

export const education = {
  formal: [
    {
      title: 'Bachelor of Technology',
      when: '2018 – 2022',
      lines: ['Information Technology · Medi-Caps University, Indore, MP'],
      score: 'CGPA 8.89',
    },
    {
      title: 'Higher Secondary (PCM)',
      when: '2018 – 2022',
      lines: ['St. Stephen School, Ratlam, MP'],
      score: '85.6%',
    },
  ],
  continuing: [
    {
      title: 'Gen AI & Agentic Systems',
      when: 'Self-directed',
      lines: [
        'Completed 6 courses and 2 Claude certifications, covering Generative AI, LLMs, prompt engineering, and agentic AI.',
      ],
    },
    {
      title: 'AWS Cloud Practitioner',
      when: '2022',
      lines: [
        'AWS Academy internship: networking, storage and databases across EC2, S3, RDS and VPC.',
      ],
    },
    {
      title: 'AR/VR and XR',
      when: 'Self-directed',
      lines: [
        '14 online courses and 2 specialised workshops on virtual environments, gameplay mechanics and interaction design.',
      ],
    },
  ],
}

export const jobs = {
  deloitte: {
    when: '2025 – Present',
    title: 'Gen AI Developer',
    org: 'Deloitte USI, Hyderabad',
    bullets: [
      'Built a multi-agent orchestration platform with Python, FastAPI, LangChain and LangGraph. Workflows are defined in YAML and run dynamic, LLM-driven tasks.',
      'Optimised 50+ agents through prompt engineering and supported 50+ internal and external clients through deployment.',
      'Built pharmacy data pipelines that turn unstructured documents into structured knowledge for end-to-end RAG workflows.',
      'Containerised microservices with Docker and Podman, and automated API docs and tests with Swagger / OpenAPI.',
    ],
  },
  tcs: {
    when: '2022 – 2025',
    title: 'System Engineer',
    org: 'Tata Consultancy Services, Indore',
    bullets: [
      'Led VR development in Godot and Unity: immersive environments, game mechanics, physics and UI in GDScript and C#.',
      'Tested on Oculus and HoloLens with C# test cases. Cut bugs by 20% and improved user experience by 42%.',
      'Designed a multi-user virtual meeting room in Unity with the Normcore SDK and the XR Interaction Toolkit.',
      'Built a Unity and Blender environment for 3D graphs, scatterplots and bar charts, in VR.',
    ],
  },
}

export const skills = [
  { group: 'Programming', items: ['Python', 'C#', 'C++', 'HTML & CSS', '.NET'] },
  {
    group: 'Generative AI',
    items: [
      'LLM fine-tuning',
      'RAG',
      'Prompt engineering',
      'Embeddings & semantic search',
      'MCP',
      'LangChain',
      'LangGraph',
      'Hugging Face',
      'Streamlit',
    ],
  },
  { group: 'Backend & APIs', items: ['FastAPI', 'RESTful APIs', 'Swagger / OpenAPI'] },
  {
    group: 'Data & Cloud',
    items: [
      'Azure',
      'AWS',
      'Azure Document Intelligence',
      'SQL',
      'NumPy',
      'Pandas',
      'Neo4j',
      'Vector & graph DBs',
    ],
  },
  {
    group: 'XR & Engineering',
    items: [
      'Unity',
      'Unreal Engine',
      'Godot',
      'Blender',
      'Git / GitHub',
      'Docker',
      'PyTest',
      'Agile / Scrum',
    ],
  },
]

export const works = [
  {
    title: 'Multi-agent orchestration platform',
    short: 'Coordinated AI agents, defined in YAML.',
    problem:
      'Complex tasks need several AI agents that coordinate reliably, not one prompt doing everything.',
    contribution:
      'Designed YAML-defined AI workflows on FastAPI and LangGraph, tuned prompts across 50+ agents, and added unit tests with PyTest. Supported 50+ clients deploying it.',
    flow: ['YAML workflow', 'LangGraph', 'Agents'],
    stack: ['Python', 'FastAPI', 'LangChain', 'LangGraph', 'PyTest'],
  },
  {
    title: 'Document intelligence and RAG pipeline',
    short: 'Unstructured pharmacy documents, made searchable.',
    problem:
      'Pharmacy documents were unstructured, so their content could not be searched or reused.',
    contribution:
      'Built extraction, preprocessing and parsing steps that feed structured data into vector storage and retrieval, with logging and monitoring for the AI workflows.',
    flow: ['Document', 'Extract', 'Retrieve'],
    stack: ['Azure Document Intelligence', 'pdfplumber', 'RAG', 'Vector storage'],
  },
  {
    title: 'Virtual meeting room',
    short: 'A shared 3D space with real-time presence.',
    problem: 'Teams needed a shared 3D space with real-time presence and interaction.',
    contribution:
      'Built a multi-user Unity room with real-time communication through the Normcore SDK and the XR Interaction Toolkit, then validated it on Android and iOS.',
    flow: ['Users', 'Normcore', 'Room'],
    stack: ['Unity', 'C#', 'Normcore SDK', 'XR Interaction Toolkit'],
  },
  {
    title: '3D data visualisation in VR',
    short: 'Scatterplots and bar charts you can walk around.',
    problem:
      'Charts are hard to read on a flat screen, especially when the data is three-dimensional.',
    contribution:
      'Built a Unity and Blender environment that presents 3D graphs, such as scatterplots and bar charts, inside VR.',
    flow: ['Data', 'Blender', 'VR'],
    stack: ['Unity', 'Blender', 'C#', 'VR'],
  },
]

// `scene` names the drawing, and the photo at public/photos/<scene>.jpg if one is added.
export const beyond = [
  {
    scene: 'volleyball',
    title: 'Volleyball',
    text: 'A little competition, a lot of energy.',
    fit: 'contain',
    bg: '#ece3d2',
  },
  {
    scene: 'sunset',
    title: 'Sunsets',
    text: 'Some of the best moments need no words.',
    focus: '50% 80%',
  },
  { scene: 'mountains', title: 'Mountains', text: 'Mountains over noise.', focus: '50% 62%' },
  {
    scene: 'learning',
    title: 'Always learning',
    text: 'Fourteen online courses and two AR/VR workshops, and still curious.',
    focus: '78% 50%',
  },
  { scene: 'coffee', title: 'Coffee', text: 'Good ideas start over a good cup.', focus: '48% 85%' },
  {
    scene: 'travel',
    title: 'Travel & exploration',
    text: 'Always looking for a new view.',
    focus: '50% 40%',
  },
]

const resumeFile = 'Avani_Nawal_FullStack_AI_Engineer_Resume.pdf'

export const contactRows = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, arrow: '→' },
  {
    label: 'LinkedIn',
    value: profile.linkedinLabel,
    href: profile.linkedinUrl,
    arrow: '↗',
    external: true,
  },
  {
    label: 'Medium',
    value: 'avaninawal.medium.com',
    href: 'https://avaninawal.medium.com/',
    arrow: '↗',
    external: true,
  },
  {
    label: 'Resume',
    value: 'Download my resume',
    href: `${import.meta.env.BASE_URL}${resumeFile}`,
    arrow: '↓',
    download: resumeFile,
  },
]
