import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Box,
  Code2,
  Cpu,
  Eye,
  Layers,
  Mail,
  Sparkles,
  Tv,
} from 'lucide-react';
import { LuxuryScene3D } from './components/LuxuryScene3D';
import { HeroSculpture3D } from './components/HeroSculpture3D';
import { SkillCore3D } from './components/SkillCore3D';
import { TiltCard3D } from './components/TiltCard3D';
import { AnimatedCounter } from './components/AnimatedCounter';
import {
  SoftwareMiniStage,
  SoftwarePreviewModal,
} from './components/SoftwarePreviewModal';
import {
  ACHIEVEMENTS,
  CHANNELS,
  SKILL_PILLARS,
  SOFTWARE_PROJECTS,
  type SoftwareProject,
} from './data/portfolioData';

type FilterTab = 'all' | 'software' | 'webapp';

export function App() {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState<SoftwareProject | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress((window.scrollY / total) * 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProjects = SOFTWARE_PROJECTS.filter((p) =>
    filter === 'all' ? true : p.category === filter
  );

  const renderPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'youtube':
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#f0cf72]" fill="currentColor" aria-hidden="true">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
          </svg>
        );
      case 'instagram':
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-slate-200" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        );
      case 'tiktok':
        return (
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#f0cf72]" fill="currentColor" aria-hidden="true">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.7a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08Z" />
          </svg>
        );
      case 'x':
        return (
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-slate-200" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        );
      case 'email':
        return <Mail className="h-4 w-4 text-[#f0cf72]" />;
      default:
        return <Tv className="h-4 w-4 text-slate-200" />;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#050507] text-[#f4f4f6] overflow-x-hidden">
      {/* Global 3D Obsidian, Gold & Silver WebGL Backdrop */}
      <LuxuryScene3D />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 obsidian-grid opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(203,213,225,0.04)_45%,transparent_72%)] blur-3xl z-0"
      />

      {/* Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#d4af37] via-[#f5d77f] to-[#cbd5e1] transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top Glass Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050507]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d4af37]/45 bg-gradient-to-br from-[#d4af37]/25 to-black shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              <span className="font-display text-sm font-extrabold text-gold-chrome">
                EJ
              </span>
            </div>
            <div>
              <div className="font-display text-base font-bold tracking-wider text-gold-chrome">
                EL_JADATO
              </div>
              <div className="text-[10px] font-mono-tech uppercase tracking-[0.2em] text-slate-400">
                Jadato Industries
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.16em] text-slate-300">
            <a href="#achievements" className="hover:text-[#f0cf72] transition">
              Impact
            </a>
            <a href="#software" className="hover:text-[#f0cf72] transition">
              Software & Apps
            </a>
            <a href="#skills" className="hover:text-[#f0cf72] transition">
              Skills
            </a>
            <a href="#channels" className="hover:text-[#f0cf72] transition">
              Channels
            </a>
          </nav>

          <a
            href="mailto:eljadato@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-gradient-to-r from-[#d4af37]/15 to-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-[#f8e6a0] hover:border-[#f0cf72] hover:bg-[#d4af37]/25 transition"
          >
            <Mail className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">eljadato@gmail.com</span>
            <span className="sm:hidden">Contact</span>
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* HERO SECTION */}
        <section className="grid min-h-[calc(100vh-76px)] grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:py-8">
          <div className="relative z-20 lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-4 py-1.5 text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#f3d474]">
              <Sparkles className="h-3.5 w-3.5" />
              AI Media Automation • SaaS • 3D Engineering
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.1rem] xl:text-[3.65rem]">
              <span className="block text-silver-chrome">CRAFTING</span>
              <span className="block text-gold-chrome">JADATO</span>
              <span className="block text-white/95">SYSTEMS.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I&apos;m <strong className="text-white">El_Jadato</strong> — creator, AI systems
              builder, and full-stack developer behind{' '}
              <span className="text-[#f0cf72]">Montage AI Studio</span>,{' '}
              <span className="text-[#f0cf72]">Jadato Clipping</span>,{' '}
              <span className="text-[#f0cf72]">Jadato Debrief</span>, and{' '}
              <span className="text-[#f0cf72]">Jadato Edu</span>. Blending automated 9:16 video
              pipelines, Next.js web apps, and dark-luxury 3D craft across{' '}
              <span className="font-semibold text-white">1.92M+ YouTube views</span>.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#software"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f5d77f] to-[#dbe2ea] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-black shadow-[0_0_35px_rgba(212,175,55,0.3)] hover:scale-[1.02] transition"
              >
                Explore Software
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#channels"
                className="inline-flex items-center gap-2 rounded-full border border-slate-400/30 bg-white/[0.04] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-slate-100 hover:border-[#d4af37]/50 hover:bg-white/[0.08] transition"
              >
                My Channels
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono-tech text-slate-400">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#d4af37] shadow-[0_0_10px_#d4af37]" />
                1,929,014+ YOUTUBE VIEWS
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-slate-300 shadow-[0_0_10px_#e2e8f0]" />
                9,000+ FOLLOWERS
              </span>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-2 gold-halo">
              <HeroSculpture3D />
              <div className="pointer-events-none absolute left-5 top-5 rounded-xl border border-white/10 bg-black/65 px-3 py-2 backdrop-blur-md">
                <div className="text-[10px] font-mono-tech text-slate-400">WEBGL ENGINE</div>
                <div className="text-xs font-semibold text-[#f0cf72]">GOLD × CHROME CORE</div>
              </div>
              <div className="pointer-events-none absolute right-5 top-5 rounded-xl border border-white/10 bg-black/65 px-3 py-2 backdrop-blur-md text-right">
                <div className="text-[10px] font-mono-tech text-slate-400">DEPLOY TARGET</div>
                <div className="text-xs font-semibold text-slate-200">VERCEL READY</div>
              </div>
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS SECTION */}
        <section id="achievements" className="py-16 sm:py-20">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#d4af37]">
                <Award className="h-4 w-4" /> Verified Milestones
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl text-silver-chrome">
                Accomplishments &amp; Reach
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Measurable creator traction paired with hands-on AI pipelines and full-stack builds.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((item) => (
              <TiltCard3D key={item.label} accent={item.accent} className="p-6">
                <div className="text-[11px] font-mono-tech uppercase tracking-widest text-slate-400">
                  {item.label}
                </div>
                <div
                  className={`mt-3 font-display text-2xl sm:text-3xl lg:text-[1.55rem] xl:text-[1.78rem] font-extrabold tracking-tight whitespace-nowrap ${
                    item.accent === 'gold' ? 'text-gold-chrome' : 'text-silver-chrome'
                  }`}
                >
                  <AnimatedCounter target={item.value} suffix={item.suffix} />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                  {item.detail}
                </p>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* SOFTWARE & APPS PREVIEW SECTION */}
        <section id="software" className="py-16 sm:py-24">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#d4af37]">
                <Layers className="h-4 w-4" /> Software &amp; Interactive Previews
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl text-gold-chrome">
                The Jadato Ecosystem
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                A curated overview of my AI video editors, automated pipelines, deployed apps, and
                exploratory web prototypes — each paired with the exact skills behind the build.
              </p>
            </div>

            <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md self-start">
              {(
                [
                  { id: 'all', label: 'All (9)' },
                  { id: 'software', label: 'AI Studios (4)' },
                  { id: 'webapp', label: 'Web & Previews (5)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    filter === tab.id
                      ? 'bg-gradient-to-r from-[#d4af37] to-[#f0cf72] text-black shadow'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <TiltCard3D
                key={project.id}
                accent={project.accent}
                className="p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-mono-tech uppercase tracking-wider border ${
                        project.statusTone === 'gold'
                          ? 'border-[#d4af37]/40 bg-[#d4af37]/10 text-[#f5d77f]'
                          : project.statusTone === 'silver'
                            ? 'border-slate-300/30 bg-white/5 text-slate-200'
                            : 'border-amber-400/35 bg-amber-400/10 text-amber-200'
                      }`}
                    >
                      {project.status}
                    </span>
                    <span className="truncate text-[11px] font-mono-tech text-slate-400 text-right">
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <div className="mt-3">
                    <SoftwareMiniStage mode={project.previewMode} compact />
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] font-mono-tech text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3.5 py-1.5 text-xs font-semibold text-[#f5d77f] hover:bg-[#d4af37]/20 transition"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Inspect Preview
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition"
                      >
                        {project.isBuggyPreviewOnly ? 'WIP Link' : 'Live Site'}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        {/* SKILLS & ENGINEERING INTERESTS SECTION */}
        <section id="skills" className="py-16 sm:py-24">
          <div className="mb-10">
            <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#d4af37]">
              <Cpu className="h-4 w-4" /> Skills &amp; Technical Focus
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl text-silver-chrome">
              Capabilities &amp; Interests
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300">
              Select any pillar to morph the 3D core — reflecting hands-on tools, AI pipelines,
              content growth systems, and 3D engineering areas I build and experiment with.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <TiltCard3D accent={SKILL_PILLARS[activeSkillIdx].accent} className="p-6">
                <div className="flex items-center justify-between text-[11px] font-mono-tech text-slate-400">
                  <span>ACTIVE CORE</span>
                  <span className="text-[#f0cf72]">
                    0{activeSkillIdx + 1} / 0{SKILL_PILLARS.length}
                  </span>
                </div>
                <SkillCore3D activeIndex={activeSkillIdx} />
                <div className="mt-2 text-center">
                  <div className="font-display text-lg font-bold text-white">
                    {SKILL_PILLARS[activeSkillIdx].title}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    {SKILL_PILLARS[activeSkillIdx].subtitle}
                  </div>
                </div>
              </TiltCard3D>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SKILL_PILLARS.map((pillar, idx) => {
                const isActive = idx === activeSkillIdx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveSkillIdx(idx)}
                    onMouseEnter={() => setActiveSkillIdx(idx)}
                    className={`text-left rounded-2xl p-5 transition-all duration-300 border ${
                      isActive
                        ? 'luxury-glass border-[#d4af37]/60 gold-halo'
                        : 'bg-white/[0.02] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono-tech uppercase tracking-widest text-[#f0cf72]">
                        0{idx + 1}
                      </span>
                      {idx === 0 && <Code2 className="h-4 w-4 text-[#f0cf72]" />}
                      {idx === 1 && <Cpu className="h-4 w-4 text-slate-200" />}
                      {idx === 2 && <Tv className="h-4 w-4 text-[#f0cf72]" />}
                      {idx === 3 && <Box className="h-4 w-4 text-slate-200" />}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {pillar.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pillar.skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 text-[10px] font-mono-tech text-slate-200"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* CHANNELS & VENTURES SECTION */}
        <section id="channels" className="py-16 sm:py-24">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-[0.2em] text-[#d4af37]">
                <Tv className="h-4 w-4" /> Media &amp; Ventures
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-5xl text-gold-chrome">
                Channels &amp; Brands
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Official channels owned and operated across creator media, AI clipping, and Jadato
              Industries.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CHANNELS.map((channel) => (
              <TiltCard3D
                key={channel.id}
                accent={channel.accent}
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono-tech uppercase tracking-widest text-slate-400">
                      {channel.role}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono-tech border ${
                        channel.accent === 'gold'
                          ? 'border-[#d4af37]/40 bg-[#d4af37]/10 text-[#f5d77f]'
                          : 'border-slate-300/30 bg-white/5 text-slate-200'
                      }`}
                    >
                      {channel.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    {channel.name}
                  </h3>
                  <div className="mt-1 text-xs font-mono-tech text-[#f0cf72]">
                    {channel.metric}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {channel.description}
                  </p>
                </div>

                <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
                  {channel.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target={link.platform === 'email' ? undefined : '_blank'}
                      rel={link.platform === 'email' ? undefined : 'noreferrer'}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-[#d4af37]/45 hover:bg-[#d4af37]/10 transition"
                    >
                      <span className="flex items-center gap-2.5">
                        {renderPlatformIcon(link.platform)}
                        {link.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                    </a>
                  ))}
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-10 mt-12 border-t border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-slate-400 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-gold-chrome">EL_JADATO</span>
            <span>•</span>
            <span>Jadato Industries &amp; Jadato Clipping</span>
          </div>
          <div className="flex items-center gap-5 font-mono-tech">
            <a
              href="mailto:eljadato@gmail.com"
              className="text-slate-300 hover:text-[#f0cf72] transition"
            >
              eljadato@gmail.com
            </a>
            <span className="text-slate-600">|</span>
            <span>3D WebGL • Vercel Ready</span>
          </div>
        </div>
      </footer>

      <SoftwarePreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
