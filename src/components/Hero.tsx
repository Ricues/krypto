'use client';

import { useLanguage } from '@/lib/context';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="start" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-teal/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-brand-green/3 to-transparent rounded-full"></div>
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 bg-brand-green rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm text-gray-300">OszczedzajProsto.pl</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
              <span className="gradient-text">{t.hero.title.split('.')[0]}.</span>
              <br />
              <span className="text-white">{t.hero.title.split('.')[1]?.trim() ? t.hero.title.split('.')[1].trim() + '.' : ''}</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#how-to-start"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-brand text-dark-900 font-semibold rounded-xl hover:shadow-glow-green transition-all duration-300 text-center"
              >
                {t.hero.cta1}
              </a>
              <a
                href="#test"
                className="w-full sm:w-auto px-8 py-4 glass glow-border text-white font-semibold rounded-xl hover:bg-white/5 transition-all duration-300 text-center"
              >
                {t.hero.cta2}
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/5">
              <div>
                <div className="text-2xl sm:text-3xl font-bold gradient-text">100+</div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">ETF-ów</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold gradient-text">10k+</div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">Użytkowników</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold gradient-text">4.9★</div>
                <div className="text-xs sm:text-sm text-gray-500 mt-1">Ocena</div>
              </div>
            </div>
          </div>

          {/* Animated chart illustration */}
          <div className="relative hidden lg:block">
            <div className="relative w-full h-[500px]">
              {/* Main chart card */}
              <div className="absolute inset-0 glass rounded-2xl p-6 glow-border animate-float">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-gray-300">Portfolio Growth</span>
                  <span className="text-sm text-brand-green font-semibold">+127.4%</span>
                </div>
                
                {/* SVG Chart */}
                <svg className="w-full h-64" viewBox="0 0 400 200" fill="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#00C16A" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="#00C16A" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 180 Q50 170 80 155 T160 120 T240 80 T320 50 T400 20"
                    stroke="#00C16A"
                    strokeWidth="3"
                    fill="none"
                    className="animate-draw"
                  />
                  <path
                    d="M0 180 Q50 170 80 155 T160 120 T240 80 T320 50 T400 20 V200 H0 Z"
                    fill="url(#chartGradient)"
                  />
                </svg>

                {/* ETF Tags */}
                <div className="flex items-center gap-2 mt-4">
                  <span className="px-3 py-1 rounded-full bg-brand-green/10 text-brand-green text-xs font-medium">VWCE</span>
                  <span className="px-3 py-1 rounded-full bg-brand-teal/10 text-brand-teal text-xs font-medium">VOO</span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium">QQQ</span>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -top-4 -right-4 glass rounded-xl p-3 animate-pulse-glow">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-brand-green/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">ETF Growth</div>
                    <div className="text-sm font-bold text-brand-green">+8.2%</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 glass rounded-xl p-3" style={{ animation: 'float 8s ease-in-out infinite' }}>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-brand-teal/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-brand-teal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">Savings</div>
                    <div className="text-sm font-bold text-brand-teal">12,450 zł</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
