import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CardMatchWizard } from './components/CardMatchWizard';
import { CardCatalog } from './components/CardCatalog';
import { CardDetailModal } from './components/CardDetailModal';
import { CardComparer } from './components/CardComparer';
import { RewardCalculator } from './components/RewardCalculator';
import { AiAdvisorChat } from './components/AiAdvisorChat';
import { Footer } from './components/Footer';
import { CreditCardItem } from './types/card';
import { CARDS_DATA } from './data/cardsData';
import { Toaster, toast } from 'sonner';
import { Bookmark, Scale, X, Sparkles } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('hero');
  const [selectedCard, setSelectedCard] = useState<CreditCardItem | null>(null);
  const [comparedCardIds, setComparedCardIds] = useState<string[]>(['sapphire-reserve', 'gold-card-pro']);
  const [savedCardIds, setSavedCardIds] = useState<string[]>(['venture-x-elite']);

  const [isComparerOpen, setIsComparerOpen] = useState<boolean>(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState<boolean>(false);

  // Toggle Compare
  const handleToggleCompare = (cardId: string) => {
    if (comparedCardIds.includes(cardId)) {
      setComparedCardIds(prev => prev.filter(id => id !== cardId));
      toast.info('Card removed from comparison matrix');
    } else {
      if (comparedCardIds.length >= 3) {
        toast.warning('Maximum 3 cards can be compared at once.');
        return;
      }
      setComparedCardIds(prev => [...prev, cardId]);
      const card = CARDS_DATA.find(c => c.id === cardId);
      toast.success(`${card?.name || 'Card'} added to comparison!`);
    }
  };

  // Toggle Save
  const handleToggleSave = (cardId: string) => {
    if (savedCardIds.includes(cardId)) {
      setSavedCardIds(prev => prev.filter(id => id !== cardId));
      toast.info('Card removed from bookmarks');
    } else {
      setSavedCardIds(prev => [...prev, cardId]);
      const card = CARDS_DATA.find(c => c.id === cardId);
      toast.success(`${card?.name || 'Card'} saved to bookmarks!`);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Toast Notifications */}
      <Toaster position="bottom-right" theme="dark" richColors />

      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        compareCount={comparedCardIds.length}
        onOpenComparer={() => setIsComparerOpen(true)}
        savedCount={savedCardIds.length}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
      />

      {/* Main Views */}
      <main className="flex-1">
        {activeTab === 'hero' && (
          <>
            <Hero
              onStartQuiz={() => setActiveTab('wizard')}
              onExploreCatalog={() => setActiveTab('catalog')}
            />
            <CardMatchWizard
              onSelectCard={setSelectedCard}
              comparedIds={comparedCardIds}
              onToggleCompare={handleToggleCompare}
              savedIds={savedCardIds}
              onToggleSave={handleToggleSave}
            />
          </>
        )}

        {activeTab === 'wizard' && (
          <CardMatchWizard
            onSelectCard={setSelectedCard}
            comparedIds={comparedCardIds}
            onToggleCompare={handleToggleCompare}
            savedIds={savedCardIds}
            onToggleSave={handleToggleSave}
          />
        )}

        {activeTab === 'catalog' && (
          <CardCatalog
            onSelectCard={setSelectedCard}
            comparedIds={comparedCardIds}
            onToggleCompare={handleToggleCompare}
            savedIds={savedCardIds}
            onToggleSave={handleToggleSave}
          />
        )}

        {activeTab === 'calculator' && (
          <RewardCalculator />
        )}

        {activeTab === 'ai-advisor' && (
          <AiAdvisorChat onSelectCard={setSelectedCard} />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Card Detail Modal */}
      {selectedCard && (
        <CardDetailModal
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
          isCompared={comparedCardIds.includes(selectedCard.id)}
          onToggleCompare={handleToggleCompare}
        />
      )}

      {/* Side-by-side Comparer Modal */}
      {isComparerOpen && (
        <CardComparer
          selectedCardIds={comparedCardIds}
          onClose={() => setIsComparerOpen(false)}
          onRemoveCard={handleToggleCompare}
          onClearAll={() => setComparedCardIds([])}
        />
      )}

      {/* Saved Bookmarks Modal */}
      {isSavedDrawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg glass-modal rounded-3xl p-6 border border-slate-700/60 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Bookmark className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-white text-base">Saved Cards ({savedCardIds.length})</h3>
              </div>
              <button
                onClick={() => setIsSavedDrawerOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {savedCardIds.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8">No saved cards yet. Click the bookmark icon on any card to save it.</p>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {savedCardIds.map(id => {
                  const card = CARDS_DATA.find(c => c.id === id);
                  if (!card) return null;
                  return (
                    <div key={card.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-white">{card.name}</p>
                        <p className="text-[10px] text-slate-400">{card.issuer} • Fee: ${card.annualFee}</p>
                      </div>
                      <button
                        onClick={() => setSelectedCard(card)}
                        className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold"
                      >
                        View
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
