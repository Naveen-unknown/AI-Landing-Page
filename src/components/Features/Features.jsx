import React, { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Features() {
  const containerRef = useScrollReveal();
  const [activeAccordion, setActiveAccordion] = useState(0);

  const features = [
    {
      id: 0,
      title: 'AI Automation',
      category: 'Intelligence',
      desc: 'Auto-synthesize database schemas, automatically heal fractured database links, and adapt dynamically to upstream API adjustments.',
      icon: (
        <svg className="w-6 h-6 text-forsythia" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      bentoClass: 'md:col-span-2 md:row-span-2 bg-gradient-to-br from-[#114C5A]/40 to-transparent',
      visual: (
        <div className="mt-4 p-3 glass-panel-teal rounded-lg border border-border-muted font-jb text-[10px] space-y-1 text-mystic-mint/60 select-none">
          <div className="flex justify-between text-forsythia font-bold">
            <span>[AI SCHEMAS] Syncing db_v2</span>
            <span>99.9% Match</span>
          </div>
          <div>+ ADD column user_status VARCHAR(32)</div>
          <div>+ ADD column last_login TIMESTAMP</div>
          <div>✔ Drift corrected in 2.1s without lock</div>
        </div>
      )
    },
    {
      id: 1,
      title: 'Data Pipelines',
      category: 'Speed',
      desc: 'Ingest events with sub-millisecond serialization speeds and multi-region synchronization.',
      icon: (
        <svg className="w-6 h-6 text-deep-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      bentoClass: 'md:col-span-1 md:row-span-1',
      visual: null
    },
    {
      id: 2,
      title: 'Workflow Engine',
      category: 'Logic',
      desc: 'Define complex pipelines and loops using descriptive YAML or an interactive DAG editor.',
      icon: (
        <svg className="w-6 h-6 text-[#10b981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
      bentoClass: 'md:col-span-1 md:row-span-1',
      visual: null
    },
    {
      id: 3,
      title: 'Real-time Analytics',
      category: 'Analytics',
      desc: 'Inspect pipeline volume metrics, queue congestion thresholds, and anomalies via real-time streaming charts.',
      icon: (
        <svg className="w-6 h-6 text-forsythia" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      bentoClass: 'md:col-span-1 md:row-span-2 flex flex-col justify-between',
      visual: (
        <div className="mt-4 flex items-end gap-1.5 h-24 justify-center select-none">
          <div className="w-3 bg-nocturnal-expedition h-[40%] rounded-t" />
          <div className="w-3 bg-nocturnal-expedition h-[65%] rounded-t" />
          <div className="w-3 bg-deep-saffron h-[85%] rounded-t" />
          <div className="w-3 bg-forsythia h-[95%] rounded-t animate-pulse" />
        </div>
      )
    },
    {
      id: 4,
      title: 'Cloud Processing',
      category: 'Infrastructure',
      desc: 'Serverless execution architecture scaling automatically from zero database calls to millions of parallel loops.',
      icon: (
        <svg className="w-6 h-6 text-deep-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      bentoClass: 'md:col-span-2 md:row-span-1 bg-gradient-to-r from-transparent to-[#114C5A]/20',
      visual: null
    },
    {
      id: 5,
      title: 'Integrations Hub',
      category: 'Ecosystem',
      desc: 'Native connections to Snowflake, Databricks, PostgreSQL, AWS, and modern webhook managers.',
      icon: (
        <svg className="w-6 h-6 text-[#10b981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      ),
      bentoClass: 'md:col-span-1 md:row-span-1',
      visual: null
    },
    {
      id: 6,
      title: 'Military-Grade Security',
      category: 'Compliance',
      desc: 'Full end-to-end TLS wrapping, automated PII sanitization filters, and cryptographical field hashing.',
      icon: (
        <svg className="w-6 h-6 text-forsythia" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      bentoClass: 'md:col-span-1 md:row-span-1',
      visual: null
    },
    {
      id: 7,
      title: 'Machine Learning Hooks',
      category: 'AI Models',
      desc: 'Direct integration gates into OpenAI, Anthropic, Hugging Face, or customized on-prem model pipelines.',
      icon: (
        <svg className="w-6 h-6 text-deep-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      bentoClass: 'md:col-span-2 md:row-span-1 bg-gradient-to-br from-transparent via-[#114C5A]/15 to-[#172B36]/90',
      visual: null
    }
  ];

  return (
    <section id="features" ref={containerRef} className="py-24 bg-[#172B36] relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-[30%] right-[-10%] w-[300px] h-[300px] rounded-full bg-nocturnal-expedition/15 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Headers */}
        <div className="text-center md:text-left mb-16 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-border-muted font-jb text-[10px] font-bold text-forsythia uppercase mb-4 tracking-wider">
            High Performance Core
          </div>
          <h2 className="font-jb text-3xl sm:text-4xl md:text-5xl font-extrabold text-arctic-powder leading-tight">
            ENGINEERED FOR <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia to-deep-saffron">COMPLEX DATAFLOWS</span>
          </h2>
          <p className="font-inter text-base text-mystic-mint/80 max-w-2xl mt-4">
            An original platform architecture providing modular pipeline structures, enterprise accessibility, and sub-millisecond execution loops.
          </p>
        </div>

        {/* MOBILE ACCORDION (Visible only on mobile) */}
        <div className="block md:hidden space-y-4">
          {features.map((feature, idx) => {
            const isOpen = activeAccordion === idx;
            return (
              <div
                key={feature.id}
                className={`reveal-on-scroll glass-panel rounded-xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-forsythia/70 bg-[#114C5A]/25' : 'border-border-muted bg-[#172B36]/60'
                }`}
              >
                <button
                  onClick={() => setActiveAccordion(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={isOpen}
                  aria-controls={`accordion-content-${feature.id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#172B36] border border-border-muted text-forsythia shadow-inner">
                      {feature.icon}
                    </div>
                    <div>
                      <span className="font-jb text-[9px] uppercase tracking-wider text-mystic-mint/40 font-bold block">
                        {feature.category}
                      </span>
                      <span className="font-inter text-base font-bold text-arctic-powder">
                        {feature.title}
                      </span>
                    </div>
                  </div>
                  <span className={`text-mystic-mint/60 transition-transform duration-300 ${isOpen ? 'rotate-180 text-forsythia' : ''}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {/* Animated collapse content */}
                <div
                  id={`accordion-content-${feature.id}`}
                  className="transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: isOpen ? '220px' : '0px',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="px-6 pb-6 pt-1 font-inter text-sm text-mystic-mint/80 border-t border-border-muted/30">
                    {feature.desc}
                    {feature.visual}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* DESKTOP BENTO GRID (Visible only on desktop) */}
        <div className="hidden md:grid grid-cols-3 gap-6 auto-rows-[220px] font-inter">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`reveal-on-scroll group glass-panel rounded-2xl border border-border-muted p-6 flex flex-col justify-between hover:border-forsythia/60 hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden bg-[#172B36]/50 ${feature.bentoClass}`}
            >
              {/* Corner accent glow effect */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-forsythia/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-[#172B36] border border-border-muted text-forsythia group-hover:border-forsythia/30 group-hover:scale-110 transition-all duration-300 shadow-lg">
                    {feature.icon}
                  </div>
                  <span className="font-jb text-[10px] uppercase font-bold tracking-widest text-mystic-mint/35">
                    {feature.category}
                  </span>
                </div>
                <h3 className="font-inter text-lg font-bold text-arctic-powder group-hover:text-forsythia transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="font-inter text-xs text-mystic-mint/85 leading-relaxed mt-2.5">
                  {feature.desc}
                </p>
              </div>

              {feature.visual}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
