import React from 'react';
import Link from 'next/link';


export default function TerminalPage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface text-on-surface font-body selection:bg-primary/30">
      {/* TopAppBar */}
      <header className="fixed top-0 z-50 w-full h-16 px-6 flex justify-between items-center bg-[#131313] border-b border-outline-variant/10">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-widest text-primary font-headline uppercase">OBSIDIAN_SIGS</span>
          <nav className="hidden md:flex gap-6 items-center h-full">
            <Link className="h-full flex items-center px-2 text-primary border-b-2 border-primary font-headline text-sm tracking-tight uppercase" href="/terminal">Terminal</Link>
            <Link className="h-full flex items-center px-2 text-outline-variant hover:bg-surface-container transition-colors duration-200 font-headline text-sm tracking-tight uppercase" href="/performance">Performance</Link>
            <Link className="h-full flex items-center px-2 text-outline-variant hover:bg-surface-container transition-colors duration-200 font-headline text-sm tracking-tight uppercase" href="/strategy">Strategy</Link>
            <Link className="h-full flex items-center px-2 text-outline-variant hover:bg-surface-container transition-colors duration-200 font-headline text-sm tracking-tight uppercase" href="/pricing">Pricing</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative group">
            <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors cursor-pointer">notifications</span>
          </div>
          <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/20">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-data text-outline uppercase leading-none">Status</p>
              <p className="text-[11px] font-data text-secondary leading-none mt-1">SYSTEM_LIVE</p>
            </div>
            <span className="material-symbols-outlined text-primary text-3xl">account_circle</span>
          </div>
        </div>
      </header>

      <div className="flex flex-1 pt-16">
        {/* SideNavBar */}
        <aside className="fixed left-0 top-16 h-[calc(100vh-64px)] w-64 flex flex-col py-8 z-40 bg-[#131313] border-r border-outline-variant/10 transition-all">
          <div className="px-6 mb-10">
            <h2 className="font-headline text-primary font-bold text-lg tracking-wider">STRAT_COMMAND</h2>
            <p className="text-[10px] font-data text-outline-variant uppercase tracking-[0.2em]">V2.0.4-BETA</p>
          </div>
          <nav className="flex-1 space-y-1">
            <a className="group flex items-center px-6 py-3 bg-[#1a1919] text-primary border-l-2 border-secondary translate-x-1 duration-200" href="#">
              <span className="material-symbols-outlined mr-3">terminal</span>
              <span className="text-sm antialiased">Terminal</span>
            </a>
            {['radar', 'pie_chart', 'query_stats', 'analytics'].map((icon, idx) => (
              <a key={icon} className="group flex items-center px-6 py-3 text-outline-variant hover:bg-[#201f1f] hover:text-primary transition-all" href="#">
                <span className="material-symbols-outlined mr-3">{icon === 'radar' ? 'radar' : icon}</span>
                <span className="text-sm antialiased capitalize">{['Signals', 'Portfolio', 'Strategies', 'Analysis'][idx]}</span>
              </a>
            ))}
          </nav>
          <div className="px-6 mt-auto pb-8">
            <div className="p-4 bg-surface-container rounded-sm border-l-2 border-primary">
              <p className="text-[10px] font-data text-outline uppercase mb-1">Market Sentiment</p>
              <div className="flex items-center gap-2">
                <span className="text-secondary font-bold font-data">BULLISH</span>
                <div className="flex-1 h-1 bg-surface-variant flex font-data">
                  <div className="w-3/4 bg-secondary"></div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Canvas */}
        <main className="ml-64 flex-1 flex flex-col lg:flex-row pb-8">
          {/* Center Panel: Market View */}
          <section className="flex-1 p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* BTC/USD Card */}
              <div className="bg-surface-container p-5 border-l-2 border-secondary relative overflow-hidden group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-headline text-lg font-bold">BTC / USD</h3>
                    <p className="text-[10px] font-data text-outline uppercase tracking-wider">Bitcoin Perpetual</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-data font-bold text-secondary">64,281.50</p>
                    <p className="text-[11px] font-data text-secondary">+2.45% (24H)</p>
                  </div>
                </div>
                {/* Histogram Simulation */}
                <div className="h-12 flex items-end gap-1 mb-6">
                  {[40, 60, 50, 80, 100, 70, 90, 85].map((h, i) => (
                    <div key={i} className={`flex-1 ${i === 0 || i === 5 ? 'bg-surface-variant' : i === 7 ? 'bg-primary' : 'bg-secondary/60'} h-[${h}%]`} style={{ height: `${h}%` }}></div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-y-2 border-t border-outline-variant/10 pt-4">
                  {[
                    { label: 'H5 (Target)', val: '66,120', color: 'text-primary' },
                    { label: 'H4 (Break)', val: '64,900', color: 'text-secondary' },
                    { label: 'H3 (Rev)', val: '63,850', color: 'text-on-surface' },
                    { label: 'Pivot', val: '62,500', color: 'text-outline' },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between px-2">
                      <span className="text-[10px] font-data text-outline uppercase">{item.label}</span>
                      <span className={`text-[11px] font-data ${item.color}`}>{item.val}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Simplified other cards for brevity, they follow the same pattern */}
              <MarketCard asset="ETH / USD" subtitle="Ethereum Spot" price="3,452.12" change="-0.12%" color="error" histogram={[90, 70, 50, 60, 40, 30, 45, 55]} />
              <MarketCard asset="SOL / USD" subtitle="Solana Ecosystem" price="145.88" change="+8.91%" color="secondary" histogram={[30, 45, 60, 55, 75, 85, 95, 100]} />
            </div>

            {/* GLOBAL_MARKET_TAPE Table */}
            <div className="bg-surface-container-low overflow-hidden rounded-sm border border-outline-variant/10">
              <div className="px-6 py-4 flex justify-between items-center bg-surface-container">
                <h4 className="font-headline text-sm font-bold tracking-widest uppercase">GLOBAL_MARKET_TAPE</h4>
                <span className="text-[10px] font-data text-outline uppercase">Source: Yahoo Finance Live</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-high/50 text-[10px] font-data text-outline uppercase border-b border-outline-variant/10">
                      <th className="px-6 py-3 font-medium">Timestamp</th>
                      <th className="px-6 py-3 font-medium">Asset</th>
                      <th className="px-6 py-3 font-medium text-right">Size (Units)</th>
                      <th className="px-6 py-3 font-medium text-right">Price (USD)</th>
                      <th className="px-6 py-3 font-medium text-right">Liquidity</th>
                    </tr>
                  </thead>
                  <tbody className="font-data text-[12px] divide-y divide-outline-variant/5">
                    {[
                      { time: '14:02:44', asset: 'BTC/USD', size: '2.450', price: '64,281.50', type: 'MAKER', color: 'text-secondary' },
                      { time: '14:02:42', asset: 'SOL/USD', size: '412.000', price: '145.88', type: 'TAKER', color: 'text-primary' },
                      { time: '14:02:39', asset: 'ETH/USD', size: '18.120', price: '3,452.12', type: 'MAKER', color: 'text-on-surface-variant' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-surface-container-high transition-colors group">
                        <td className="px-6 py-3 text-outline">{row.time}</td>
                        <td className={`px-6 py-3 ${row.color} font-bold`}>{row.asset}</td>
                        <td className="px-6 py-3 text-right">{row.size}</td>
                        <td className="px-6 py-3 text-right font-bold">{row.price}</td>
                        <td className="px-6 py-3 text-right">
                          <span className={`${row.type === 'MAKER' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'} px-2 py-0.5 rounded-[2px]`}>{row.type}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Right Panel: ALGO_ALERTS & SENTIMENT */}
          <aside className="w-full lg:w-80 bg-surface-container-low p-6 space-y-8 border-l border-outline-variant/10">
            <div>
              <h4 className="font-headline text-xs font-bold tracking-[0.2em] uppercase mb-4 text-outline">SYSTEM_SENTIMENT</h4>
              <div className="relative bg-surface-container p-5 border border-outline-variant/10">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-3xl font-headline font-bold text-secondary">82</span>
                  <span className="text-[10px] font-data text-secondary uppercase tracking-widest">Extreme Greed</span>
                </div>
                <div className="flex gap-1 h-3 mb-4">
                  <div className="flex-1 bg-secondary-container"></div>
                  <div className="flex-1 bg-secondary-container"></div>
                  <div className="flex-1 bg-secondary"></div>
                  <div className="flex-1 bg-secondary"></div>
                  <div className="flex-1 bg-primary"></div>
                </div>
                <p className="text-[11px] text-outline-variant leading-relaxed">Aggregated weighted metrics from social volume, exchange flow, and volatility indices.</p>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-headline text-xs font-bold tracking-[0.2em] uppercase text-outline">ALGO_ALERTS</h4>
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              </div>
              <div className="space-y-3">
                <AlertItem title="BTC/USD | H4 Level Violated" time="2m ago" text="Price breached 64,900 on high volume. Bias shifting to ULTRA-BULLISH." type="primary" tag="Breakout Confirmation" />
                <AlertItem title="SOL/USD | Deviation 2.4σ" time="14m ago" text="Abnormal buy-side volume detected on Solana Spot across 4 major venues." type="outline" tag="Vol Spike Detected" />
              </div>
            </div>
          </aside>
        </main>
      </div>

      <footer className="fixed bottom-0 left-64 right-0 h-8 bg-black flex items-center px-4 z-40 overflow-hidden border-t border-outline-variant/10">
        <div className="flex items-center gap-6 ticker-animate whitespace-nowrap">
           <MarketTapeItem label="SPX" val="5,130.41" change="+0.45%" color="text-secondary" />
           <MarketTapeItem label="DXY" val="103.45" change="-0.11%" color="text-error" />
           <MarketTapeItem label="GOLD" val="2,154.20" change="+1.20%" color="text-secondary" />
           {/* Repetition for seamless animation */}
           <MarketTapeItem label="SPX" val="5,130.41" change="+0.45%" color="text-secondary" />
           <MarketTapeItem label="DXY" val="103.45" change="-0.11%" color="text-error" />
           <MarketTapeItem label="GOLD" val="2,154.20" change="+1.20%" color="text-secondary" />
        </div>
      </footer>
    </div>
  );
}

function MarketCard({ asset, subtitle, price, change, color, histogram }: any) {
  const colorClass = color === 'error' ? 'text-error' : 'text-secondary';
  const borderClass = color === 'error' ? 'border-outline-variant/30' : 'border-secondary';
  
  return (
    <div className={`bg-surface-container p-5 border-l-2 ${borderClass} relative overflow-hidden group`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-headline text-lg font-bold">{asset}</h3>
          <p className="text-[10px] font-data text-outline uppercase tracking-wider">{subtitle}</p>
        </div>
        <div className="text-right">
          <p className={`text-xl font-data font-bold ${color === 'error' ? 'text-on-surface' : 'text-secondary'}`}>{price}</p>
          <p className={`text-[11px] font-data ${colorClass}`}>{change} (24H)</p>
        </div>
      </div>
      <div className="h-12 flex items-end gap-1 mb-6">
        {histogram.map((h: number, i: number) => (
          <div key={i} className={`flex-1 ${color === 'error' ? 'bg-error' : 'bg-secondary'} opacity-${h} h-[${h}%]`} style={{ height: `${h}%`, opacity: h/100 }}></div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-y-2 border-t border-outline-variant/10 pt-4">
        <div className="flex justify-between px-2"><span className="text-[10px] font-data text-outline">Pivot</span><span className="text-[11px] font-data text-outline">---</span></div>
        <div className="flex justify-between px-2"><span className="text-[10px] font-data text-outline">Target</span><span className="text-[11px] font-data text-primary">---</span></div>
      </div>
    </div>
  );
}

function AlertItem({ title, time, text, type, tag }: any) {
  const borderClass = type === 'primary' ? 'border-primary' : 'border-outline-variant';
  return (
    <div className={`p-4 bg-surface-container border-l-2 ${borderClass} group cursor-pointer hover:bg-surface-container-high transition-all`}>
      <div className="flex justify-between mb-1">
        <span className={`text-[10px] font-data ${type === 'primary' ? 'text-primary' : 'text-outline-variant'} uppercase font-bold`}>{tag}</span>
        <span className="text-[10px] font-data text-outline">{time}</span>
      </div>
      <p className="text-[12px] font-headline font-bold mb-1">{title}</p>
      <p className="text-[11px] text-outline-variant">{text}</p>
    </div>
  );
}

function MarketTapeItem({ label, val, change, color }: any) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-data text-outline uppercase">{label}:</span>
      <span className="text-[10px] font-data text-on-surface font-bold">{val}</span>
      <span className={`text-[10px] font-data ${color}`}>{change}</span>
    </div>
  );
}
