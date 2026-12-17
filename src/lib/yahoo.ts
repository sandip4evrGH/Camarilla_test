/**
 * Fetch hourly candle data for a given symbol using Yahoo's public CSV/JSON API.
 * 
 * @param symbol The ticker (e.g., 'BTC-USD', 'ETH-USD')
 * @returns Hourly historical data in OHLC format
 */
export async function getHourlyData(symbol: string) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1h&range=7d`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const json: any = await response.json();
    const result = json.chart.result[0];
    const timestamps = result.timestamp;
    const quotes = result.indicators.quote[0];

    // Map into standard OHLC objects
    const data = timestamps.map((ts: number, i: number) => ({
      date: new Date(ts * 1000),
      open: quotes.open[i],
      high: quotes.high[i],
      low: quotes.low[i],
      close: quotes.close[i],
      volume: quotes.volume[i]
    })).filter((d: any) => d.close !== null); // Filter out any voids

    console.log(`FETCHED ${data.length} quotes for ${symbol} via direct fetch`);
    return data;
  } catch (error) {
    console.error(`FAILED_TO_FETCH_YAHOO_DATA for ${symbol}:`, error);
    return [];
  }
}
