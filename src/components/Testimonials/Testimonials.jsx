import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Testimonials() {
  const containerRef = useScrollReveal();

  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'VP of Data Engineering',
      company: 'Globex Corp',
      avatarColor: 'from-forsythia to-deep-saffron',
      initials: 'SJ',
      rating: 5,
      quote: 'AetherFlow streamlined our transaction pipeline in less than 48 hours. The AI schema drift handler automatically aligned 14 microservice endpoints without single database lock.'
    },
    {
      name: 'Marcus Vance',
      role: 'Principal Architect',
      company: 'Cyberdyne',
      avatarColor: 'from-[#10b981] to-nocturnal-expedition',
      initials: 'MV',
      rating: 5,
      quote: 'We replaced three separate AWS Lambda chains and a legacy Airflow setup with one AetherFlow cluster. Processing sub-millisecond rates at 120k events/sec is incredibly stable.'
    },
    {
      name: 'Elena Rostova',
      role: 'Lead ML Engineer',
      company: 'Hooli AI',
      avatarColor: 'from-deep-saffron to-nocturnal-expedition',
      initials: 'ER',
      rating: 5,
      quote: 'The direct pipeline hooks into LLM endpoints combined with field-level cryptographic masking made compliance sign-off trivial. Outstanding developer experience.'
    }
  ];

  return (
    <section id="testimonials" ref={containerRef} className="py-24 bg-[#172B36] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-[10%] right-[5%] w-[250px] h-[250px] rounded-full bg-nocturnal-expedition/10 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-border-muted font-jb text-[10px] font-bold text-forsythia uppercase mb-4 tracking-wider">
            Reviews
          </div>
          <h2 className="font-jb text-3xl sm:text-4xl md:text-5xl font-extrabold text-arctic-powder leading-tight">
            TRUSTED BY <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia to-deep-saffron">LEAD ARCHITECTS</span>
          </h2>
          <p className="font-inter text-base text-mystic-mint/80 max-w-2xl mx-auto mt-4">
            Hear from engineering executives who have deployed AetherFlow to automate and scale their enterprise transactional pipelines.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch font-inter">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="reveal-on-scroll glass-panel rounded-2xl border border-border-muted p-7 flex flex-col justify-between hover:border-forsythia/40 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 bg-[#172B36]/60"
            >
              <div>
                {/* Stars Rating */}
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(rev.rating)].map((_, i) => (
                    <svg key={i} className="w-4.5 h-4.5 text-forsythia fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm text-mystic-mint/90 italic leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              {/* Reviewer Profile */}
              <div className="flex items-center gap-3.5 mt-8 border-t border-border-muted/30 pt-5">
                {/* Initials Avatar Profile */}
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${rev.avatarColor} text-oceanic-noir font-bold font-jb flex items-center justify-center shadow-lg`}>
                  {rev.initials}
                </div>
                <div className="text-left">
                  <h4 className="text-sm font-bold text-arctic-powder">{rev.name}</h4>
                  <div className="text-[10px] text-mystic-mint/55 mt-0.5 font-jb uppercase tracking-wider">
                    {rev.role} &middot; <span className="text-forsythia font-bold">{rev.company}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
