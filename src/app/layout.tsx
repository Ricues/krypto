import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'OszczedzajProsto.pl - Oszczędzaj mądrze, inwestuj prosto',
  description: 'Poznaj sprawdzone sposoby oszczędzania i inwestowania krok po kroku. ETF-y, kalkulatory, testy wiedzy i poradniki dla początkujących inwestorów.',
  keywords: 'oszczędzanie, inwestowanie, ETF, VWCE, VOO, konto maklerskie, fundusz awaryjny, procent składany',
  openGraph: {
    title: 'OszczedzajProsto.pl - Oszczędzaj mądrze, inwestuj prosto',
    description: 'Poznaj sprawdzone sposoby oszczędzania i inwestowania krok po kroku.',
    type: 'website',
    locale: 'pl_PL',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl" className="dark">
      <body className="bg-dark-900 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
