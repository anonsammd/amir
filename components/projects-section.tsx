'use client';

import { useState } from 'react';
import { Project } from '@/lib/types';
import { ProjectCard } from './project-card';
import { Film } from 'lucide-react';

interface ProjectsSectionProps {
  initialProjects: Project[];
}

export function ProjectsSection({ initialProjects }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Extract unique categories
  const categories = ['ALL', ...Array.from(new Set(initialProjects.map((p) => p.category.toUpperCase())))];

  const filteredProjects =
    selectedCategory === 'ALL'
      ? initialProjects
      : initialProjects.filter((p) => p.category.toUpperCase() === selectedCategory);

  return (
    <section
      id="reels"
      className="py-24 bg-[var(--bg-primary)] relative overflow-hidden border-t border-[var(--border-subtle)] transition-colors duration-300"
    >
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-red-radial rounded-full pointer-events-none blur-3xl opacity-25 dark:opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] mb-4 shadow-sm">
            <Film className="w-3.5 h-3.5 text-[var(--brand-red-text)]" />
            <span className="text-xs font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              THE SHOWREEL COLLECTION
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] uppercase tracking-tight mb-4">
            WORK THAT <span className="text-gradient-pure-red">SPEAKS.</span>
          </h2>

          <p className="text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed">
            A selection of edits built to capture attention, create emotion, and tell better stories.
          </p>
        </div>

        {/* Category Filters */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`min-h-[40px] px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3030] ${
                    active
                      ? 'bg-[#FF3030] text-white border border-[#FF3030] shadow-[0_6px_18px_rgba(255,48,48,0.3)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[#FF3030]/50 shadow-sm'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.id} project={project} index={idx} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="studio-card flex flex-col items-center justify-center py-20 px-6 text-center rounded-3xl max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--brand-red-text)] mb-4">
              <Film className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
              No Showreel Edits Found
            </h3>
            <p className="text-sm text-[var(--text-muted)]">
              There are currently no projects matching this category. Check back soon for fresh edits!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
