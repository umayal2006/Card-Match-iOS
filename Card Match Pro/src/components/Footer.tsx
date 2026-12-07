import React from 'react';
import { CreditCard, ShieldCheck, Lock, Award, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#080C17] text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <CreditCard className="w-5 h-5" />
              </div>
              <span className="font-bold text-white text-base tracking-tight">Card Match Pro</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              AI-powered fintech comparison platform helping cardholders maximize rewards and minimize fees.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Top Categories</h4>
            <ul className="space-y-1.5">
              <li><a href="#wizard" className="hover:text-white transition-colors">AI Match Wizard</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Best Travel Cards</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">No Annual Fee Cards</a></li>
              <li><a href="#catalog" className="hover:text-white transition-colors">Zero Forex Cards</a></li>
            </ul>
          </div>

          {/* Issuers */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Partner Issuers</h4>
            <ul className="space-y-1.5">
              <li><span>Chase Bank</span></li>
              <li><span>American Express</span></li>
              <li><span>Capital One</span></li>
              <li><span>Apple Card / Goldman Sachs</span></li>
            </ul>
          </div>

          {/* Security Badges */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Trust & Security</h4>
            <div className="space-y-2 text-slate-300">
              <div className="flex items-center space-x-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>256-Bit SSL Encryption</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                <span>No Soft or Hard Credit Pull</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-4 h-4 text-yellow-400" />
                <span>Independent Editorial Integrity</span>
              </div>
            </div>
          </div>

        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 border-t border-slate-800/60 text-[11px] text-slate-500 space-y-2 text-center md:text-left">
          <p>
            Disclaimer: Card Match Pro is an independent comparison platform. Rates, rewards, and card terms are subject to issuer updates and approval. Estimated annual reward values are calculations based on user input spending profiles.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between pt-2 text-slate-400">
            <p>© 2026 Card Match Pro Team. All rights reserved.</p>
            <p className="flex items-center space-x-1 mt-2 sm:mt-0">
              <span>Engineered with</span>
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>for Fintech Enthusiasts</span>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};
