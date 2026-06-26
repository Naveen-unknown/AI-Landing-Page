import React, { useState, useEffect, useRef } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

// Custom high-performance Counter Component utilizing requestAnimationFrame and IntersectionObserver
function StatCounter({ target, suffix = '', decimals = 0, prefix = '' }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp = null;
          const duration = 2200; // Animation duration in ms

          const animateStep = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Cubic-out easing for an elegant slowdown at the end
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentVal = easeOutCubic * target;
            
            setCount(currentVal);

            if (progress < 1) {
              window.requestAnimationFrame(animateStep);
            } else {
              setCount(target); // Ensure precise target value at completion
            }
          };

          window.requestAnimationFrame(animateStep);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={elementRef}>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const containerRef = useScrollReveal();

  const stats = [
    {
      target: 99.99,
      decimals: 2,
      suffix: '%',
      label: 'SYSTEM UPTIME SLA',
      desc: 'Guaranteed operational reliability for critical flows.'
    },
    {
      target: 500,
      decimals: 0,
      suffix: 'K+',
      label: 'INTEGRATED DATABASES',
      desc: 'Active endpoints linked via our webhook networks.'
    },
    {
      target: 15,
      decimals: 0,
      suffix: 'M+',
      label: 'MESSAGES / SEC',
      desc: 'Aggregate throughput processed by pipeline models.'
    },
    {
      target: 250,
      decimals: 0,
      suffix: '+',
      label: 'ACTIVE REGIONAL RUNNERS',
      desc: 'Distributed serverless nodes scaling globally.'
    }
  ];

  return (
    <section ref={containerRef} className="py-20 bg-[#114C5A]/10 border-y border-border-muted relative overflow-hidden">
      {/* Decorative Aurora Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[150px] bg-forsythia/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="reveal-on-scroll flex flex-col items-center text-center">
              {/* Stat Value - strictly in JetBrains Mono */}
              <div className="font-jb text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-forsythia to-deep-saffron">
                <StatCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </div>

              {/* Stat Label - strictly in JetBrains Mono */}
              <div className="font-jb text-[10px] sm:text-xs font-bold tracking-widest text-arctic-powder/90 mt-4 uppercase">
                {stat.label}
              </div>

              {/* Stat Description - strictly in Inter */}
              <div className="font-inter text-xs text-mystic-mint/70 mt-2 max-w-[200px] leading-relaxed">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
