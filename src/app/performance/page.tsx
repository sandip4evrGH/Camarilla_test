'use client';

import React, { useState, useEffect } from 'react';
import { SECTORS, SectorName } from '@/lib/constants';

export default function PerformancePage() {
  const [selectedSector, setSelectedSector] = useState<SectorName>('Technology');
  const [performance, setPerformance] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchPerformance() {
      setLoading(true);
      try {
        const res = await fetch(`/api/sector-performance?sector=${selectedSector}`);
        const data = await res.json();
        if (data.performance) {
          setPerformance(data.performance);
        }
      } catch (error) {
        console.error('FAILED_TO_FETCH_PERFORMANCE:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchPerformance();
  }, [selectedSector]);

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
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-white tracking-tight uppercase">Strategy & Sector Alpha</h1>
          <p className="text-outline-variant text-base md:text-lg max-w-2xl font-body">Real-time performance metrics for US equities and crypto. Quant-driven signal analysis.</p>
        </div>

        {/* Sector Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-surface-container p-4 rounded-sm border border-outline-variant/10">
          <div className="flex items-center gap-2 text-white font-headline text-sm uppercase tracking-widest">
            <span className="material-symbols-outlined text-primary">analytics</span>
            Sector Monitor
          </div>
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            {(Object.keys(SECTORS) as SectorName[]).map((sector) => (
              <button
                key={sector}
                onClick={() => setSelectedSector(sector)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-all whitespace-nowrap border ${
                  selectedSector === sector
                    ? 'bg-primary text-background-dark border-primary'
                    : 'bg-surface-container-high text-outline-variant border-outline-variant/10 hover:border-primary/50'
                }`}
              >
                {sector}
              </button>
            ))}
          </div>
        </div>

        {/* Performance Grid / Watchlist */}
        <div className="bg-surface-container border border-outline-variant/10 rounded-sm overflow-hidden min-h-[400px]">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-96 gap-4">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-outline font-data text-[10px] uppercase tracking-widest">Compiling Sector Data...</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-surface-container-highest text-outline font-data text-[10px] uppercase tracking-wider border-b border-outline-variant/10">
                  <tr>
                    <th className="px-6 py-4 font-medium">SYMBOL</th>
                    <th className="px-6 py-4 font-medium text-right">LAST_PRICE</th>
                    <th className="px-6 py-4 font-medium text-right">CHANGE_1H</th>
                    <th className="px-6 py-4 font-medium text-right">H4_BREAKOUT</th>
                    <th className="px-6 py-4 font-medium text-right">H5_TARGET</th>
                    <th className="px-6 py-4 font-medium text-right">L3_ST_LOSS</th>
                    <th className="px-6 py-4 font-medium text-center">SIGNAL_STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/5 font-data text-xs">
                  {performance.map((s, i) => (
                    <tr key={s.symbol} className="hover:bg-surface-container-high transition-colors group">
                      <td className="px-6 py-4 font-bold text-white uppercase">{s.symbol}</td>
                      <td className="px-6 py-4 text-right text-white">${s.price.toLocaleString()}</td>
                      <td className={`px-6 py-4 text-right font-bold ${parseFloat(s.change) >= 0 ? 'text-secondary' : 'text-error'}`}>
                        {parseFloat(s.change) >= 0 ? '+' : ''}{s.change}%
                      </td>
                      <td className="px-6 py-4 text-right text-primary opacity-80">{s.h4}</td>
                      <td className="px-6 py-4 text-right text-secondary opacity-60 font-bold">{s.h5}</td>
                      <td className="px-6 py-4 text-right text-error/60">{s.l3}</td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider border ${
                          s.status === 'BULLISH_BREAKOUT' 
                            ? 'bg-secondary/10 text-secondary border-secondary/20' 
                            : s.status === 'BEARISH_BREAKOUT'
                            ? 'bg-error/10 text-error border-error/20'
                            : 'bg-outline-variant/10 text-outline-variant border-outline-variant/20'
                        }`}>
                          {s.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <p className="text-[9px] text-outline-variant font-data uppercase tracking-widest text-center opacity-40">
          * Camarilla levels calculated on hourly resolution. Real-time data provided by Yahoo Finance v8. Institutional execution targets apply.
        </p>
      </main>
    </div>
  );
}
