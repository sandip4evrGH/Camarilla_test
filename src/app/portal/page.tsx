import React from 'react';

export default function PortalPage() {
  return (
    <div className="flex min-h-screen bg-background text-on-surface font-body selection:bg-primary/30">
      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 h-full flex flex-col py-8 z-40 bg-[#131313] w-64 border-r border-outline-variant/10 transition-all font-body text-sm antialiased">
        <div className="px-6 mb-10">
          <h1 className="font-headline text-primary font-bold text-xl tracking-wider">STRAT_COMMAND</h1>
          <p className="text-[10px] text-outline opacity-60 font-data mt-1 uppercase tracking-widest">V2.0.4-BETA</p>
        </div>
        <nav className="flex-1 space-y-1">
          {[
            { label: 'Terminal', icon: 'terminal', href: '/terminal' },
            { label: 'Signals', icon: 'radar', href: '#' },
            { label: 'Portfolio', icon: 'pie_chart', href: '#' },
            { label: 'Strategies', icon: 'query_stats', href: '#' },
            { label: 'Analysis', icon: 'analytics', href: '#' },
          ].map((item) => (
            <a key={item.label} className="flex items-center px-6 py-3 text-outline-variant hover:bg-[#201f1f] hover:text-primary transition-all group" href={item.href}>
              <span className="material-symbols-outlined mr-3">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-auto px-6 pt-6 mb-8">
          <div className="flex items-center bg-[#1a1919] p-3 rounded-sm border-l-2 border-secondary overflow-hidden">
            <div className="w-8 h-8 rounded-sm bg-surface-container-high mr-3 overflow-hidden flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary">account_circle</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold truncate">ALPHA_USER_01</p>
              <p className="text-[10px] text-secondary font-data uppercase tracking-tighter">PRO_ALPHA</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Viewport */}
      <div className="flex-1 flex flex-col ml-64">
        {/* TopAppBar */}
        <header className="flex justify-between items-center w-full px-6 h-16 z-50 bg-[#131313] border-b border-outline-variant/10">
          <div className="flex items-center space-x-8">
            <span className="text-xl font-bold tracking-widest text-primary font-headline uppercase">OBSIDIAN_SIGS</span>
            <nav className="hidden md:flex space-x-6 h-full items-center">
              <a className="text-sm font-medium h-full flex items-center text-primary border-b-2 border-primary font-headline uppercase tracking-tight" href="#">Portal</a>
              <a className="text-sm font-medium h-full flex items-center text-outline-variant hover:bg-[#1a1919] transition-colors duration-200 font-headline uppercase tracking-tight px-2" href="#">Knowledge</a>
              <a className="text-sm font-medium h-full flex items-center text-outline-variant hover:bg-[#1a1919] transition-colors duration-200 font-headline uppercase tracking-tight px-2" href="#">Support</a>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <span className="material-symbols-outlined text-outline-variant p-2 hover:bg-[#1a1919] transition-colors rounded-sm cursor-pointer">notifications</span>
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-secondary rounded-full"></span>
            </div>
            <div className="w-px h-6 bg-outline-variant/20 mx-2"></div>
            <span className="material-symbols-outlined text-primary p-2 hover:bg-[#1a1919] transition-colors rounded-sm cursor-pointer">account_circle</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-10 bg-background overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-10">
            {/* Welcome Header */}
            <section className="space-y-2">
              <h2 className="font-headline text-4xl font-bold tracking-tight uppercase">Command Center</h2>
              <p className="text-on-surface-variant max-w-2xl font-body">Initialize your secure connection and manage your high-precision signal environment.</p>
            </section>

            {/* Connection Banner (Discord) */}
            <div className="relative overflow-hidden group border border-outline-variant/10 rounded-sm">
              <div className="absolute inset-0 bg-[#5865F2]/5 pointer-events-none"></div>
              <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#5865F2]/10 blur-[100px] rounded-full"></div>
              <div className="relative border-l-4 border-[#5865F2] bg-surface-container-low p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-6 flex-1">
                  <div className="flex items-center space-x-3">
                    <span className="px-2 py-0.5 bg-[#5865F2] text-[10px] font-bold text-white rounded-sm font-data">REQUIRED</span>
                    <h3 className="text-2xl font-headline font-bold text-white uppercase tracking-tight">Link Discord Account</h3>
                  </div>
                  <p className="text-on-surface-variant font-body text-lg leading-relaxed max-w-xl">
                    To receive real-time alpha signals, automated liquidations alerts, and access our private institutional channel, you must authorize your Discord identity.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-2">
                    {['Signal Notifications', 'Exclusive Alpha Access', 'Live Portfolio Sync'].map((feature) => (
                      <div key={feature} className="flex items-center space-x-2 text-on-surface-variant text-sm font-body">
                        <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center space-y-4 min-w-[300px]">
                  <button className="bg-[#5865F2] hover:bg-[#4752C4] w-full py-4 px-8 rounded-sm font-bold flex items-center justify-center gap-3 transition-all duration-200 active:scale-[0.98] shadow-lg shadow-[#5865F2]/20">
                    <span className="material-symbols-outlined">link</span>
                    <span className="uppercase tracking-widest font-headline">Authorize Discord</span>
                  </button>
                  <p className="text-[10px] text-outline font-data uppercase tracking-widest">Secure OAuth2 Protocol</p>
                </div>
              </div>
            </div>

            {/* Account Details Bento */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-surface-container-low p-8 flex flex-col justify-between group relative overflow-hidden border border-outline-variant/10">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <span className="material-symbols-outlined text-9xl">diamond</span>
                </div>
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <div className="space-y-1">
                      <p className="text-[10px] font-data text-secondary uppercase tracking-[0.2em]">Active Subscription</p>
                      <h4 className="text-3xl font-headline font-bold text-white tracking-tighter uppercase">PRO_ALPHA</h4>
                    </div>
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded-sm font-data uppercase">RECURRING</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-8">
                    <div className="space-y-1">
                      <p className="text-xs text-outline font-body">Next Billing Date</p>
                      <p className="text-lg font-data text-white">OCT 24, 2026</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-outline font-body">Monthly Rate</p>
                      <p className="text-lg font-data text-white">$99.00 USD</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-outline font-body">Member Since</p>
                      <p className="text-lg font-data text-white">MAY 2024</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <button className="bg-primary text-on-primary py-3 px-6 font-bold uppercase tracking-widest text-xs transition-colors hover:brightness-110 active:scale-[0.98]">Manage Tier</button>
                  <a className="text-primary text-xs font-bold uppercase tracking-widest hover:underline decoration-2 underline-offset-4 flex items-center gap-2 font-body" href="#">
                    Update Payment Method
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </a>
                </div>
              </div>

              <div className="bg-surface-container p-8 space-y-8 border border-outline-variant/10">
                <div className="space-y-1">
                  <p className="text-[10px] font-data text-outline uppercase tracking-[0.2em]">Security Protocol</p>
                  <h4 className="text-xl font-headline font-bold text-white uppercase tracking-tight">Auth Settings</h4>
                </div>
                <div className="space-y-4 font-body">
                  {[
                    { label: '2FA Enabled', icon: 'verified_user', color: 'text-secondary' },
                    { label: 'Reset Password', icon: 'key', color: 'text-primary' },
                    { label: 'Session History', icon: 'history', color: 'text-outline' },
                  ].map((setting) => (
                    <div key={setting.label} className="flex items-center justify-between p-4 bg-surface-container-high rounded-sm group cursor-pointer hover:bg-surface-container-highest transition-colors">
                      <div className="flex items-center gap-3">
                        <span className={`material-symbols-outlined ${setting.color}`}>{setting.icon}</span>
                        <span className="text-sm font-medium">{setting.label}</span>
                      </div>
                      <span className="material-symbols-outlined text-outline group-hover:text-white">chevron_right</span>
                    </div>
                  ))}
                </div>
                <button className="w-full py-3 border border-outline-variant/30 text-xs font-bold uppercase tracking-widest hover:bg-surface-variant transition-colors font-body">
                  Security Audit Logs
                </button>
              </div>
            </div>

            {/* Progress Section */}
            <section className="bg-surface-container-low p-8 border-l-2 border-primary">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <h5 className="text-lg font-headline font-bold uppercase">Setup Progress</h5>
                  <p className="text-sm text-on-surface-variant font-body">Complete your profile to unlock high-frequency trading tools.</p>
                </div>
                <div className="flex flex-1 max-w-md items-center gap-4">
                  <div className="flex-1 h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-secondary w-2/3"></div>
                  </div>
                  <span className="font-data text-sm font-bold text-primary">66%</span>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
