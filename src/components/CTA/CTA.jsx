import React, { useEffect, useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function CTA() {
  const containerRef = useScrollReveal();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Initialize floating light particles
    const particleCount = 35;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height + canvas.height, // spawn below or in lower half
        radius: Math.random() * 1.8 + 0.8,
        speedY: Math.random() * 0.6 + 0.2,
        opacity: Math.random() * 0.4 + 0.15,
        driftX: Math.sin(Math.random() * Math.PI) * 0.15
      });
    }

    // High performance animation loop
    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        // Using Forsythia / Saffron colors
        ctx.fillStyle = `rgba(255, 200, 1, ${p.opacity})`;
        ctx.fill();

        p.y -= p.speedY;
        p.x += p.driftX;

        // Reset particle if it floats off top boundary
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section ref={containerRef} className="py-20 bg-[#172B36] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Large Conversion Box */}
        <div className="reveal-on-scroll glass-panel rounded-3xl border border-border-muted p-10 md:p-16 text-center relative overflow-hidden bg-gradient-to-br from-[#114C5A]/40 via-[#172B36] to-[#172B36]/80 shadow-2xl">
          
          {/* High-Performance Canvas Backdrop */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none opacity-40 mix-blend-screen"
          />

          {/* Glow highlights */}
          <div className="absolute -top-[50%] left-[50%] -translate-x-1/2 w-[400px] h-[250px] bg-forsythia/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-border-muted font-jb text-[10px] font-bold text-forsythia uppercase mb-6 tracking-wider">
              Get Started In Minutes
            </div>
            
            <h2 className="font-jb text-3xl sm:text-4xl md:text-5xl font-black text-arctic-powder leading-tight mb-6">
              AUTOMATE YOUR DATAFLOWS <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia to-deep-saffron">TODAY</span>
            </h2>
            
            <p className="font-inter text-sm sm:text-base text-mystic-mint/85 leading-relaxed mb-10">
              Deploy our lightweight regional runners or spin up a secure, managed cluster in seconds. Join engineering teams scaling self-healing neural pipelines.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 font-inter">
              <button className="glow-btn-primary px-8 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide">
                Start Free Trial
              </button>
              <button className="glow-btn-secondary px-8 py-4 rounded-xl text-sm sm:text-base font-bold tracking-wide">
                Contact Enterprise Sales
              </button>
            </div>
            
            <div className="font-jb text-[10px] text-mystic-mint/40 mt-6 tracking-wider uppercase">
              No Credit Card Required &middot; Scale Instantly &middot; SOC2 Certified
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
