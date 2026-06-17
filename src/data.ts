import { Game, HardwareSpec, SubscriptionPlan, Testimonial, TimeSlot } from './types';

export const GAMES: Game[] = [
  {
    id: 'fifa26',
    title: 'FIFA 26 (EA Sports FC)',
    genre: 'Sports / Football',
    rating: 4.8,
    image: '/src/assets/images/fifa26_cover_1779702817075.png',
    logoText: 'FIFA 26',
    availableOnPS5: true,
    playersCount: '1-4 Players / Co-op'
  },
  {
    id: 'spiderman',
    title: 'The Amazing Spider-Man',
    genre: 'Action-Adventure / Superhero',
    rating: 4.9,
    image: '/src/assets/images/spider_hero_cover_1779703010107.png',
    logoText: 'SPIDERMAN',
    availableOnPS5: true,
    playersCount: 'Single Player'
  },
  {
    id: 'wwe2k25',
    title: 'WWE 2K25',
    genre: 'Fighting / Wrestling',
    rating: 4.7,
    image: '/src/assets/images/wwe2k25_cover_1779702845251.png',
    logoText: 'WWE 2K25',
    availableOnPS5: true,
    playersCount: '1-4 Players / Co-op'
  },
  {
    id: 'forza5',
    title: 'Forza Horizon 5',
    genre: 'Racing / Open World',
    rating: 4.7,
    image: '/src/assets/images/forza5_cover_1779702860000.png',
    logoText: 'FORZA 5',
    availableOnPS5: true,
    playersCount: '1-4 Players'
  },
  {
    id: 'csgo',
    title: 'Counter-Strike: GO / CS2',
    genre: 'Shooting / Multiplayer',
    rating: 4.8,
    image: '/src/assets/images/csgo_cover_1779702877220.png',
    logoText: 'CSGO',
    availableOnPS5: true,
    playersCount: 'Online Multiplayer'
  },
  {
    id: 'valorant',
    title: 'Valorant',
    genre: 'Shooting / Tactical Group',
    rating: 4.6,
    image: '/src/assets/images/valorant_cover_1779702909253.png',
    logoText: 'VALORANT',
    availableOnPS5: true,
    playersCount: 'Online Multiplayer'
  },
  {
    id: 'fortnite',
    title: 'Fortnite',
    genre: 'Battle Royale / Action',
    rating: 4.5,
    image: '/src/assets/images/fortnite_cover_1779702926343.png',
    logoText: 'FORTNITE',
    availableOnPS5: true,
    playersCount: 'Online Multiplayer'
  },
  {
    id: 'gta5',
    title: 'GTA V (Grand Theft Auto 5)',
    genre: 'Open World / Action',
    rating: 4.9,
    image: '/src/assets/images/gta5_cover_1779702945485.png',
    logoText: 'GTA V',
    availableOnPS5: true,
    playersCount: 'Single Player / Co-op'
  },
  {
    id: 'hitman',
    title: 'Hitman (World of Assassination)',
    genre: 'Stealth / Mission Action',
    rating: 4.6,
    image: '/src/assets/images/hitman_cover_1779702963160.png',
    logoText: 'HITMAN',
    availableOnPS5: true,
    playersCount: 'Single Player'
  },
  {
    id: 'tsushima',
    title: 'Ghost of Tsushima',
    genre: 'Action / Samurai',
    rating: 4.9,
    image: '/src/assets/images/tsushima_cover_1779702982000.png',
    logoText: 'TSUSHIMA',
    availableOnPS5: true,
    playersCount: 'Single Player / Co-op'
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'trial',
    name: 'Quick Play Pass',
    price: 499,
    durationText: '2 Hours Access',
    features: [
      'Play on any standard PS5 Console',
      'Extra controller included for friends (Co-op)',
      'Snacks and soft drinks available to order',
      'Save your game progress for next time (1 Week)'
    ]
  },
  {
    id: 'casual',
    name: '10-Hour Value Pack',
    price: 2000,
    durationText: '10 Hours Gaming Pass',
    badge: 'Popular',
    features: [
      'Access both standard PS5 & PC slots',
      'Use your hours anytime (30 Days validity)',
      '1 Free cold drink per session',
      'Comfortable gaming chair guaranteed',
      'Book your favorite seat in advance'
    ]
  },
  {
    id: 'weekend',
    name: 'Weekend Unlimited Pass',
    price: 3500,
    durationText: 'Unlimited Saturday-Sunday',
    features: [
      'Unlimited gaming from Friday to Sunday',
      'No extra charges for premium console sets',
      'Free entry to weekly local tournaments',
      'Bring a friend to play with you for free max 4 hours',
      'Premium snacks and mocktails available'
    ]
  },
  {
    id: 'elite',
    name: 'Monthly Gamer Club',
    price: 4999,
    durationText: '30-Day Premium Pass',
    badge: 'VIP Deal',
    features: [
      '30-day all-access membership card',
      'Play PS5 & PC games anytime you want',
      'Keep your game progress saved permanently',
      'Get a personalized gaming t-shirt for free',
      'Skip any queues with direct priority seating',
      'Access to cozy VIP seating lounge'
    ]
  }
];

