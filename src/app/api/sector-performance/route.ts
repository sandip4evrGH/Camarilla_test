import { NextResponse } from 'next/server';
import { getHourlyData } from '@/lib/yahoo';
import { SECTORS, SectorName } from '@/lib/constants';
import { calculateCamarilla } from '@/lib/engine';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sector = searchParams.get('sector') as SectorName;

  if (!sector || !SECTORS[sector]) {
    return NextResponse.json({ error: 'Invalid or missing sector' }, { status: 400 });
  }

  const symbols = SECTORS[sector];
  
  // We'll fetch the top 10 stocks of the sector for performance visualization
  // fetching 50 would be too slow in a single request without a cache
  const topSymbols = symbols.slice(0, 10);
  
  console.log(`FETCHING_PERFORMANCE for ${sector} (${topSymbols.length} stocks)...`);

  const performanceData = await Promise.all(
    topSymbols.map(async (symbol) => {
      // Use ticker format for Yahoo Finance (e.g. BTC-USD already works, but just in case)
      const data = await getHourlyData(symbol);
      if (data && data.length >= 2) {
        const latest = data[data.length - 1];
        const previous = data[data.length - 2];
        const change = ((latest.close - previous.close) / previous.close) * 100;
        
        // Calculate Camarilla based on PREVIOUS period
        const levels = calculateCamarilla(previous);
        
        return {
          symbol,
          price: latest.close,
          change: change.toFixed(2),
          h4: levels.h4.toFixed(2),
          h5: levels.h5.toFixed(2),
          l3: levels.l3.toFixed(2),
          l4: levels.l4.toFixed(2),
          status: latest.close >= levels.h4 ? 'BULLISH_BREAKOUT' : (latest.close <= levels.l4 ? 'BEARISH_BREAKOUT' : 'NEUTRAL')
        };
      }
      return { symbol, price: 0, change: '0.00', status: 'NO_DATA' };
    })
  );

  return NextResponse.json({
    sector,
    timestamp: new Date().toISOString(),
    performance: performanceData
  });
}
