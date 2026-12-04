export interface WorkflowStage {
  id: string;
  step: string;
  label: string;
  layer: string;
  description: string;
  humanFocus: string;
  aiRole: string;
}

export interface McpCapability {
  id: string;
  title: string;
  category: 'MCP Context' | 'Agentic Technique';
  description: string;
}

export interface WorkflowComparisonItem {
  id: string;
  task: string;
  traditional: string;
  aiAssisted: string;
}

export const AI_ENGINEERING = {
  heading: 'The Future of Android Development Is AI-Assisted.',
  tools: [
    { name: 'Claude Code', role: 'Terminal & Multi-File Agent' },
    { name: 'Cursor', role: 'AI-Native IDE & Context Editing' },
    { name: 'Google Antigravity', role: 'Agentic Engineering Platform' },
    { name: 'OpenCode', role: 'CLI Agentic Coding Workflow' },
    { name: 'MCP Servers', role: 'Live Project Context Bridge' },
  ],
  workflowStages: [
    {
      id: 'idea',
      step: '01',
      label: 'Idea',
      layer: 'Product Scope',
      description:
        'Break down feature requirements, edge cases, offline expectations, and hardware constraints before writing implementation code.',
      humanFocus: 'Define product goals, acceptance criteria, and security boundaries.',
      aiRole: 'Rapidly explore edge cases, user flows, and technical trade-offs.',
    },
    {
      id: 'planning',
      step: '02',
      label: 'AI-Assisted Planning',
      layer: 'Architecture Spec',
      description:
        'Connect agents to existing codebase patterns and design specs via MCP to draft a Clean Architecture implementation plan.',
      humanFocus: 'Approve module boundaries, dependency direction, and state contracts.',
      aiRole: 'Inspect repository conventions and propose structured task breakdowns.',
    },
    {
      id: 'agentic-impl',
      step: '03',
      label: 'Agentic Implementation',
      layer: 'Multi-File Execution',
      description:
        'Use vibe coding and sub-agent workflows to scaffold prototypes quickly, then harden every layer into Clean Architecture.',
      humanFocus: 'Guide multi-file refactors and review architectural alignment.',
      aiRole: 'Generate coordinated changes across modules while respecting conventions.',
    },
    {
      id: 'compose-ui',
      step: '04',
      label: 'Compose UI',
      layer: 'Presentation Layer',
      description:
        'Build Material 3 adaptive screens, reusable stateless composables, previews, and responsive tablet/kiosk layouts.',
      humanFocus: 'Verify visual polish, accessibility, state hoisting, and recomposition safety.',
      aiRole: 'Scaffold Material 3 layouts, state slots, and Compose preview variants.',
    },
    {
      id: 'viewmodel-state',
      step: '05',
      label: 'ViewModel & State Management',
      layer: 'UI State Layer',
      description:
        'Model immutable UI state and unidirectional events using Kotlin Flow, StateFlow, and lifecycle-aware ViewModels.',
      humanFocus: 'Ensure deterministic state transitions, error recovery, and lifecycle safety.',
      aiRole: 'Wire ViewModel intents, StateFlow reducers, and Coroutine dispatchers.',
    },
    {
      id: 'use-cases',
      step: '06',
      label: 'Use Cases & Business Logic',
      layer: 'Domain Layer',
      description:
        'Encapsulate domain rules, validation, and orchestration inside pure Kotlin use cases decoupled from Android framework APIs.',
      humanFocus: 'Validate business invariants, concurrency rules, and domain purity.',
      aiRole: 'Draft use-case classes, mapper functions, and domain models.',
    },
    {
      id: 'data-layer',
      step: '07',
      label: 'Repository & Data Layer',
      layer: 'Data & Sync',
      description:
        'Implement Room entities, Retrofit/Ktor clients, WebSocket streams, and WorkManager offline sync pipelines behind repository interfaces.',
      humanFocus: 'Verify offline-first conflict handling, caching, and Hilt bindings.',
      aiRole: 'Generate DTOs, Room DAOs, mappers, and Java-to-Kotlin migrations.',
    },
    {
      id: 'test-gen',
      step: '08',
      label: 'Automated Test Generation',
      layer: 'Quality Assurance',
      description:
        'Automate unit, ViewModel, screenshot, and integration test scaffolding with JUnit, MockK, Mockito, and Espresso.',
      humanFocus: 'Audit test assertions, edge-case coverage, and fake fidelity.',
      aiRole: 'Generate comprehensive test cases and fixture builders rapidly.',
    },
    {
      id: 'security-review',
      step: '09',
      label: 'Security Review',
      layer: 'OWASP & MobSF',
      description:
        'Audit AI-generated and human-written code against the OWASP Mobile Top 10, verify zero hardcoded secrets, and run MobSF checks.',
      humanFocus: 'Inspect token handling, Keystore usage, permissions, and dependency trust.',
      aiRole: 'Flag insecure patterns, outdated dependencies, and lint/Detekt warnings.',
    },
    {
      id: 'prod-delivery',
      step: '10',
      label: 'Production Delivery',
      layer: 'CI/CD & Release',
      description:
        'Ship multi-flavor builds through GitHub Actions and GitLab CI with Android Lint, Detekt, Compose Lint, and Play Console validation.',
      humanFocus: 'Own release readiness, Crashlytics/Profiler telemetry, and stakeholder sign-off.',
      aiRole: 'Assist with Gradle/CI scripts, release notes, and crash/ANR log triage.',
    },
  ] as WorkflowStage[],
  mcpCapabilities: [
    {
      id: 'codebase-context',
      title: 'Codebase Context',
      category: 'MCP Context',
      description:
        'Grounds AI agents in real packages, Hilt modules, naming conventions, and Clean Architecture boundaries.',
    },
    {
      id: 'git-integration',
      title: 'Git Integration',
      category: 'MCP Context',
      description:
        'Provides commit history, active diffs, and branch context so agents understand recent architectural intent.',
    },
    {
      id: 'api-docs',
      title: 'API Documentation',
      category: 'MCP Context',
      description:
        'Feeds live Swagger/REST contracts and payload schemas directly into Retrofit/Moshi model generation.',
    },
    {
      id: 'issue-tracker',
      title: 'Issue Tracker Integration',
      category: 'MCP Context',
      description:
        'Connects Jira tickets and acceptance criteria straight to planning and implementation workflows.',
    },
    {
      id: 'design-spec',
      title: 'Design Specification Context',
      category: 'MCP Context',
      description:
        'Aligns Material 3 spacing, typography, and component states with product design specifications.',
    },
    {
      id: 'context-eng',
      title: 'Context Engineering',
      category: 'Agentic Technique',
      description:
        'Curating the exact files, constraints, and architecture rules so agent outputs require minimal rework.',
    },
    {
      id: 'prompt-eng',
      title: 'Prompt Engineering',
      category: 'Agentic Technique',
      description:
        'Structuring clear contracts, invariants, and verification criteria for deterministic agent responses.',
    },
    {
      id: 'multi-agent',
      title: 'Multi-Agent Workflows',
      category: 'Agentic Technique',
      description:
        'Separating planning, implementation, test generation, and security review across focused agent roles.',
    },
    {
      id: 'sub-agent',
      title: 'Sub-Agent Delegation',
      category: 'Agentic Technique',
      description:
        'Delegating isolated codebase research, repetitive refactors, or test suites without polluting main context.',
    },
  ] as McpCapability[],
  workflowComparison: [
    {
      id: 'boilerplate',
      task: 'Feature Scaffolding & Boilerplate',
      traditional: 'Manual creation of DTOs, mappers, DAOs, repositories, and Hilt bindings across layers.',
      aiAssisted: 'MCP-connected agents generate Clean Architecture scaffolding aligned with repo conventions for human review.',
    },
    {
      id: 'testing',
      task: 'Unit & UI Test Coverage',
      traditional: 'Writing repetitive MockK/JUnit fixtures and edge-case permutations manually after feature code.',
      aiAssisted: 'Agents draft test suites and fixtures immediately alongside ViewModels and Use Cases while engineers verify assertions.',
    },
    {
      id: 'migration',
      task: 'Java-to-Kotlin & Refactoring',
      traditional: 'Tedious file-by-file conversions and manual call-site updates across large modules.',
      aiAssisted: 'Coordinated multi-file agentic refactors modernize legacy Java code into idiomatic Kotlin + Coroutines.',
    },
    {
      id: 'triage',
      task: 'Crash / ANR & CI Troubleshooting',
      traditional: 'Manually parsing lengthy logcat, dumpsys, and Gradle build failures across environments.',
      aiAssisted: 'AI assists with rapid log correlation and Gradle/CI script diagnostics before targeted verification.',
    },
  ] as WorkflowComparisonItem[],
  nextInAndroidAi: {
    heading: "Exploring What's Next in Android AI.",
    implemented: [
      {
        name: 'Qwen LLM Integration',
        detail: 'Integrating Qwen models into Android applications with responsive streaming responses.',
      },
      {
        name: 'Streaming Chat UI',
        detail: 'Jetpack Compose conversational interfaces built for incremental token streaming and smooth state updates.',
      },
      {
        name: 'ML Kit',
        detail: 'Production barcode scanning and OCR extraction pipelines running cleanly on device.',
      },
      {
        name: 'TensorFlow Lite (LiteRT)',
        detail: 'On-device inference integration balancing latency, model footprint, and battery efficiency.',
      },
      {
        name: 'OpenCV & Vision SDK',
        detail: 'Real-time frame preprocessing, format correction, and camera analysis on background threads.',
      },
      {
        name: 'AI-Assisted Development Workflows',
        detail: 'Daily production delivery using Claude Code, Cursor, Google Antigravity, OpenCode, and MCP.',
      },
    ],
    evaluating: [
      {
        name: 'Gemini Nano',
        detail: 'Evaluating on-device foundation model capabilities for private, zero-network Android intelligence.',
      },
      {
        name: 'ML Kit GenAI',
        detail: 'Exploring higher-level generative APIs for summarization, rewriting, and structured device tasks.',
      },
      {
        name: 'LiteRT-LM',
        detail: 'Evaluating next-generation on-device LLM runtime performance and memory footprints.',
      },
      {
        name: 'Firebase AI Logic',
        detail: 'Investigating managed client-side cloud model orchestration and safety guardrails.',
      },
      {
        name: 'Android AppFunctions (on-device MCP)',
        detail: 'Exploring structured app capabilities exposed natively to on-device AI assistants and agents.',
      },
    ],
  },
} as const;
