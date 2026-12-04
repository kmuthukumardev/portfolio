export type ProjectMockupType = 'pos-suite' | 'scan-flow' | 'automotive-ivi' | 'livza';

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  company: string;
  role: string;
  period: string;
  mockupType: ProjectMockupType;
  conceptNote: string;
  description: string;
  products?: string[];
  contributions: string[];
  technologies: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'enterprise-pos-suite',
    number: '01',
    title: 'Enterprise POS Suite',
    subtitle: 'POS · KDS · ODS · Offline POS · Kiosk',
    company: 'Warely Technology PTE LTD',
    role: 'Senior Android Developer',
    period: 'Feb 2025 – Nov 2025 & Jun 2026 – Aug 2026',
    mockupType: 'pos-suite',
    conceptNote: 'Illustrative three-screen system composition (POS Tablet, Kitchen Display, Customer Order Display).',
    description:
      'An interconnected retail and restaurant Android suite built as modular MVVM applications, engineered for low memory footprint, real-time WebSocket order synchronization, offline resilience, and peripheral hardware integration.',
    products: ['POS', 'KDS', 'ODS', 'Offline POS', 'Self-Ordering Kiosk'],
    contributions: [
      'Architected modular MVVM apps using Kotlin Flow / StateFlow, Hilt, and Coroutines tuned for low latency on tablets and kiosks.',
      'Implemented offline-first persistence and background retry queues with Room + WorkManager so orders and payments sync automatically on reconnect.',
      'Delivered real-time Kitchen Display (KDS) and Customer Order Display (ODS) order routing over WebSockets paired with REST APIs.',
      'Built the large-screen Material 3 Kiosk experience with payment SDKs, BLE peripherals, Bluetooth cash drawer, and printer SDKs.',
      'Automated multi-environment dev-to-prod releases via GitLab CI and GitHub Actions with Android Lint, Detekt, Compose Lint, JUnit, MockK, screenshot, and integration tests.',
    ],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'MVVM',
      'Hilt',
      'Coroutines',
      'Room',
      'WorkManager',
      'WebSocket',
      'BLE',
      'Payment SDKs',
      'GitHub Actions',
    ],
  },
  {
    id: 'daimler-truck-scan-flow',
    number: '02',
    title: 'Daimler Truck Scan Flow',
    subtitle: 'AI-Assisted VIN & Chassis Number OCR',
    company: 'Optisol Business Solutions Pvt Ltd',
    role: 'Android Developer',
    period: 'September 2023 – January 2025',
    mockupType: 'scan-flow',
    conceptNote: 'Illustrative camera scanner & verification concept — not a proprietary application screenshot.',
    description:
      'A production-grade industrial scanning module designed to capture, preprocess, and verify Vehicle Identification Numbers (VIN) and chassis identifiers offline on background threads while meeting strict mobile security standards.',
    contributions: [
      'Implemented low-latency camera capture and barcode scanning workflows using Camera2 and CameraX with background-thread frame analysis.',
      'Designed the VIN / Chassis Number OCR pipeline with format correction and local Room/SQLite matching to cut manual entry and accelerate verification.',
      'Collaborated with AI/ML teams to integrate OpenCV image preprocessing and ML Kit recognition into the live camera stream.',
      'Hardened the app through MobSF security assessments and OWASP vulnerability remediation alongside Crashlytics and Android Profiler tuning.',
    ],
    technologies: [
      'Kotlin',
      'Camera2',
      'CameraX',
      'OpenCV',
      'ML Kit',
      'OCR',
      'Room',
      'SQLite',
      'Hilt',
      'WorkManager',
      'MobSF',
    ],
  },
  {
    id: 'automotive-ivi',
    number: '03',
    title: 'Automotive IVI',
    subtitle: 'FM Radio & Head-Unit Launcher',
    company: 'VVDN Technologies Pvt Ltd',
    role: 'Senior Android Developer',
    period: 'February 2026 – March 2026',
    mockupType: 'automotive-ivi',
    conceptNote: 'Original illustrative automotive infotainment & launcher interface concept.',
    description:
      'In-vehicle infotainment (IVI) Android system applications for head units, uniting tactile FM radio tuning, framework audio-focus arbitration, and seamless system-app launcher navigation.',
    contributions: [
      'Developed and enhanced Android IVI FM Radio and Launcher applications for embedded vehicle head-unit navigation and app launching.',
      'Integrated core Android framework components including Activities, Services, Broadcast Receivers, and Intents for system-app coordination.',
      'Managed AudioManager audio focus transitions so FM playback behaves cleanly alongside turn-by-turn navigation, phone calls, and media.',
      'Diagnosed and resolved crash, UI, and system integration issues via Android Studio, ADB, logcat, and dumpsys.',
    ],
    technologies: [
      'Kotlin',
      'Java',
      'Android Framework',
      'Activities',
      'Services',
      'Broadcast Receivers',
      'Intents',
      'AudioManager',
    ],
  },
  {
    id: 'livza',
    number: '04',
    title: 'Livza',
    subtitle: 'Real-Time Social Live Streaming & WebRTC',
    company: 'Hitasoft Technologies Solutions Pvt Ltd',
    role: 'Android Developer',
    period: 'January 2021 – March 2023',
    mockupType: 'livza',
    conceptNote: 'Original illustrative live-streaming mobile UI with video stage, real-time chat, and interaction controls.',
    description:
      'A high-engagement live-streaming and real-time social communication Android platform featuring public/private broadcasts, WebRTC calls, cached video replays, virtual-currency payments, and five-language RTL localization.',
    contributions: [
      'Built real-time chat, public/private live broadcasts, replays, hashtag discovery, and video caching backed by socket connections and WebRTC.',
      'Implemented Room persistence for user profiles and API responses within an MVVM architecture.',
      'Integrated Firebase, Google, and Facebook authentication alongside Razorpay, card, and Google Pay payment SDKs for virtual-currency purchases.',
      'Engineered multi-language and RTL layout support across Hindi, German, Arabic, Spanish, and English.',
    ],
    technologies: [
      'Kotlin',
      'Java',
      'MVVM',
      'WebRTC',
      'Sockets',
      'Firebase',
      'Room',
      'Payment SDKs',
    ],
  },
];
