import {
  CheckCircle2,
  Heart,
  MessageSquare,
  Navigation,
  Radio,
  ScanLine,
  Settings,
  ShieldCheck,
  Tv,
  Users,
  Volume2,
  WifiOff,
} from 'lucide-react';
import { ProjectMockupType } from '../../data/projects';

interface ProjectMockupProps {
  type: ProjectMockupType;
  expanded?: boolean;
}

export function ProjectMockup({ type, expanded = false }: ProjectMockupProps) {
  switch (type) {
    case 'pos-suite':
      return <PosSuiteMockup expanded={expanded} />;
    case 'scan-flow':
      return <ScanFlowMockup expanded={expanded} />;
    case 'automotive-ivi':
      return <AutomotiveIviMockup expanded={expanded} />;
    case 'livza':
      return <LivzaMockup expanded={expanded} />;
  }
}

function PosSuiteMockup({ expanded }: { expanded: boolean }) {
  return (
    <div
      className={`grid gap-2.5 rounded-2xl border border-white/[0.08] bg-[#101419] p-3 ${
        expanded ? 'sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-3'
      }`}
    >
      {/* Screen 1: POS Tablet */}
      <div className="rounded-xl border border-white/[0.09] bg-[#171E26] p-2.5">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-1.5">
          <span className="font-mono text-[9px] uppercase text-[#C7F36B]">POS Tablet</span>
          <span className="inline-flex items-center gap-1 font-mono text-[8px] text-[#A0A8AE]">
            <WifiOff className="h-2.5 w-2.5 text-[#C7F36B]" />
            Room Sync
          </span>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center justify-between rounded-lg bg-[#222A34] px-2 py-1.5 text-[10px]">
            <span className="text-[#F3F1E9]">#408 · Combo Meal</span>
            <span className="font-mono text-[#C7F36B]">QUEUED</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#222A34] px-2 py-1.5 text-[10px]">
            <span className="text-[#F3F1E9]">BLE Receipt Printer</span>
            <span className="font-mono text-[#A0A8AE]">READY</span>
          </div>
          <div className="rounded-lg bg-[#C7F36B] py-1 text-center font-mono text-[9px] font-bold text-[#101419]">
            PAY · KIOSK / CARD
          </div>
        </div>
      </div>

      {/* Screen 2: Kitchen Display (KDS) */}
      <div className="rounded-xl border border-white/[0.09] bg-[#171E26] p-2.5">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-1.5">
          <span className="font-mono text-[9px] uppercase text-[#F3F1E9]">Kitchen (KDS)</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#C7F36B]" />
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="rounded-lg border border-[#C7F36B]/30 bg-[#C7F36B]/10 p-2">
            <div className="flex justify-between font-mono text-[9px] text-[#C7F36B]">
              <span>ORDER #408</span>
              <span>PREP</span>
            </div>
            <p className="mt-1 text-[10px] text-[#F3F1E9]">2x Classic Bowl · Kiosk 02</p>
          </div>
          <div className="rounded-lg bg-[#222A34] p-2">
            <div className="flex justify-between font-mono text-[9px] text-[#A0A8AE]">
              <span>ORDER #407</span>
              <span>READY</span>
            </div>
            <p className="mt-0.5 text-[10px] text-[#A0A8AE]">WebSocket Routed</p>
          </div>
        </div>
      </div>

      {/* Screen 3: Customer Order Display (ODS) */}
      <div className="rounded-xl border border-white/[0.09] bg-[#171E26] p-2.5">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-1.5">
          <span className="font-mono text-[9px] uppercase text-[#F3F1E9]">Order Display</span>
          <Tv className="h-3 w-3 text-[#C7F36B]" />
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5 text-center">
          <div className="rounded-lg bg-[#222A34] p-2">
            <p className="font-mono text-[8px] text-[#A0A8AE]">PREPARING</p>
            <p className="mt-1 font-display text-sm font-bold text-[#F3F1E9]">408</p>
          </div>
          <div className="rounded-lg border border-[#C7F36B]/35 bg-[#C7F36B]/10 p-2">
            <p className="font-mono text-[8px] text-[#C7F36B]">COLLECT</p>
            <p className="mt-1 font-display text-sm font-bold text-[#C7F36B]">407</p>
          </div>
        </div>
        <p className="mt-2 text-center font-mono text-[8px] text-[#A0A8AE]">
          Material 3 Large-Screen UI
        </p>
      </div>
    </div>
  );
}

function ScanFlowMockup({ expanded }: { expanded: boolean }) {
  return (
    <div
      className={`grid gap-3 rounded-2xl border border-white/[0.08] bg-[#101419] p-3.5 ${
        expanded ? 'sm:grid-cols-12' : ''
      }`}
    >
      {/* Camera Viewfinder */}
      <div
        className={`relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#171E26] p-3.5 ${
          expanded ? 'sm:col-span-7' : ''
        }`}
      >
        <div className="flex items-center justify-between font-mono text-[9px] text-[#A0A8AE]">
          <span>CAMERAX // BACKGROUND OCR</span>
          <span className="text-[#C7F36B]">OPENCV + ML KIT</span>
        </div>

        {/* Scanning reticle */}
        <div className="relative my-3 rounded-xl border border-dashed border-[#C7F36B]/50 bg-[#101419]/90 px-4 py-5 text-center">
          <span className="absolute left-2 top-2 h-2.5 w-2.5 border-l-2 border-t-2 border-[#C7F36B]" />
          <span className="absolute right-2 top-2 h-2.5 w-2.5 border-r-2 border-t-2 border-[#C7F36B]" />
          <span className="absolute bottom-2 left-2 h-2.5 w-2.5 border-b-2 border-l-2 border-[#C7F36B]" />
          <span className="absolute bottom-2 right-2 h-2.5 w-2.5 border-b-2 border-r-2 border-[#C7F36B]" />

          <div className="flex items-center justify-center gap-2 text-[#C7F36B]">
            <ScanLine className="h-4 w-4" />
            <span className="font-mono text-[10px] uppercase tracking-widest">
              VIN / Chassis Frame Lock
            </span>
          </div>
          <p className="mt-2 font-mono text-sm font-semibold tracking-[0.18em] text-[#F3F1E9]">
            WDB9634031L••••••
          </p>
          <p className="mt-1 font-mono text-[9px] text-[#A0A8AE]">
            Format Corrected · Illustrative Concept
          </p>
        </div>
      </div>

      {/* Extracted & Verified Panel */}
      <div
        className={`flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#222A34] p-3.5 ${
          expanded ? 'sm:col-span-5' : ''
        }`}
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase text-[#A0A8AE]">
              Local Room DB Match
            </span>
            <CheckCircle2 className="h-3.5 w-3.5 text-[#C7F36B]" />
          </div>
          <p className="mt-2 font-display text-sm font-bold text-[#F3F1E9]">
            Chassis Record Verified
          </p>
          <div className="mt-2 space-y-1 font-mono text-[10px] text-[#A0A8AE]">
            <p>Pipeline: Camera2 / OpenCV</p>
            <p>Sync: Offline SQLite + WorkManager</p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-[#C7F36B]/25 bg-[#101419]/80 px-2.5 py-1.5 font-mono text-[9px] text-[#C7F36B]">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>MobSF &amp; OWASP Assessed</span>
        </div>
      </div>
    </div>
  );
}

function AutomotiveIviMockup({ expanded }: { expanded: boolean }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#101419] p-3.5">
      {/* Head-unit status strip */}
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-2 font-mono text-[9px] text-[#A0A8AE]">
        <span>ANDROID IVI HEAD UNIT</span>
        <span className="inline-flex items-center gap-1 text-[#C7F36B]">
          <Volume2 className="h-3 w-3" />
          AudioManager Focus: GAIN
        </span>
      </div>

      <div className={`mt-3 grid gap-3 ${expanded ? 'sm:grid-cols-12' : 'sm:grid-cols-2'}`}>
        {/* FM Radio Panel */}
        <div
          className={`rounded-xl border border-white/[0.09] bg-[#171E26] p-3.5 ${
            expanded ? 'sm:col-span-7' : ''
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#C7F36B]">
              <Radio className="h-3.5 w-3.5" />
              FM TUNER
            </span>
            <span className="rounded bg-[#222A34] px-2 py-0.5 font-mono text-[9px] text-[#F3F1E9]">
              STEREO
            </span>
          </div>
          <p className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F3F1E9]">
            98.3 <span className="text-xs font-normal text-[#A0A8AE]">MHz</span>
          </p>
          {/* Frequency scale */}
          <div className="mt-3 flex items-center justify-between gap-1">
            {[91, 93, 95, 98, 101, 104, 107].map((freq) => (
              <div key={freq} className="flex flex-col items-center gap-1">
                <span
                  className={`w-0.5 rounded-full ${
                    freq === 98 ? 'h-4 bg-[#C7F36B]' : 'h-2 bg-white/25'
                  }`}
                />
                <span className="font-mono text-[8px] text-[#A0A8AE]">{freq}</span>
              </div>
            ))}
          </div>
        </div>

        {/* IVI App Launcher */}
        <div
          className={`rounded-xl border border-white/[0.09] bg-[#222A34] p-3.5 ${
            expanded ? 'sm:col-span-5' : ''
          }`}
        >
          <p className="font-mono text-[9px] uppercase tracking-wider text-[#A0A8AE]">
            System Launcher
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {[
              { label: 'FM Radio', icon: Radio, active: true },
              { label: 'Nav', icon: Navigation, active: false },
              { label: 'Audio', icon: Volume2, active: false },
              { label: 'System', icon: Settings, active: false },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-1.5 rounded-lg border px-2 py-2 font-mono text-[10px] ${
                    item.active
                      ? 'border-[#C7F36B]/40 bg-[#C7F36B]/12 text-[#C7F36B]'
                      : 'border-white/[0.07] bg-[#171E26] text-[#F3F1E9]'
                  }`}
                >
                  <Icon className="h-3 w-3 shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function LivzaMockup({ expanded }: { expanded: boolean }) {
  return (
    <div
      className={`grid gap-3 rounded-2xl border border-white/[0.08] bg-[#101419] p-3.5 ${
        expanded ? 'sm:grid-cols-12' : 'sm:grid-cols-2'
      }`}
    >
      {/* Live Video Stage */}
      <div
        className={`flex flex-col justify-between rounded-xl border border-white/[0.09] bg-gradient-to-br from-[#222A34] to-[#171E26] p-3.5 ${
          expanded ? 'sm:col-span-6' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C7F36B] px-2 py-0.5 font-mono text-[9px] font-bold text-[#101419]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#101419]" />
            LIVE · WebRTC
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#101419]/80 px-2 py-0.5 font-mono text-[9px] text-[#F3F1E9]">
            <Users className="h-2.5 w-2.5 text-[#C7F36B]" />
            Stream Room
          </span>
        </div>

        <div className="my-4 rounded-xl border border-white/[0.07] bg-[#101419]/70 p-3 text-center">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#C7F36B]">
            Broadcast &amp; Replays
          </p>
          <p className="mt-1 text-xs text-[#A0A8AE]">
            Cached video playback · Public / Private rooms
          </p>
        </div>

        <div className="flex items-center justify-between font-mono text-[9px] text-[#A0A8AE]">
          <span>EN · AR · HI · DE · ES</span>
          <span className="text-[#C7F36B]">RTL Ready</span>
        </div>
      </div>

      {/* Real-time Socket Chat & Interaction Controls */}
      <div
        className={`flex flex-col justify-between rounded-xl border border-white/[0.09] bg-[#171E26] p-3.5 ${
          expanded ? 'sm:col-span-6' : ''
        }`}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase text-[#A0A8AE]">
            <MessageSquare className="h-3 w-3 text-[#C7F36B]" />
            <span>Socket Live Chat</span>
          </div>
          <div className="rounded-lg bg-[#222A34] px-2.5 py-1.5 text-[10px] text-[#F3F1E9]">
            <span className="font-mono text-[#C7F36B]">@user_01:</span> Great stream quality!
          </div>
          <div className="rounded-lg bg-[#222A34] px-2.5 py-1.5 text-[10px] text-[#A0A8AE]">
            <span className="font-mono text-[#F3F1E9]">@host:</span> Switching to hashtag Q&amp;A
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-2.5">
          <span className="rounded-lg border border-white/[0.08] bg-[#101419] px-2.5 py-1 font-mono text-[9px] text-[#A0A8AE]">
            Razorpay / GPay
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-[#C7F36B]/15 px-2.5 py-1 font-mono text-[9px] text-[#C7F36B]">
            <Heart className="h-3 w-3" />
            Interact
          </span>
        </div>
      </div>
    </div>
  );
}
