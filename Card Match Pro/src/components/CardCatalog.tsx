import React, { useState, useMemo } from 'react';
import { CreditCardItem, CardCategory } from '../types/card';
import { CARDS_DATA } from '../data/cardsData';
import { CardCard } from './CardCard';
import { Search, Filter, SlidersHorizontal, CreditCard, Sparkles } from 'lucide-react';

interface CardCatalogProps {
  onSelectCard: (card: CreditCardItem) => void;
  comparedIds: string[];
  onToggleCompare: (cardId: string) => void;
  savedIds: string[];
  onToggleSave: (cardId: string) => void;
}

const CATEGORIES: CardCategory[] = [
  'All',
  'Credit',
  'Debit',
  'Travel',
  'Business',
  'Cashback',
  'Zero Forex',
  'Premium'
];

export const CardCatalog: React.FC<CardCatalogProps> = ({
  onSelectCard,
  comparedIds,
  onToggleCompare,
  savedIds,
  onToggleSave,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CardCategory>('All');
  const [selectedIssuer, setSelectedIssuer] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'recommended' | 'feeAsc' | 'feeDesc' | 'bonus' | 'rating'>('recommended');

  // Available issuers
  const issuers = useMemo(() => {
    const set = new Set(CARDS_DATA.map(c => c.issuer));
    return ['All', ...Array.from(set)];
  }, []);

  // Filtered & Sorted Cards
  const filteredCards = useMemo(() => {
    return CARDS_DATA.filter(card => {
      // Search
      const queryMatch = 
        card.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        card.welcomeBonus.toLowerCase().includes(searchQuery.toLowerCase());
      if (!queryMatch) return false;

      // Category
      if (selectedCategory !== 'All') {
        if (!card.category.includes(selectedCategory)) return false;
      }

      // Issuer
      if (selectedIssuer !== 'All' && card.issuer !== selectedIssuer) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'feeAsc') return a.annualFee - b.annualFee;
      if (sortBy === 'feeDesc') return b.annualFee - a.annualFee;
      if (sortBy === 'bonus') return b.welcomeBonusValue - a.welcomeBonusValue;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // recommended
    });
  }, [searchQuery, selectedCategory, selectedIssuer, sortBy]);

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-2">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Comprehensive Card Directory</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Explore All Fintech & Credit Cards
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Compare rewards, foreign transaction fees, lounge perks, and sign-up bonuses.
          </p>
        </div>

        {/* Results Counter */}
        <div className="text-slate-400 text-xs font-medium">
          Showing <span className="text-white font-bold">{filteredCards.length}</span> of {CARDS_DATA.length} cards
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="glass-card rounded-2xl p-4 border border-slate-800 space-y-4">
        
        {/* Search & Sort Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Search Input */}
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by card name, bank issuer, or bonus..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Issuer Select */}
          <div className="md:col-span-3">
            <select
              value={selectedIssuer}
              onChange={e => setSelectedIssuer(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              {issuers.map(issuer => (
                <option key={issuer} value={issuer}>
                  {issuer === 'All' ? 'All Banks & Issuers' : issuer}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By Select */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="recommended">Recommended</option>
              <option value="bonus">Highest Bonus</option>
              <option value="feeAsc">Fee: Low to High</option>
              <option value="feeDesc">Fee: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

        </div>

        {/* Category Pills Row */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-2 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Grid of Cards */}
      {filteredCards.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCards.map(card => (
            <CardCard
              key={card.id}
              card={card}
              onSelect={onSelectCard}
              isCompared={comparedIds.includes(card.id)}
              onToggleCompare={onToggleCompare}
              isSaved={savedIds.includes(card.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 glass-card rounded-2xl border border-slate-800">
          <CreditCard className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No Matching Cards Found</h3>
          <p className="text-slate-400 text-xs mt-1">Try adjusting your search terms or category filters.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedIssuer('All');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}

    </section>
  );
};
