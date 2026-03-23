import React from 'react';
import Link from 'next/link';


export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* TopAppBar */}
      <header className="bg-background flex justify-between items-center w-full px-6 h-16 z-50 fixed top-0 border-b border-outline-variant/10">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold tracking-widest text-primary font-headline uppercase">OBSIDIAN_SIGS</span>
          <nav className="hidden md:flex gap-6">
            <Link className="text-primary border-b-2 border-primary font-headline tracking-tight uppercase text-sm h-16 flex items-center px-1" href="/terminal">Terminal</Link>
            <Link className="text-outline-variant hover:bg-surface-container transition-colors duration-200 font-headline tracking-tight uppercase text-sm h-16 flex items-center px-1" href="/performance">Performance</Link>
            <Link className="text-outline-variant hover:bg-surface-container transition-colors duration-200 font-headline tracking-tight uppercase text-sm h-16 flex items-center px-1" href="/strategy">Strategies</Link>
            <Link className="text-outline-variant hover:bg-surface-container transition-colors duration-200 font-headline tracking-tight uppercase text-sm h-16 flex items-center px-1" href="/pricing">Pricing</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-surface-container px-3 py-1.5 rounded">
            <span className="material-symbols-outlined text-outline text-sm mr-2">search</span>
            <span className="text-xs text-outline font-data uppercase">SEARCH_MARKETS...</span>
          </div>
          <span className="material-symbols-outlined text-primary cursor-pointer hover:bg-surface-container p-2 rounded transition-colors">notifications</span>
          <Link href="/portal">
            <span className="material-symbols-outlined text-primary cursor-pointer hover:bg-surface-container p-2 rounded transition-colors">account_circle</span>
          </Link>
        </div>
      </header>

      <div className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-hidden px-6">
          <div className="absolute inset-0 z-0 bg-[#07090E]">
            <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_50%_-20%,_#81ecff_0%,_transparent_50%)]"></div>
            <div className="absolute bottom-0 right-0 w-1/2 h-1/2 opacity-10 bg-[radial-gradient(circle_at_100%_100%,_#00fd93_0%,_transparent_70%)]"></div>
          </div>
          <div className="relative z-10 text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-full border border-primary/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              <span className="text-[10px] font-data tracking-widest text-primary uppercase">SYSTEM_STATUS: OPERATIONAL [LATENCY: 1.2MS]</span>
            </div>
            <h1 className="font-headline text-5xl md:text-8xl font-bold tracking-tight text-white mb-6 uppercase">
              Precision Signals.<br /><span className="text-primary italic">Zero Latency.</span>
            </h1>
            <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed">
              Institutional-grade intelligence for professional traders. Leverage the power of digital obsidian to secure market alpha with millisecond execution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/terminal" className="bg-primary text-on-primary-container px-8 py-4 font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-transform hover:scale-105">
                Initialize Terminal
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <Link href="/strategy" className="bg-surface-container-high text-white px-8 py-4 font-bold uppercase tracking-widest border border-outline-variant/30 hover:bg-surface-variant transition-colors">
                Documentation
              </Link>
            </div>
          </div>
        </section>

        {/* Live Ticker Tape */}
        <div className="bg-surface-container-low border-y border-outline-variant/10 py-3 overflow-hidden">
          <div className="ticker-animate flex">
            {/* Repeated content for seamless loop */}
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center gap-12 px-6 whitespace-nowrap">
                <div className="flex items-center gap-3 font-data text-sm">
                  <span className="text-on-surface-variant uppercase">LONG</span>
                  <span className="text-white font-bold">BTC/USD</span>
                  <span className="text-primary">@ 64,210</span>
                  <span className="text-secondary">+1.2%</span>
                </div>
                <div className="flex items-center gap-3 font-data text-sm">
                  <span className="text-on-surface-variant uppercase">SHORT</span>
                  <span className="text-white font-bold">ETH/USDT</span>
                  <span className="text-primary">@ 3,452</span>
                  <span className="text-error">-0.8%</span>
                </div>
                <div className="flex items-center gap-3 font-data text-sm">
                  <span className="text-on-surface-variant uppercase">LONG</span>
                  <span className="text-white font-bold">SOL/USD</span>
                  <span className="text-primary">@ 145.20</span>
                  <span className="text-secondary">+4.5%</span>
                </div>
                <div className="flex items-center gap-3 font-data text-sm">
                  <span className="text-on-surface-variant uppercase">SIGNAL</span>
                  <span className="text-white font-bold">XAU/USD</span>
                  <span className="text-primary">BUY_TRIGGER</span>
                  <span className="text-secondary uppercase">ACTIVE</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategy Bento Grid */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Main Strategy Card */}
            <div className="md:col-span-8 bg-surface-container p-8 border-l-2 border-secondary glow-mint relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="font-headline text-3xl font-bold mb-4 uppercase tracking-tight">Camarilla H4/H5 Breakout</h3>
                <p className="text-on-surface-variant mb-8 max-w-xl leading-relaxed">
                  Our proprietary algorithm detects precise price points using high-order Camarilla levels. When the H4 or H5 levels are breached with institutional volume, the system triggers a high-probability breakout signal.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="bg-surface-container-low p-4">
                    <span className="block text-[10px] font-data text-outline uppercase mb-1">Success Rate</span>
                    <span className="text-2xl font-data text-secondary">84.2%</span>
                  </div>
                  <div className="bg-surface-container-low p-4">
                    <span className="block text-[10px] font-data text-outline uppercase mb-1">Avg R:R</span>
                    <span className="text-2xl font-data text-primary">1:3.4</span>
                  </div>
                  <div className="bg-surface-container-low p-4">
                    <span className="block text-[10px] font-data text-outline uppercase mb-1">Frequency</span>
                    <span className="text-2xl font-data text-white">Daily</span>
                  </div>
                </div>
                <Link href="/strategy" className="text-primary font-bold uppercase tracking-widest text-xs flex items-center gap-2 group-hover:gap-4 transition-all">
                  Explore Strategy Metrics <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
              <div className="absolute right-0 bottom-0 opacity-10 group-hover:opacity-20 transition-opacity translate-x-1/4 translate-y-1/4">
                <span className="material-symbols-outlined text-[300px]" style={{ fontVariationSettings: "'FILL' 1" }}>query_stats</span>
              </div>
            </div>

            {/* Discord Card */}
            <div className="md:col-span-4 bg-surface-container p-8 border-l-2 border-primary glow-cyan relative overflow-hidden group">
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="font-headline text-2xl font-bold mb-4 uppercase tracking-tight">Discord Sync</h3>
                <p className="text-on-surface-variant mb-auto leading-relaxed">
                  Instant push notifications to our private command center. Receive entry, stop-loss, and take-profit targets with 0ms delay.
                </p>
                <div className="mt-8 pt-8 border-t border-outline-variant/10">
                  <div className="flex -space-x-3 mb-6">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-surface bg-surface-variant overflow-hidden">
                        <img className="w-full h-full object-cover" src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                      </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-surface bg-surface-variant flex items-center justify-center text-[10px] font-data">+1.2k</div>
                  </div>
                  <button className="w-full bg-[#5865F2] text-white py-3 font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:brightness-110 transition-all">
                    <span className="material-symbols-outlined">hub</span>
                    Join Command
                  </button>
                </div>
              </div>
            </div>

            {/* Technical Features */}
            <div className="md:col-span-4 bg-surface-container-low p-8 border border-outline-variant/10">
              <span className="material-symbols-outlined text-primary mb-4">bolt</span>
              <h4 className="font-headline text-lg font-bold mb-2 uppercase">V2.0.4 CORE</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Redesigned core architecture for sub-millisecond signal distribution across global clusters.
              </p>
            </div>
            <div className="md:col-span-4 bg-surface-container-low p-8 border border-outline-variant/10">
              <span className="material-symbols-outlined text-secondary mb-4">security</span>
              <h4 className="font-headline text-lg font-bold mb-2 uppercase">Institutional Trust</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Data sources verified through decentralized oracles to ensure signal integrity and transparency.
              </p>
            </div>
            <div className="md:col-span-4 bg-surface-container-low p-8 border border-outline-variant/10">
              <span className="material-symbols-outlined text-tertiary mb-4">analytics</span>
              <h4 className="font-headline text-lg font-bold mb-2 uppercase">Alpha Engine</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Backtested against 10 years of historical data with zero curve-fitting or survivorship bias.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-surface-container-low relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#131313_1px,transparent_1px),linear-gradient(to_bottom,#131313_1px,transparent_1px)] bg-[size:40px_40px]"></div>
          </div>
          <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
            <h2 className="font-headline text-4xl md:text-6xl font-bold uppercase mb-8 leading-tight">Ready to master the <span className="text-primary">Obsidian</span>?</h2>
            <p className="text-on-surface-variant text-lg mb-12">Limited seats available for the V2.0.4 BETA phase. Secure your position in the elite command center.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <input className="w-full sm:w-80 bg-surface-container-high border-none border-b-2 border-primary/0 focus:border-primary transition-all p-4 text-white font-data text-sm placeholder:text-outline" placeholder="ENTER_EMAIL_ADDRESS" type="email" />
              <button className="w-full sm:w-auto bg-primary text-on-primary-container px-12 py-4 font-bold uppercase tracking-widest hover:scale-105 duration-200">
                Authorize Access
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-background py-12 px-6 border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <span className="text-xl font-bold tracking-widest text-primary font-headline uppercase block mb-2">OBSIDIAN_SIGS</span>
            <span className="text-[10px] font-data text-outline">V2.0.4-BETA // © 2024 COMMAND_CENTRAL</span>
          </div>
          <div className="flex gap-8">
            <a className="text-xs font-data text-outline hover:text-primary uppercase" href="#">TERMS_OF_ENGAGEMENT</a>
            <a className="text-xs font-data text-outline hover:text-primary uppercase" href="#">PRIVACY_ENCRYPTION</a>
            <a className="text-xs font-data text-outline hover:text-primary uppercase" href="#">SYSTEM_DOCS</a>
          </div>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-outline hover:text-primary cursor-pointer">terminal</span>
            <span className="material-symbols-outlined text-outline hover:text-primary cursor-pointer">hub</span>
            <span className="material-symbols-outlined text-outline hover:text-primary cursor-pointer">public</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

