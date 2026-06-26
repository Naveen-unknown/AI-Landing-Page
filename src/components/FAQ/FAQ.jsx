import React, { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function FAQ() {
  const containerRef = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(-1);

  const faqs = [
    {
      q: 'How does the AI self-healing schema optimization work?',
      a: 'AetherFlow monitors upstream data logs. When it detects structural modifications (such as a added API field or a shifted schema), our platform compiler maps the changes, writes non-blocking database migrations, and updates pipeline configurations in real-time, all without taking ingestion channels offline.'
    },
    {
      q: 'What are the latency guarantees for regional pipelines?',
      a: 'We operate distributed edge runners worldwide. For standard pipelines, serialization and ingestion processes are completed with a sub-millisecond median latency. Inter-region syncing depends on regional storage clusters, but is typically executed in under 20 milliseconds.'
    },
    {
      q: 'Can I host the execution engine on-premise?',
      a: 'Yes. Enterprise plan users have access to Dockerized and Kubernetes-ready AetherFlow Runner nodes. You can deploy our lightweight engine directly within your local AWS, Google Cloud, Azure, or on-premise infrastructure while keeping telemetry metrics synced with our secure console.'
    },
    {
      q: 'Is AetherFlow SOC2 and HIPAA compliant?',
      a: 'Absolutely. AetherFlow is certified for SOC2 Type II. We encrypt all traffic in transit and at rest using TLS 1.3 and AES-256. Additionally, we provide automated PII sanitization fields that let you cryptographically hash emails, phone numbers, or credit cards before they ever touch your target database.'
    },
    {
      q: 'How is the regional currency pricing multiplier calculated?',
      a: 'Pricing is adjusted dynamically to support local software budgets via Purchasing Power Parity (PPP). When you switch your currency to INR or EUR, our configuration object automatically multiplies base rates by a regional factor (e.g., 0.65 for INR) before applying annual discount coefficients, avoiding manual exchange fee hikes.'
    }
  ];

  return (
    <section id="faq" ref={containerRef} className="py-24 bg-[#172B36] relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-[10%] left-[-5%] w-[250px] h-[250px] rounded-full bg-nocturnal-expedition/10 blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-border-muted font-jb text-[10px] font-bold text-forsythia uppercase mb-4 tracking-wider">
            FAQ
          </div>
          <h2 className="font-jb text-3xl sm:text-4xl font-extrabold text-arctic-powder leading-tight">
            FREQUENTLY ASKED <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia to-deep-saffron">QUESTIONS</span>
          </h2>
          <p className="font-inter text-base text-mystic-mint/80 max-w-xl mx-auto mt-4">
            Find technical details regarding system scaling, compliance structures, and regional pricing tiers.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 font-inter">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className="reveal-on-scroll glass-panel rounded-xl border border-border-muted bg-[#172B36]/40 overflow-hidden transition-all duration-300"
              >
                {/* Native Button handles focus and key triggers automatically */}
                <button
                  onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus:ring-1 focus:ring-forsythia/50 transition-colors"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  id={`faq-btn-${idx}`}
                >
                  <span className="font-semibold text-sm sm:text-base text-arctic-powder hover:text-forsythia transition-colors duration-300">
                    {faq.q}
                  </span>
                  
                  {/* Chevron Icon */}
                  <span className={`text-mystic-mint/60 transition-transform duration-300 shrink-0 ml-4 ${isOpen ? 'rotate-180 text-forsythia' : ''}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {/* Animated Drawer Body */}
                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-btn-${idx}`}
                  className="transition-all duration-300 ease-in-out"
                  style={{
                    maxHeight: isOpen ? '160px' : '0px',
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-mystic-mint/80 border-t border-border-muted/20 leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
