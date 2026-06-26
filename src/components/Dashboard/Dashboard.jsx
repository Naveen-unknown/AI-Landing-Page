import React, { useState, useEffect } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Dashboard() {
  const containerRef = useScrollReveal();
  const [logMessages, setLogMessages] = useState([
    { time: '17:12:01', type: 'SYS', msg: 'Ingestion server launched successfully.' },
    { time: '17:12:05', type: 'AI', msg: 'Neural mapping compiled: db_schema_sales.yaml.' },
    { time: '17:12:12', type: 'API', msg: 'Webhook pipeline synced with Snowflake db.' }
  ]);

  // Simulate incoming live logs
  useEffect(() => {
    const messages = [
      'Field user_email flagged as PII; auto-hashing applied.',
      'Active runners scaled to 3 instances (Load index: 24%).',
      'Ingested batch #40810 (12,450 rows in 44ms).',
      'Nocturnal link check complete. Connection health 100%.',
      'Garbage collection complete: 2.1MB memory reclaimed.'
    ];
    const types = ['AI', 'SYS', 'API', 'SYS', 'AI'];

    const interval = setInterval(() => {
      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      const randomType = types[Math.floor(Math.random() * types.length)];
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

      setLogMessages((prev) => [
        { time: timeStr, type: randomType, msg: randomMsg },
        ...prev.slice(0, 4) // keep last 5 logs
      ]);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="dashboard" ref={containerRef} className="py-24 bg-[#172B36] relative overflow-hidden">
      {/* Soft Light Orb Background */}
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-nocturnal-expedition/15 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-border-muted font-jb text-[10px] font-bold text-forsythia uppercase mb-4 tracking-wider">
            Operational Dashboard
          </div>
          <h2 className="font-jb text-3xl sm:text-4xl md:text-5xl font-extrabold text-arctic-powder leading-tight">
            PLATFORM <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia to-deep-saffron">ANALYTICS PREVIEW</span>
          </h2>
          <p className="font-inter text-base text-mystic-mint/80 max-w-2xl mx-auto mt-4">
            A comprehensive, high-fidelity monitoring station that displays streaming throughput stats, AI corrections, and performance latencies.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="reveal-on-scroll glass-panel rounded-2xl border border-border-muted bg-[#172B36]/50 p-3 sm:p-5 shadow-2xl relative">
          
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-border-muted pb-4 mb-6 gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-pulse" />
              <span className="font-jb text-xs font-bold text-mystic-mint/80 uppercase tracking-wider">System Log: Active</span>
              <span className="text-[10px] bg-[#114C5A] border border-border-muted/30 px-2 py-0.5 rounded text-arctic-powder font-jb">Region: EU-West</span>
            </div>
            
            {/* Quick Metrics Bar */}
            <div className="flex items-center gap-6 font-jb text-xs">
              <div className="flex items-center gap-1.5">
                <span className="text-mystic-mint/40">CPU:</span>
                <span className="text-[#10b981] font-bold">14.2%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-mystic-mint/40">MEM:</span>
                <span className="text-[#10b981] font-bold">1.8 / 16 GB</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-mystic-mint/40">LATENCY:</span>
                <span className="text-forsythia font-bold">1.4ms</span>
              </div>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left and Middle Columns - Charts & Analytics (Spans 2 columns) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* KPI Mini Grid */}
              <div className="grid grid-cols-3 gap-4">
                <div className="glass-panel-teal border border-border-muted p-4 rounded-xl text-left">
                  <div className="font-jb text-[9px] uppercase tracking-wider text-mystic-mint/50">Total Ingested</div>
                  <div className="font-jb text-xl sm:text-2xl font-black text-forsythia mt-1">45.2M+</div>
                </div>
                <div className="glass-panel-teal border border-border-muted p-4 rounded-xl text-left">
                  <div className="font-jb text-[9px] uppercase tracking-wider text-mystic-mint/50">Success Rate</div>
                  <div className="font-jb text-xl sm:text-2xl font-black text-[#10b981] mt-1">99.99%</div>
                </div>
                <div className="glass-panel-teal border border-border-muted p-4 rounded-xl text-left">
                  <div className="font-jb text-[9px] uppercase tracking-wider text-mystic-mint/50">Healing Drifts</div>
                  <div className="font-jb text-xl sm:text-2xl font-black text-deep-saffron mt-1">1,402</div>
                </div>
              </div>

              {/* Ingestion Stream Performance Chart */}
              <div className="glass-panel-teal border border-border-muted p-5 rounded-xl text-left">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-inter text-sm font-bold text-arctic-powder">Throughput Velocity</h3>
                    <p className="font-inter text-[10px] text-mystic-mint/50">Measured in operations per second</p>
                  </div>
                  <span className="text-[10px] font-jb font-bold text-forsythia px-2 py-0.5 rounded bg-forsythia/10 border border-forsythia/20">Live Stream</span>
                </div>

                {/* SVG Graph Drawing */}
                <div className="w-full h-[180px] relative mt-2">
                  <svg className="w-full h-full" viewBox="0 0 500 180" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FFC801" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#172B36" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Grid Guide Lines */}
                    <line x1="0" y1="45" x2="500" y2="45" stroke="rgba(217, 232, 226, 0.05)" strokeWidth="1" />
                    <line x1="0" y1="90" x2="500" y2="90" stroke="rgba(217, 232, 226, 0.05)" strokeWidth="1" />
                    <line x1="0" y1="135" x2="500" y2="135" stroke="rgba(217, 232, 226, 0.05)" strokeWidth="1" />

                    {/* Gradient fill */}
                    <path
                      d="M 0,180 L 0,120 Q 80,40 160,110 T 320,50 T 420,130 Q 460,90 500,100 L 500,180 Z"
                      fill="url(#chartGradient)"
                    />

                    {/* Performance Line */}
                    <path
                      d="M 0,120 Q 80,40 160,110 T 320,50 T 420,130 Q 460,90 500,100"
                      fill="none"
                      stroke="#FFC801"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Floating Pulse Indicator */}
                    <circle cx="500" cy="100" r="4.5" fill="#FF9932" className="animate-ping" />
                    <circle cx="500" cy="100" r="3" fill="#FF9932" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Column - Logs & AI Recommendations */}
            <div className="space-y-6 text-left">
              
              {/* AI Recommendations Panel */}
              <div className="glass-panel-teal border border-border-muted p-5 rounded-xl relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-deep-saffron m-3 animate-pulse" />
                
                <div>
                  <h3 className="font-jb text-xs font-bold text-mystic-mint/45 uppercase tracking-wider mb-3">AI Agent Diagnostics</h3>
                  
                  <div className="space-y-3">
                    <div className="p-3 bg-[#172B36]/90 rounded-lg border border-border-muted/50 text-[11px] font-inter">
                      <div className="text-forsythia font-bold font-jb flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        DRIFT WARNING
                      </div>
                      <p className="text-mystic-mint/80 mt-1">Ingestion table structure modified upstream. Auto-aligned schema in 1.4s.</p>
                    </div>

                    <div className="p-3 bg-[#172B36]/90 rounded-lg border border-border-muted/50 text-[11px] font-inter">
                      <div className="text-[#10b981] font-bold font-jb flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        COMPLIANCE COMPLETED
                      </div>
                      <p className="text-mystic-mint/80 mt-1">PII email strings detected. Executed field-level cryptographic hashing (MD5/SHA).</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Streaming Logs */}
              <div className="glass-panel-teal border border-border-muted p-5 rounded-xl">
                <h3 className="font-jb text-xs font-bold text-mystic-mint/45 uppercase tracking-wider mb-4">Pipeline Status Timeline</h3>
                
                <div className="space-y-3 font-jb text-[10px] leading-relaxed">
                  {logMessages.map((log, index) => {
                    let labelColor = 'text-mystic-mint/40 bg-border-muted';
                    if (log.type === 'AI') labelColor = 'text-forsythia bg-forsythia/10 border border-forsythia/20';
                    if (log.type === 'API') labelColor = 'text-deep-saffron bg-deep-saffron/10 border border-deep-saffron/20';
                    
                    return (
                      <div key={index} className="flex items-start gap-2.5 transition-all duration-500 ease-out animate-fade-in border-b border-border-muted/30 pb-2 last:border-b-0 last:pb-0">
                        <span className="text-mystic-mint/40 shrink-0">{log.time}</span>
                        <span className={`px-1.5 py-0.5 rounded font-extrabold text-[8px] uppercase tracking-wider shrink-0 ${labelColor}`}>
                          {log.type}
                        </span>
                        <span className="text-arctic-powder/90 break-words">{log.msg}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
