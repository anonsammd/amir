'use client';

import Image from 'next/image';
import { ArrowUp } from 'lucide-react';

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--bg-primary)] border-t border-[var(--border-subtle)] py-12 text-[var(--text-muted)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-[var(--border-subtle)]">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#111114] px-2.5 py-1 dark:bg-transparent dark:px-0 dark:py-0 shadow-sm dark:shadow-none">
              <div className="w-12 h-8 relative">
                <Image src="/new_logo_dopexcreation.png" alt="DopexCreation Logo" fill className="object-contain" />
              </div>
            </div>
            <span className="text-[var(--text-primary)] tracking-tighter text-sm font-bold uppercase">
              DOPEX<span className="text-[var(--brand-red-text)]">CREATION</span>
            </span>
          </div>

          {/* Nav Quick Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-xs font-semibold uppercase tracking-wider" aria-label="Footer Navigation">
            <a href="#home" className="hover:text-[var(--text-primary)] transition-colors">
              Home
            </a>
            <a href="#services" className="hover:text-[var(--text-primary)] transition-colors">
              Services
            </a>
            <a href="#reels" className="hover:text-[var(--text-primary)] transition-colors">
              Work
            </a>
            <a href="#accounts" className="hover:text-[var(--text-primary)] transition-colors">
              Accounts
            </a>
            <a href="#about" className="hover:text-[var(--text-primary)] transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-[var(--text-primary)] transition-colors">
              Contact
            </a>
          </nav>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[40px] flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[#FF3030] text-xs font-semibold uppercase text-[var(--text-primary)] transition-colors cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3030]"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[var(--brand-red-text)]" />
          </button>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <div>
            © {new Date().getFullYear()} DopexCreation · Aamir Saifi. All rights reserved.
          </div>
          <div className="text-[var(--text-muted)]">
            Brand Design &amp; Video Editing Studio
          </div>
        </div>
      </div>
    </footer>
  );
}