export const HARDWARE_SPECS: HardwareSpec[] = [
  {
    id: 'ps5',
    name: 'Sony PlayStation 5',
    details: 'Equipped with the newest PlayStation 5 models. Enjoy ultra-smooth sports and action games with no lag, loading screens, or slowdowns.',
    icon: 'Cpu',
    highlight: 'Super Fast Loading & Crisp 4K Graphics'
  },
  {
    id: 'vr',
    name: 'PlayStation High-End VR',
    details: 'Get fully inside the action with our futuristic VR virtual reality headsets. Featuring smooth high-refresh displays and hand tracking that follows your real movements.',
    icon: 'Eye',
    highlight: 'Wide View & 3D Spatial Audio'
  },
  {
    id: 'controllers',
    name: 'DualSense PS5 Controllers',
    details: 'Official dual wireless controllers. Custom buttons, trigger stops, and reactive vibrations that make you feel every turn of the wheel or shot on goal.',
    icon: 'Gamepad2',
    highlight: 'Comfortable Grip & Instant Response'
  },
  {
    id: 'monitors',
    name: 'BenQ Pro Gaming Screens',
    details: 'Large gaming monitors displaying rich colors and deep blacks. Tuned specifically for fast-paced competitive sports like FIFA and first-person actions.',
    icon: 'Monitor',
    highlight: '32-inch 4K Display, Blazing Fast'
  },
  {
    id: 'chairs',
    name: 'Ergonomic Gaming Seats',
    details: 'Equipped with premium soft-cushion racing chairs. Fully breathable, adjustable neck support pillow and armrests for relaxed posture over long hours.',
    icon: 'Armchair',
    highlight: 'Back Support & Comfortable Cushions'
  },
  {
    id: 'headphones',
    name: 'SteelSeries Clear Audio Headsets',
    details: 'Fitted with noise-insulating soft ear cups. Delivers ultra-crisp party chat and realistic sound effects, keeping out general cafe noise.',
    icon: 'Headphones',
    highlight: '360° Clear Sound & Voice Mic'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aniket Shinde',
    tag: 'Competitive FIFA Player',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop',
    review: 'Honestly, the best gaming setup in the city! The display monitors are hyper-responsive, and playing FC 26 on standard 4K 120Hz feels incredibly fluid. Excellent vibe!',
    rating: 5
  },
  {
    id: 't2',
    name: 'Sneha Patil',
    tag: 'Casual Gamer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    review: 'Amazing place to game with friends! The PC and PS5 consoles run extremely smooth, and the food/drinks are super tasty. Highly recommend their hourly value passes!',
    rating: 5
  },
  {
    id: 't3',
    name: 'Rohan Malhotra',
    tag: 'Weekend Regular',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    review: 'Feels like entering a premium esports arena. The neon design, comfortable racing seats, and the unlimited weekend passes are absolute blast.',
    rating: 5
  },
  {
    id: 't4',
    name: 'Kabir Fernandes',
    tag: 'Co-op Fanatic',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    review: 'This Gaming Lounge has spectacular gaming catalogs. Even on busy weekends, the booking queue and WhatsApp reservation are super efficient. Truly a professional gaming cafe.',
    rating: 4.8
  }
];

export const TIME_SLOTS: TimeSlot[] = [
  { id: 's1', time: '10:00 AM - 11:30 AM', isBooked: false },
  { id: 's2', time: '11:30 AM - 01:00 PM', isBooked: true },
  { id: 's3', time: '01:00 PM - 02:30 PM', isBooked: false },
  { id: 's4', time: '02:30 PM - 04:00 PM', isBooked: false },
  { id: 's5', time: '04:00 PM - 05:30 PM', isBooked: true },
  { id: 's6', time: '05:30 PM - 07:00 PM', isBooked: false },
  { id: 's7', time: '07:00 PM - 08:30 PM', isBooked: false },
  { id: 's8', time: '08:30 PM - 10:00 PM', isBooked: false },
  { id: 's9', time: '10:00 PM - 11:30 PM', isBooked: true },
  { id: 's10', time: '11:30 PM - 01:00 AM', isBooked: false }
];
