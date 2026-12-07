import { CreditCardItem, UserSpendProfile } from '../types/card';

export function calculateCardMatchScore(card: CreditCardItem, profile: UserSpendProfile): number {
  let score = 70; // baseline score

  const totalMonthlySpend = 
    profile.monthlyDining +
    profile.monthlyGroceries +
    profile.monthlyTravel +
    profile.monthlyOnlineShopping +
    profile.monthlyGas +
    profile.monthlyBills;

  // 1. Annual fee preference check
  if (profile.preferNoAnnualFee) {
    if (card.annualFee === 0) score += 20;
    else if (card.annualFee <= 100) score += 5;
    else score -= 25;
  } else {
    // User is open to annual fee if perks match
    if (card.annualFee > 0 && card.welcomeBonusValue > 500) score += 15;
  }

  // 2. Spending category alignment
  let topCategory = 'Other';
  let maxCategorySpend = profile.monthlyDining;
  topCategory = 'Dining';

  if (profile.monthlyGroceries > maxCategorySpend) {
    maxCategorySpend = profile.monthlyGroceries;
    topCategory = 'Groceries';
  }
  if (profile.monthlyTravel > maxCategorySpend) {
    maxCategorySpend = profile.monthlyTravel;
    topCategory = 'Travel';
  }

  // Check if card gives high multiplier on user's top category
  const hasCategoryMultiplier = card.rewardRates.some(r => 
    r.category.toLowerCase().includes(topCategory.toLowerCase()) && r.multiplier >= 3
  );

  if (hasCategoryMultiplier) score += 15;

  // 3. Travel and Lounge access preference
  if (profile.requiresLoungeAccess) {
    if (card.loungeAccess !== 'None') score += 15;
    else score -= 15;
  }

  // 4. Zero Forex markup check
  if (profile.requiresZeroForex) {
    if (card.forexMarkupFee === 0) score += 15;
    else score -= 15;
  }

  // Bound score between 50% and 99%
  return Math.min(99, Math.max(52, Math.round(score)));
}

export function calculateNetAnnualReward(card: CreditCardItem, profile: UserSpendProfile): number {
  // Estimate monthly rewards in USD
  const yearlyDining = profile.monthlyDining * 12;
  const yearlyGroceries = profile.monthlyGroceries * 12;
  const yearlyTravel = profile.monthlyTravel * 12;
  const yearlyShopping = profile.monthlyOnlineShopping * 12;
  const yearlyGas = profile.monthlyGas * 12;
  const yearlyBills = profile.monthlyBills * 12;

  let totalPoints = 0;

  // Helper to find multiplier
  const getMultiplier = (catKey: string) => {
    const rate = card.rewardRates.find(r => r.category.toLowerCase().includes(catKey.toLowerCase()));
    return rate ? rate.multiplier : 1; // default to 1x
  };

  const diningMultiplier = getMultiplier('dining');
  const groceriesMultiplier = getMultiplier('grocer');
  const travelMultiplier = getMultiplier('travel');
  const gasMultiplier = getMultiplier('gas');

  // Assume 1 point = 0.015 USD for travel cards, 0.01 USD for standard cards
  const pointValue = card.category.includes('Travel') ? 0.015 : 0.01;

  totalPoints += (yearlyDining * diningMultiplier);
  totalPoints += (yearlyGroceries * groceriesMultiplier);
  totalPoints += (yearlyTravel * travelMultiplier);
  totalPoints += (yearlyGas * gasMultiplier);
  totalPoints += ((yearlyShopping + yearlyBills) * 1); // 1x baseline

  const annualRewardsValue = Math.round(totalPoints * pointValue);
  const netValue = annualRewardsValue - card.annualFee;

  return netValue;
}

export function calculateCategoryEarnings(card: CreditCardItem, profile: UserSpendProfile) {
  const getMultiplier = (catKey: string) => {
    const rate = card.rewardRates.find(r => r.category.toLowerCase().includes(catKey.toLowerCase()));
    return rate ? rate.multiplier : 1;
  };
  const pointValue = card.category.includes('Travel') ? 0.015 : 0.01;

  return [
    { category: 'Dining', earnings: Math.round(profile.monthlyDining * 12 * getMultiplier('dining') * pointValue) },
    { category: 'Groceries', earnings: Math.round(profile.monthlyGroceries * 12 * getMultiplier('grocer') * pointValue) },
    { category: 'Travel', earnings: Math.round(profile.monthlyTravel * 12 * getMultiplier('travel') * pointValue) },
    { category: 'Shopping', earnings: Math.round(profile.monthlyOnlineShopping * 12 * 1 * pointValue) },
    { category: 'Gas', earnings: Math.round(profile.monthlyGas * 12 * getMultiplier('gas') * pointValue) },
    { category: 'Bills', earnings: Math.round(profile.monthlyBills * 12 * 1 * pointValue) },
  ];
}
