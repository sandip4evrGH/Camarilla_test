import { NextResponse } from 'next/server';

export async function GET() {
  // In a real app, this would fetch from the DB
  const mockSignals = [
    {
      id: '1',
      assetPair: 'BTC/USD',
      strategyType: 'Camarilla H4',
      entryPrice: 64210,
      targetPrice: 65000,
      stopLoss: 63800,
      status: 'ACTIVE',
      timestamp: new Date().toISOString(),
      pnl: '+1.2%'
    },
    {
      id: '2',
      assetPair: 'ETH/USDT',
      strategyType: 'Breakout 1M',
      entryPrice: 3452,
      targetPrice: 3520,
      stopLoss: 3420,
      status: 'ACTIVE',
      timestamp: new Date().toISOString(),
      pnl: '-0.8%'
    },
    {
      id: '3',
      assetPair: 'SOL/USD',
      strategyType: 'Camarilla H4',
      entryPrice: 145.2,
      targetPrice: 155,
      stopLoss: 140,
      status: 'ACTIVE',
      timestamp: new Date().toISOString(),
      pnl: '+4.5%'
    }
  ];

  return NextResponse.json(mockSignals);
}
