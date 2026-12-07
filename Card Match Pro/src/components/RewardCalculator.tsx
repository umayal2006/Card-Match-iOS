import React, { useState } from 'react';
import { CARDS_DATA } from '../data/cardsData';
import { UserSpendProfile } from '../types/card';
import { calculateNetAnnualReward, calculateCategoryEarnings } from '../utils/calculator';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Calculator, TrendingUp, DollarSign, Award } from 'lucide-react';

export const RewardCalculator: React.FC = () => {
  const [profile, setProfile] = useState<UserSpendProfile>({
    monthlyDining: 500,
    monthlyGroceries: 600,
    monthlyTravel: 400,
    monthlyOnlineShopping: 300,
    monthlyGas: 200,
    monthlyBills: 500,
    preferNoAnnualFee: false,
    requiresLoungeAccess: false,
    requiresZeroForex: false,
    incomeBand: '$75k+',
  });

  const totalMonthlySpend = 
    profile.monthlyDining +
    profile.monthlyGroceries +
    profile.monthlyTravel +
    profile.monthlyOnlineShopping +
    profile.monthlyGas +
    profile.monthlyBills;

  // Calculate Net Value for all cards
  const chartData = CARDS_DATA.map(card => {
    const netReward = calculateNetAnnualReward(card, profile);
    return {
      name: card.name.split(' ')[0] + ' ' + card.name.split(' ')[1],
      fullName: card.name,
      netReward: netReward,
      annualFee: card.annualFee,
    };
  }).sort((a, b) => b.netReward - a.netReward);

  // Top Card Category breakdown
  const topCard = CARDS_DATA[0];
  const categoryBreakdown = calculateCategoryEarnings(topCard, profile);

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-3">
          <Calculator className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interactive ROI & Rewards Calculator</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">
          Calculate Your Expected Yearly Cash & Points
        </h2>
        <p className="text-slate-400 text-sm mt-2">
          Adjust your monthly budget sliders to see which card delivers the highest net cash value after subtracting the annual fee.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Controls: Sliders */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-6 border border-slate-800 space-y-5">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-base">Monthly Spend Allocations</h3>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
              Total: ${(totalMonthlySpend * 12).toLocaleString()}/yr
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Dining & Delivery</span>
                <span className="text-indigo-400 font-bold">${profile.monthlyDining}/mo</span>
              </div>
              <input
                type="range" min="0" max="2500" step="50"
                value={profile.monthlyDining}
                onChange={e => setProfile({ ...profile, monthlyDining: Number(e.target.value) })}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Groceries & Supermarkets</span>
                <span className="text-indigo-400 font-bold">${profile.monthlyGroceries}/mo</span>
              </div>
              <input
                type="range" min="0" max="2500" step="50"
                value={profile.monthlyGroceries}
                onChange={e => setProfile({ ...profile, monthlyGroceries: Number(e.target.value) })}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Flights, Hotels & Travel</span>
                <span className="text-indigo-400 font-bold">${profile.monthlyTravel}/mo</span>
              </div>
              <input
                type="range" min="0" max="4000" step="100"
                value={profile.monthlyTravel}
                onChange={e => setProfile({ ...profile, monthlyTravel: Number(e.target.value) })}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Online Shopping</span>
                <span className="text-indigo-400 font-bold">${profile.monthlyOnlineShopping}/mo</span>
              </div>
              <input
                type="range" min="0" max="2000" step="50"
                value={profile.monthlyOnlineShopping}
                onChange={e => setProfile({ ...profile, monthlyOnlineShopping: Number(e.target.value) })}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1">
                <span>Gas & EV Charging</span>
                <span className="text-indigo-400 font-bold">${profile.monthlyGas}/mo</span>
              </div>
              <input
                type="range" min="0" max="1000" step="25"
                value={profile.monthlyGas}
                onChange={e => setProfile({ ...profile, monthlyGas: Number(e.target.value) })}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Charts & Comparison Bar */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Recharts Bar Chart */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-base flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-indigo-400" />
                <span>Net Yearly Value (Rewards minus Annual Fee)</span>
              </h3>
            </div>

            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData.slice(0, 5)} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                    formatter={(val: any) => [`$${val} / year`, 'Net Value']}
                  />
                  <Bar dataKey="netReward" fill="#6366f1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Performer Card Summary */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900 border border-indigo-500/30 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">HIGHEST ROI CARD FOR YOU</span>
              <h4 className="text-lg font-extrabold text-white">{chartData[0]?.fullName}</h4>
              <p className="text-xs text-slate-300 mt-0.5">Est. Net Value: <strong className="text-emerald-400 font-extrabold">${chartData[0]?.netReward}/year</strong></p>
            </div>
            <div className="p-3 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-300">
              <Award className="w-8 h-8 text-yellow-400" />
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
