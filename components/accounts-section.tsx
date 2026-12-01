'use client';

import { SocialAccount } from '@/lib/types';
import { ExternalLink, Share2, Video } from 'lucide-react';
import { InstagramIcon, YouTubeIcon, TwitterIcon } from './brand-icons';

interface AccountsSectionProps {
  initialAccounts: SocialAccount[];
}

export function AccountsSection({ initialAccounts }: AccountsSectionProps) {
  const getPlatformIcon = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes('instagram')) return <InstagramIcon className="w-5 h-5 text-[var(--brand-red-text)]" />;
    if (p.includes('youtube')) return <YouTubeIcon className="w-5 h-5 text-[var(--brand-red-text)]" />;
    if (p.includes('twitter') || p.includes('x')) return <TwitterIcon className="w-5 h-5 text-[var(--brand-red-text)]" />;
    if (p.includes('tiktok')) return <Video className="w-5 h-5 text-[var(--brand-red-text)]" />;
    return <Share2 className="w-5 h-5 text-[var(--brand-red-text)]" />;
  };

  return (
    <section
      id="accounts"
      className="py-24 bg-[var(--bg-primary)] relative overflow-hidden border-t border-[var(--border-subtle)] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] mb-4 shadow-sm">
            <Share2 className="w-3.5 h-3.5 text-[var(--brand-red-text)]" />
            <span className="text-xs font-semibold tracking-[0.18em] text-[var(--text-muted)] uppercase">
              FEATURED FEEDS &amp; CHANNELS
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] uppercase tracking-tight mb-4">
            BUILT FOR <span className="text-gradient-pure-red">THE FEED.</span>
          </h2>

          <p className="text-base sm:text-lg text-[var(--text-muted)] font-normal leading-relaxed">
            Editing designed for platforms where the first few seconds matter.
          </p>
        </div>

        {/* Accounts Grid */}
        {initialAccounts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {initialAccounts.map((account) => (
              <a
                key={account.id}
                href={account.link}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-card group relative flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3030]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[var(--bg-secondary)] flex items-center justify-center border border-[var(--border-subtle)] group-hover:border-[#FF3030]/40 transition-colors">
                      {getPlatformIcon(account.platform)}
                    </div>
                    <span className="p-2.5 rounded-xl bg-[var(--bg-secondary)] text-[var(--text-muted)] group-hover:text-white group-hover:bg-[#FF3030] border border-[var(--border-subtle)] group-hover:border-[#FF3030] transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[var(--text-primary)] tracking-tight group-hover:text-[var(--brand-red-text)] transition-colors mb-1">
                    {account.name}
                  </h3>

                  {account.handle && (
                    <div className="text-xs font-semibold text-[var(--brand-red-text)] tracking-wider uppercase mb-3">
                      {account.handle}
                    </div>
                  )}

                  {account.description && (
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-3">
                      {account.description}
                    </p>
                  )}
                </div>

                <div className="pt-4 mt-5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">
                  <span>Visit Channel / Feed</span>
                  <span className="text-[var(--brand-red-text)] font-bold group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-sm text-[var(--text-muted)]">
            No social channels listed at the moment.
          </div>
        )}
      </div>
    </section>
  );
}
