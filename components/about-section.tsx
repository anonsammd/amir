'use client';

import { UserCheck, Sparkles, Clock, Target, Sliders } from 'lucide-react';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 bg-[var(--bg-primary)] relative overflow-hidden border-t border-[var(--border-subtle)] transition-colors duration-300"
    >
      {/* Red Radial Background Accent */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-red-radial rounded-full pointer-events-none blur-3xl opacity-25 dark:opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Creative Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="studio-card relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden p-4">
              <div className="relative w-full h-full rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] p-8 flex flex-col justify-between overflow-hidden">
                {/* Background Grid Accent */}
                <div
                  className="absolute inset-0 opacity-10 dark:opacity-15 pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(#ff3030 1px, transparent 1px)`,
                    backgroundSize: '20px 20px',
                  }}
                />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF3030]/10 border border-[#FF3030]/30 text-xs font-semibold text-[var(--brand-red-text)] uppercase mb-5">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Creative Editor</span>
                  </div>
                  <h3 className="text-3xl font-black text-[var(--text-primary)] uppercase tracking-tight">
                    AAMIR SAIFI
                  </h3>
                  <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-widest mt-1">
                    FOUNDER @ DOPEXCREATION
                  </p>
                </div>

                <div className="relative z-10 py-8 border-y border-[var(--border-subtle)]">
                  <div className="text-4xl font-black text-[var(--brand-red-text)]">4+ YEARS</div>
                  <div className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mt-1.5">
                    PERFECTING THE TIMELINE
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-between text-xs font-semibold text-[var(--text-muted)] tracking-wider">
                  <span>PREMIERE PRO / AFTER EFFECTS</span>
                  <Sparkles className="w-4 h-4 text-[var(--brand-red-text)]" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Copy & Editorial Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] mb-4 self-start shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[var(--brand-red-text)]" />
              <span className="text-xs font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
                BEHIND THE TIMELINE
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] uppercase tracking-tight mb-6">
              BEHIND EVERY <span className="text-gradient-pure-red">FRAME.</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed mb-10">
              <p>
                I&apos;m Aamir Saifi, a Brand Designer &amp; Professional Video Editor behind DopexCreation.
                I create distinctive brand identities and compelling visual stories that bring ideas to life. From logo design and brand visuals to cinematic edits, event films, and engaging social media content, I combine creativity, precision, and storytelling to craft visuals that make a lasting impression.
              </p>
              <p>
                My approach is simple: build brands with purpose, create videos with impact, and make every visual count.{' '}
                <span className="text-[var(--text-primary)] font-semibold">
                  Design with Purpose. Edit with Emotion. Create with Impact.
                </span>
              </p>
            </div>

            {/* Three Editorial Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--border-subtle)]">
              <div className="studio-card rounded-2xl p-5">
                <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--brand-red-text)] mb-3">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-base font-bold text-[var(--text-primary)] tracking-tight mb-1">4+ Years</div>
                <div className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Video editing experience across diverse projects.
                </div>
              </div>

              <div className="studio-card rounded-2xl p-5">
                <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--brand-red-text)] mb-3">
                  <Target className="w-4 h-4" />
                </div>
                <div className="text-base font-bold text-[var(--text-primary)] tracking-tight mb-1">Story First</div>
                <div className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Every edit starts with the core message and narrative.
                </div>
              </div>

              <div className="studio-card rounded-2xl p-5">
                <div className="w-9 h-9 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--brand-red-text)] mb-3">
                  <Sliders className="w-4 h-4" />
                </div>
                <div className="text-base font-bold text-[var(--text-primary)] tracking-tight mb-1">Detail Driven</div>
                <div className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Timing, sound design, color, and transitions matter.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
