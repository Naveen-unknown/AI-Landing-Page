import React from 'react';

export default function TrustedCompanies() {
  // SVG logos with unique geometric shapes representing enterprise tech companies
  const companyLogos = [
    {
      name: 'Cyberdyne',
      svg: (
        <svg className="h-6 w-auto" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 4L4 14h16L12 4z" fill="currentColor" />
          <path d="M4 14h16l-8 10-8-10z" fill="currentColor" opacity="0.6" />
          <text x="28" y="19" className="font-jb font-bold text-sm tracking-wider" fill="currentColor">CYBERDYNE</text>
        </svg>
      )
    },
    {
      name: 'Initech',
      svg: (
        <svg className="h-6 w-auto" viewBox="0 0 110 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="14" cy="14" r="5" fill="currentColor" />
          <text x="32" y="19" className="font-jb font-bold text-sm tracking-wider" fill="currentColor">INITECH</text>
        </svg>
      )
    },
    {
      name: 'Globex',
      svg: (
        <svg className="h-6 w-auto" viewBox="0 0 100 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="4" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="2.5" />
          <path d="M10 10l8 8M18 10l-8 8" stroke="currentColor" strokeWidth="2" />
          <text x="32" y="19" className="font-jb font-bold text-sm tracking-wider" fill="currentColor">GLOBEX</text>
        </svg>
      )
    },
    {
      name: 'Vehement',
      svg: (
        <svg className="h-6 w-auto" viewBox="0 0 115 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 4h20M14 4v20M9 24h10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <text x="32" y="19" className="font-jb font-bold text-sm tracking-wider" fill="currentColor">VEHEMENT</text>
        </svg>
      )
    },
    {
      name: 'Hooli',
      svg: (
        <svg className="h-6 w-auto" viewBox="0 0 95 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 14a8 8 0 1116 0 8 8 0 01-16 0z" stroke="currentColor" strokeWidth="2.5" />
          <path d="M22 6v16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <text x="32" y="19" className="font-jb font-bold text-sm tracking-wider" fill="currentColor">HOOLI</text>
        </svg>
      )
    },
    {
      name: 'Umbrella',
      svg: (
        <svg className="h-6 w-auto" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 4l10 10-10 10-10-10z" fill="currentColor" />
          <path d="M14 9l5 5-5 5-5-5z" fill="currentColor" className="text-[#FF9932]" />
          <text x="32" y="19" className="font-jb font-bold text-sm tracking-wider" fill="currentColor">UMBRELLA</text>
        </svg>
      )
    }
  ];

  // Double the list of logos to enable smooth wrapping in the infinite animation
  const scrollingLogos = [...companyLogos, ...companyLogos, ...companyLogos];

  return (
    <section className="bg-[#172B36] border-y border-border-muted py-10 relative overflow-hidden">
      {/* Edge Fading Mask (Using Oceanic Noir Gradient Overlay) */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#172B36] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#172B36] to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center gap-6">
        <p className="font-jb text-[10px] sm:text-xs font-bold tracking-widest text-mystic-mint/45 uppercase text-center">
          Trusted by Lead Engineering Teams Globally
        </p>

        {/* Marquee viewport */}
        <div className="w-full flex items-center overflow-hidden">
          <div className="flex gap-16 sm:gap-24 whitespace-nowrap animate-infinite-scroll hover:[animation-play-state:paused]">
            {scrollingLogos.map((logo, index) => (
              <div
                key={index}
                className="text-mystic-mint/35 hover:text-forsythia cursor-pointer transition-colors duration-300 transform hover:scale-105 flex items-center justify-center shrink-0"
              >
                {logo.svg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
