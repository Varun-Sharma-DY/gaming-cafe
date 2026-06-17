export type ThemeType = 'red' | 'green' | 'blue';

export interface Game {
  id: string;
  title: string;
  genre: string;
  rating: number;
  image: string;
  logoText: string;
  availableOnPS5: boolean;
  vrSupported?: boolean;
  playersCount: string;
}

export interface HardwareSpec {
  id: string;
  name: string;
  details: string;
  icon: string;
  highlight: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  durationText: string;
  badge?: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  tag: string;
  avatar: string;
  review: string;
  rating: number;
}

export interface TimeSlot {
  id: string;
  time: string;
  isBooked: boolean;
}
