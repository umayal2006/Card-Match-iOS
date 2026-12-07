import React from 'react';
import { CreditCardItem } from '../types/card';
import { CARDS_DATA } from '../data/cardsData';
import { X, Scale, Trash2, Check, Sparkles } from 'lucide-react';

interface CardComparerProps {
  selectedCardIds: string[];
  onClose: () => void;
  onRemoveCard: (cardId: string) => void;
  onClearAll: () => void;
}

export const CardComparer: React.FC<CardComparerProps> = ({
  selectedCardIds,
  onClose,
  onRemoveCard,
  onClearAll,
}) => {
  const cardsToCompare = CARDS_DATA.filter(c => selectedCardIds.includes(c.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      
      {/* Container */}
      <div className="relative w-full max-w-5xl glass-modal rounded-3xl p-6 sm:p-8 border border-slate-700/60 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">Side-by-Side Card Comparison</h2>
              <p className="text-xs text-slate-400">Compare up to 3 cards simultaneously</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {cardsToCompare.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {cardsToCompare.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <Scale className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No Cards Selected for Comparison</h3>
            <p className="text-xs text-slate-400">Click "Compare" on any card card to add it here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[650px]">
              <thead>
                <tr>
                  <th className="p-3 text-xs font-bold uppercase text-slate-400 w-44 border-b border-slate-800">
                    Feature
                  </th>
                  {cardsToCompare.map(card => (
                    <th key={card.id} className="p-3 border-b border-slate-800 min-w-[200px] align-top">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-bold text-indigo-400">{card.issuer}</span>
                          <button
                            onClick={() => onRemoveCard(card.id)}
                            className="p-1 text-slate-400 hover:text-rose-400"
                            title="Remove"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        {/* Mini Visual Card */}
                        <div className={`w-full h-28 rounded-xl ${card.gradientStyle} p-3 text-white shadow-md border border-white/10 flex flex-col justify-between`}>
                          <span className="text-[10px] font-mono tracking-widest">{card.issuer}</span>
                          <h4 className="font-bold text-xs line-clamp-1">{card.name}</h4>
                          <span className="text-[9px] text-slate-200">
                            {card.annualFee === 0 ? '$0 / yr' : `$${card.annualFee} / yr`}
                          </span>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs text-slate-200">
                
                {/* Annual Fee */}
                <tr>
                  <td className="p-3 font-bold text-slate-400">Annual Fee</td>
                  {cardsToCompare.map(card => (
                    <td key={card.id} className="p-3 font-extrabold text-white">
                      {card.annualFee === 0 ? (
                        <span className="text-emerald-400">FREE ($0)</span>
                      ) : (
                        `$${card.annualFee}`
                      )}
                    </td>
                  ))}
                </tr>

                {/* Welcome Bonus */}
                <tr>
                  <td className="p-3 font-bold text-slate-400">Sign-Up Bonus</td>
                  {cardsToCompare.map(card => (
                    <td key={card.id} className="p-3">
                      <p className="font-semibold text-amber-300">{card.welcomeBonus}</p>
                      <span className="text-[10px] text-slate-400">Est. ~${card.welcomeBonusValue}</span>
                    </td>
                  ))}
                </tr>

                {/* Forex Markup */}
                <tr>
                  <td className="p-3 font-bold text-slate-400">Forex Markup Fee</td>
                  {cardsToCompare.map(card => (
                    <td key={card.id} className="p-3 font-bold">
                      {card.forexMarkupFee === 0 ? (
                        <span className="text-emerald-400 font-extrabold">0% (Zero Fee)</span>
                      ) : (
                        `${card.forexMarkupFee}%`
                      )}
                    </td>
                  ))}
                </tr>

                {/* Lounge Access */}
                <tr>
                  <td className="p-3 font-bold text-slate-400">Airport Lounge Perks</td>
                  {cardsToCompare.map(card => (
                    <td key={card.id} className="p-3">
                      {card.loungeAccess}
                    </td>
                  ))}
                </tr>

                {/* Credit Score */}
                <tr>
                  <td className="p-3 font-bold text-slate-400">Credit Score Required</td>
                  {cardsToCompare.map(card => (
                    <td key={card.id} className="p-3">
                      {card.creditScoreRequired}
                    </td>
                  ))}
                </tr>

                {/* Rating */}
                <tr>
                  <td className="p-3 font-bold text-slate-400">User Rating</td>
                  {cardsToCompare.map(card => (
                    <td key={card.id} className="p-3 font-bold text-amber-400">
                      ★ {card.rating} / 5.0
                    </td>
                  ))}
                </tr>

              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
};
