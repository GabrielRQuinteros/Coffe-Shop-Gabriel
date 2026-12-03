import type { Product, SubscriptionPlan } from '../types';

export const featuredProducts: Product[] = [
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    roast: 'medio',
    notes: 'avellana',
    price: 13900,
    weight: '250 g',
    intensity: 3,
    badge: 'Más vendido',
    image: '/images/prod-cappuccino.webp',
  },
  {
    id: 'macchiato',
    name: 'Macchiato',
    roast: 'medio',
    notes: 'caramelo',
    price: 14500,
    weight: '250 g',
    intensity: 3,
    image: '/images/prod-macchiato.webp',
  },
  {
    id: 'affogato',
    name: 'Affogato',
    roast: 'oscuro',
    notes: 'cacao',
    price: 14200,
    weight: '250 g',
    intensity: 5,
    image: '/images/prod-affogato.webp',
  },
  {
    id: 'rose-brew',
    name: 'Rose Brew',
    roast: 'claro',
    notes: 'rosa',
    price: 22700,
    weight: '250 g',
    intensity: 2,
    badge: 'Edición limitada',
    image: '/images/prod-rose-brew.webp',
  },
];

export const subscription = {
  discountPercent: 10,
  sampleProductId: 'cappuccino',
  plans: [
    { days: 15, description: 'Para los que toman todos los días' },
    { days: 30, description: 'Para un ritmo más tranquilo' },
  ] satisfies SubscriptionPlan[],
};
