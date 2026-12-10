import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/site';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const menuButton = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const current = [...siteConfig.navItems].reverse().find(item =>
        (document.querySelector(item.href)?.getBoundingClientRect().top ?? Infinity) <= 150);
      setActive(current?.href ?? '');
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setMobileMenuOpen(false); menuButton.current?.focus(); }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMobileMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1680px)');
    const closeOnDesktop = () => { if (desktop.matches) setMobileMenuOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-[#E5EAF0]'
          : 'bg-white/80 backdrop-blur-sm border-b border-[#E5EAF0]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between nav-row">
          {/* Brand Wordmark / Official Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-[#1269A8] rounded-md px-1 py-1"
            aria-label="Amanah Careers - Return to top"
          >
            <img
              src="/amanah-careers-logo-transparent.png"
              alt="Amanah Careers"
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-200 group-hover:opacity-95"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="desktop-navigation">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-current={active === item.href ? 'location' : undefined}
                className="nav-link text-sm font-medium text-[#526477] hover:text-[#152D46] px-3.5 py-2 rounded-lg transition-colors hover:bg-[#F7F9FC] focus:outline-none focus:ring-2 focus:ring-[#1269A8]/40"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA Button */}
          <div className="desktop-cta">
            <a
              href={siteConfig.forms.client}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1269A8] hover:bg-[#1686D9] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-xs hover:shadow transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-[#1269A8] focus:ring-offset-2"
            >
              <span>Apply for Career Support</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="mobile-menu-control">
            <button
              type="button"
              ref={menuButton}
              aria-controls={mobileMenuOpen ? 'mobile-navigation' : undefined}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="menu-toggle p-2 rounded-lg text-[#152D46] hover:bg-[#F7F9FC] focus:outline-none focus:ring-2 focus:ring-[#1269A8]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-drawer bg-white border-b border-[#E5EAF0] shadow-lg">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {siteConfig.navItems.map((item) => (
              <React.Fragment key={item.label}>
                <a
                  href={item.href}
                  aria-current={active === item.href ? 'location' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-medium text-[#152D46] hover:bg-[#F7F9FC] hover:text-[#1269A8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1269A8]"
                >
                  {item.label}
                </a>
              </React.Fragment>
            ))}
            <div className="pt-4 border-t border-[#E5EAF0] mt-3">
              <a
                href={siteConfig.forms.client}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-[#1269A8] hover:bg-[#1686D9] text-white text-base font-semibold px-5 py-3 rounded-lg shadow-xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#1269A8]"
              >
                <span>Apply for Career Support</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
