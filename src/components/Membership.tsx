import React from 'react';
import { Check, ShieldCheck, Award, Zap, Sparkles, Flame, UserCheck } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data';

interface MembershipProps {
  onPlanSelect: () => void;
}

export default function Membership({ onPlanSelect }: MembershipProps) {
  // Map index or identifier to appropriate icons
  const getIcon = (planId: string) => {
    switch (planId) {
      case 'trial':
        return <Zap className="w-6 h-6 text-cyan-400" />;
      case 'casual':
        return <Sparkles className="w-6 h-6 text-accent" />;
      case 'weekend':
        return <Flame className="w-6 h-6 text-amber-400" />;
      case 'elite':
        return <Award className="w-6 h-6 text-purple-400 animate-pulse" />;
      default:
        return <Zap className="w-6 h-6 text-accent" />;
    }
  };

  return (
    <section
      id="membership-section"
      className="relative py-24 bg-neutral-950/98"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[2px] w-6 bg-accent" />
            <span className="font-mono text-xs text-accent uppercase tracking-widest font-bold">VIP MEMBERSHIP</span>
            <span className="h-[2px] w-6 bg-accent" />
          </div>
          <h2 className="font-display font-black text-3.5xl sm:text-5xl text-white tracking-tight uppercase">
            OUR MEMBERSHIP PLANS
          </h2>
          <p className="font-sans text-neutral-400 max-w-lg mt-3 text-sm">
            Become a member of our Gaming Cafe! Get discounted hourly rates, free drinks, priority seating, and keep your game files saved permanently.
          </p>
        </div>

        {/* PRICING PLANS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-stretch mb-16">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isPopular = plan.badge !== undefined;
            const isPremium = plan.id === 'elite';

            return (
              <div
                id={`plan-card-${plan.id}`}
                key={plan.id}
                className={`flex flex-col rounded-xl p-6.5 cyber-glass relative overflow-hidden group transition-all duration-300 hover:scale-[1.03] ${
                  isPremium
                    ? 'border-purple-500/25 bg-neutral-950 shadow-[0_15px_35px_rgba(168,85,247,0.15)]'
                    : isPopular
                    ? 'border-accent/40 bg-neutral-950 shadow-[0_15px_35px_rgba(var(--accent-color),0.15)]'
                    : 'border-white/5 hover:border-accent/30'
                }`}
              >
                {/* Popular / Premium badges */}
                {plan.badge && (
                  <div className="absolute top-3 right-3 p-1 px-2.5 rounded-full bg-accent/20 border border-accent/40">
                    <span className="font-mono text-[9px] uppercase font-bold tracking-widest text-white">
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="p-2 sm:p-2.5 rounded bg-neutral-900 border border-white/10 group-hover:border-accent transition duration-300">
                    {getIcon(plan.id)}
                  </div>
                  <div>
                    <h3 className="font-display font-black text-lg text-white tracking-wide uppercase group-hover:text-accent transition duration-300">
                      {plan.name}
                    </h3>
                    <span className="font-mono text-[10px] tracking-wider text-neutral-400 block uppercase mt-0.5">
                      {plan.durationText}
                    </span>
                  </div>
                </div>

                {/* Price Label */}
                <div className="mb-6 flex items-baseline gap-1">
                  <span className="font-mono text-xl font-bold text-neutral-400">₹</span>
                  <span className="font-display font-black text-4xl text-white tracking-tight">
                    {plan.price}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500 tracking-wider ml-1 uppercase">
                    / One-off
                  </span>
                </div>

                {/* Features Checklist */}
                <ul className="flex flex-col gap-3.5 mb-8 text-left">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-xs text-neutral-300 leading-normal">
                      <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isPremium ? 'text-purple-400' : 'text-accent'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Action Booking Link */}
                <button
                  id={`plan-cta-${plan.id}`}
                  onClick={onPlanSelect}
                  className={`w-full py-3.5 cursor-pointer font-display text-xs font-bold tracking-widest uppercase rounded transition duration-200 mt-auto ${
                    isPremium
                      ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                      : isPopular
                      ? 'bg-accent hover:bg-accent/85 text-white shadow-accent'
                      : 'bg-neutral-900 border border-white/5 hover:border-accent text-neutral-300 hover:text-white'
                  }`}
                >
                  BUY MEMBERSHIP PASS
                </button>
              </div>
            );
          })}
        </div>

        {/* Small comparative trust footer */}
        <div className="p-5 rounded-lg border border-white/5 bg-neutral-900/45 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-4 justify-between">
          <div className="flex items-center gap-3">
            <UserCheck className="w-8 h-8 text-accent" />
            <div className="text-left">
              <span className="font-display font-bold text-xs text-white block">ARE YOU A STUDENT?</span>
              <span className="font-sans text-[11px] text-neutral-400 block">Present your student ID card at the counter for 15% flat bonus gaming hours!</span>
            </div>
          </div>
          <button
            id="student-claim-button"
            onClick={onPlanSelect}
            className="px-5 py-2.5 bg-neutral-950 border border-white/10 hover:border-accent text-white font-display text-[11px] tracking-wider uppercase font-bold rounded whitespace-nowrap cursor-pointer transition"
          >
            CLAIM STUDENT BONUS
          </button>
        </div>

      </div>
    </section>
  );
}
