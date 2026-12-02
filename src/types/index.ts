export type RoastLevel = 'claro' | 'medio' | 'oscuro';

export type HeroLayout = 'split' | 'full';

/** Superficie sobre la que se dibuja un componente. */
export type Tone = 'light' | 'dark';

export type IconName =
  | 'search'
  | 'user'
  | 'bag'
  | 'truck'
  | 'flame'
  | 'card'
  | 'pin'
  | 'clock'
  | 'star';

export interface NavLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

export interface Feature {
  icon: IconName;
  title: string;
  detail: string;
}

export interface Product {
  id: string;
  name: string;
  roast: RoastLevel;
  notes: string;
  /** Precio en pesos argentinos, sin decimales. */
  price: number;
  weight: string;
  /** Intensidad de 1 a 5. */
  intensity: 1 | 2 | 3 | 4 | 5;
  badge?: string;
  image?: string;
}

export interface Review {
  text: string;
  name: string;
  where: string;
  rating: number;
}

export interface SubscriptionPlan {
  days: number;
  description: string;
}
