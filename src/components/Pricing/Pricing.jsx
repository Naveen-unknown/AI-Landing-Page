import React, { useState, useMemo } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

// Multidimensional pricing configuration object
const pricingConfig = {
  currencies: {
    USD: { symbol: '$', rate: 1.0, regionalMultiplier: 1.0 },
    INR: { symbol: '₹', rate: 83.0, regionalMultiplier: 0.65 }, // Regional purchasing parity discount (65% multiplier)
    EUR: { symbol: '€', rate: 0.92, regionalMultiplier: 0.95 }
  },
  plans: [
    {
      id: 'starter',
      name: 'Developer',
      basePriceMonthly: 29,
      description: 'Ideal for prototyping automated neural data streams.',
      features: [
        '5 active ingestion pipelines',
        '10,000,000 monthly transactions',
        'Auto schema drift warnings',
        'Shared engine execution',
        'Discord & email support'
      ]
    },
    {
      id: 'pro',
      name: 'Scale Professional',
      basePriceMonthly: 99,
      description: 'Engineered for scaling SaaS backends and high-volume workloads.',
      features: [
        'Unlimited ingestion pipelines',
        '150,000,000 monthly transactions',
        'Self-healing database connections',
        'Dedicated serverless execution',
        'SOC2 compliance filters',
        '24/7 priority response SLA'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Cloud',
      basePriceMonthly: 399,
      description: 'For mission-critical data security and customized compliance loops.',
      features: [
        'Unbounded transaction volume',
        'Private AI cluster hosting',
        'On-prem runner configuration',
        'End-to-end custom cryptographic hashes',
        'Dedicated Technical Account Manager',
        'Custom corporate MSA contracts'
      ]
    }
  ]
};

// Specialized Price Display Component to isolate re-renders of the numerical text values
const PriceDisplay = React.memo(({ basePrice, currencyCode, billingCycle }) => {
  const currencyInfo = pricingConfig.currencies[currencyCode];
  
  const finalPrice = useMemo(() => {
    // 1. Apply regional price adjustment
    let calculated = basePrice * currencyInfo.regionalMultiplier;
    
    // 2. Apply annual discount (20% off monthly price)
    if (billingCycle === 'yearly') {
      calculated = calculated * 0.8;
    }
    
    // 3. Convert to currency rate
    calculated = calculated * currencyInfo.rate;
    
    return Math.round(calculated);
  }, [basePrice, currencyCode, billingCycle]);

  return (
    <span className="font-jb text-4xl sm:text-5xl font-extrabold text-arctic-powder">
      {currencyInfo.symbol}
      {finalPrice}
      <span className="font-inter text-xs sm:text-sm font-normal text-mystic-mint/50 lowercase tracking-normal">
        /{billingCycle === 'yearly' ? 'mo' : 'mo'}
      </span>
    </span>
  );
});

export default function Pricing() {
  const containerRef = useScrollReveal();
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' | 'yearly'
  const [currency, setCurrency] = useState('USD'); // 'USD' | 'INR' | 'EUR'

  return (
    <section id="pricing" ref={containerRef} className="py-24 bg-[#172B36] relative overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] rounded-full bg-deep-saffron/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 reveal-on-scroll">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-border-muted font-jb text-[10px] font-bold text-forsythia uppercase mb-4 tracking-wider">
            Pricing Engine
          </div>
          <h2 className="font-jb text-3xl sm:text-4xl md:text-5xl font-extrabold text-arctic-powder leading-tight">
            TRANSPARENT, <span className="text-transparent bg-clip-text bg-gradient-to-r from-forsythia to-deep-saffron">REGIONAL SCALE</span>
          </h2>
          <p className="font-inter text-base text-mystic-mint/80 max-w-2xl mx-auto mt-4">
            No hidden costs. Scale dynamically with automatic currency conversions and purchasing power adjustments.
          </p>

          {/* Pricing Controls Selector */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10 font-inter">
            {/* Monthly / Yearly Toggle */}
            <div className="flex items-center gap-3 glass-panel border border-border-muted p-1 rounded-xl">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-forsythia text-oceanic-noir shadow'
                    : 'text-mystic-mint/80 hover:text-arctic-powder'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all relative flex items-center gap-1.5 ${
                  billingCycle === 'yearly'
                    ? 'bg-forsythia text-oceanic-noir shadow'
                    : 'text-mystic-mint/80 hover:text-arctic-powder'
                }`}
              >
                Yearly
                <span className={`text-[8px] px-1 py-0.5 rounded font-extrabold tracking-widest ${billingCycle === 'yearly' ? 'bg-[#172B36] text-forsythia' : 'bg-forsythia text-[#172B36]'}`}>
                  -20%
                </span>
              </button>
            </div>

            {/* Currency Selector */}
            <div className="flex items-center gap-1.5 glass-panel border border-border-muted p-1 rounded-xl">
              {Object.keys(pricingConfig.currencies).map((currCode) => (
                <button
                  key={currCode}
                  onClick={() => setCurrency(currCode)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold font-jb transition-all ${
                    currency === currCode
                      ? 'bg-nocturnal-expedition text-arctic-powder border border-border-muted/30 shadow'
                      : 'text-mystic-mint/60 hover:text-arctic-powder'
                  }`}
                >
                  {currCode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch font-inter">
          {pricingConfig.plans.map((plan) => (
            <div
              key={plan.id}
              className={`reveal-on-scroll glass-panel rounded-2xl border p-8 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 relative bg-[#172B36]/65 ${
                plan.popular ? 'border-forsythia/70 shadow-2xl' : 'border-border-muted'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-forsythia to-deep-saffron text-oceanic-noir text-[9px] font-black uppercase tracking-widest shadow-lg">
                  Most Popular choice
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-arctic-powder mb-2">{plan.name}</h3>
                <p className="text-xs text-mystic-mint/70 leading-relaxed mb-6 h-10">{plan.description}</p>
                
                {/* Dynamically calculated pricing element (isolated to re-render only this element) */}
                <div className="mb-6 flex items-baseline">
                  <PriceDisplay
                    basePrice={plan.basePriceMonthly}
                    currencyCode={currency}
                    billingCycle={billingCycle}
                  />
                  {billingCycle === 'yearly' && (
                    <span className="text-[10px] text-deep-saffron font-bold ml-2.5 font-jb uppercase tracking-wider block">
                      Billed Annually
                    </span>
                  )}
                </div>

                {/* Features Divider */}
                <div className="border-t border-border-muted/40 my-6" />

                {/* Feature Bullet Lists */}
                <ul className="space-y-4 text-left">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-xs text-mystic-mint/85 leading-normal">
                      <svg className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                className={`w-full py-3.5 rounded-xl text-xs font-bold tracking-wide mt-8 transition-all ${
                  plan.popular
                    ? 'glow-btn-primary'
                    : 'glow-btn-secondary'
                }`}
              >
                Select {plan.name} Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
