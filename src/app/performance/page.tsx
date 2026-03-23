'use client';

import React, { useState } from 'react';

export default function PerformancePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-background-dark text-slate-100 min-h-screen flex flex-col antialiased selection:bg-primary/30 selection:text-primary">
      {/* Top Navigation */}
      <header className="fixed top-0 z-50 w-full h-16 px-6 flex justify-between items-center bg-[#131313] border-b border-outline-variant/10 font-headline">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-widest text-primary uppercase">OBSIDIAN_SIGS</span>
          <nav className="hidden lg:flex gap-8 items-center h-full">
            <a className="text-outline-variant hover:text-white transition-colors text-sm font-medium uppercase tracking-tight" href="/">Landing Page</a>
            <a className="text-outline-variant hover:text-white transition-colors text-sm font-medium uppercase tracking-tight" href="/terminal">Terminal</a>
            <a className="text-primary text-sm font-bold border-b-2 border-primary h-16 flex items-center uppercase tracking-tight" href="#">Performance</a>
            <a className="text-outline-variant hover:text-white transition-colors text-sm font-medium uppercase tracking-tight" href="/pricing">Pricing</a>
            <a className="text-outline-variant hover:text-white transition-colors text-sm font-medium uppercase tracking-tight" href="/portal">Portal</a>
          </nav>
        </div>
        <button className="hidden lg:flex items-center justify-center px-6 py-2 bg-primary text-background-dark text-sm font-bold rounded-sm hover:brightness-110 transition-colors uppercase tracking-widest">
          Connect Discord
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-10 pt-24 pb-12 flex flex-col gap-8">
        {/* Header Section */}
        <div className="flex flex-col gap-2">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-white tracking-tight uppercase">Performance Ledger</h1>
          <p className="text-outline-variant text-base md:text-lg max-w-2xl font-body">Verified Trade History. Transparent, searchable database of past trades executed by our high-frequency algorithms.</p>
        </div>

        {/* Stat Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Win Rate', val: '78%' },
            { label: 'Avg R:R', val: '1:2.4' },
            { label: 'Total Signals', val: '1,432' },
            { label: 'Profit Factor', val: '1.8' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2 rounded-sm p-6 bg-surface-container border border-outline-variant/10 hover:border-primary/50 transition-colors">
              <p className="text-outline text-[10px] font-data font-medium uppercase tracking-widest">{stat.label}</p>
              <p className="font-headline text-3xl font-bold text-white uppercase">{stat.val}</p>
            </div>
          ))}
        </div>

        {/* Filters & Table Section */}
        <div className="flex flex-col gap-4 bg-surface-container border border-outline-variant/10 rounded-sm overflow-hidden">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 border-b border-outline-variant/10 gap-4 bg-surface-container-low/50">
            <div className="flex items-center gap-2 text-white font-headline font-medium uppercase tracking-widest text-sm">
              <span className="material-symbols-outlined text-primary text-xl">filter_list</span>
              Trade History
            </div>
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto font-body">
              <select className="bg-surface-container-high border border-outline-variant/10 rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-primary cursor-pointer w-full md:w-40">
                <option>All Strategies</option>
                <option>Camarilla H4/H5</option>
                <option>1m Breakout</option>
              </select>
              <select className="bg-surface-container-high border border-outline-variant/10 rounded-sm px-3 py-2 text-sm text-white focus:outline-none focus:border-primary cursor-pointer w-full md:w-36">
                <option>All Assets</option>
                <option>Crypto</option>
                <option>Forex</option>
              </select>
              <button className="p-2 border border-outline-variant/10 rounded-sm text-outline hover:text-white transition-colors bg-surface-container-high flex justify-center items-center">
                <span className="material-symbols-outlined text-sm">download</span>
              </button>
            </div>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-surface-container-highest text-outline font-data text-[10px] uppercase tracking-wider border-b border-outline-variant/10">
                <tr>
                  <th className="px-6 py-4 font-medium">Date & Time</th>
                  <th className="px-6 py-4 font-medium">Asset</th>
                  <th className="px-6 py-4 font-medium">Strategy</th>
                  <th className="px-6 py-4 font-medium text-right">Entry</th>
                  <th className="px-6 py-4 font-medium text-right">Exit</th>
                  <th className="px-6 py-4 font-medium text-right">PnL</th>
                  <th className="px-6 py-4 font-medium text-center">Status</th>
                  <th className="px-6 py-4 font-medium text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5 font-data text-xs">
                {[
                  { date: '2026-03-23 14:32:05', asset: 'BTC/USD', strat: 'Camarilla H4', entry: '64,210.50', exit: '65,000.00', pnl: '+1.23%', status: 'Closed', type: 'win' },
                  { date: '2026-03-23 09:15:22', asset: 'ETH/USD', strat: '1m Breakout', entry: '3,420.10', exit: '3,400.50', pnl: '-0.57%', status: 'Closed', type: 'loss' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-surface-container-high transition-colors group">
                    <td className="px-6 py-4 text-outline-variant">{row.date}</td>
                    <td className="px-6 py-4 font-bold text-white">{row.asset}</td>
                    <td className="px-6 py-4 text-outline-variant">{row.strat}</td>
                    <td className="px-6 py-4 text-right">{row.entry}</td>
                    <td className="px-6 py-4 text-right">{row.exit}</td>
                    <td className={`px-6 py-4 text-right font-bold ${row.type === 'win' ? 'text-secondary' : 'text-error'}`}>{row.pnl}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider border ${row.type === 'win' ? 'bg-secondary/10 text-secondary border-secondary/20' : 'bg-outline-variant/10 text-outline-variant border-outline-variant/20'}`}>{row.status}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button onClick={() => setIsModalOpen(true)} className="text-primary opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center mx-auto">
                        <span className="material-symbols-outlined text-lg">monitoring</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Trade Detail Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl bg-surface-container border border-outline-variant/10 rounded-sm shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-outline-variant/10">
              <div className="flex items-center gap-3">
                <h3 className="font-headline font-bold text-xl text-white uppercase tracking-tight">BTC/USD Trade Execution</h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider bg-secondary/10 text-secondary border border-secondary/20">Win</span>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-outline hover:text-white p-1 rounded transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 flex flex-col gap-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-surface-container-low p-4 rounded-sm border border-outline-variant/10">
                {[
                  { l: 'Strategy', v: 'Camarilla H4' },
                  { l: 'Duration', v: '42 mins' },
                  { l: 'Max DD', v: '-0.15%' },
                  { l: 'Net PnL', v: '+1.23%' },
                ].map((st) => (
                  <div key={st.l}>
                    <div className="text-outline text-[10px] uppercase font-data mb-1">{st.l}</div>
                    <div className="text-sm font-bold text-white uppercase font-headline">{st.v}</div>
                  </div>
                ))}
              </div>
              <div className="w-full aspect-video bg-surface-container-high border border-outline-variant/10 rounded-sm relative overflow-hidden flex flex-col items-center justify-center">
                 <span className="material-symbols-outlined text-4xl text-outline mb-2">candlestick_chart</span>
                 <p className="font-data text-xs text-outline uppercase tracking-widest text-center">Interactive TradingView Snapshot</p>
                 <div className="absolute top-[30%] w-full h-px bg-secondary opacity-30 border-t border-dashed"></div>
                 <div className="absolute top-[60%] w-full h-px bg-primary opacity-30 border-t border-dashed"></div>
              </div>
              <div className="space-y-2">
                <h4 className="font-headline text-sm font-bold text-white uppercase border-b border-outline-variant/10 pb-2">Execution Notes</h4>
                <div className="text-xs text-outline-variant font-data p-3 bg-surface-container-high rounded-sm border border-outline-variant/10 leading-relaxed uppercase">
                   &gt; H4 resistance rejection confirmed on 1m timeframe.<br/>
                   &gt; Volume spike detected at 14:31:00.<br/>
                   &gt; Signal dispatched at 14:32:05 (Latency: 12ms).<br/>
                   &gt; Target hit at 15:14:00. Trade closed successfully.
                </div>
              </div>
            </div>
            <div className="p-4 border-t border-outline-variant/10 flex justify-end">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-surface-container-high text-white text-xs font-bold rounded-sm hover:brightness-110 transition-colors uppercase tracking-widest">
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
