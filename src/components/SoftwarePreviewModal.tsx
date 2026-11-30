import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Film,
  Layers,
  Mic,
  Play,
  Sparkles,
  Terminal,
  Trophy,
  Volume2,
  X,
} from 'lucide-react';
import type { PreviewMode, SoftwareProject } from '../data/portfolioData';

interface SoftwarePreviewModalProps {
  project: SoftwareProject | null;
  onClose: () => void;
}

/**
 * Miniature interactive studio preview rendered inside both cards and the full detail modal.
 */
export function SoftwareMiniStage({
  mode,
  compact = false,
}: {
  mode: PreviewMode;
  compact?: boolean;
}) {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPulse((p) => (p + 1) % 100), 900);
    return () => clearInterval(id);
  }, []);

  const heightCls = compact ? 'h-36' : 'h-60';

  if (mode === 'timeline') {
    return (
      <div
        className={`${heightCls} relative overflow-hidden rounded-xl border border-[#d4af37]/25 bg-[#07070b] p-3 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-400">
          <span className="flex items-center gap-1.5 text-[#f0cf72]">
            <Film className="h-3 w-3" /> TIMELINE • 4K 60FPS
          </span>
          <span>00:14:{String(12 + (pulse % 40)).padStart(2, '0')}</span>
        </div>
        <div className="space-y-1.5 my-auto">
          <div className="flex items-center gap-1.5">
            <span className="w-8 text-[9px] font-mono-tech text-slate-500">V1</span>
            <div className="flex-1 flex gap-1">
              <div className="h-5 flex-[2] rounded bg-gradient-to-r from-[#d4af37]/40 to-[#f0cf72]/25 border border-[#d4af37]/40 px-1.5 flex items-center text-[9px] text-[#fbe7a2]">
                Hook B-Roll
              </div>
              <div className="h-5 flex-[3] rounded bg-slate-800/80 border border-slate-500/30 px-1.5 flex items-center text-[9px] text-slate-200">
                AI Cut #2
              </div>
              <div className="h-5 flex-[2] rounded bg-[#d4af37]/25 border border-[#d4af37]/30 px-1.5 flex items-center text-[9px] text-[#f0cf72]">
                Zoom
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-8 text-[9px] font-mono-tech text-slate-500">VO</span>
            <div className="flex-1 h-4 rounded bg-emerald-950/50 border border-emerald-400/25 flex items-center gap-0.5 px-1.5 overflow-hidden">
              {Array.from({ length: 24 }).map((_, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full bg-emerald-300/75"
                  style={{ height: `${30 + ((i * 23 + pulse * 7) % 65)}%` }}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-8 text-[9px] font-mono-tech text-slate-500">CAP</span>
            <div className="flex-1 h-4 rounded bg-slate-900/90 border border-white/10 px-2 flex items-center justify-between text-[9px] font-mono-tech text-slate-300">
              <span>AI AUTO-DUCKING</span>
              <span className="text-[#f0cf72]">ACTIVE</span>
            </div>
          </div>
        </div>
        <div
          className="pointer-events-none absolute top-7 bottom-2 w-0.5 bg-gradient-to-b from-[#f5d77f] to-white shadow-[0_0_10px_#f5d77f]"
          style={{ left: `${25 + (pulse % 55)}%`, transition: 'left 750ms linear' }}
        />
      </div>
    );
  }

  if (mode === 'clipping') {
    return (
      <div
        className={`${heightCls} relative overflow-hidden rounded-xl border border-slate-300/20 bg-[#07080c] p-3 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-300">
          <span className="flex items-center gap-1.5">
            <Volume2 className="h-3 w-3 text-[#f0cf72]" /> MASTERING -14 LUFS
          </span>
          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px]">VIDSTAB 2-PASS</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          {[
            { label: 'BUZZ SCORE', val: '94/100', tone: 'text-[#f0cf72]' },
            { label: 'WHISPER', val: 'SYNCED', tone: 'text-slate-100' },
            { label: 'BGM DUCK', val: '-18 dB', tone: 'text-emerald-300' },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-white/10 bg-black/50 p-2 text-center"
            >
              <div className="text-[8px] font-mono-tech text-slate-500">{item.label}</div>
              <div className={`text-xs font-bold mt-0.5 ${item.tone}`}>{item.val}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1 h-4">
          {Array.from({ length: 28 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-slate-500 to-[#f0cf72]"
              style={{ height: `${25 + ((i * 19 + pulse * 11) % 75)}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'debrief') {
    return (
      <div
        className={`${heightCls} relative overflow-hidden rounded-xl border border-[#d4af37]/25 bg-[#08080c] p-3 flex items-center gap-3`}
      >
        <div className="aspect-[9/16] h-full rounded-lg border border-[#d4af37]/40 bg-gradient-to-b from-[#16141c] to-[#050507] p-2 flex flex-col justify-between shrink-0">
          <span className="text-[8px] font-mono-tech text-[#f0cf72]">9:16 REEL</span>
          <div className="rounded bg-black/70 border border-white/10 p-1 text-center text-[8px] font-bold text-white">
            MATCH DEBRIEF
          </div>
          <span className="text-[7px] font-mono-tech text-slate-400">1080×1920</span>
        </div>
        <div className="flex-1 space-y-1.5 text-[10px]">
          <div className="flex items-center gap-1.5 text-[#f0cf72] font-mono-tech text-[9px]">
            <Mic className="h-3 w-3" /> SCENE QUEUE • REMOTION
          </div>
          <div className="rounded border border-white/10 bg-white/[0.03] px-2 py-1 text-slate-300">
            Scene 01 — Tactical Intro + Voiceover
          </div>
          <div className="rounded border border-[#d4af37]/30 bg-[#d4af37]/10 px-2 py-1 text-[#fbe7a2]">
            Scene 02 — Visual Swap & ASS Subtitles
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'edu') {
    return (
      <div
        className={`${heightCls} relative overflow-hidden rounded-xl border border-slate-300/20 bg-[#08090e] p-3 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono-tech text-slate-300">
          <span>JADATO EDU • STUDENT OS</span>
          <span className="text-[#f0cf72]">POMODORO 25:00</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 my-auto text-[9px]">
          <div className="rounded border border-[#d4af37]/35 bg-[#d4af37]/10 p-2 text-[#fbe7a2]">
            Q1 • Do First
          </div>
          <div className="rounded border border-slate-400/25 bg-white/[0.04] p-2 text-slate-200">
            Q2 • Schedule
          </div>
          <div className="rounded border border-white/10 bg-black/40 p-2 text-slate-400">
            Flashcards • 92%
          </div>
          <div className="rounded border border-white/10 bg-black/40 p-2 text-slate-400">
            GPA Analytics
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'kickwatch') {
    return (
      <div
        className={`${heightCls} relative overflow-hidden rounded-xl border border-[#d4af37]/30 bg-[#07090e] p-3 flex flex-col justify-between`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono-tech">
          <span className="flex items-center gap-1 text-emerald-400">
            <CheckCircle2 className="h-3 w-3" /> LIVE DEPLOYED
          </span>
          <span className="text-slate-400">WATCHLIST + CRON</span>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-slate-400">Champions Night</div>
            <div className="text-xs font-semibold text-white">Match Rating: 9.2 ★</div>
          </div>
          <Trophy className="h-5 w-5 text-[#f0cf72]" />
        </div>
        <div className="flex items-center justify-between text-[9px] font-mono-tech text-slate-400">
          <span>RLS FRIENDS FEED</span>
          <span className="text-[#f0cf72]">EMAIL ALERT ON</span>
        </div>
      </div>
    );
  }

  // Unified rich preview card for ScoreMate, Propify, Listify AI, PrepMatrix AI
  const previewMeta: Record<
    Exclude<PreviewMode, 'timeline' | 'clipping' | 'debrief' | 'edu' | 'kickwatch'>,
    { header: string; pill: string; rows: string[] }
  > = {
    scoremate: {
      header: 'SCOREMATE • ARCHIVE PREVIEW',
      pill: 'WIP PROTOTYPE',
      rows: ['Matchday UI Shell', 'Firebase Static Host', 'Preview Snapshot Only'],
    },
    propify: {
      header: 'PROPIFY • STRATEGY ENGINE',
      pill: '6 HTML THEMES',
      rows: ['AI Marketing Plan', 'One-Click PDF Export', '6-Theme HTML Output'],
    },
    listify: {
      header: 'LISTIFY AI • VISION SAAS',
      pill: 'CLAUDE + SERPAPI',
      rows: ['Photo → Specs Extract', 'Market Price Lookup', 'SEO Product Copy'],
    },
    prepmatrix: {
      header: 'PREPMATRIX AI • EXAM LAB',
      pill: 'QUIZ & FLASHCARDS',
      rows: ['PDF / DOCX Ingestion', 'Timed Exam Simulator', 'Instant AI Feedback'],
    },
  };

  const info = previewMeta[mode];

  return (
    <div
      className={`${heightCls} relative overflow-hidden rounded-xl border border-white/15 bg-[#08080c] p-3 flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between text-[10px] font-mono-tech">
        <span className="text-slate-300 flex items-center gap-1">
          <Layers className="h-3 w-3 text-[#f0cf72]" /> {info.header}
        </span>
        <span className="rounded border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 text-[8px] text-amber-200">
          {info.pill}
        </span>
      </div>
      <div className="space-y-1.5 my-auto">
        {info.rows.map((r) => (
          <div
            key={r}
            className="flex items-center justify-between rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-slate-300"
          >
            <span>{r}</span>
            <Sparkles className="h-3 w-3 text-[#d4af37]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SoftwarePreviewModal({ project, onClose }: SoftwarePreviewModalProps) {
  const [copied, setCopied] = useState(false);

  if (!project) return null;

  const copyCommand = async () => {
    if (!project.launchCommand) return;
    try {
      await navigator.clipboard.writeText(project.launchCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl luxury-glass border-luxury-gold p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/5 p-2 text-slate-300 hover:border-[#d4af37]/50 hover:text-white transition"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2.5 pr-10">
          <span className="rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-1 text-[11px] font-mono-tech uppercase tracking-wider text-[#f0cf72]">
            {project.status}
          </span>
          <span className="text-xs font-mono-tech text-slate-400">{project.subtitle}</span>
        </div>

        <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-gold-chrome">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.description}</p>

        <div className="mt-5">
          <SoftwareMiniStage mode={project.previewMode} />
        </div>

        <div className="mt-5">
          <div className="text-[11px] font-mono-tech uppercase tracking-widest text-slate-400">
            Architecture & Highlights
          </div>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-200">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <Play className="mt-1 h-3 w-3 shrink-0 text-[#d4af37]" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <div className="text-[11px] font-mono-tech uppercase tracking-widest text-slate-400">
            Associated Skills
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-400/20 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {project.launchCommand && (
          <div className="mt-5 rounded-xl border border-[#d4af37]/30 bg-black/60 p-3">
            <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#f0cf72]">
              <span className="flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5" /> LOCAL ELECTRON LAUNCH
              </span>
              <button
                onClick={copyCommand}
                className="flex items-center gap-1 rounded px-2 py-0.5 hover:bg-white/10 text-slate-200 transition"
              >
                <Copy className="h-3 w-3" />
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <code className="mt-1.5 block overflow-x-auto text-xs font-mono-tech text-slate-300">
              {project.launchCommand}
            </code>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          {project.isBuggyPreviewOnly && (
            <span className="text-xs text-amber-300/90">
              Preview showcase only — early experimental build with known WIP bugs.
            </span>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f5d77f] to-[#cbd5e1] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black shadow-lg hover:brightness-110 transition"
            >
              {project.isBuggyPreviewOnly ? 'Open Preview Build' : 'Launch Live App'}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
