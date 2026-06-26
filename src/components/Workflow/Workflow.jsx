import React, { useEffect, useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Workflow() {
  const containerRef = useScrollReveal();
  const svgRef = useRef(null);

  // SVG Paths for the connecting lines
  const paths = [
    'M 90,80 C 180,80 180,120 270,120',   // Source -> AI (High Path)
    'M 90,120 C 180,120 180,120 270,120', // Source -> AI (Mid Path)
    'M 90,160 C 180,160 180,120 270,120', // Source -> AI (Low Path)
    'M 370,120 C 460,120 460,80 550,80',   // AI -> Storage (High Path)
    'M 370,120 C 460,120 460,160 550,160', // AI -> Storage (Low Path)
    'M 650,80 C 740,80 740,120 830,120',   // Storage -> API
    'M 650,160 C 740,160 740,120 830,120'  // Storage -> Webhook
  ];

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const activeParticles = [];
    const colors = ['#FFC801', '#FF9932', '#D9E8E2'];

    // Spawn a particle that travels down a path using WAAPI
    const spawnParticle = (pathString) => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('r', '3.5');
      // Set random color from our palette
      circle.setAttribute('fill', colors[Math.floor(Math.random() * colors.length)]);
      circle.setAttribute('filter', 'drop-shadow(0 0 4px currentColor)');
      
      // Use CSS properties on SVG element
      circle.style.offsetPath = `path('${pathString}')`;
      circle.style.offsetRotate = 'auto';

      svg.appendChild(circle);
      activeParticles.push(circle);

      // Web Animations API (WAAPI)
      const animation = circle.animate(
        [
          { offsetDistance: '0%' },
          { offsetDistance: '100%' }
        ],
        {
          duration: 2500 + Math.random() * 1500,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          iterations: 1
        }
      );

      // Clean up DOM after path is finished
      animation.onfinish = () => {
        circle.remove();
        const index = activeParticles.indexOf(circle);
        if (index > -1) activeParticles.splice(index, 1);
      };
    };

    // Spawning interval loop
    const interval = setInterval(() => {
      paths.forEach((path) => {
        if (Math.random() > 0.4) {
          spawnParticle(path);
        }
      });
    }, 1500);

    return () => {
      clearInterval(interval);
      activeParticles.forEach((p) => p.remove());
    };
  }, []);

  const nodes = [
    {
      title: 'Data Sources',
      desc: 'SaaS logs, webhooks, databases',
      icon: (
        <svg className="w-5 h-5 text-forsythia" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
      bullets: ['Stripe Events', 'DB replica logs', 'SFTP uploads'],
      badge: 'Ingest'
    },
    {
      title: 'AI Processing',
      desc: 'Schema alignment & self-healing',
      icon: (
        <svg className="w-5 h-5 text-deep-saffron" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      bullets: ['Anomaly filtering', 'Auto mapping', 'PII Masking'],
      badge: 'Refine'
    },
    {
      title: 'Warehouse',
      desc: 'Standardized tables',
      icon: (
        <svg className="w-5 h-5 text-[#10b981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
        </svg>
      ),
      bullets: ['PostgreSQL', 'Snowflake sync', 'Databricks delta'],
      badge: 'Consolidate'
    },
    {
      title: 'Destinations',
      desc: 'API triggers & BI models',
      icon: (
        <svg className="w-5 h-5 text-forsythia" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      bullets: ['GraphQL queries', 'Webhook callbacks', 'Retool dashboards'],
      badge: 'Serve'
    }
  ];

  return (
    <section id="workflow" ref={containerRef} className="py-24 bg-[#172B36] relative overflow-hidden">
      <div className="absolute top-[20%] left-[-5%] w-[250px] h-[250px] rounded-full bg-nocturnal-expedition/20 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-border-muted font-jb text-[10px] font-bold text-forsythia uppercase mb-4 tracking-wider">
            Data Architecture
          </div>
          <h2 className="font-jb text-3xl sm:text-4xl md:text-5xl font-extrabold text-arctic-powder leading-tight">
            AUTONOMOUS <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia to-deep-saffron">PIPELINE FLOW</span>
          </h2>
          <p className="font-inter text-base text-mystic-mint/80 max-w-2xl mx-auto mt-4">
            Watch transaction signals flow from raw ingestion sources, clean automatically via AI layers, and sync down to analytical warehouses in real-time.
          </p>
        </div>

        {/* Visual Workflow Canvas Area */}
        <div className="relative w-full max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-0 mt-8">
          
          {/* Animated Connecting SVG (Hidden on Mobile screens where nodes stack vertically) */}
          <div className="absolute inset-0 hidden lg:block pointer-events-none w-full h-[240px] z-0">
            <svg
              ref={svgRef}
              className="w-full h-full text-border-muted"
              viewBox="0 0 920 240"
              fill="none"
              preserveAspectRatio="none"
            >
              {/* Core Paths */}
              {paths.map((p, idx) => (
                <path
                  key={idx}
                  d={p}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                  className="opacity-40"
                />
              ))}
            </svg>
          </div>

          {/* Workflow Nodes */}
          {nodes.map((node, idx) => (
            <div
              key={idx}
              className="reveal-on-scroll z-10 w-full lg:w-[200px] glass-panel rounded-2xl border border-border-muted p-5 hover:border-forsythia/40 transition-all duration-300 bg-[#172B36]/80 flex flex-col justify-between h-[230px] group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="p-2 rounded-lg bg-[#114C5A]/35 text-forsythia border border-border-muted/30">
                    {node.icon}
                  </div>
                  <span className="font-jb text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-border-muted text-mystic-mint/85">
                    {node.badge}
                  </span>
                </div>
                <h3 className="font-inter text-sm font-bold text-arctic-powder group-hover:text-forsythia transition-colors">
                  {node.title}
                </h3>
                <p className="font-inter text-[11px] text-mystic-mint/70 mt-1 leading-normal">
                  {node.desc}
                </p>
              </div>

              {/* Node Bullet details */}
              <div className="border-t border-border-muted/40 pt-2.5 mt-2.5 space-y-1 font-jb text-[10px] text-mystic-mint/55">
                {node.bullets.map((b, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-[#10b981]" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
