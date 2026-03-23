'use client';

import React from 'react';

export default function StrategyPage() {
  return (
    <div className="bg-background-dark text-slate-100 min-h-screen flex flex-col antialiased selection:bg-primary/30 selection:text-primary">
      {/* Top Navigation */}
      <header className="fixed top-0 z-50 w-full h-16 px-6 flex justify-between items-center bg-[#131313] border-b border-outline-variant/10 font-headline">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-widest text-primary uppercase">OBSIDIAN_SIGS</span>
          <nav className="hidden lg:flex gap-8 items-center h-full">
            <a className="text-outline-variant hover:text-white transition-colors text-sm font-medium uppercase tracking-tight" href="/">Landing Page</a>
            <a className="text-primary text-sm font-bold border-b-2 border-primary h-16 flex items-center uppercase tracking-tight" href="#">Strategy</a>
            <a className="text-outline-variant hover:text-white transition-colors text-sm font-medium uppercase tracking-tight" href="/performance">Performance</a>
            <a className="text-outline-variant hover:text-white transition-colors text-sm font-medium uppercase tracking-tight" href="/pricing">Pricing</a>
            <a className="text-outline-variant hover:text-white transition-colors text-sm font-medium uppercase tracking-tight" href="/portal">Portal</a>
          </nav>
        </div>
        <button className="hidden lg:flex items-center justify-center px-6 py-2 bg-primary text-background-dark text-sm font-bold rounded-sm hover:brightness-110 transition-colors uppercase tracking-widest">
          Connect Discord
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-8 pt-24 pb-12 flex flex-col lg:flex-row gap-12 relative font-body">
        {/* Left Reading Column */}
        <article className="flex-1 max-w-[800px] w-full">
          {/* Breadcrumbs / Header */}
          <div className="flex flex-col gap-4 mb-12">
            <div className="flex items-center gap-2 text-sm font-data text-outline-variant mb-2">
              <a className="hover:text-primary transition-colors" href="/">Home</a>
              <span>/</span>
              <span className="text-primary">Strategy Deep Dive</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-white tracking-tight leading-tight uppercase">
              Strategy Deep Dive:<br />
              <span className="text-primary">Camarilla & Breakouts</span>
            </h1>
            <p className="text-lg text-outline-variant leading-relaxed mt-4 max-w-2xl">
              Institutional-grade latency and execution methodologies engineered for high-frequency trading environments. We expose the exact mathematics and triggers behind our signals.
            </p>
          </div>

          {/* Content Sections */}
          <div className="space-y-16">
            {/* Section 1: Execution & Latency */}
            <section id="latency" className="scroll-mt-24 group">
              <h2 className="text-2xl font-headline font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-primary font-data text-sm opacity-50">01</span>
                Execution & Latency
              </h2>
              <p className="text-outline-variant leading-relaxed mb-6">
                In modern markets, strategy is secondary to execution speed. Our infrastructure is co-located with major exchange matching engines, ensuring sub-millisecond signal generation. By the time retail indicators print, our system has already validated the breakout, calculated the optimal risk-to-reward ratio, and fired the payload to our Discord webhook.
              </p>
              <div className="bg-surface-container border border-outline-variant/10 rounded-sm p-6 flex flex-col md:flex-row gap-6 items-center">
                {[
                  { label: 'Signal Processing Time', val: '~14ms' },
                  { label: 'Webhook Delivery', val: '~45ms' },
                  { label: 'Client Execution Target', val: '< 200ms' },
                ].map((item, i) => (
                  <React.Fragment key={item.label}>
                    <div className="flex-1">
                      <div className="text-[10px] font-data text-outline-variant mb-1 uppercase tracking-widest">{item.label}</div>
                      <div className="text-3xl font-headline font-bold text-primary uppercase">{item.val}</div>
                    </div>
                    {i < 2 && <div className="w-px h-12 bg-outline-variant/10 hidden md:block"></div>}
                  </React.Fragment>
                ))}
              </div>
            </section>

            {/* Section 2: Camarilla */}
            <section id="camarilla" className="scroll-mt-24 group">
              <h2 className="text-2xl font-headline font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-primary font-data text-sm opacity-50">02</span>
                Camarilla H4/H5 Pivots
              </h2>
              <p className="text-outline-variant leading-relaxed mb-6">
                The Camarilla equation is a mathematical model used by institutional traders to identify highly probable mean-reversion and breakout levels. Unlike standard Fibonacci or Woodie pivots, Camarilla focuses intensely on the prior session's close, generating levels that act as extreme boundaries (H4 for breakout, H5 for target).
              </p>
              {/* Math Block */}
              <div className="bg-surface-container-low border border-outline-variant/10 rounded-sm p-6 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
                <div className="font-data text-xs mb-4 text-outline-variant flex items-center justify-between border-b border-outline-variant/10 pb-2 uppercase tracking-widest">
                  <span>// Camarilla Calculation Engine</span>
                  <span className="material-symbols-outlined text-[16px]">calculate</span>
                </div>
                <pre className="font-data text-[13px] md:text-sm text-primary leading-loose overflow-x-auto whitespace-pre">
                  {`Range = (High - Low)
H5 = (High / Low) * Close
H4 = Close + (Range * 1.1) / 2
H3 = Close + (Range * 1.1) / 4
L3 = Close - (Range * 1.1) / 4
L4 = Close - (Range * 1.1) / 2
L5 = Close - (H5 - Close)`}
                </pre>
                <p className="font-data text-[10px] text-outline-variant mt-4 pt-4 border-t border-outline-variant/10">
                  Variables denote previous period (Daily/Weekly) OHLC data.
                </p>
              </div>
            </section>
          </div>
        </article>

        {/* Right Sticky Sidebar Glossary (Desktop Only) */}
        <aside className="hidden lg:block w-[280px] shrink-0 relative">
          <div className="sticky top-24 bg-surface-container border border-outline-variant/10 rounded-sm p-6">
            <h3 className="font-headline font-bold text-white mb-6 text-sm tracking-wider uppercase">Glossary & Index</h3>
            <nav className="flex flex-col gap-4">
              {[
                { label: 'Latency', desc: 'Delay between signal generation and webhook delivery.' },
                { label: 'Camarilla H4/H5', desc: 'Key pivot levels used for breakout entries and targets.' },
                { label: 'Volume Profile', desc: 'Filter requiring 250% relative volume for signal validity.' },
                { label: 'Slippage & R:R', desc: 'Execution drag and risk-to-reward ratio mechanics.' },
              ].map((item) => (
                <a key={item.label} className="group flex flex-col gap-1 border-l-2 border-transparent hover:border-primary pl-3 transition-all" href={`#${item.label.toLowerCase().split(' ')[0]}`}>
                  <span className="font-headline text-sm text-white group-hover:text-primary transition-colors uppercase tracking-tight">{item.label}</span>
                  <span className="text-xs text-outline-variant line-clamp-2">{item.desc}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>
      </main>
    </div>
  );
}
