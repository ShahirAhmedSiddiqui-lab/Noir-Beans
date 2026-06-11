export interface DrinkItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  isPopular?: boolean;
}

export interface Bug {
  id: string;
  name: string;
  description: string;
  avatarColor: string; // Tailwind class
  emoji: string;
  funFact: string;
  isCaught: boolean;
  x: number; // % from left of screen/container
  y: number; // % from top of screen/container
}

export interface LocationItem {
  id: string;
  name: string;
  district: string;
  hours: string;
  address: string;
  gmapsLink?: string;
}
