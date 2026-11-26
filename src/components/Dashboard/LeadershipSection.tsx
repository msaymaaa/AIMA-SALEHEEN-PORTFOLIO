import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Award } from 'lucide-react';
import { projects } from '../../data/projects';

interface LeadershipSectionProps {
  onExploreProject: (projectId: string) => void;
  onCursorChange: (type: 'default' | 'interactive') => void;
}

export function LeadershipSection({
  onExploreProject,
  onCursorChange,
}: LeadershipSectionProps) {
  const [logoError, setLogoError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const mentorNexus = projects.find((project) => project.id === 'mentornexus');

  const motionProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="leadership"
      className="scroll-mt-24 py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-10 border-t border-white/5"
    >
      {/* Section Header */}
      <motion.div
        {...motionProps}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#e5c158]">
            <Award className="w-4 h-4 shrink-0" />
            <span className="tracking-widest uppercase">
              Global Fellowship &amp; Social Impact
            </span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight text-balance">
            Leadership &amp; Recognition<span className="text-[#d4af37]">.</span>
          </h2>
        </div>

        <p className="text-xs sm:text-sm font-sans text-slate-400 max-w-md leading-relaxed">
          Honors and global leadership cohorts advancing social innovation and accessible mentorship.
        </p>
      </motion.div>

      {/* Fellowship Recognition Card — Dark Obsidian & Subtle Gold */}
      <motion.article
        {...motionProps}
        onMouseEnter={() => onCursorChange('interactive')}
        onMouseLeave={() => onCursorChange('default')}
        className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0e0d0a] via-[#090a0f] to-[#060609] border border-[#d4af37]/25 hover:border-[#d4af37]/45 transition-colors duration-200 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.85)]"
      >
        {/* Subtle Gold Top Hairline & Obsidian Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-80 h-80 rounded-full bg-[#d4af37]/[0.06] blur-3xl"
        />

        <div className="relative p-6 sm:p-10 lg:p-12 space-y-8">
          {/* Top Row: Official Emblem + Fellowship Headline */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-8 border-b border-white/[0.07]">
            <div className="space-y-4 max-w-3xl">
              {/* Clean Unboxed Metadata */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono tracking-wide text-[#e5c158]">
                <span>Millennium Campus Network</span>
                <span aria-hidden="true" className="text-[#d4af37]/50">
                  ·
                </span>
                <span>Millennium Fellow</span>
                <span aria-hidden="true" className="text-[#d4af37]/50">
                  ·
                </span>
                <span className="tabular-nums">Class of 2026</span>
              </div>

              <h3 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight text-balance">
                Millennium Fellowship — Class of 2026
              </h3>

              <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed max-w-2xl">
                Selected as a Millennium Fellow for the Class of 2026, a global leadership program
                empowering student changemakers to advance the UN Sustainable Development Goals.
                Through this fellowship, I am developing leadership and social innovation
                capabilities while advancing MentorNexus, a technology-driven initiative designed
                to make mentorship and knowledge-sharing more accessible.
              </p>
            </div>

            {/* Official Millennium Fellowship Logo Plate */}
            <div className="shrink-0 flex flex-col items-start lg:items-end gap-3">
              {!logoError ? (
                <div className="rounded-xl bg-[#fcfcfa] px-4 py-2.5 border border-[#d4af37]/30 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                  <img
                    src="/assets/aistudio/image_a656e5df.png"
                    alt="Millennium Fellowship official logo"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-11 sm:h-12 w-auto object-contain block"
                  />
                </div>
              ) : (
                <div className="rounded-xl bg-[#12110e] px-5 py-3 border border-[#d4af37]/35">
                  <span className="font-display font-bold text-sm tracking-wide text-[#f3dc93]">
                    Millennium Fellowship
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Structured Credential Details (Whitespace & Hairline Dividers — No Nested Boxes) */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            <div className="space-y-1.5">
              <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Organization
              </dt>
              <dd className="text-sm sm:text-base font-medium text-white">
                Millennium Campus Network
              </dd>
            </div>

            <div className="space-y-1.5 sm:border-l sm:border-white/[0.07] sm:pl-8">
              <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Designation
              </dt>
              <dd className="text-sm sm:text-base font-medium text-[#f3dc93]">
                Millennium Fellow
              </dd>
            </div>

            <div className="space-y-1.5 sm:border-l sm:border-white/[0.07] sm:pl-8">
              <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Cohort
              </dt>
              <dd className="text-sm sm:text-base font-medium text-white tabular-nums">
                Class of 2026
              </dd>
            </div>
          </dl>

          {/* Associated Social Impact Initiative Link to Existing MentorNexus Project */}
          {mentorNexus && (
            <div className="pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm">
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Social Impact Initiative
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="font-display font-bold text-white">
                  {mentorNexus.title}
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {mentorNexus.category}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onExploreProject(mentorNexus.id)}
                onMouseEnter={() => onCursorChange('interactive')}
                onMouseLeave={() => onCursorChange('default')}
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] px-5 py-2 rounded-xl bg-[#d4af37]/10 hover:bg-[#d4af37]/20 border border-[#d4af37]/35 hover:border-[#d4af37]/60 text-[#f3dc93] hover:text-white font-mono text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]/60"
              >
                <span>Explore Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          )}
        </div>
      </motion.article>
    </section>
  );
}
