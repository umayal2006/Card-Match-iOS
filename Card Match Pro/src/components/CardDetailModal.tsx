import React, { useState } from 'react';
import { CreditCardItem } from '../types/card';
import { X, Gift, ShieldCheck, Star, Plane, Scale, Check, AlertCircle, Sparkles, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

interface CardDetailModalProps {
  card: CreditCardItem | null;
  onClose: () => void;
  isCompared: boolean;
  onToggleCompare: (cardId: string) => void;
}

export const CardDetailModal: React.FC<CardDetailModalProps> = ({
  card,
  onClose,
  isCompared,
  onToggleCompare,
}) => {
  if (!card) return null;

  const [isApplying, setIsApplying] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  const handleApply = () => {
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setAppliedSuccess(true);
      toast.success(`Pre-approval application for ${card.name} submitted successfully!`, {
        description: 'Instant credit decision: Approved with $15,000 credit limit.'
      });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-3xl glass-modal rounded-3xl p-6 sm:p-8 border border-slate-700/60 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-800/80 text-slate-400 hover:text-white border border-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header & Visual Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Visual Credit Card */}
          <div className="md:col-span-5">
            <div className={`w-full h-48 rounded-2xl ${card.gradientStyle} p-5 text-white shadow-2xl border border-white/20 card-shine flex flex-col justify-between`}>
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-200">{card.issuer}</span>
                <div className="w-8 h-5 rounded card-chip" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg tracking-wide">{card.name}</h3>
                <p className="text-[11px] text-slate-300">•••• •••• •••• 9102</p>
              </div>
              <div className="flex justify-between items-end text-[10px]">
                <span>MEMBER SINCE 24</span>
                <span className="font-bold text-sm">VISA ELITE</span>
              </div>
            </div>
          </div>

          {/* Title & Key Highlights */}
          <div className="md:col-span-7 space-y-3">
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">
                {card.issuer}
              </span>
              <div className="flex items-center space-x-1 text-amber-400 text-xs font-bold">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{card.rating}</span>
                <span className="text-slate-400">({card.reviewCount} reviews)</span>
              </div>
            </div>

            <h2 className="text-2xl font-extrabold text-white">{card.name}</h2>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="text-[10px] text-slate-400 uppercase font-bold">ANNUAL FEE</p>
                <p className="text-lg font-extrabold text-white">
                  {card.annualFee === 0 ? 'Free ($0)' : `$${card.annualFee}`}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="text-[10px] text-slate-400 uppercase font-bold">FOREX MARKUP</p>
                <p className="text-lg font-extrabold text-emerald-400">
                  {card.forexMarkupFee === 0 ? '0% (No Fee)' : `${card.forexMarkupFee}%`}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Welcome Bonus Callout */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 flex items-start space-x-3">
          <Gift className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-amber-300 text-sm">Welcome Sign-Up Bonus</h4>
            <p className="text-xs text-slate-200 mt-0.5">{card.welcomeBonus}</p>
            <p className="text-[10px] text-amber-400/80 mt-1 font-semibold">
              Est. Value: ~${card.welcomeBonusValue} USD
            </p>
          </div>
        </div>

        {/* Reward Multipliers Breakdown */}
        <div className="space-y-3">
          <h4 className="font-bold text-white text-sm">Reward Earning Structure</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {card.rewardRates.map((rate, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{rate.category}</p>
                  <p className="text-[11px] text-slate-400 line-clamp-1">{rate.description}</p>
                </div>
                <span className="text-sm font-extrabold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg">
                  {rate.multiplier}x
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Perks & Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Pros */}
          <div className="space-y-2">
            <h4 className="font-bold text-emerald-400 text-xs uppercase tracking-wider">Top Advantages</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {card.pros.map((pro, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Additional Specs */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-400 text-xs uppercase tracking-wider">Card Requirements & Specs</h4>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p><strong className="text-white">Credit Score Needed:</strong> {card.creditScoreRequired}</p>
              <p><strong className="text-white">Airport Lounge Access:</strong> {card.loungeAccess}</p>
              <p><strong className="text-white">APR Range:</strong> {card.aprRange}</p>
            </div>
          </div>

        </div>

        {/* Action Bar */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
          <button
            onClick={() => onToggleCompare(card.id)}
            className={`px-4 py-3 rounded-xl text-xs font-semibold border flex items-center space-x-2 transition-all ${
              isCompared
                ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/40'
                : 'bg-slate-900 text-slate-300 hover:text-white border-slate-800'
            }`}
          >
            <Scale className="w-4 h-4" />
            <span>{isCompared ? 'Remove from Compare' : 'Add to Compare'}</span>
          </button>

          <button
            onClick={handleApply}
            disabled={isApplying || appliedSuccess}
            className={`px-8 py-3 rounded-xl font-bold text-sm text-white shadow-xl flex items-center space-x-2 transition-all ${
              appliedSuccess
                ? 'bg-emerald-600 shadow-emerald-600/30'
                : 'bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-indigo-600/30'
            }`}
          >
            {isApplying ? (
              <span>Checking Eligibility...</span>
            ) : appliedSuccess ? (
              <>
                <Check className="w-4 h-4" />
                <span>Pre-Approved ($15k Limit)</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <span>Instant Apply Simulator</span>
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
};
