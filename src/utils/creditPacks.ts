import { CreditPack } from '../types';

export const CREDIT_PACKS: CreditPack[] = [
  {
    id: 'starter',
    name: 'Starter Pack',
    credits: 2500,
    bonus_credits: 0,
    price: 25,
    features: [
      'Perfect for casual creators',
      'All models access',
      'Priority processing',
      'Email support',
      'Credits never expire',
    ],
  },
  {
    id: 'pro',
    name: 'Pro Pack',
    credits: 10000,
    bonus_credits: 1000,
    price: 89,
    popular: true,
    features: [
      'Best value for power users',
      'All models access',
      'Priority processing',
      'Priority support',
      '1000 bonus credits',
      'Credits never expire',
      'Advanced analytics',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Pack',
    credits: 50000,
    bonus_credits: 10000,
    price: 299,
    features: [
      'For professional teams',
      'All models access',
      'Highest priority processing',
      '24/7 dedicated support',
      '10000 bonus credits',
      'Credits never expire',
      'Advanced analytics',
      'API access',
      'Custom integrations',
    ],
  },
];

export const getCreditPackById = (id: string): CreditPack | undefined => {
  return CREDIT_PACKS.find((pack) => pack.id === id);
};

export const getTotalCredits = (pack: CreditPack): number => {
  return pack.credits + pack.bonus_credits;
};

export const getCreditPrice = (pack: CreditPack): number => {
  const totalCredits = getTotalCredits(pack);
  return pack.price / totalCredits;
};

export const formatCreditPrice = (pack: CreditPack): string => {
  const pricePerCredit = getCreditPrice(pack);
  return `$${pricePerCredit.toFixed(4)}/credit`;
};

export const getPackSavings = (pack: CreditPack): number => {
  if (pack.id === 'starter') return 0;
  const starterPrice = CREDIT_PACKS[0];
  const starterPricePerCredit = starterPrice.price / starterPrice.credits;
  const packTotalCredits = getTotalCredits(pack);
  const expectedPrice = packTotalCredits * starterPricePerCredit;
  return Math.round(expectedPrice - pack.price);
};

export const getPackSavingsPercentage = (pack: CreditPack): number => {
  if (pack.id === 'starter') return 0;
  const starterPrice = CREDIT_PACKS[0];
  const starterPricePerCredit = starterPrice.price / starterPrice.credits;
  const packTotalCredits = getTotalCredits(pack);
  const expectedPrice = packTotalCredits * starterPricePerCredit;
  return Math.round(((expectedPrice - pack.price) / expectedPrice) * 100);
};
