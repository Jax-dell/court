'use client';

import React, {useState, useEffect} from 'react';
import {Menu, X} from 'lucide-react';

interface HeaderNavbarProps {
  onNavigate: (sectionId: string) => void;
  onQuickBook: () => void;
}

export default function HeaderNavbar({
  onNavigate,
  onQuickBook,
}: HeaderNavbarProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        {id: 'community', key: 'community'},
        {id: 'schedule', key: 'schedule'},
        {id: 'programs', key: 'programs'},
      ];

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            setActiveSection(sec.key);
            return;
          }
        }
      }
      setActiveSection('hero');
    };

    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    {label: 'Home', target: 'hero', key: 'hero'},
    {label: 'Programs', target: 'programs', key: 'programs'},
    {label: 'Schedule', target: 'schedule', key: 'schedule'},
    {label: 'Community', target: 'community', key: 'community'},
    {label: 'Join Us', target: 'community', key: 'join'},
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string,
    key: string
  ) => {
    e.preventDefault();
    setActiveSection(key);
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent py-5 md:py-7">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero', 'hero')}
          className="font-display-slanted text-2xl sm:text-3xl md:text-[34px] text-white tracking-wider whitespace-nowrap shrink-0 inline-block -skew-x-10 hover:opacity-90 hover:scale-[1.02] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white"
        >
          COURT ACTION
        </a>

        {/* Zone 2: 5 Concise Single-Line Navigation Links with Group Hover Underline Animation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 lg:gap-10"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.key;
            return (
              <a
                key={item.key}
                href={`#${item.target}`}
                onClick={(e) => handleLinkClick(e, item.target, item.key)}
                className={`group relative text-[15px] font-semibold tracking-wide text-white whitespace-nowrap shrink-0 py-1.5 transition-all duration-200 ${
                  isActive
                    ? 'opacity-100'
                    : 'opacity-85 hover:opacity-100 hover:-translate-y-0.5'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`pointer-events-none absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-white transition-transform duration-300 ease-out origin-left ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: White rounded-rectangle Get Started button with smooth hover animation */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onQuickBook}
            className="px-6 py-2.5 bg-white text-[#0F2942] text-sm md:text-[15px] font-bold rounded-md shadow-md hover:bg-[#E86A33] hover:text-white hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get Started
          </button>

          <button
            type="button"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-md bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1666B4]/95 backdrop-blur-xl border-b border-white/20 px-6 py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={`#${item.target}`}
              onClick={(e) => handleLinkClick(e, item.target, item.key)}
              className="block py-2.5 text-base font-semibold text-white border-b border-white/10 last:border-none"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
