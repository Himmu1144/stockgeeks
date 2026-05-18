// Hand-curated sample data for the landing page.
// Values are illustrative — refresh weekly with real BSE/NSE numbers
// before launch and after any market-moving day.

export type Ticker = {
  symbol: string;
  value: string;
  changePct: string;
  direction: "up" | "down";
};

export const TICKERS: Ticker[] = [
  { symbol: "NIFTY", value: "22,463", changePct: "+0.74%", direction: "up" },
  { symbol: "SENSEX", value: "73,891", changePct: "+0.68%", direction: "up" },
  { symbol: "BANK NIFTY", value: "48,120", changePct: "−0.31%", direction: "down" },
  { symbol: "MIDCAP", value: "17,640", changePct: "+1.12%", direction: "up" },
  { symbol: "VIX", value: "13.4", changePct: "−4.2%", direction: "down" },
  { symbol: "USD/INR", value: "83.42", changePct: "−0.08%", direction: "down" },
  { symbol: "GOLD", value: "72,480", changePct: "+0.34%", direction: "up" },
  { symbol: "NIFTY IT", value: "37,210", changePct: "+0.92%", direction: "up" },
];

export type InsiderTransaction = {
  company: string;
  ticker: string;
  type: "BUY" | "SELL";
  role: "Promoter" | "Director" | "Founder";
  detail: string;
  value: string;
  date: string;
  time: string;
};

export const INSIDER_FEED: InsiderTransaction[] = [
  {
    company: "Tata Motors",
    ticker: "TATAMOTORS",
    type: "BUY",
    role: "Promoter",
    detail: "Tata Sons · 12.4L sh @ ₹948 · +2.1% stake",
    value: "+₹117.6 Cr",
    date: "28 Apr",
    time: "NOW",
  },
  {
    company: "Waaree Energies",
    ticker: "WAAREEENG",
    type: "BUY",
    role: "Promoter",
    detail: "H. Doshi · 3L sh @ ₹2,460 · Creeping",
    value: "+₹73.8 Cr",
    date: "25 Apr",
    time: "2H",
  },
  {
    company: "Zomato",
    ticker: "ZOMATO",
    type: "SELL",
    role: "Founder",
    detail: "D. Goyal · 50L sh @ ₹216 · ESOP",
    value: "−₹108.0 Cr",
    date: "26 Apr",
    time: "4H",
  },
];

// 24 candlesticks tracing a roughly upward Sensex-like session.
// Each candle has open/close/high/low normalized to 0–100.
// Used by the ScrollProgress signature.
export type Candle = { o: number; c: number; h: number; l: number };

export const CANDLES: Candle[] = [
  { o: 42, c: 45, h: 47, l: 41 },
  { o: 45, c: 44, h: 46, l: 43 },
  { o: 44, c: 48, h: 49, l: 43 },
  { o: 48, c: 51, h: 52, l: 47 },
  { o: 51, c: 49, h: 53, l: 48 },
  { o: 49, c: 53, h: 54, l: 48 },
  { o: 53, c: 55, h: 57, l: 52 },
  { o: 55, c: 52, h: 56, l: 51 },
  { o: 52, c: 57, h: 58, l: 51 },
  { o: 57, c: 60, h: 61, l: 56 },
  { o: 60, c: 58, h: 62, l: 57 },
  { o: 58, c: 62, h: 63, l: 57 },
  { o: 62, c: 64, h: 65, l: 61 },
  { o: 64, c: 67, h: 68, l: 63 },
  { o: 67, c: 65, h: 69, l: 64 },
  { o: 65, c: 68, h: 70, l: 64 },
  { o: 68, c: 71, h: 72, l: 67 },
  { o: 71, c: 69, h: 73, l: 68 },
  { o: 69, c: 73, h: 74, l: 68 },
  { o: 73, c: 75, h: 76, l: 72 },
  { o: 75, c: 78, h: 79, l: 74 },
  { o: 78, c: 76, h: 80, l: 75 },
  { o: 76, c: 80, h: 81, l: 75 },
  { o: 80, c: 83, h: 84, l: 79 },
];
