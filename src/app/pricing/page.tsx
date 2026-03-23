import React from 'react';

export default function PricingPage() {
  return (
    <div className="bg-background dark:bg-background-dark text-slate-900 dark:text-text-main min-h-screen flex flex-col selection:bg-primary/30 selection:text-primary">
      {/* Header minimal back navigation */}
      <header className="w-full p-6 flex justify-start items-center border-b border-border-color bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <a className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors group" href="/">
          <span className="material-symbols-outlined text-xl group-hover:-translate-x-1 transition-transform">arrow_back</span>
          <span className="font-medium text-sm font-body">Back to Home</span>
        </a>
      </header>
      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left Column: Pricing & Value */}
          <div className="flex flex-col gap-8">
            <div className="space-y-3">
              <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-white uppercase">Secure Your Edge.</h1>
              <p className="text-text-muted text-lg font-body">Institutional-grade signals delivered directly to your Discord with zero latency.</p>
            </div>
            {/* Billing Toggle */}
            <div className="inline-flex items-center p-1 bg-surface border border-border-color rounded w-fit">
              <label className="relative cursor-pointer px-6 py-2 rounded text-sm font-medium transition-all duration-200 text-text-main bg-border-color shadow-sm">
                <input defaultChecked className="peer sr-only" name="billing" type="radio" value="monthly" />
                <span className="font-body">Monthly</span>
              </label>
              <label className="relative cursor-pointer px-6 py-2 rounded text-sm font-medium transition-all duration-200 text-text-muted hover:text-text-main">
                <input className="peer sr-only" name="billing" type="radio" value="annual" />
                <span className="font-body">Annual <span className="text-primary text-xs ml-1 font-data">-20%</span></span>
              </label>
            </div>
            {/* Selected Plan Card */}
            <div className="relative bg-surface border border-primary p-6 rounded shadow-glow group">
              <div className="absolute -top-3 right-4 bg-primary text-background-dark text-xs font-bold px-3 py-1 rounded tracking-wide uppercase font-headline">
                Pro Tier
              </div>
              <div className="mb-6">
                <div className="flex items-baseline gap-2 text-white">
                  <span className="font-headline text-5xl font-bold tracking-tighter">$99</span>
                  <span className="text-text-muted font-medium font-body">/month</span>
                </div>
                <p className="text-sm text-text-muted mt-2 font-body">Billed monthly. Cancel anytime.</p>
              </div>
              <div className="space-y-4">
                {[
                  'Zero latency Discord alerts',
                  'Camarilla H4/H5 strategies',
                  '1-minute breakouts',
                  'Full trade history & analytics access',
                  'Private community access',
                ].map((feature) => (
                  <div key={feature} className="flex items-start gap-3 text-sm text-text-main font-body">
                    <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Discord Preview Floating Panel */}
            <div className="mt-4 p-4 bg-[#36393f] border border-[#202225] rounded shadow-xl relative overflow-hidden hidden md:block group">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#5865F2]"></div>
              <div className="flex gap-3 pl-2">
                <div className="w-10 h-10 rounded-full bg-surface border border-border-color flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>token</span>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-semibold text-white text-sm font-body">AlgoBot</span>
                    <span className="text-xs text-[#72767d] bg-[#5865F2]/10 text-[#5865F2] px-1 rounded flex items-center gap-1 font-body">
                      <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span> APP
                    </span>
                    <span className="text-xs text-[#72767d] font-body">Today at 10:42 AM</span>
                  </div>
                  <div className="mt-1 bg-[#2f3136] border border-[#202225] p-3 rounded text-sm w-full font-data">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-accent-success animate-pulse"></div>
                      <span className="text-accent-success font-bold tracking-wider text-xs">NEW SIGNAL</span>
                    </div>
                    <div className="text-white mb-1"><span className="text-[#00E5FF]">PAIR:</span> BTC/USD</div>
                    <div className="text-white mb-1"><span className="text-[#00E5FF]">ACTION:</span> LONG @ 64,210.50</div>
                    <div className="text-white"><span className="text-[#00E5FF]">STRATEGY:</span> Camarilla H4 Breakout</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Right Column: Checkout Form */}
          <div className="flex flex-col bg-surface border border-border-color p-6 md:p-8 rounded h-fit sticky top-24 shadow-2xl">
            <h2 className="font-headline text-2xl font-bold text-white mb-6 uppercase">Payment Details</h2>
            <form className="space-y-5">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-text-muted font-body" htmlFor="email">Email Address</label>
                <input className="w-full bg-background-dark border border-border-color text-text-main text-sm rounded focus:ring-1 focus:ring-primary focus:border-primary block p-3 transition-colors placeholder:text-border-color font-body" id="email" placeholder="trader@example.com" required type="email" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-text-muted font-body" htmlFor="card-name">Cardholder Name</label>
                <input className="w-full bg-background-dark border border-border-color text-text-main text-sm rounded focus:ring-1 focus:ring-primary focus:border-primary block p-3 transition-colors placeholder:text-border-color font-body" id="card-name" placeholder="Satoshi Nakamoto" required type="text" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-text-muted font-body">Card Information</label>
                <div className="bg-background-dark border border-border-color rounded focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-colors overflow-hidden flex flex-col font-data">
                  <div className="relative border-b border-border-color">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                      <span className="material-symbols-outlined text-text-muted text-xl">credit_card</span>
                    </span>
                    <input className="w-full bg-transparent border-none text-text-main text-sm block pl-10 p-3 placeholder:text-border-color focus:ring-0" placeholder="Card number" required type="text" />
                  </div>
                  <div className="flex divide-x divide-border-color">
                    <input className="w-1/2 bg-transparent border-none text-text-main text-sm block p-3 placeholder:text-border-color focus:ring-0" placeholder="MM / YY" required type="text" />
                    <input className="w-1/2 bg-transparent border-none text-text-main text-sm block p-3 placeholder:text-border-color focus:ring-0" placeholder="CVC" required type="text" />
                  </div>
                </div>
              </div>
              <div className="pt-4">
                <button className="w-full bg-primary hover:bg-[#0bc0d4] text-background-dark font-headline font-bold text-lg py-4 px-4 rounded transition-all duration-200 shadow-glow flex justify-center items-center gap-2 group relative overflow-hidden uppercase" type="submit">
                  <span className="relative z-10 flex items-center gap-2">
                    Pay $99/month
                    <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </span>
                </button>
              </div>
            </form>
            <div className="mt-6 pt-6 border-t border-border-color flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted font-medium font-body">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                <span>Secured by Stripe</span>
              </div>
              <div className="flex items-center gap-4">
                <span>Cancel anytime</span>
                <span>Instant Access</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
