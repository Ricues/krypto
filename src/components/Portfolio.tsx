'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/context';

export default function Portfolio() {
  const { t } = useLanguage();
  const [activeStrategy, setActiveStrategy] = useState(0);

  const strategies = [
    { ...t.portfolio.safe, color: 'from-blue-500 to-cyan-500', icon: '🛡️' },
    { ...t.portfolio.growth, color: 'from-brand-green to-brand-teal', icon: '🚀' },
    { ...t.portfolio.global, color: 'from-purple-500 to-pink-500', icon: '🌍' },
  ];

  // Generate chart data for each strategy
  const generateChartData = (strategyIndex: number) => {
    const rates = [0.06, 0.08, 0.075]; // approximate annual rates
    const monthly = 100;
    const rate = rates[strategyIndex];
    const points: { year: number; value: number }[] = [];
    
    for (let year = 0; year <= 20; year++) {
      const months = year * 12;
      const monthlyRate = rate / 12;
      const value = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
      points.push({ year, value: Math.round(value) });
    }
    return points;
  };

  const chartData = generateChartData(activeStrategy);
  const maxValue = chartData[chartData.length - 1].value;

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.portfolio.title}</h2>
          <p className="text-gray-400 text-lg">{t.portfolio.subtitle}</p>
        </div>

        {/* Strategy selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {strategies.map((strategy, i) => (
            <button
              key={i}
              onClick={() => setActiveStrategy(i)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeStrategy === i
                  ? 'bg-gradient-brand text-dark-900 shadow-glow-green'
                  : 'glass text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="mr-2">{strategy.icon}</span>
              {strategy.name}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Strategy details */}
          <div className="glass rounded-2xl p-8 glow-border">
            <div className="flex items-center mb-6">
              <span className="text-3xl mr-3">{strategies[activeStrategy].icon}</span>
              <h3 className="text-2xl font-bold">{strategies[activeStrategy].name}</h3>
            </div>

            {/* Allocation */}
            <div className="mb-6">
              <div className="text-sm text-gray-400 mb-3 uppercase tracking-wider">Alokacja</div>
              <div className="space-y-2">
                {strategies[activeStrategy].alloc.map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${strategies[activeStrategy].color}`}></div>
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Risk & projections */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-dark-700/50 rounded-xl p-4">
                <div className="text-xs text-gray-400 mb-1">{t.portfolio.riskLabel}</div>
                <div className="text-lg font-bold text-yellow-400">{strategies[activeStrategy].risk}</div>
              </div>
              <div className="bg-dark-700/50 rounded-xl p-4">
                <div className="text-xs text-gray-400 mb-1">{t.portfolio.after10}</div>
                <div className="text-lg font-bold text-brand-green">{strategies[activeStrategy].y10}</div>
              </div>
              <div className="bg-dark-700/50 rounded-xl p-4">
                <div className="text-xs text-gray-400 mb-1">{t.portfolio.after20}</div>
                <div className="text-lg font-bold text-brand-teal">{strategies[activeStrategy].y20}</div>
              </div>
            </div>
          </div>

          {/* Interactive chart */}
          <div className="glass rounded-2xl p-8 glow-border">
            <div className="text-sm text-gray-400 mb-4">Projekcja wzrostu kapitału</div>
            <div className="relative h-64">
              <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="portfolioGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00C16A" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#00C16A" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map(i => (
                  <line key={i} x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
                ))}

                {/* Chart line */}
                <polyline
                  points={chartData.map((point, i) => `${(i / 20) * 400},${200 - (point.value / maxValue) * 180}`).join(' ')}
                  fill="none"
                  stroke="#00C16A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Area fill */}
                <polygon
                  points={`0,200 ${chartData.map((point, i) => `${(i / 20) * 400},${200 - (point.value / maxValue) * 180}`).join(' ')} 400,200`}
                  fill="url(#portfolioGrad)"
                />
              </svg>

              {/* Y-axis labels */}
              <div className="absolute top-0 left-0 h-full flex flex-col justify-between text-xs text-gray-500">
                <span>{Math.round(maxValue / 1000)}k zł</span>
                <span>{Math.round(maxValue / 2000)}k zł</span>
                <span>0 zł</span>
              </div>
            </div>
            
            {/* X-axis */}
            <div className="flex justify-between text-xs text-gray-500 mt-2 px-6">
              <span>0</span>
              <span>5 lat</span>
              <span>10 lat</span>
              <span>15 lat</span>
              <span>20 lat</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
