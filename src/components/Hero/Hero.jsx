import React, { useRef, useEffect, useState } from 'react';

export default function Hero() {
  const heroRef = useRef(null);
  const [terminalLineIndex, setTerminalLineIndex] = useState(0);

  // Mouse-reactive glow coordinates (vanilla DOM modification for 60fps performance)
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      hero.style.setProperty('--mouse-x', `${x}px`);
      hero.style.setProperty('--mouse-y', `${y}px`);
    };

    hero.addEventListener('mousemove', handleMouseMove);
    return () => hero.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Simple typing simulation for Code Terminal Mockup
  const terminalLines = [
    'aetherflow init --pipeline custom-sales-db',
    '✔ Project initialized successfully.',
    'aetherflow run pipeline.yaml --watch',
    'ℹ [17:10:02] Loading AI Agent compiler...',
    'ℹ [17:10:03] Optimizing data graphs (12 nodes)...',
    '✔ [17:10:04] Ingestion active: 85,240 msg/sec',
    '⚠ [17:10:06] Connection drift detected at Node-8',
    'ℹ [17:10:07] AI Agent: Triggering self-healing query...',
    '✔ [17:10:08] Database link restored. Latency: 4ms'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTerminalLineIndex((prev) => (prev < terminalLines.length - 1 ? prev + 1 : 0));
    }, 2800);
    return () => clearInterval(timer);
  }, [terminalLines.length]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen pt-28 pb-20 flex flex-col items-center justify-center overflow-hidden mesh-gradient grid-bg"
      style={{
        '--mouse-x': '50%',
        '--mouse-y': '40%',
      }}
    >
      {/* Mouse Reactive Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50 transition-opacity duration-500"
        style={{
          background: `radial-gradient(550px circle at var(--mouse-x) var(--mouse-y), rgba(255, 200, 1, 0.09) 0%, rgba(255, 153, 50, 0.05) 50%, transparent 100%)`,
        }}
      />

      {/* Floating Blurred Orbs (Aurora Effect) */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-nocturnal-expedition/20 blur-[100px] animate-aurora pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-deep-saffron/10 blur-[120px] animate-aurora pointer-events-none" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center relative z-10">
        {/* Decorative Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-border-muted mb-8 animate-fade-in font-jb text-xs font-semibold tracking-wider text-forsythia uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-ping" />
          AetherFlow Engine v2.4 Live
        </div>

        {/* Hero Heading - strictly in JetBrains Mono */}
        <h1 className="font-jb text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-arctic-powder max-w-5xl leading-[1.1] mb-6">
          NEURAL WORKFLOWS FOR <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia to-deep-saffron">DATA AUTOMATION</span>
        </h1>

        {/* Supporting Copy - strictly in Inter */}
        <p className="font-inter text-base sm:text-lg md:text-xl text-mystic-mint/90 max-w-3xl leading-relaxed mb-10">
          Orchestrate high-fidelity pipelines, resolve schemas automatically with self-healing agents, and analyze transactions in real-time. Built for enterprise scale.
        </p>

        {/* CTA Buttons - strictly in Inter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16 font-inter">
          <a href="#pricing" className="glow-btn-primary px-8 py-4 rounded-xl text-base font-semibold tracking-wide flex items-center gap-2">
            Start Free Trial
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <a href="#features" className="glow-btn-secondary px-8 py-4 rounded-xl text-base font-semibold tracking-wide flex items-center gap-2">
            Explore Bento Features
          </a>
        </div>

        {/* Interactive Dashboard / Terminal Mockup */}
        <div className="w-full max-w-5xl glass-panel rounded-2xl border border-border-muted p-2 bg-[#172B36]/60 shadow-2xl relative">
          <div className="absolute -top-3 -left-3 w-16 h-16 bg-forsythia/10 rounded-full blur-xl pointer-events-none" />
          <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-deep-saffron/10 rounded-full blur-xl pointer-events-none" />
          
          <div className="glass-panel-teal rounded-xl border border-border-muted overflow-hidden flex flex-col md:flex-row h-[360px] md:h-[400px]">
            {/* Sidebar Code Preview/Terminal */}
            <div className="w-full md:w-3/5 border-b md:border-b-0 md:border-r border-border-muted flex flex-col bg-[#172B36]/90 p-4 font-jb text-left overflow-hidden">
              <div className="flex items-center justify-between border-b border-border-muted pb-3 mb-3">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-deep-saffron/60" />
                  <span className="w-3 h-3 rounded-full bg-forsythia/60" />
                  <span className="w-3 h-3 rounded-full bg-nocturnal-expedition" />
                </div>
                <span className="text-[10px] text-mystic-mint/40 uppercase tracking-widest">shell console</span>
              </div>
              <div className="flex-1 text-[11px] sm:text-xs leading-relaxed overflow-y-auto space-y-2.5 scrollbar-none text-mystic-mint/80">
                {terminalLines.slice(0, terminalLineIndex + 1).map((line, idx) => {
                  let colorClass = 'text-arctic-powder';
                  if (line.startsWith('✔')) colorClass = 'text-[#10b981] font-semibold';
                  if (line.startsWith('⚠')) colorClass = 'text-deep-saffron font-semibold';
                  if (line.startsWith('aetherflow')) colorClass = 'text-forsythia';
                  return (
                    <div key={idx} className={`${colorClass} flex items-start gap-1`}>
                      <span className="text-mystic-mint/30 select-none">&gt;</span>
                      <span className="whitespace-pre-wrap">{line}</span>
                    </div>
                  );
                })}
                <span className="inline-block w-1.5 h-4 bg-forsythia animate-pulse" />
              </div>
            </div>

            {/* Floating Live Widget Panel */}
            <div className="w-full md:w-2/5 p-6 flex flex-col justify-between bg-[#114C5A]/15 text-left font-inter">
              <div>
                <h3 className="font-jb text-xs font-bold tracking-widest text-mystic-mint/50 uppercase mb-4">Ingestion Flow</h3>
                
                {/* Active Ingestor Card */}
                <div className="glass-panel p-4 rounded-xl border border-border-muted mb-4 relative overflow-hidden bg-[#172B36]/80">
                  <div className="absolute top-0 right-0 w-1.5 h-full bg-[#10b981]" />
                  <div className="text-[10px] uppercase font-jb tracking-wider text-mystic-mint/50">Processing speed</div>
                  <div className="font-jb text-2xl font-extrabold text-forsythia mt-1">
                    128,450<span className="text-sm font-semibold text-mystic-mint/60">/s</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#10b981] font-medium mt-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    +14.8% from peak
                  </div>
                </div>

                {/* Self Healing Alert Widget */}
                <div className="glass-panel p-4 rounded-xl border border-border-muted bg-[#172B36]/80 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-1.5 h-full bg-deep-saffron animate-pulse" />
                  <div className="text-[10px] uppercase font-jb tracking-wider text-mystic-mint/50">Agent Health Status</div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-deep-saffron animate-ping" />
                    <span className="text-xs font-semibold text-arctic-powder">Re-routing Node-8 Data</span>
                  </div>
                  <div className="text-[11px] text-mystic-mint/70 mt-1">Drift correction deployed via backup endpoint.</div>
                </div>
              </div>

              {/* Progress Ring Simulation */}
              <div className="flex items-center justify-between border-t border-border-muted/30 pt-4 mt-4">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="20" cy="20" r="16" stroke="rgba(217, 232, 226, 0.1)" strokeWidth="3" fill="transparent" />
                      <circle cx="20" cy="20" r="16" stroke="#FFC801" strokeWidth="3.5" fill="transparent" strokeDasharray="100" strokeDashoffset="15" strokeLinecap="round" />
                    </svg>
                    <span className="absolute font-jb text-[10px] font-bold text-arctic-powder">85%</span>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-mystic-mint/40">Model Accuracy</div>
                    <div className="text-xs font-bold text-arctic-powder">Adaptive Refinement</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a href="#features" className="mt-16 flex flex-col items-center gap-2 text-xs text-mystic-mint/60 hover:text-forsythia transition-colors group">
          <span>Explore Platform</span>
          <div className="w-5 h-8 rounded-full border-2 border-mystic-mint/30 flex justify-center p-1 group-hover:border-forsythia transition-colors">
            <div className="w-1 h-2 bg-forsythia rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
}
