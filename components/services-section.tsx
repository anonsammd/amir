'use client';

import { motion } from 'framer-motion';
import {
  Palette,
  Video,
  Sparkles,
  ArrowUpRight,
  PenTool,
  SwatchBook,
  LayoutGrid,
  Presentation,
  Clapperboard,
  Smartphone,
  WandSparkles,
  AudioWaveform,
} from 'lucide-react';

export function ServicesSection() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const services = [
    {
      title: 'Branding & Designing',
      subtitle: 'Visual identity systems that leave a lasting impression',
      icon: Palette,
      description:
        'We craft distinctive brand aesthetics, graphic assets, and visual systems that align with your voice and elevate your market presence.',
      bulletPoints: [
        {
          text: 'Comprehensive Visual Identity & Logo Systems',
          icon: PenTool,
        },
        {
          text: 'Custom Typography, Palettes & Brand Guidelines',
          icon: SwatchBook,
        },
        {
          text: 'High-Impact Social Media Graphics & Banners',
          icon: LayoutGrid,
        },
        {
          text: 'Pitch Decks, Marketing Collateral & Print Assets',
          icon: Presentation,
        },
      ],
    },
    {
      title: 'Video & Motion',
      subtitle: 'Cinematic storytelling and scroll-stopping motion design',
      icon: Video,
      description:
        'Transforming raw footage into engaging visual stories. Specialized in pacing, rhythm, color grading, and dynamic motion graphics.',
      bulletPoints: [
        {
          text: 'Cinematic Event Films & Brand Promos',
          icon: Clapperboard,
        },
        {
          text: 'Scroll-Stopping Short-Form Reels & TikToks (9:16)',
          icon: Smartphone,
        },
        {
          text: 'Motion Graphics, VFX & Kinetic Typography',
          icon: WandSparkles,
        },
        {
          text: 'Professional Audio Editing, Sound Design & Color Grading',
          icon: AudioWaveform,
        },
      ],
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-[var(--bg-primary)] relative overflow-hidden border-t border-[var(--border-subtle)] transition-colors duration-300"
    >
      {/* Background Red Glow Accent */}
      <div className="absolute top-1/2 left-10 w-[500px] h-[500px] bg-red-radial rounded-full pointer-events-none blur-3xl opacity-25 dark:opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[var(--brand-red-text)]" />
            <span className="text-xs font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              PROFESSIONAL EXPERTISE
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] uppercase tracking-tight mb-4">
            WHAT WE <span className="text-gradient-pure-red">DELIVER.</span>
          </h2>

          <p className="text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed">
            End-to-end creative direction tailored to build authority, capture attention, and drive results.
          </p>
        </div>

        {/* Services Grid (2 Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="studio-card relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between group overflow-hidden"
              >
                {/* Top Accent Line */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF3030]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Icon & Badge Header */}
                  <div className="flex items-center justify-between mb-7">
                    <div className="w-14 h-14 rounded-2xl bg-[#FF3030]/10 border border-[#FF3030]/25 text-[var(--brand-red-text)] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#FF3030] group-hover:text-white transition-all duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                      0{idx + 1} / SERVICE
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] uppercase tracking-tight mb-2 group-hover:text-[var(--brand-red-text)] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--brand-red-text)] uppercase tracking-[0.14em] mb-5">
                    {service.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed mb-8">
                    {service.description}
                  </p>

                  {/* Bullet Points */}
                  <div className="space-y-3.5 mb-10 pt-6 border-t border-[var(--border-subtle)]">
                    {service.bulletPoints.map((point) => {
                      const PointIcon = point.icon;
                      return (
                        <div key={point.text} className="flex items-center gap-3.5">
                          <span className="w-8 h-8 rounded-lg bg-[#FF3030]/10 border border-[#FF3030]/25 text-[var(--brand-red-text)] flex items-center justify-center shrink-0">
                            <PointIcon className="w-4 h-4" />
                          </span>
                          <span className="text-sm text-[var(--text-primary)] font-medium leading-snug">
                            {point.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="w-full min-h-[52px] py-4 px-5 rounded-2xl bg-[var(--bg-secondary)] hover:bg-[#FF3030] text-[var(--text-primary)] hover:text-white border border-[var(--border-subtle)] hover:border-[#FF3030] text-xs font-bold uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 group-hover:shadow-[0_10px_25px_rgba(255,48,48,0.22)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3030]"
                >
                  <span>Inquire About {service.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
