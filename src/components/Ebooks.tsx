'use client';

import { useLanguage } from '@/lib/context';

const ebookColors = [
  'from-brand-green to-brand-teal',
  'from-blue-500 to-indigo-600',
  'from-purple-500 to-pink-500',
];

const ebookIcons = ['📗', '📘', '📕'];

export default function Ebooks() {
  const { t } = useLanguage();

  return (
    <section id="ebooks" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.ebooks.title}</h2>
          <p className="text-gray-400 text-lg">{t.ebooks.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.ebooks.items.map((ebook, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden glow-border hover:shadow-glow-green transition-all duration-300 group flex flex-col">
              {/* Cover */}
              <div className={`relative h-48 bg-gradient-to-br ${ebookColors[i]} flex items-center justify-center`}>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative text-center">
                  <div className="text-5xl mb-2">{ebookIcons[i]}</div>
                  <div className="text-white font-bold text-lg px-4">{ebook.title}</div>
                </div>
                {/* Price tag */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-sm font-bold text-white">{ebook.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{ebook.desc}</p>

                {/* Benefits */}
                <div className="space-y-2 mb-6 flex-1">
                  {ebook.benefits.map((benefit, j) => (
                    <div key={j} className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-brand-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-gray-400">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button className="w-full px-6 py-3 bg-gradient-brand text-dark-900 font-semibold rounded-xl hover:shadow-glow-green transition-all duration-300 group-hover:scale-[1.02]">
                  {t.ebooks.buyNow} — {ebook.price}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
