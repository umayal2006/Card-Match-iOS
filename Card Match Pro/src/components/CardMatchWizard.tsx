import React, { useState } from 'react';
import { UserSpendProfile, CreditCardItem } from '../types/card';
import { CARDS_DATA } from '../data/cardsData';
import { calculateCardMatchScore, calculateNetAnnualReward } from '../utils/calculator';
import { CardCard } from './CardCard';
import { Sparkles, Utensils, ShoppingBag, Plane, Fuel, DollarSign, CheckCircle2, ArrowRight, RotateCcw, Award } from 'lucide-react';

interface CardMatchWizardProps {
  onSelectCard: (card: CreditCardItem) => void;
  comparedIds: string[];
  onToggleCompare: (cardId: string) => void;
  savedIds: string[];
  onToggleSave: (cardId: string) => void;
}

export const CardMatchWizard: React.FC<CardMatchWizardProps> = ({
  onSelectCard,
  comparedIds,
  onToggleCompare,
  savedIds,
  onToggleSave,
}) => {
  const [step, setStep] = useState<number>(1);

  const [profile, setProfile] = useState<UserSpendProfile>({
    monthlyDining: 400,
    monthlyGroceries: 500,
    monthlyTravel: 300,
    monthlyOnlineShopping: 250,
    monthlyGas: 150,
    monthlyBills: 400,
    preferNoAnnualFee: false,
    requiresLoungeAccess: true,
    requiresZeroForex: false,
    incomeBand: '$75k - $125k',
  });

  const handleNext = () => setStep(prev => Math.min(3, prev + 1));
  const handlePrev = () => setStep(prev => Math.max(1, prev - 1));

  // Compute matched cards
  const matchedCards = CARDS_DATA.map(card => ({
    card,
    matchScore: calculateCardMatchScore(card, profile),
    netReward: calculateNetAnnualReward(card, profile),
  })).sort((a, b) => b.matchScore - a.matchScore);

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interactive AI Card Matcher</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Find Your Best Financial Card Match
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2">
          Tell us a bit about your spend habits and preferences. Our algorithm calculates exact net annual value and reward matching.
        </p>
      </div>

      {/* Wizard Progress Bar */}
      <div className="max-w-2xl mx-auto mb-10">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
          <span className={step >= 1 ? 'text-indigo-400 font-bold' : ''}>1. Monthly Spend</span>
          <span className={step >= 2 ? 'text-indigo-400 font-bold' : ''}>2. Perks & Benefits</span>
          <span className={step >= 3 ? 'text-indigo-400 font-bold' : ''}>3. AI Recommendations</span>
        </div>
        <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
          <div 
            className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 h-full transition-all duration-500 ease-out" 
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* STEP 1: Monthly Spend Breakdown */}
      {step === 1 && (
        <div className="max-w-3xl mx-auto glass-card rounded-2xl p-6 sm:p-8 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-indigo-400" />
            <span>Estimate Your Monthly Spend Breakdown</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Dining */}
            <div>
              <div className="flex justify-between items-center text-sm font-semibold text-slate-200 mb-2">
                <span className="flex items-center space-x-2">
                  <Utensils className="w-4 h-4 text-amber-400" />
                  <span>Dining & Restaurants</span>
                </span>
                <span className="text-indigo-400 font-bold">${profile.monthlyDining}/mo</span>
              </div>
              <input
                type="range"
                min="0"
                max="2000"
                step="50"
                value={profile.monthlyDining}
                onChange={e => setProfile({ ...profile, monthlyDining: Number(e.target.value) })}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Groceries */}
            <div>
              <div className="flex justify-between items-center text-sm font-semibold text-slate-200 mb-2">
                <span className="flex items-center space-x-2">
                  <ShoppingBag className="w-4 h-4 text-emerald-400" />
                  <span>Groceries & Supermarkets</span>
                </span>
                <span className="text-indigo-400 font-bold">${profile.monthlyGroceries}/mo</span>
              </div>
              <input
                type="range"
                min="0"
                max="2000"
                step="50"
                value={profile.monthlyGroceries}
                onChange={e => setProfile({ ...profile, monthlyGroceries: Number(e.target.value) })}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Travel */}
            <div>
              <div className="flex justify-between items-center text-sm font-semibold text-slate-200 mb-2">
                <span className="flex items-center space-x-2">
                  <Plane className="w-4 h-4 text-cyan-400" />
                  <span>Flights, Hotels & Travel</span>
                </span>
                <span className="text-indigo-400 font-bold">${profile.monthlyTravel}/mo</span>
              </div>
              <input
                type="range"
                min="0"
                max="3000"
                step="100"
                value={profile.monthlyTravel}
                onChange={e => setProfile({ ...profile, monthlyTravel: Number(e.target.value) })}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Gas */}
            <div>
              <div className="flex justify-between items-center text-sm font-semibold text-slate-200 mb-2">
                <span className="flex items-center space-x-2">
                  <Fuel className="w-4 h-4 text-rose-400" />
                  <span>Gas & Fuel</span>
                </span>
                <span className="text-indigo-400 font-bold">${profile.monthlyGas}/mo</span>
              </div>
              <input
                type="range"
                min="0"
                max="1000"
                step="25"
                value={profile.monthlyGas}
                onChange={e => setProfile({ ...profile, monthlyGas: Number(e.target.value) })}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all"
            >
              <span>Next: Perks Preferences</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Perks & Preferences */}
      {step === 2 && (
        <div className="max-w-3xl mx-auto glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
            <Award className="w-5 h-5 text-yellow-400" />
            <span>Select Must-Have Card Features</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* No Annual Fee Option */}
            <div 
              onClick={() => setProfile({ ...profile, preferNoAnnualFee: !profile.preferNoAnnualFee })}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                profile.preferNoAnnualFee
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-sm">No Annual Fee ($0)</span>
                {profile.preferNoAnnualFee && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
              </div>
              <p className="text-xs text-slate-400">Prioritize zero recurring yearly fee cards.</p>
            </div>

            {/* Airport Lounge */}
            <div 
              onClick={() => setProfile({ ...profile, requiresLoungeAccess: !profile.requiresLoungeAccess })}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                profile.requiresLoungeAccess
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-sm">Airport Lounge Access</span>
                {profile.requiresLoungeAccess && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
              </div>
              <p className="text-xs text-slate-400">Complimentary access to VIP airport lounges worldwide.</p>
            </div>

            {/* Zero Forex */}
            <div 
              onClick={() => setProfile({ ...profile, requiresZeroForex: !profile.requiresZeroForex })}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                profile.requiresZeroForex
                  ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-sm">Zero Forex Markup</span>
                {profile.requiresZeroForex && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
              </div>
              <p className="text-xs text-slate-400">0% foreign transaction fees when spending abroad.</p>
            </div>

          </div>

          <div className="pt-4 flex justify-between items-center">
            <button
              onClick={handlePrev}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 text-sm font-semibold"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all"
            >
              <span>Calculate AI Recommendations</span>
              <Sparkles className="w-4 h-4 text-yellow-300" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Calculated Recommendations */}
      {step === 3 && (
        <div className="space-y-8">
          <div className="flex items-center justify-between bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-white">Your Top Matched Cards</h3>
              <p className="text-xs text-slate-400">Based on your monthly spend profile and reward multipliers.</p>
            </div>
            <button
              onClick={() => setStep(1)}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Modify Quiz</span>
            </button>
          </div>

          {/* Grid of Matched Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedCards.slice(0, 3).map(({ card, matchScore, netReward }) => (
              <div key={card.id} className="relative">
                <CardCard
                  card={card}
                  onSelect={onSelectCard}
                  isCompared={comparedIds.includes(card.id)}
                  onToggleCompare={onToggleCompare}
                  isSaved={savedIds.includes(card.id)}
                  onToggleSave={onToggleSave}
                  matchScore={matchScore}
                />
                <div className="mt-2 text-center">
                  <span className="text-xs text-emerald-400 font-extrabold bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full inline-block">
                    Est. Net Value: +${netReward}/year
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </section>
  );
};
