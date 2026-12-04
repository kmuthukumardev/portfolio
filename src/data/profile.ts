export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  score: string;
}

export interface PhilosophyPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
}

export interface AboutPillar {
  id: string;
  title: string;
  description: string;
  tag: string;
  span?: 'wide' | 'normal';
}

export const PROFILE = {
  name: 'Muthukumar K',
  eyebrow: "HELLO, I'M MUTHUKUMAR K",
  headline: {
    prefix: 'Building ',
    highlightOne: 'Intelligent',
    middle: ' Android Experiences with ',
    highlightTwo: 'Modern',
    suffix: ' Engineering.',
  },
  identity: 'Senior Android Developer | AI-Powered Development | Vibe Coding | Mobile Security',
  experienceYears: '4.8 Years',
  location: 'Madurai, India',
  email: 'muthu7018@gmail.com',
  phone: '+91 9159552174',
  phoneHref: 'tel:+919159552174',
  linkedin: 'https://www.linkedin.com/in/muthukumar-k-408153120/',
  resumeFilename: 'Muthukumar_K_Senior_Android_Developer_AI_Resume.pdf',
  heroDescription:
    'Senior Android Developer with 4.8 years of experience building scalable mobile applications using Kotlin, Jetpack Compose, Clean Architecture and AI-powered development workflows.',
  animatedTitles: [
    'Senior Android Developer',
    'AI-Powered Mobile Developer',
    'Android Application Architect',
    'AI-First Software Engineer',
    'Mobile Security Enthusiast',
  ],
  heroHighlights: [
    '4.8 Years Experience',
    'Native Android Engineering',
    'AI-First Development',
    'Mobile Application Security',
  ],
  aboutHeading: 'Engineering Smarter. Building Better.',
  aboutSummary: [
    "I'm a Senior Android Developer passionate about building scalable, secure and intelligent mobile applications.",
    "With 4.8 years of experience in native Android development, I've worked across enterprise POS ecosystems, AI-powered scanning solutions, live-streaming applications and real-time communication platforms.",
    "Beyond traditional Android development, I've embraced AI-first engineering. I use AI coding agents, MCP integrations and agentic workflows to accelerate development, automate repetitive engineering tasks and deliver end-to-end features while maintaining Clean Architecture, code quality and security.",
    'I believe AI should enhance engineering productivity, not replace engineering judgment.',
  ],
  aboutPillars: [
    {
      id: 'native-android',
      title: 'Native Android Engineering',
      description:
        'Production-grade Kotlin applications built with Jetpack Compose, Material 3, Coroutines, Flow, Hilt, and Clean Architecture.',
      tag: 'KOTLIN / COMPOSE',
      span: 'wide',
    },
    {
      id: 'ai-powered-dev',
      title: 'AI-Powered Development',
      description:
        'Using Claude Code, Cursor, Google Antigravity, and OpenCode to move rapidly from architecture prototypes to tested production code.',
      tag: 'AI-FIRST WORKFLOW',
    },
    {
      id: 'agentic-mcp',
      title: 'Agentic Workflows & MCP',
      description:
        'Connecting coding agents to codebase, Git, API docs, and issue context via Model Context Protocol servers.',
      tag: 'MCP CONTEXT',
    },
    {
      id: 'mobile-security',
      title: 'Mobile Application Security',
      description:
        'Reviewing code against OWASP Mobile Top 10, running MobSF scans, securing storage, and protecting API keys and tokens.',
      tag: 'OWASP / MOBSF',
    },
    {
      id: 'cv-ai-integration',
      title: 'Computer Vision & AI Integration',
      description:
        'Integrating Qwen LLMs with streaming chat UI alongside ML Kit, TensorFlow Lite, OpenCV, and Vision SDK camera pipelines.',
      tag: 'ON-DEVICE & CLOUD AI',
    },
    {
      id: 'e2e-ownership',
      title: 'End-to-End Feature Ownership',
      description:
        'Collaborating with design, QA, backend, and iOS teams in Agile delivery from UI and state management through release.',
      tag: 'AGILE DELIVERY',
      span: 'wide',
    },
  ] as AboutPillar[],
  philosophyHeading: 'How I Approach Engineering.',
  philosophyPillars: [
    {
      id: 'arch-first',
      number: '01',
      title: 'Architecture First',
      summary:
        'Clear boundaries between Compose UI, ViewModel state, domain use cases, and repositories keep complex apps maintainable as teams and features scale.',
    },
    {
      id: 'ai-productivity',
      number: '02',
      title: 'AI-Assisted Productivity',
      summary:
        'AI agents accelerate boilerplate, test scaffolding, and multi-file refactors—always guided by human engineering judgment and thorough code review.',
    },
    {
      id: 'security-design',
      number: '03',
      title: 'Security by Design',
      summary:
        'Every feature—human-written or AI-assisted—is reviewed against OWASP Mobile Top 10 principles, keeping secrets out of source and validating builds with MobSF.',
    },
    {
      id: 'performance',
      number: '04',
      title: 'Performance Matters',
      summary:
        'Low-memory footprint, smooth frame rendering, background-thread image pipelines, and proactive ANR/crash profiling ensure responsive experiences on real hardware.',
    },
    {
      id: 'offline-first',
      number: '05',
      title: 'Offline-First Reliability',
      summary:
        'Room persistence paired with WorkManager background sync and retry queues keeps critical retail POS and field-scanning workflows dependable when networks drop.',
    },
    {
      id: 'continuous-learning',
      number: '06',
      title: 'Continuous Learning',
      summary:
        'Actively evaluating emerging Android AI capabilities—Gemini Nano, ML Kit GenAI, LiteRT-LM, Firebase AI Logic, and Android AppFunctions.',
    },
  ] as PhilosophyPillar[],
  education: [
    {
      id: 'be-ece',
      degree: 'B.E. Electronics and Communication Engineering',
      institution: 'Latha Mathavan Engineering College',
      location: 'Madurai',
      score: '64%',
    },
    {
      id: 'hsc',
      degree: '12th – Bio-Maths',
      institution: 'Don Bosco Higher Secondary School',
      location: 'Madurai',
      score: '67%',
    },
    {
      id: 'sslc',
      degree: '10th',
      institution: 'Don Bosco Higher Secondary School',
      location: 'Madurai',
      score: '83%',
    },
  ] as EducationItem[],
  contact: {
    heading: "Let's Build Something Meaningful.",
    description:
      "I'm always interested in engineering challenges, modern Android development, AI-powered mobile experiences and opportunities to build meaningful software products.",
  },
} as const;
