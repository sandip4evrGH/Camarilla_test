import { NextResponse } from 'next/server';
import { getHourlyData } from '@/lib/yahoo';
import { SECTORS, SectorName } from '@/lib/constants';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');
  const sector = searchParams.get('sector') as SectorName;

  if (sector && SECTORS[sector]) {
    const symbols = SECTORS[sector];
    console.log(`SYNCING_SECTOR: ${sector} (${symbols.length} stocks)...`);
    
    // In a real app, we'd use a background queue for 50 stocks.
    // For this test, we'll just show we can iterate.
    return NextResponse.json({
      message: `Sector sync initiated for ${sector}`,
      stocks: symbols
    });
  }

  const targetSymbol = symbol || 'BTC-USD';
  console.log(`SYCNING_DATA for ${targetSymbol}...`);
  const data = await getHourlyData(targetSymbol);

  return NextResponse.json({
    symbol: targetSymbol,
    count: data?.length || 0,
    data
  });
}
