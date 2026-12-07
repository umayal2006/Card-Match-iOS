import React, { useState } from 'react';
import { ChatMessage, CreditCardItem } from '../types/card';
import { CARDS_DATA } from '../data/cardsData';
import { Bot, Send, User, Sparkles, ChevronRight, HelpCircle } from 'lucide-react';

interface AiAdvisorChatProps {
  onSelectCard: (card: CreditCardItem) => void;
}

export const AiAdvisorChat: React.FC<AiAdvisorChatProps> = ({ onSelectCard }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Hello! I'm your AI Card Advisor. Ask me anything about credit card rewards, annual fee tradeoffs, zero forex cards, or lounge access perks!",
      timestamp: 'Just now',
    }
  ]);
  const [input, setInput] = useState('');

  const samplePrompts = [
    "Best card for dining & groceries",
    "Is Sapphire Reserve worth $550 fee?",
    "Zero forex card for travel abroad",
    "Best card with no annual fee",
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: 'Just now',
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Generate intelligent AI response based on query
    setTimeout(() => {
      let aiText = '';
      let suggestedIds: string[] = [];

      const lower = query.toLowerCase();
      if (lower.includes('dining') || lower.includes('grocer') || lower.includes('food')) {
        aiText = "For dining and groceries, Aura Gold Rewards Pro is the undisputed champion with 4x points on restaurants worldwide and 4x on US supermarkets. Freedom Unlimited is also great for 3% on dining with $0 annual fee.";
        suggestedIds = ['gold-card-pro', 'freedom-flex-cash'];
      } else if (lower.includes('sapphire') || lower.includes('550') || lower.includes('reserve')) {
        aiText = "Apex Sapphire Reserve is well worth the $550 annual fee if you travel at least 2-3 times per year. You get a $300 automatic travel reimbursement (bringing net fee to $250), plus 10x on hotels, Priority Pass lounge access, and $100 Global Entry credit!";
        suggestedIds = ['sapphire-reserve'];
      } else if (lower.includes('forex') || lower.includes('abroad') || lower.includes('international') || lower.includes('travel')) {
        aiText = "For international travel with zero foreign transaction fees, Venture X Infinity (0% FX fee + 10x hotel rewards) and N26 Global Forex Debit (0% FX fee on multi-currencies) are your best options.";
        suggestedIds = ['venture-x-elite', 'forex-global-debit'];
      } else if (lower.includes('no annual fee') || lower.includes('free') || lower.includes('0')) {
        aiText = "If you want $0 annual fee, Freedom Unlimited Cash gives 1.5% back on all purchases plus 3% on dining, and Titanium Apple Card gives 2% Daily Cash back on all Apple Pay transactions with no hidden fees.";
        suggestedIds = ['freedom-flex-cash', 'apple-card-daily'];
      } else {
        aiText = "Based on current market offers, Apex Sapphire Reserve and Venture X Infinity offer the highest welcome bonus value (up to $900+), while Aura Gold Pro dominates daily category spend rewards.";
        suggestedIds = ['sapphire-reserve', 'venture-x-elite', 'gold-card-pro'];
      }

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
        timestamp: 'Just now',
        suggestedCardIds: suggestedIds,
      };

      setMessages(prev => [...prev, aiMsg]);
    }, 600);
  };

  return (
    <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-2">
          <Bot className="w-3.5 h-3.5" />
          <span>Conversational Financial AI</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white">Ask Your AI Card Advisor</h2>
        <p className="text-slate-400 text-sm mt-1">
          Instant answers on reward rates, perks, approval odds, and fee trade-offs.
        </p>
      </div>

      {/* Chat Container */}
      <div className="glass-card rounded-3xl border border-slate-800 p-4 sm:p-6 shadow-2xl flex flex-col h-[520px]">
        
        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map(msg => (
            <div key={msg.id} className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.sender === 'ai' 
                  ? 'bg-gradient-to-tr from-indigo-600 to-cyan-400 text-white'
                  : 'bg-slate-800 text-slate-200'
              }`}>
                {msg.sender === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              {/* Bubble */}
              <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none space-y-3'
              }`}>
                <p>{msg.text}</p>

                {/* Suggested Card Chips */}
                {msg.suggestedCardIds && msg.suggestedCardIds.length > 0 && (
                  <div className="pt-2 border-t border-slate-800/80 space-y-2">
                    <p className="text-[10px] font-bold uppercase text-indigo-400">Recommended Card Options:</p>
                    <div className="flex flex-wrap gap-2">
                      {msg.suggestedCardIds.map(id => {
                        const card = CARDS_DATA.find(c => c.id === id);
                        if (!card) return null;
                        return (
                          <button
                            key={card.id}
                            onClick={() => onSelectCard(card)}
                            className="px-3 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/30 border border-indigo-500/30 text-indigo-300 text-xs font-semibold flex items-center space-x-1.5 transition-colors"
                          >
                            <span>{card.name}</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* Quick Sample Prompts */}
        <div className="py-2 flex items-center space-x-2 overflow-x-auto border-t border-slate-800/60 scrollbar-none">
          <span className="text-[11px] text-slate-500 font-semibold shrink-0">Try asking:</span>
          {samplePrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] text-slate-300 hover:text-white hover:border-indigo-500/40 whitespace-nowrap transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="pt-2 flex items-center space-x-2">
          <input
            type="text"
            placeholder="Type your card question here..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={() => handleSend()}
            className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-600/30 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>

    </section>
  );
};
