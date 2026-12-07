import { CreditCardItem } from '../types/card';

export const CARDS_DATA: CreditCardItem[] = [
  {
    id: 'sapphire-reserve',
    name: 'Apex Sapphire Reserve',
    issuer: 'Chase',
    category: ['Credit', 'Travel', 'Premium'],
    gradientStyle: 'card-gradient-sapphire',
    textColor: 'text-white',
    annualFee: 550,
    welcomeBonus: '60,000 Bonus Points after spending $4,000 in first 3 months',
    welcomeBonusValue: 900,
    rewardRates: [
      { category: 'Travel & Hotels', multiplier: 10, description: '10x points on hotels and car rentals via Ultimate Travel' },
      { category: 'Dining & Food', multiplier: 3, description: '3x points on dining, takeout & delivery' },
      { category: 'General Travel', multiplier: 3, description: '3x points on all travel after $300 annual travel credit' },
      { category: 'All Other Purchases', multiplier: 1, description: '1x point per $1 spent' },
    ],
    forexMarkupFee: 0,
    loungeAccess: 'Unlimited Priority Pass Select + Sapphire Lounges',
    creditScoreRequired: 'Excellent (740+)',
    aprRange: '22.49% - 29.49% Variable',
    rating: 4.9,
    reviewCount: 3840,
    badge: 'Best Premium Travel',
    perks: [
      '$300 Annual Travel Credit',
      'Priority Pass Lounge Access',
      'Global Entry / TSA PreCheck Credit ($100)',
      'Primary Rental Car Collision Insurance',
      'Lyft Pink All Access Membership'
    ],
    pros: [
      'High reward redemption value on travel transfers',
      'Flexible annual travel reimbursement',
      'Extensive airport lounge access network'
    ],
    cons: [
      'High $550 annual fee',
      'Requires excellent credit score'
    ]
  },
  {
    id: 'gold-card-pro',
    name: 'Aura Gold Rewards Pro',
    issuer: 'American Express',
    category: ['Credit', 'Cashback', 'Premium'],
    gradientStyle: 'card-gradient-gold',
    textColor: 'text-amber-100',
    annualFee: 250,
    welcomeBonus: '60,000 Points when you spend $6,000 in first 6 months',
    welcomeBonusValue: 750,
    rewardRates: [
      { category: 'Dining & Restaurants', multiplier: 4, description: '4x points worldwide on dining & takeout' },
      { category: 'Groceries & Supermarkets', multiplier: 4, description: '4x points at US supermarkets (up to $25k/yr)' },
      { category: 'Flights', multiplier: 3, description: '3x points booked directly with airlines' },
      { category: 'Other Purchases', multiplier: 1, description: '1x point per $1 spent' },
    ],
    forexMarkupFee: 0,
    loungeAccess: 'None',
    creditScoreRequired: 'Good (670-739)',
    aprRange: 'See Terms (Pay in Full / Plan It)',
    rating: 4.8,
    reviewCount: 4120,
    badge: 'Top Dining & Groceries',
    perks: [
      '$120 Annual Dining Credit ($10/mo at Grubhub, Cheesecake Factory)',
      '$120 Uber Cash annually ($10/mo)',
      '$84 Dunkin Credit annually',
      'No foreign transaction fees'
    ],
    pros: [
      'Unmatched 4x reward rate on dining & groceries',
      'Up to $324 in statement credits offset annual fee',
      'Stylish metal card design'
    ],
    cons: [
      'Requires active activation of monthly credits',
      '$250 upfront annual fee'
    ]
  },
  {
    id: 'venture-x-elite',
    name: 'Venture X Infinity',
    issuer: 'Capital One',
    category: ['Credit', 'Travel', 'Zero Forex', 'Premium'],
    gradientStyle: 'card-gradient-cyber',
    textColor: 'text-white',
    annualFee: 395,
    welcomeBonus: '75,000 Miles after spending $4,000 in first 3 months',
    welcomeBonusValue: 750,
    rewardRates: [
      { category: 'Hotels & Rental Cars', multiplier: 10, description: '10x miles booked via Travel Portal' },
      { category: 'Flights', multiplier: 5, description: '5x miles booked via Travel Portal' },
      { category: 'Everyday Spend', multiplier: 2, description: '2x miles on every purchase, everywhere' },
    ],
    forexMarkupFee: 0,
    loungeAccess: 'Unlimited Capital One Lounges + Priority Pass + Plaza Premium',
    creditScoreRequired: 'Excellent (740+)',
    aprRange: '19.99% - 29.99% Variable',
    rating: 4.9,
    reviewCount: 2950,
    badge: 'Best Value Premium Travel',
    perks: [
      '$300 Annual Travel Credit on Portal',
      '10,000 Anniversary Bonus Miles ($100 value) every year',
      'Free Authorized Users with lounge access',
      'Hertz President Circle Status'
    ],
    pros: [
      '$300 travel credit + $100 bonus miles completely offset $395 annual fee',
      'Flat 2x back on all non-category spending',
      'Free lounge access for authorized guests'
    ],
    cons: [
      '$300 credit tied to proprietary travel portal'
    ]
  },
  {
    id: 'freedom-flex-cash',
    name: 'Freedom Unlimited Cash',
    issuer: 'Chase',
    category: ['Credit', 'Cashback'],
    gradientStyle: 'card-gradient-emerald',
    textColor: 'text-emerald-50',
    annualFee: 0,
    welcomeBonus: '$200 Cash Bonus after spending $500 in first 3 months',
    welcomeBonusValue: 200,
    rewardRates: [
      { category: 'Travel', multiplier: 5, description: '5% cash back on travel booked through Ultimate Rewards' },
      { category: 'Dining & Restaurants', multiplier: 3, description: '3% cash back on dining and drugstores' },
      { category: 'Everyday Spend', multiplier: 1.5, description: '1.5% cash back on all other purchases' },
    ],
    forexMarkupFee: 3.0,
    loungeAccess: 'None',
    creditScoreRequired: 'Good (670-739)',
    aprRange: '0% Intro APR for 15 Months, then 20.49% - 29.24%',
    rating: 4.7,
    reviewCount: 6520,
    badge: 'No Annual Fee King',
    perks: [
      '0% Intro APR for 15 months',
      'No Minimum Cashback Cashout Limit',
      'Trip Cancellation / Interruption Insurance',
      'Free Credit Journey Score Monitoring'
    ],
    pros: [
      '$0 Annual Fee with high baseline 1.5% rewards',
      '3% on Dining & Drugstores',
      'Great 15-month 0% APR period'
    ],
    cons: [
      '3% Foreign transaction fee outside US'
    ]
  },
  {
    id: 'apple-card-daily',
    name: 'Titanium Apple Card',
    issuer: 'Apple Card',
    category: ['Credit', 'Cashback', 'Zero Forex'],
    gradientStyle: 'card-gradient-black',
    textColor: 'text-slate-100',
    annualFee: 0,
    welcomeBonus: '$75 Daily Cash back bonus on first $100 Apple spend',
    welcomeBonusValue: 75,
    rewardRates: [
      { category: 'Apple Products & Services', multiplier: 3, description: '3% Daily Cash on Apple Store, App Store & partners' },
      { category: 'Apple Pay Purchases', multiplier: 2, description: '2% Daily Cash on any store accepting Apple Pay' },
      { category: 'Physical Card Spend', multiplier: 1, description: '1% Daily Cash using physical titanium card' },
    ],
    forexMarkupFee: 0,
    loungeAccess: 'None',
    creditScoreRequired: 'Good (670-739)',
    aprRange: '19.24% - 29.49% Variable',
    rating: 4.6,
    reviewCount: 5210,
    badge: 'Best Apple Pay Integration',
    perks: [
      'Instant Daily Cash deposited directly into Apple Savings (4.40% APY)',
      'Zero annual, zero late, zero foreign transaction fees',
      'Advanced biometric card security with no visible card numbers',
      'Real-time spending categorisation breakdown'
    ],
    pros: [
      'No fees of any kind (annual, late, or foreign)',
      'High-yield savings automatic sweep for daily cash',
      'Ultra-sleek laser-etched titanium card'
    ],
    cons: [
      'Requires Apple Pay for 2% cash back rate'
    ]
  },
  {
    id: 'business-platinum',
    name: 'Executive Business Platinum',
    issuer: 'American Express',
    category: ['Business', 'Travel', 'Premium', 'Zero Forex'],
    gradientStyle: 'card-gradient-gold',
    textColor: 'text-amber-50',
    annualFee: 695,
    welcomeBonus: '150,000 Points after spending $20,000 in first 3 months',
    welcomeBonusValue: 2250,
    rewardRates: [
      { category: 'Flights & Hotels', multiplier: 5, description: '5x points on prepaid flights & hotels on AmexTravel' },
      { category: 'Key Business Spending', multiplier: 1.5, description: '1.5x points on hardware, software, shipping & $5k+ purchases' },
      { category: 'All Other Purchases', multiplier: 1, description: '1x point per $1 spent' },
    ],
    forexMarkupFee: 0,
    loungeAccess: 'Global Lounge Collection (Centurion, Priority Pass, Delta Sky Club)',
    creditScoreRequired: 'Excellent (740+)',
    aprRange: 'Pay in Full / Flex Payment Option',
    rating: 4.8,
    reviewCount: 1890,
    badge: 'Ultimate Business Card',
    perks: [
      '$400 Annual Dell Technologies Credit',
      '$360 Annual Indeed Hiring Credit',
      '$200 Annual Airline Fee Credit',
      '$189 CLEAR Plus Credit',
      '35% Airline Bonus Pay with Points rebate'
    ],
    pros: [
      'Over $1,000+ in annual business software & travel credits',
      'Best-in-class Centurion lounge access',
      'Dedicated business concierge line'
    ],
    cons: [
      '$695 Annual Fee',
      'High welcome spend threshold ($20k)'
    ]
  },
  {
    id: 'forex-global-debit',
    name: 'N26 Global Forex Debit',
    issuer: 'HSBC',
    category: ['Debit', 'Zero Forex', 'Travel'],
    gradientStyle: 'card-gradient-rose',
    textColor: 'text-rose-50',
    annualFee: 0,
    welcomeBonus: '$50 International transfer fee rebate credit',
    welcomeBonusValue: 50,
    rewardRates: [
      { category: 'International Spend', multiplier: 2, description: 'Zero markup fee on interbank FX rates' },
      { category: 'ATM Withdrawals', multiplier: 1, description: 'Free global ATM withdrawals in 40 currencies' },
    ],
    forexMarkupFee: 0,
    loungeAccess: '2 Complimentary Airport Lounge passes per year',
    creditScoreRequired: 'Fair (580-669)',
    aprRange: 'N/A (Debit Card)',
    rating: 4.7,
    reviewCount: 3110,
    badge: 'Top Zero Forex Debit',
    perks: [
      'Live mid-market currency conversion rates',
      'Sub-accounts for multi-currency wallets (USD, EUR, GBP, JPY, INR)',
      'Free worldwide emergency cash delivery',
      'Instant push notifications & card locking'
    ],
    pros: [
      'No credit check required',
      'Save 3-5% on international currency markup fees',
      'Instant multi-currency balances'
    ],
    cons: [
      'Requires linked checking account deposit'
    ]
  },
  {
    id: 'hdfc-infinia-metal',
    name: 'Infinia Metal Edition',
    issuer: 'HDFC',
    category: ['Credit', 'Travel', 'Premium', 'Zero Forex'],
    gradientStyle: 'card-gradient-sapphire',
    textColor: 'text-blue-100',
    annualFee: 150,
    welcomeBonus: '12,500 Reward Points upon fee payment',
    welcomeBonusValue: 300,
    rewardRates: [
      { category: 'Flight & Hotel Bookings', multiplier: 10, description: '10x reward points via SmartBuy Portal' },
      { category: 'Dining & Dining Partners', multiplier: 5, description: '5x reward points at premium dining venues' },
      { category: 'Everyday Spend', multiplier: 3.3, description: '5 reward points per $100 spent (3.3% return rate)' },
    ],
    forexMarkupFee: 2.0,
    loungeAccess: 'Unlimited Worldwide Lounge Access for primary & add-on cardholders',
    creditScoreRequired: 'Excellent (740+)',
    aprRange: '23.88% Annualized',
    rating: 4.9,
    reviewCount: 2430,
    badge: 'Highest Reward Rate',
    perks: [
      '1:1 Reward Point ratio for air tickets & hotel bookings',
      '24/7 Global VIP Concierge Desk',
      'Complimentary Club Marriott membership',
      '1% Fuel Surcharge Waiver'
    ],
    pros: [
      '3.3% baseline return rate on standard purchases',
      'Up to 33% reward rate via SmartBuy portal',
      'Unlimited airport lounge access for guests'
    ],
    cons: [
      'Strict invite-only / high income eligibility requirement'
    ]
  }
];
