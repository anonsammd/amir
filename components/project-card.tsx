'use client';

import { motion } from 'framer-motion';
import { Project } from '@/lib/types';
import { YouTubeEmbed } from './youtube-embed';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const formattedIndex = (index + 1).toString().padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="studio-card w-full max-w-[300px] sm:max-w-[320px] mx-auto flex flex-col rounded-2xl p-3 group"
    >
      {/* 9:16 Vertical Embed Container */}
      <div className="w-full mb-3.5">
        <YouTubeEmbed
          videoId={project.youtubeId}
          title={project.title}
          source={project.source}
          sourceUrl={project.youtubeUrl}
          customThumbnail={project.customThumbnail}
        />
      </div>

      {/* Card Metadata */}
      <div className="flex flex-col px-1.5 pb-1.5 flex-1 justify-between">
        <div>
          {/* Number & Category Header */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[11px] font-bold text-[var(--brand-red-text)] tracking-wider uppercase">
              {formattedIndex} / {project.category.toUpperCase()}
            </span>
            {project.featured && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#FF3030]/10 border border-[#FF3030]/30 text-[10px] font-semibold text-[var(--brand-red-text)] tracking-wider uppercase">
                FEATURED
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-base sm:text-lg font-extrabold text-[var(--text-primary)] tracking-tight group-hover:text-[var(--brand-red-text)] transition-colors line-clamp-1 mb-1">
            {project.title}
          </h3>

          {/* Description */}
          {project.description && (
            <p className="text-xs text-[var(--text-muted)] font-normal leading-relaxed line-clamp-2">
              {project.description}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
