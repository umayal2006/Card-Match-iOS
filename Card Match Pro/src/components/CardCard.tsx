import React from 'react';
import { CreditCardItem } from '../types/card';
import { Sparkles, Scale, Bookmark, Check, Gift, Plane, ShieldCheck, ChevronRight } from 'lucide-react';

interface CardCardProps {
  card: CreditCardItem;
  onSelect: (card: CreditCardItem) => void;
  isCompared: boolean;
  onToggleCompare: (cardId: string) => void;
  isSaved: boolean;
  onToggleSave: (cardId: string) => void;
  matchScore?: number;
}

export const CardCard: React.FC<CardCardProps> = ({
  card,
  onSelect,
  isCompared,
  onToggleCompare,
  isSaved,
  onToggleSave,
  matchScore,
}) => {
  return (
    <div className="group relative rounded-2xl glass-card border border-slate-800 hover:border-indigo-500/50 p-5 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between">
      
      {/* Top Bar: Badges & Bookmark */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            {matchScore && (
              <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <Sparkles className="w-3 h-3" />
                <span>{matchScore}% Match</span>
              </span>
            )}

            {card.badge && (
              <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
                {card.badge}
              </span>
            )}
          </div>

          <button
            onClick={() => onToggleSave(card.id)}
            className={`p-2 rounded-xl transition-colors ${
              isSaved
                ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                : 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save card'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400' : ''}`} />
          </button>
        </div>

        {/* Visual Mini Credit Card Display */}
        <div 
          onClick={() => onSelect(card)}
          className={`w-full h-44 rounded-xl ${card.gradientStyle} p-4 text-white shadow-lg border border-white/10 card-shine cursor-pointer transform group-hover:scale-[1.02] transition-transform duration-300 flex flex-col justify-between relative overflow-hidden`}
        >
          {/* Card Top */}
          <div className="flex justify-between items-start">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-200">
              {card.issuer}
            </span>
            <div className="w-7 h-5 rounded card-chip" />
          </div>

          {/* Card Name */}
          <h4 className="font-extrabold text-base tracking-wide text-white drop-shadow-sm">
            {card.name}
          </h4>

          {/* Card Bottom Specs */}
          <div className="flex items-end justify-between text-[11px]">
            <div>
              <p className="text-slate-300 font-medium">ANNUAL FEE</p>
              <p className="font-extrabold text-sm text-white">
                {card.annualFee === 0 ? 'FREE ($0)' : `$${card.annualFee}/yr`}
              </p>
            </div>
            <div className="text-right">
              <p className="text-slate-300 font-medium">FOREX FEE</p>
              <p className="font-semibold text-white">
                {card.forexMarkupFee === 0 ? '0% (No Fee)' : `${card.forexMarkupFee}%`}
              </p>
            </div>
          </div>
        </div>

        {/* Welcome Bonus Highlight */}
        <div className="mt-4 p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start space-x-2.5">
          <Gift className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
          <p className="text-xs text-slate-300 leading-snug">
            <strong className="text-amber-300">Welcome Bonus:</strong> {card.welcomeBonus}
          </p>
        </div>

        {/* Key Reward Multipliers */}
        <div className="mt-4 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Top Reward Rates</p>
          <div className="grid grid-cols-2 gap-2">
            {card.rewardRates.slice(0, 2).map((rate, idx) => (
              <div key={idx} className="p-2 rounded-lg bg-slate-900/40 border border-slate-800/60">
                <span className="text-xs font-extrabold text-indigo-400 block">{rate.multiplier}x</span>
                <span className="text-[10px] text-slate-300 line-clamp-1">{rate.category}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card Actions Bottom Bar */}
      <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
        <button
          onClick={() => onToggleCompare(card.id)}
          className={`flex-1 flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
            isCompared
              ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40'
              : 'bg-slate-900/60 text-slate-300 hover:text-white border-slate-800 hover:border-slate-700'
          }`}
        >
          <Scale className="w-3.5 h-3.5" />
          <span>{isCompared ? 'Comparing' : 'Compare'}</span>
        </button>

        <button
          onClick={() => onSelect(card)}
          className="flex-1 flex items-center justify-center space-x-1 py-2.5 px-3 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 transition-all group-hover:bg-indigo-500"
        >
          <span>View Details</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};
