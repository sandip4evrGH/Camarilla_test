/**
 * Camarilla Signal Engine (Simulator)
 * 
 * This script calculates Camarilla levels based on daily OHLC data
 * and generates signals when levels are breached.
 */

interface OHLC {
  open: number;
  high: number;
  low: number;
  close: number;
}

interface CamarillaLevels {
  h5: number;
  h4: number;
  h3: number;
  l3: number;
  l4: number;
  l5: number;
}

export function calculateCamarilla(ohlc: OHLC): CamarillaLevels {
  const range = ohlc.high - ohlc.low;
  const h5 = (ohlc.high / ohlc.low) * ohlc.close;
  const h4 = ohlc.close + (range * 1.1) / 2;
  const h3 = ohlc.close + (range * 1.1) / 4;
  const l3 = ohlc.close - (range * 1.1) / 4;
  const l4 = ohlc.close - (range * 1.1) / 2;
  const l5 = ohlc.close - (h5 - ohlc.close);

  return { h5, h4, h3, l3, l4, l5 };
}

export function generateSignal(currentPrice: number, levels: CamarillaLevels, asset: string) {
  if (currentPrice >= levels.h4) {
    return {
      asset,
      action: 'LONG',
      trigger: 'H4_BREAKOUT',
      entry: currentPrice,
      target: levels.h5,
      stop: levels.h3,
      status: 'ACTIVE',
      timestamp: new Date().toISOString()
    };
  } else if (currentPrice <= levels.l4) {
    return {
      asset,
      action: 'SHORT',
      trigger: 'L4_BREAKOUT',
      entry: currentPrice,
      target: levels.l5,
      stop: levels.l3,
      status: 'ACTIVE',
      timestamp: new Date().toISOString()
    };
  }
  return null;
}

// Example usage
const mockDaily = { open: 63000, high: 65000, low: 62000, close: 64000 };
const levels = calculateCamarilla(mockDaily);
const currentBtc = 64600;
const signal = generateSignal(currentBtc, levels, 'BTC/USD');

if (signal) {
  console.log('SIGNAL_GENERATED:', signal);
} else {
  console.log('NO_SIGNAL_DETECTED');
}
