export interface ExperienceEntry {
  id: string;
  company: string;
  periodBadge?: string;
  role: string;
  period: string;
  location: string;
  project: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

/**
 * Chronological order (most recent first), preserving both Warely Technology periods
 * as explicitly separate entries without combining or modifying employment dates.
 */
export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'warely-period-2',
    company: 'Warely Technology PTE LTD',
    periodBadge: 'Second Period',
    role: 'Senior Android Developer',
    period: 'June 2026 – August 2026',
    location: 'Singapore – Remote',
    project: 'POS Suite',
    summary:
      'Returned to lead continued evolution and delivery across the enterprise retail and restaurant POS Suite ecosystem.',
    highlights: [
      'Continued senior Android ownership of the multi-app POS Suite (POS, KDS, ODS, Offline POS, and Kiosk).',
      'Maintained modular MVVM architecture, offline-first reliability, and hardware/payment integrations across builds.',
      'Collaborated across design, QA, backend, and iOS teams in remote Agile delivery.',
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM', 'Hilt', 'Room', 'WorkManager', 'WebSocket'],
  },
  {
    id: 'vvdn-technologies',
    company: 'VVDN Technologies Pvt Ltd',
    role: 'Senior Android Developer',
    period: 'February 2026 – March 2026',
    location: 'Chennai, India',
    project: 'Automotive IVI – FM Radio & Launcher',
    summary:
      'Engineered in-vehicle infotainment Android system applications focused on FM Radio playback and head-unit Launcher integration.',
    highlights: [
      'Developed and enhanced Android IVI apps (FM Radio and Launcher) for in-vehicle head units, covering app navigation, launcher UI, app launching, and system-app integration.',
      'Integrated Activities, Services, Broadcast Receivers, Intents, and Android framework APIs.',
      'Managed AudioManager audio focus for FM playback alongside navigation, calls, and media.',
      'Debugged and fixed crash, UI, and integration issues using Android Studio, ADB, logcat, and dumpsys while improving stability through Git code reviews.',
    ],
    technologies: [
      'Kotlin',
      'Java',
      'Android Framework',
      'Activities & Services',
      'Broadcast Receivers',
      'AudioManager',
      'ADB / Logcat / Dumpsys',
    ],
  },
  {
    id: 'warely-period-1',
    company: 'Warely Technology PTE LTD',
    periodBadge: 'First Period',
    role: 'Senior Android Developer',
    period: 'February 2025 – November 2025',
    location: 'Singapore – Remote',
    project: 'POS Suite (KDS, ODS, Kiosk, Offline POS)',
    summary:
      'Architected an enterprise-grade retail and restaurant POS ecosystem spanning tablets, kitchen displays, customer order screens, and self-ordering kiosks.',
    highlights: [
      'Architected an enterprise-grade POS Suite (KDS, ODS, Kiosk, Offline POS) as modular MVVM apps with Kotlin Flow / StateFlow, Hilt, and Coroutines, tuned for low memory use and low latency.',
      'Built an offline-first POS with Room + WorkManager: orders and payments are stored locally and synced in the background with retry once connectivity returns.',
      'Delivered Kitchen Display (KDS) and Order Display (ODS) systems with real-time order routing and live status updates over WebSockets alongside REST APIs.',
      'Created the self-ordering Kiosk app with a large-screen Material 3 UI, integrating payment systems, BLE peripherals, Bluetooth cash drawer, and printer SDKs.',
      'Set up GitLab CI and GitHub Actions pipelines for multi-environment builds (dev → prod) with Android Lint, Detekt, and Compose Lint checks; handled Google Play releases.',
      'Wrote unit (JUnit, MockK), screenshot, and integration tests; built UI with Material 3, Navigation 3, Paging 3, Moshi, and DataStore.',
      'Collaborated with design, QA, backend, and iOS teams using Jira, Confluence, and Kanban.',
    ],
    technologies: [
      'Kotlin',
      'Jetpack Compose',
      'Material 3',
      'Navigation 3',
      'Paging 3',
      'MVVM',
      'Hilt',
      'Room & WorkManager',
      'WebSocket',
      'BLE & Printer SDKs',
      'Payment SDKs',
      'GitLab CI & GitHub Actions',
      'JUnit & MockK',
    ],
  },
  {
    id: 'optisol-business-solutions',
    company: 'Optisol Business Solutions Pvt Ltd',
    role: 'Android Developer',
    period: 'September 2023 – January 2025',
    location: 'Madurai, India',
    project: 'Daimler Truck – Scan Flow',
    summary:
      'Built production-grade computer vision and OCR scanning workflows for Daimler Truck VIN and chassis verification with offline storage and MobSF security hardening.',
    highlights: [
      'Implemented camera workflows with Camera2, CameraX, barcode scanning, and real-time image analysis on background threads.',
      'Designed a production-grade VIN / Chassis Number scanning module for Daimler Truck featuring fast capture, OCR, format correction, and local-DB matching to reduce manual entry and speed up verification.',
      'Worked with AI/ML teams to integrate OpenCV and ML Kit image-processing and OCR pipelines into the camera flow.',
      'Built secure Room + SQLite modules for offline storage and caching; applied Hilt, WorkManager, ViewModel, LiveData, and Flow.',
      'Ran security assessments with MobSF, fixed OWASP vulnerabilities, and improved overall app security.',
      'Wrote unit tests (JUnit, Mockito), resolved production crashes and ANRs with Crashlytics and Android Profiler, and tuned camera frame-processing performance.',
    ],
    technologies: [
      'Kotlin',
      'Camera2 & CameraX',
      'OpenCV',
      'ML Kit',
      'OCR',
      'Room & SQLite',
      'Hilt',
      'WorkManager',
      'MobSF & OWASP',
      'JUnit & Mockito',
      'Crashlytics & Profiler',
    ],
  },
  {
    id: 'hitasoft-technologies',
    company: 'Hitasoft Technologies Solutions Pvt Ltd',
    role: 'Android Developer',
    period: 'January 2021 – March 2023',
    location: 'Madurai, India',
    project: 'Livza (Bigo Live Clone)',
    summary:
      'Developed real-time social live-streaming, WebRTC audio/video calling, multi-gateway payments, and multilingual RTL support.',
    highlights: [
      'Built real-time chat and calls with socket connections and WebRTC video/audio; developed live-streaming features (public/private broadcasts, replays, hashtag discovery) with video caching.',
      'Developed Room persistence for user data and API responses within MVVM architecture.',
      'Integrated Firebase, Google and Facebook login, and payment SDKs (Razorpay, cards, Google Pay) including virtual-currency purchases.',
      'Built a multi-language application with RTL support for Hindi, German, Arabic, Spanish, and English.',
    ],
    technologies: [
      'Kotlin',
      'Java',
      'MVVM',
      'WebRTC',
      'Sockets',
      'Room',
      'Firebase',
      'Razorpay & Google Pay',
      'RTL Localization',
    ],
  },
];
