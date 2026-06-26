import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#hero', id: 'hero' },
    { label: 'Features', href: '#features', id: 'features' },
    { label: 'Workflow', href: '#workflow', id: 'workflow' },
    { label: 'Console', href: '#dashboard', id: 'dashboard' },
    { label: 'Pricing', href: '#pricing', id: 'pricing' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
  ];

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // Trigger when section occupies the mid-to-top viewport
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-border-muted bg-[#172B36]/75 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 text-2xl font-bold font-jb text-arctic-powder">
          <svg className="w-8 h-8 text-forsythia animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span>Aether<span className="text-deep-saffron">Flow</span></span>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-8 font-inter">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`relative text-sm font-medium tracking-wide transition-colors duration-300 py-1 ${
                activeSection === item.id ? 'text-forsythia' : 'text-mystic-mint/80 hover:text-arctic-powder'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-forsythia to-deep-saffron rounded-full transform origin-left transition-transform duration-300" />
              )}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#pricing"
            className="glow-btn-primary px-5 py-2.5 rounded-lg text-sm font-semibold tracking-wide flex items-center gap-1.5 transition-all"
          >
            Login
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-arctic-powder hover:text-forsythia transition-colors p-1"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-border-muted bg-[#172B36] absolute top-[65px] left-0 right-0 py-6 px-8 flex flex-col gap-5 animate-fade-in">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-base font-medium py-1 ${
                activeSection === item.id ? 'text-forsythia font-semibold' : 'text-mystic-mint/90 hover:text-arctic-powder'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="glow-btn-primary text-center py-3 rounded-lg text-sm font-semibold tracking-wide block mt-2"
          >
            Deploy Free
          </a>
        </div>
      )}
    </nav>
  );
}
