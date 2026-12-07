export type CardCategory = 
  | 'All'
  | 'Credit'
  | 'Debit'
  | 'Travel'
  | 'Business'
  | 'Cashback'
  | 'Zero Forex'
  | 'Premium';

export type CardIssuer = 
  | 'Chase'
  | 'American Express'
  | 'Capital One'
  | 'Citi'
  | 'Bank of America'
  | 'Apple Card'
  | 'HDFC'
  | 'ICICI'
  | 'HSBC';

export interface RewardRate {
  category: string;
  multiplier: number; // e.g. 5x, 3%, etc.
  description: string;
}

export interface CreditCardItem {
  id: string;
  name: string;
  issuer: CardIssuer;
  category: CardCategory[];
  gradientStyle: string; // CSS class for visual card
  textColor: string;
  annualFee: number;
  welcomeBonus: string;
  welcomeBonusValue: number; // Estimated USD value
  rewardRates: RewardRate[];
  forexMarkupFee: number; // Percentage, 0 for zero forex
  loungeAccess: string;
  creditScoreRequired: 'Good (670-739)' | 'Excellent (740+)' | 'Fair (580-669)';
  aprRange: string;
  rating: number; // e.g. 4.9
  reviewCount: number;
  perks: string[];
  pros: string[];
  cons: string[];
  applyUrl?: string;
  badge?: string;
  matchScore?: number; // Calculated dynamically based on user quiz
}

export interface UserSpendProfile {
  monthlyDining: number;
  monthlyGroceries: number;
  monthlyTravel: number;
  monthlyOnlineShopping: number;
  monthlyGas: number;
  monthlyBills: number;
  preferNoAnnualFee: boolean;
  requiresLoungeAccess: boolean;
  requiresZeroForex: boolean;
  incomeBand: string;
}

export interface ComparisonState {
  selectedCardIds: string[];
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: CardCategory;
  selectedIssuer: string;
  maxAnnualFee: number;
  minRating: number;
  sortBy: 'recommended' | 'annualFeeAsc' | 'annualFeeDesc' | 'bonusValue' | 'rating';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestedCardIds?: string[];
}
