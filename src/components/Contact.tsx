'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/context';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending
    setSent(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.contact.title}</h2>
          <p className="text-gray-400 text-lg">{t.contact.subtitle}</p>
        </div>

        <div className="glass rounded-2xl p-8 glow-border">
          {sent ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✅</div>
              <div className="text-xl font-semibold text-brand-green">{t.contact.sent}</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{t.contact.name}</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-700 rounded-xl border border-white/5 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors"
                  placeholder={t.contact.name}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{t.contact.email}</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-700 rounded-xl border border-white/5 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">{t.contact.message}</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-dark-700 rounded-xl border border-white/5 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors resize-none"
                  placeholder={t.contact.message}
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-brand text-dark-900 font-semibold rounded-xl hover:shadow-glow-green transition-all duration-300"
              >
                {t.contact.send}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
