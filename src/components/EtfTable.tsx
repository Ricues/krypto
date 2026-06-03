'use client';

import { useLanguage } from '@/lib/context';

const etfData = {
  pl: [
    { ticker: 'VOO', desc: 'Śledzenie indeksu S&P 500 — 500 największych spółek USA', risk: 'Średnie', region: 'USA', pros: 'Niskie opłaty, wysoka płynność, dywersyfikacja', forWhom: 'Początkujący i zaawansowani inwestorzy' },
    { ticker: 'VTI', desc: 'Cały rynek akcji USA — ponad 4000 spółek', risk: 'Średnie', region: 'USA', pros: 'Maksymalna dywersyfikacja w USA', forWhom: 'Osoby chcące ekspozycji na cały rynek USA' },
    { ticker: 'QQQ', desc: 'Indeks Nasdaq 100 — największe spółki technologiczne', risk: 'Wyższe', region: 'USA / Tech', pros: 'Wysoki potencjał wzrostu, liderzy technologii', forWhom: 'Inwestorzy akceptujący większe ryzyko' },
    { ticker: 'VWCE', desc: 'Globalny rynek akcji — ponad 3000 spółek z całego świata', risk: 'Średnie', region: 'Globalny', pros: 'Jedna pozycja = cały świat, akumulujący', forWhom: 'Każdy inwestor długoterminowy' },
    { ticker: 'IWDA', desc: 'Rynki rozwinięte — ponad 1500 spółek z 23 krajów', risk: 'Średnie', region: 'Rozwinięte', pros: 'Stabilność rynków rozwiniętych', forWhom: 'Konserwatywni inwestorzy' },
    { ticker: 'CSPX', desc: 'S&P 500 od iShares — akumulujący wariant w EUR', risk: 'Średnie', region: 'USA', pros: 'Dostępny w EUR, akumulujący, niski TER', forWhom: 'Inwestorzy europejscy preferujący EUR' },
  ],
  en: [
    { ticker: 'VOO', desc: 'Tracks S&P 500 index — 500 largest US companies', risk: 'Medium', region: 'USA', pros: 'Low fees, high liquidity, diversification', forWhom: 'Beginner and advanced investors' },
    { ticker: 'VTI', desc: 'Total US stock market — over 4000 companies', risk: 'Medium', region: 'USA', pros: 'Maximum US diversification', forWhom: 'Those wanting full US market exposure' },
    { ticker: 'QQQ', desc: 'Nasdaq 100 index — largest tech companies', risk: 'Higher', region: 'USA / Tech', pros: 'High growth potential, tech leaders', forWhom: 'Investors accepting higher risk' },
    { ticker: 'VWCE', desc: 'Global stock market — over 3000 companies worldwide', risk: 'Medium', region: 'Global', pros: 'One position = entire world, accumulating', forWhom: 'Every long-term investor' },
    { ticker: 'IWDA', desc: 'Developed markets — over 1500 companies from 23 countries', risk: 'Medium', region: 'Developed', pros: 'Stability of developed markets', forWhom: 'Conservative investors' },
    { ticker: 'CSPX', desc: 'S&P 500 by iShares — accumulating EUR variant', risk: 'Medium', region: 'USA', pros: 'Available in EUR, accumulating, low TER', forWhom: 'European investors preferring EUR' },
  ],
};

export default function EtfTable() {
  const { lang, t } = useLanguage();
  const data = etfData[lang];

  const riskColor = (risk: string) => {
    if (risk.includes('Wyższe') || risk.includes('Higher')) return 'text-orange-400 bg-orange-400/10';
    return 'text-yellow-400 bg-yellow-400/10';
  };

  return (
    <section id="etfs" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.etfTable.title}</h2>
          <p className="text-gray-400 text-lg">{t.etfTable.subtitle}</p>
        </div>

        {/* Mobile cards / Desktop table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-400">{t.etfTable.ticker}</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-400">{t.etfTable.description}</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-400">{t.etfTable.risk}</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-400">{t.etfTable.region}</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-400">{t.etfTable.pros}</th>
                <th className="text-left py-4 px-4 text-sm font-medium text-gray-400">{t.etfTable.forWhom}</th>
              </tr>
            </thead>
            <tbody>
              {data.map((etf, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-4">
                    <span className="font-bold text-brand-green text-lg">{etf.ticker}</span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-300 max-w-xs">{etf.desc}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${riskColor(etf.risk)}`}>
                      {etf.risk}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-300">{etf.region}</td>
                  <td className="py-4 px-4 text-sm text-gray-300 max-w-xs">{etf.pros}</td>
                  <td className="py-4 px-4 text-sm text-gray-400 max-w-xs">{etf.forWhom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="lg:hidden grid gap-4">
          {data.map((etf, i) => (
            <div key={i} className="glass rounded-2xl p-6 glow-border">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xl font-bold text-brand-green">{etf.ticker}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${riskColor(etf.risk)}`}>
                  {etf.risk}
                </span>
              </div>
              <p className="text-sm text-gray-300 mb-3">{etf.desc}</p>
              <div className="space-y-2 text-xs">
                <div><span className="text-gray-500">{t.etfTable.region}:</span> <span className="text-gray-300">{etf.region}</span></div>
                <div><span className="text-gray-500">{t.etfTable.pros}:</span> <span className="text-gray-300">{etf.pros}</span></div>
                <div><span className="text-gray-500">{t.etfTable.forWhom}:</span> <span className="text-gray-300">{etf.forWhom}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
