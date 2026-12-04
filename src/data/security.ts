export interface SecurityControl {
  id: string;
  title: string;
  domain: 'Verification' | 'Data Protection' | 'Network & Build' | 'Runtime & Supply Chain';
  summary: string;
  practice: string;
}

export const SECURITY_DATA = {
  heading: 'Security Is Part of the Architecture.',
  subheading:
    'A security-conscious engineering mindset embedded across planning, AI-assisted code review, storage design, and pre-release scanning—applied thoughtfully based on each product’s threat surface.',
  controls: [
    {
      id: 'owasp',
      title: 'OWASP Mobile Top 10',
      domain: 'Verification',
      summary: 'Reviewing both human-written and AI-generated Android features against mobile threat categories.',
      practice: 'Pre-merge security checklist across auth, storage, network, and IPC boundaries.',
    },
    {
      id: 'mobsf',
      title: 'MobSF Static & Dynamic Scans',
      domain: 'Verification',
      summary: 'Running Mobile Security Framework assessments before release to catch misconfigurations early.',
      practice: 'Inspect manifest flags, exported components, permissions, and binary findings.',
    },
    {
      id: 'keystore',
      title: 'Android Keystore',
      domain: 'Data Protection',
      summary: 'Hardware-backed cryptographic key generation and storage outside plain application preferences.',
      practice: 'Isolate encryption keys from app-accessible plain files.',
    },
    {
      id: 'encrypted-storage',
      title: 'Encrypted Local Storage',
      domain: 'Data Protection',
      summary: 'Protecting offline Room/SQLite caches, session artifacts, and sensitive local records.',
      practice: 'Keep sensitive payloads encrypted at rest and clear stale caches cleanly.',
    },
    {
      id: 'ssl-pinning',
      title: 'SSL / Certificate Pinning',
      domain: 'Network & Build',
      summary: 'Hardening transport integrity to mitigate man-in-the-middle interception on untrusted networks.',
      practice: 'Enforce strict TLS policies and network security config rules.',
    },
    {
      id: 'r8-proguard',
      title: 'R8 / ProGuard Obfuscation',
      domain: 'Network & Build',
      summary: 'Code shrinking, optimization, and obfuscation in release flavors to raise reverse-engineering effort.',
      practice: 'Maintain explicit keep rules verified against release builds.',
    },
    {
      id: 'secrets-tokens',
      title: 'Secure API & Token Handling',
      domain: 'Data Protection',
      summary: 'Keeping API keys, credentials, and tokens out of source control and logs.',
      practice: 'Inject build secrets safely and sanitize network/Crashlytics logs.',
    },
    {
      id: 'runtime-permissions',
      title: 'Runtime Permissions',
      domain: 'Runtime & Supply Chain',
      summary: 'Requesting least-privilege permissions (Camera, Bluetooth, Location) with clear user rationale.',
      practice: 'Handle denial, revocation, and scoped access gracefully.',
    },
    {
      id: 'dependency-checks',
      title: 'Dependency Security Checks',
      domain: 'Runtime & Supply Chain',
      summary: 'Auditing third-party SDKs, Gradle dependencies, and AI-suggested packages before adoption.',
      practice: 'Verify package provenance, permissions, and known vulnerability advisories.',
    },
  ] as SecurityControl[],
};
