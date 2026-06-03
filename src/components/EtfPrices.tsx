'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/context';

interface EtfData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export default function EtfPrices() {
  const { t } = useLanguage();
  const [etfs, setEtfs] = useState<EtfData[]>([
    { symbol: 'VOO', name: 'Vanguard S&P 500', price: 487.23, change: 3.42, changePercent: 0.71 },
    { symbol: 'VTI', name: 'Vanguard Total Stock', price: 267.89, change: 1.87, changePercent: 0.70 },
    { symbol: 'QQQ', name: 'Invesco Nasdaq 100', price: 498.56, change: 5.21, changePercent: 1.06 },
  ]);
  const [lastUpdate, setLastUpdate] = useState<string>('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_KEY = 'demo'; // Replace with actual Finnhub API key
        const symbols = ['VOO', 'VTI', 'QQQ'];
        const names = ['Vanguard S&P 500', 'Vanguard Total Stock', 'Invesco Nasdaq 100'];
        
        const results = await Promise.all(
          symbols.map(async (symbol) => {
            const res = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${API_KEY}`);
            if (!res.ok) throw new Error('API error');
            return res.json();
          })
        );

        const newEtfs = results.map((data, i) => ({
          symbol: symbols[i],
          name: names[i],
          price: data.c || etfs[i].price,
          change: data.d || etfs[i].change,
          changePercent: data.dp || etfs[i].changePercent,
        }));

        setEtfs(newEtfs);
        setLastUpdate(new Date().toLocaleTimeString());
      } catch {
        // Use fallback data
        setLastUpdate(new Date().toLocaleTimeString() + ' (demo)');
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">{t.etfPrices.title}</h2>
          <p className="text-gray-400">{t.etfPrices.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {etfs.map((etf) => (
            <div key={etf.symbol} className="glass rounded-2xl p-6 glow-border hover:shadow-glow-green transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-lg font-bold">{etf.symbol}</div>
                  <div className="text-sm text-gray-400">{etf.name}</div>
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  etf.changePercent >= 0 ? 'bg-brand-green/10' : 'bg-red-500/10'
                }`}>
                  <svg className={`w-5 h-5 ${etf.changePercent >= 0 ? 'text-brand-green' : 'text-red-500 rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>

              <div className="text-3xl font-bold mb-2">${etf.price.toFixed(2)}</div>
              
              <div className="flex items-center space-x-2">
                <span className={`text-sm font-medium ${etf.changePercent >= 0 ? 'text-brand-green' : 'text-red-500'}`}>
                  {etf.changePercent >= 0 ? '+' : ''}{etf.change.toFixed(2)}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  etf.changePercent >= 0 ? 'bg-brand-green/10 text-brand-green' : 'bg-red-500/10 text-red-500'
                }`}>
                  {etf.changePercent >= 0 ? '+' : ''}{etf.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {lastUpdate && (
          <div className="text-center mt-4 text-xs text-gray-500">
            {t.etfPrices.lastUpdate}: {lastUpdate}
          </div>
        )}
      </div>
    </section>
  );
}
