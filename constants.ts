
import { AppSettings, Stock, User } from './types';
import { v4 as uuidv4 } from 'uuid';

// Predefined color schemes for customization
export const COLOR_SCHEMES = [
  { name: 'Indigo-Emerald', primary: 'bg-indigo-600', accent: 'text-emerald-400', primaryDark: 'dark:bg-indigo-700', accentDark: 'dark:text-emerald-300' },
  { name: 'Blue-Orange', primary: 'bg-blue-600', accent: 'text-orange-400', primaryDark: 'dark:bg-blue-700', accentDark: 'dark:text-orange-300' },
  { name: 'Green-Violet', primary: 'bg-green-600', accent: 'text-violet-400', primaryDark: 'dark:bg-green-700', accentDark: 'dark:text-violet-300' },
  // New Rich Gray - Metallic Gold scheme, uses overridden Tailwind classes
  { name: 'RichGray-MetallicGold', primary: 'bg-gray-900', accent: 'text-amber-400', primaryDark: 'dark:bg-gray-800', accentDark: 'dark:text-amber-400' }, 
];

// Predefined font families for customization
export const FONT_FAMILIES = [
  { name: 'Inter', class: 'font-inter' },
  { name: 'Roboto Mono', class: 'font-mono' },
];

// Simulation specific constants
export const DATA_GENERATION_START_DATE = new Date('2025-01-01T09:15:00.000Z'); // Full range for data generation
export const SIMULATION_START_DATE = new Date('2025-10-01T09:15:00.000Z'); // Market open 9:15 AM IST (UTC-5:45, but using UTC for simplicity)
export const SIMULATION_END_DATE = new Date('2025-10-31T15:30:00.000Z'); // Market close 3:30 PM IST
export const SIMULATION_INTERVAL_MS = 10000; // 10 seconds per update
export const MARKET_TICK_MINUTES = 15; // Each update advances by 15 minutes of market time

// Mock NSE Stocks data - HARD OVERRIDE: ONLY THE SPECIFIED 11 STOCKS ALLOWED
export const MOCK_NSE_STOCKS: Omit<Stock, 'id' | 'openPriceForDay' | 'changePercent'>[] = [
  // ASTERDM
  { name: 'Aster DM Healthcare', symbol: 'ASTERDM', currentPrice: 450.00, open: 448, high: 455, low: 445, close: 450, volume: 150000, dayHigh: 455, dayLow: 445, marketCap: 22000, peRatio: 45.2 },
  // RADICO
  { name: 'Radico Khaitan', symbol: 'RADICO', currentPrice: 1700.00, open: 1690, high: 1710, low: 1680, close: 1700, volume: 80000, dayHigh: 1715, dayLow: 1675, marketCap: 23000, peRatio: 65.1 },
  // HINDCOPPER
  { name: 'Hindustan Copper', symbol: 'HINDCOPPER', currentPrice: 280.00, open: 278, high: 285, low: 275, close: 280, volume: 1200000, dayHigh: 288, dayLow: 272, marketCap: 27000, peRatio: 35.5 },
  // CDSL
  { name: 'CDSL', symbol: 'CDSL', currentPrice: 1950.00, open: 1940, high: 1965, low: 1930, close: 1950, volume: 400000, dayHigh: 1970, dayLow: 1925, marketCap: 20000, peRatio: 55.8 },
  // POONAWALLA
  { name: 'Poonawalla Fincorp', symbol: 'POONAWALLA', currentPrice: 480.00, open: 475, high: 485, low: 470, close: 480, volume: 600000, dayHigh: 488, dayLow: 468, marketCap: 37000, peRatio: 40.2 },
  // DELHIVERY
  { name: 'Delhivery', symbol: 'DELHIVERY', currentPrice: 420.00, open: 415, high: 425, low: 410, close: 420, volume: 900000, dayHigh: 428, dayLow: 408, marketCap: 31000, peRatio: -15.0 },
  // SUZLON
  { name: 'Suzlon Energy', symbol: 'SUZLON', currentPrice: 45.00, open: 44, high: 46, low: 43, close: 45, volume: 5000000, dayHigh: 46.5, dayLow: 42.5, marketCap: 60000, peRatio: 85.0 },
  // MARICO
  { name: 'Marico', symbol: 'MARICO', currentPrice: 650.00, open: 645, high: 655, low: 640, close: 650, volume: 300000, dayHigh: 658, dayLow: 638, marketCap: 84000, peRatio: 52.4 },
  // INDUSTOWER
  { name: 'Indus Towers', symbol: 'INDUSTOWER', currentPrice: 320.00, open: 318, high: 325, low: 315, close: 320, volume: 700000, dayHigh: 328, dayLow: 312, marketCap: 86000, peRatio: 18.2 },
  // GILLETTE
  { name: 'Gillette India', symbol: 'GILLETTE', currentPrice: 7200.00, open: 7150, high: 7250, low: 7100, close: 7200, volume: 5000, dayHigh: 7300, dayLow: 7050, marketCap: 23000, peRatio: 60.5 },
  // TATAELXSI
  { name: 'Tata Elxsi', symbol: 'TATAELXSI', currentPrice: 7800.00, open: 7750, high: 7850, low: 7700, close: 7800, volume: 15000, dayHigh: 7900, dayLow: 7650, marketCap: 48000, peRatio: 62.0 },
];

