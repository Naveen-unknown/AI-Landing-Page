import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#172B36] border-t border-border-muted pt-20 pb-12 font-inter text-left relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-border-muted/30">
          
          {/* Logo & Descriptor */}
          <div className="space-y-4">
            <a href="#hero" className="flex items-center gap-2 text-xl font-bold font-jb text-arctic-powder">
              <svg className="w-6 h-6 text-forsythia" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Aether<span className="text-deep-saffron">Flow</span></span>
            </a>
            <p className="text-xs text-mystic-mint/75 leading-relaxed max-w-sm">
              The premium, enterprise-grade AI-Driven Data Automation Platform for orchestrating, self-healing, and optimizing complex global dataflows.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a href="#" aria-label="AetherFlow Twitter Link" className="text-mystic-mint/50 hover:text-forsythia transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" aria-label="AetherFlow GitHub Link" className="text-mystic-mint/50 hover:text-forsythia transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" aria-label="AetherFlow LinkedIn Link" className="text-mystic-mint/50 hover:text-forsythia transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links Column A */}
          <div className="space-y-4">
            <h4 className="font-jb text-[10px] font-bold text-forsythia uppercase tracking-wider">Product</h4>
            <ul className="space-y-2.5 text-xs text-mystic-mint/80">
              <li><a href="#features" className="hover:text-arctic-powder transition-colors">Bento Features</a></li>
              <li><a href="#workflow" className="hover:text-arctic-powder transition-colors">Data Pipeline DAGs</a></li>
              <li><a href="#dashboard" className="hover:text-arctic-powder transition-colors">Operational Console</a></li>
              <li><a href="#pricing" className="hover:text-arctic-powder transition-colors">Regional Pricing</a></li>
            </ul>
          </div>

          {/* Links Column B */}
          <div className="space-y-4">
            <h4 className="font-jb text-[10px] font-bold text-forsythia uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2.5 text-xs text-mystic-mint/80">
              <li><a href="#" className="hover:text-arctic-powder transition-colors">API References</a></li>
              <li><a href="#" className="hover:text-arctic-powder transition-colors">Developer Portal</a></li>
              <li><a href="#" className="hover:text-arctic-powder transition-colors">System Status</a></li>
              <li><a href="#" className="hover:text-arctic-powder transition-colors">Security Audit Log</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h4 className="font-jb text-[10px] font-bold text-forsythia uppercase tracking-wider">Newsletter</h4>
            <p className="text-xs text-mystic-mint/75 leading-relaxed">
              Subscribe to receive updates on AI model additions and runner releases.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm mt-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@company.com"
                className="flex-1 px-3 py-2.5 rounded-lg bg-[#172B36] border border-border-muted text-xs text-arctic-powder placeholder-mystic-mint/35 focus:outline-none focus:border-forsythia transition-all"
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                className="glow-btn-primary px-4 rounded-lg text-xs font-bold shrink-0 transition-all"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] text-[#10b981] font-semibold font-jb animate-pulse mt-2">
                ✔ Success! You're added to our mailing list.
              </p>
            )}
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-10 text-[10px] text-mystic-mint/45 font-jb uppercase tracking-wider gap-4">
          <div>
            &copy; {new Date().getFullYear()} AetherFlow Inc. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-forsythia transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-forsythia transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-forsythia transition-colors">Security Center</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
