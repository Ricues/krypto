'use client';

import { useState, useMemo } from 'react';
import { useLanguage } from '@/lib/context';

export default function Calculator() {
  const { t } = useLanguage();
  const [monthly, setMonthly] = useState(500);
  const [years, setYears] = useState(15);

  const results = useMemo(() => {
    const rate = 0.08;
    const monthlyRate = rate / 12;
    const months = years * 12;
    const totalDeposits = monthly * months;
    const finalValue = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    const profit = finalValue - totalDeposits;
    return { totalDeposits, profit, finalValue };
  }, [monthly, years]);

  // Chart data
  const chartPoints = useMemo(() => {
    const rate = 0.08;
    const monthlyRate = rate / 12;
    const points: { year: number; deposits: number; value: number }[] = [];
    
    for (let y = 0; y <= years; y++) {
      const months = y * 12;
      const deposits = monthly * months;
      const value = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
      points.push({ year: y, deposits, value });
    }
    return points;
  }, [monthly, years]);

  const maxValue = chartPoints[chartPoints.length - 1]?.value || 1;

  return (
    <section id="calculator" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.calculator.title}</h2>
          <p className="text-gray-400 text-lg">{t.calculator.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="glass rounded-2xl p-8 glow-border">
            {/* Monthly input */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-300 mb-3">
                {t.calculator.monthly}
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="100"
                  max="5000"
                  step="100"
                  value={monthly}
                  onChange={(e) => setMonthly(Number(e.target.value))}
                  className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer accent-brand-green"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-gray-500">100 zł</span>
                  <span className="text-lg font-bold text-brand-green">{monthly} zł</span>
                  <span className="text-xs text-gray-500">5000 zł</span>
                </div>
              </div>
            </div>

            {/* Years input */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-300 mb-3">
                {t.calculator.years}
              </label>
              <div className="relative">
                <input
                  type="range"
                  min="1"
                  max="40"
                  step="1"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-2 bg-dark-700 rounded-lg appearance-none cursor-pointer accent-brand-green"
                />
                <div className="flex justify-between mt-2">
                  <span className="text-xs text-gray-500">1 rok</span>
                  <span className="text-lg font-bold text-brand-green">{years} lat</span>
                  <span className="text-xs text-gray-500">40 lat</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-500 mb-6">{t.calculator.rate}</p>

            {/* Results */}
            <div className="space-y-4">
              <div className="bg-dark-700/50 rounded-xl p-4 flex justify-between items-center">
                <span className="text-gray-400">{t.calculator.totalDeposits}</span>
                <span className="text-xl font-bold">{results.totalDeposits.toLocaleString()} {t.calculator.currency}</span>
              </div>
              <div className="bg-dark-700/50 rounded-xl p-4 flex justify-between items-center">
                <span className="text-gray-400">{t.calculator.profit}</span>
                <span className="text-xl font-bold text-brand-green">+{Math.round(results.profit).toLocaleString()} {t.calculator.currency}</span>
              </div>
              <div className="bg-gradient-brand/10 rounded-xl p-4 flex justify-between items-center border border-brand-green/20">
                <span className="text-gray-300 font-medium">{t.calculator.finalValue}</span>
                <span className="text-2xl font-bold gradient-text">{Math.round(results.finalValue).toLocaleString()} {t.calculator.currency}</span>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="glass rounded-2xl p-8 glow-border flex flex-col">
            <div className="text-sm text-gray-400 mb-4">Wzrost kapitału w czasie</div>
            <div className="flex-1 relative min-h-[300px]">
              <svg className="w-full h-full" viewBox="0 0 400 250" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="calcGradValue" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#00C16A" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#00C16A" stopOpacity="0"/>
                  </linearGradient>
                  <linearGradient id="calcGradDeposit" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.2"/>
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0"/>
                  </linearGradient>
                </defs>

                {/* Grid */}
                {[0, 1, 2, 3, 4, 5].map(i => (
                  <line key={i} x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>
                ))}

                {/* Deposits area */}
                <polygon
                  points={`0,250 ${chartPoints.map((p, i) => `${(i / years) * 400},${250 - (p.deposits / maxValue) * 230}`).join(' ')} ${400},250`}
                  fill="url(#calcGradDeposit)"
                />
                <polyline
                  points={chartPoints.map((p, i) => `${(i / years) * 400},${250 - (p.deposits / maxValue) * 230}`).join(' ')}
                  fill="none"
                  stroke="#6366F1"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Value area */}
                <polygon
                  points={`0,250 ${chartPoints.map((p, i) => `${(i / years) * 400},${250 - (p.value / maxValue) * 230}`).join(' ')} ${400},250`}
                  fill="url(#calcGradValue)"
                />
                <polyline
                  points={chartPoints.map((p, i) => `${(i / years) * 400},${250 - (p.value / maxValue) * 230}`).join(' ')}
                  fill="none"
                  stroke="#00C16A"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-brand-green"></div>
                <span className="text-xs text-gray-400">{t.calculator.finalValue}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                <span className="text-xs text-gray-400">{t.calculator.totalDeposits}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