export const DEFAULT_USER_ID = uuidv4();

export const DEFAULT_USER: User = {
  id: DEFAULT_USER_ID,
  username: 'LoyolaUser',
  role: 'user', // Default role is 'user'
  balance: 1000000.00, // Starting virtual balance
  profile: {
    teamName: 'Default Team',
    teammate1: 'Player One',
    teammate2: 'Player Two',
    collegeName: 'Loyola College',
    department: 'Commerce',
  },
};

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Market / NSE Stocks', path: '/market' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Realised P&L', path: '/realised-pnl' }, // New navigation link
  { name: 'Trade', path: '/trade/TATAELXSI' }, // Updated default trade link to a valid stock from the new list
  { name: 'Dashboard', path: '/admin', admin: true },
  { name: 'Profile', path: '/profile' },
];

// Default application settings
export const DEFAULT_APP_SETTINGS: AppSettings = {
  appName: 'DENARIUS 2025',
  // REPLACED with a short, valid, minimal Base64 string to resolve SyntaxError
  logoUrl: 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAAALAAAAAABAAEAAAICRAEAOw==', 
  heroTitle: 'Denarius 2025',
  heroDescription: 'organised by Loyola Commerce Forum',
  ctaButtonText: 'Start Trading',
  aboutSectionTitle: 'How Stock Market Simulation works?',
  aboutSectionContent: 'It is a dynamic on-spot stock trading simulation designed to test participants decision-making abilities and reaction speed under pressure. Competitors will trade in a fast-paced environment. The team with the highest profits takes home the trophy.',
  contactEmail: '',
  facebookUrl: '',
  twitterUrl: '',
  linkedinUrl: '',
  primaryColorClass: 'bg-gray-900', // Uses overridden Rich Gray
  accentColorClass: 'text-amber-400', // Uses overridden Metallic Gold
  fontFamilyClass: 'font-inter',
  portfolioRefreshKey: 0, 
  isSimulationRunning: false, // Simulation OFF by default on website load
  currentSimulationDate: SIMULATION_START_DATE.toISOString(), // Initialize with simulation start date
};

// Colors for Candlestick Chart (and general P&L indication)
export const CANDLE_BULL_COLOR = '#16C784'; // Green
export const CANDLE_BEAR_COLOR = '#EA3943'; // Red
export const METALLIC_GOLD_HEX = '#D4AF37';
// New: Backgrounds for ApexCharts for theme consistency
export const RICH_GRAY_BACKGROUND = '#1F2022';
export const CARD_BACKGROUND = '#2A2B2D';
