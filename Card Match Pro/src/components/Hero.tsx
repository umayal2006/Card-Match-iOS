import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Award, Star } from 'lucide-react';

interface HeroProps {
  onStartQuiz: () => void;
  onExploreCatalog: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartQuiz, onExploreCatalog }) => {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 border-b border-slate-800/60 bg-gradient-to-b from-[#0A0F1C] via-[#0D1527] to-[#0A0F1C]">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Top Pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
              <span>Next-Gen Smart Card Recommendation Engine</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              Find the Perfect Card That{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400">
                Pays You Back Most
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Stop guessing. Our AI engine analyzes your monthly spending, airport lounge preferences, annual fee tolerance, and forex needs to unlock maximum rewards.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onStartQuiz}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-base shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 group"
              >
                <Sparkles className="w-5 h-5 text-yellow-300 group-hover:rotate-12 transition-transform" />
                <span>Find My Match in 60s</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreCatalog}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-semibold text-base transition-all flex items-center justify-center space-x-2"
              >
                <span>Browse All Cards</span>
              </button>
            </div>

            {/* Micro Highlights */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 font-medium">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Unbiased AI Ranking</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>Instant Pre-Approval Check</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-cyan-400" />
                <span>No Impact on Credit Score</span>
              </div>
            </div>

          </div>

          {/* Right Column Floating 3D Credit Card Visual Stack */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Ambient Back Glow */}
            <div className="absolute w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl" />

            <div className="relative w-full max-w-md h-[360px] flex items-center justify-center">
              
              {/* Back Card (Gold) */}
              <div className="absolute top-4 left-6 w-80 h-48 rounded-2xl card-gradient-gold p-5 text-amber-100 shadow-2xl transform -rotate-12 scale-90 border border-amber-300/30 opacity-80 card-shine transition-transform hover:rotate-0 duration-500">
                <div className="flex justify-between items-start">
                  <span className="font-bold tracking-wider text-xs uppercase opacity-90">Aura Platinum</span>
                  <div className="w-7 h-5 rounded card-chip" />
                </div>
                <div className="mt-8 font-mono text-sm tracking-widest opacity-90">•••• •••• •••• 8821</div>
                <div className="mt-6 flex justify-between items-end text-[10px]">
                  <div>
                    <p className="opacity-70">CARD HOLDER</p>
                    <p className="font-semibold">ALEX MORGAN</p>
                  </div>
                  <span className="font-bold text-sm italic">AMEX</span>
                </div>
              </div>

              {/* Middle Card (Sapphire) */}
              <div className="absolute top-8 right-6 w-80 h-48 rounded-2xl card-gradient-sapphire p-5 text-white shadow-2xl transform rotate-6 scale-95 border border-cyan-400/40 opacity-90 card-shine transition-transform hover:rotate-0 duration-500">
                <div className="flex justify-between items-start">
                  <span className="font-bold tracking-wider text-xs uppercase">Apex Sapphire</span>
                  <div className="w-7 h-5 rounded card-chip" />
                </div>
                <div className="mt-8 font-mono text-sm tracking-widest">•••• •••• •••• 4092</div>
                <div className="mt-6 flex justify-between items-end text-[10px]">
                  <div>
                    <p className="text-slate-300">EXPIRES</p>
                    <p className="font-semibold">09/28</p>
                  </div>
                  <span className="font-extrabold text-base tracking-tighter">VISA</span>
                </div>
              </div>

              {/* Front Main Floating Card (Cyber/Venture) */}
              <div className="relative w-84 h-52 sm:w-88 sm:h-54 rounded-2xl card-gradient-cyber p-6 text-white shadow-2xl border border-white/20 card-shine animate-float">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-200">MATCH #1 • 98% SCORE</span>
                    <h3 className="font-extrabold text-base tracking-wide">Venture X Infinity</h3>
                  </div>
                  <div className="w-9 h-6 rounded-md card-chip shadow-md" />
                </div>

                <div className="mt-7 flex items-center justify-between font-mono text-sm tracking-widest text-slate-100">
                  <span>5412</span>
                  <span>75**</span>
                  <span>9012</span>
                  <span>3489</span>
                </div>

                <div className="mt-6 flex justify-between items-end">
                  <div>
                    <p className="text-[9px] uppercase tracking-wider text-cyan-200">ANNUAL NET VALUE</p>
                    <p className="text-lg font-black text-emerald-300">+$1,450/yr</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-slate-950/60 text-cyan-300 text-xs font-bold border border-cyan-500/30">
                      10x Travel
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Live Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
          <div className="text-center p-3">
            <p className="text-2xl sm:text-3xl font-extrabold text-white">$4.8M+</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">User Rewards Value Unlocked</p>
          </div>
          <div className="text-center p-3 border-l border-slate-800">
            <p className="text-2xl sm:text-3xl font-extrabold text-indigo-400">99.4%</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Match Recommendation Accuracy</p>
          </div>
          <div className="text-center p-3 border-l border-slate-800">
            <p className="text-2xl sm:text-3xl font-extrabold text-cyan-400">15+ Cards</p>
            <p className="text-xs text-slate-400 mt-1 font-medium">Top Issuer Rates Compared</p>
          </div>
          <div className="text-center p-3 border-l border-slate-800">
            <div className="flex justify-center items-center space-x-1 text-amber-400 text-2xl font-bold">
              <Star className="w-5 h-5 fill-amber-400" />
              <span>4.9/5</span>
            </div>
            <p className="text-xs text-slate-400 mt-1 font-medium">Based on 12,000+ Reviews</p>
          </div>
        </div>

      </div>
    </section>
  );
};
