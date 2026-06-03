'use client';

import { LanguageProvider } from '@/lib/context';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import EtfPrices from '@/components/EtfPrices';
import HowToStart from '@/components/HowToStart';
import Portfolio from '@/components/Portfolio';
import Calculator from '@/components/Calculator';
import EtfTable from '@/components/EtfTable';
import InvestorTest from '@/components/InvestorTest';
import Security from '@/components/Security';
import CyberTest from '@/components/CyberTest';
import Ebooks from '@/components/Ebooks';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <EtfPrices />
        <HowToStart />
        <Portfolio />
        <Calculator />
        <EtfTable />
        <InvestorTest />
        <Security />
        <CyberTest />
        <Ebooks />
        <Testimonials />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </LanguageProvider>
  );
}
