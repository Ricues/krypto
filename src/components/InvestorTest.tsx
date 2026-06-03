'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/context';

interface Question {
  question: string;
  options: string[];
  correct: number;
}

const questionsPL: Question[] = [
  { question: 'Co to jest ETF?', options: ['Konto bankowe', 'Fundusz notowany na giełdzie', 'Lokata terminowa', 'Kredyt hipoteczny'], correct: 1 },
  { question: 'Co oznacza skrót S&P 500?', options: ['500 najdroższych akcji', 'Indeks 500 największych spółek USA', '500 funduszy inwestycyjnych', 'Standard bankowy'], correct: 1 },
  { question: 'Czym jest dywersyfikacja?', options: ['Kupno jednej akcji', 'Rozłożenie inwestycji na wiele aktywów', 'Sprzedaż wszystkiego naraz', 'Rodzaj podatku'], correct: 1 },
  { question: 'Ile wynosi podatek od zysków kapitałowych w Polsce?', options: ['10%', '15%', '19%', '23%'], correct: 2 },
  { question: 'Co to jest procent składany?', options: ['Odsetki od odsetek', 'Stała stopa procentowa', 'Prowizja bankowa', 'Rodzaj kredytu'], correct: 0 },
  { question: 'Co oznacza ticker VWCE?', options: ['ETF na złoto', 'ETF na kryptowaluty', 'ETF na globalny rynek akcji', 'ETF na nieruchomości'], correct: 2 },
  { question: 'Jaki jest zalecany czas inwestowania w ETF-y akcyjne?', options: ['1 miesiąc', '1 rok', 'Minimum 5-10 lat', '30 dni'], correct: 2 },
  { question: 'Co to jest fundusz awaryjny?', options: ['Fundusz na wakacje', 'Oszczędności na 3-6 miesięcy wydatków', 'Konto emerytalne', 'Lokata roczna'], correct: 1 },
  { question: 'Co to jest TER w ETF?', options: ['Całkowity koszt funduszu rocznie', 'Ticker giełdowy', 'Typ transakcji', 'Rodzaj obligacji'], correct: 0 },
  { question: 'Który ETF śledzi Nasdaq 100?', options: ['VOO', 'VWCE', 'QQQ', 'IWDA'], correct: 2 },
  { question: 'Co to jest IKE?', options: ['Indywidualne Konto Emerytalne', 'Instytucja Kontroli Emitentów', 'Indeks Krajowych Emitentów', 'Inflacja Konsumencka Europejska'], correct: 0 },
  { question: 'Czym różni się ETF akumulujący od dystrybuującego?', options: ['Niczym', 'Akumulujący reinwestuje dywidendy', 'Dystrybuujący jest droższy', 'Akumulujący nie ma opłat'], correct: 1 },
  { question: 'Co to jest bear market?', options: ['Rynek rosnący', 'Rynek spadający o ponad 20%', 'Rynek stabilny', 'Rynek kryptowalut'], correct: 1 },
  { question: 'Jaki jest główny indeks giełdy warszawskiej?', options: ['DAX', 'WIG20', 'FTSE', 'Nikkei'], correct: 1 },
  { question: 'Co to jest DCA (Dollar Cost Averaging)?', options: ['Jednorazowa duża inwestycja', 'Regularne inwestowanie stałej kwoty', 'Spekulacja walutowa', 'Handel algorytmiczny'], correct: 1 },
  { question: 'Co oznacza skrót FIRE?', options: ['Szybkie inwestowanie', 'Financial Independence, Retire Early', 'Fundusz inwestycji realnych', 'Federalny indeks rynkowy'], correct: 1 },
  { question: 'Która instytucja nadzoruje rynek finansowy w Polsce?', options: ['NBP', 'KNF', 'GPW', 'ZUS'], correct: 1 },
  { question: 'Co to jest inflacja?', options: ['Wzrost wartości pieniądza', 'Spadek siły nabywczej pieniądza', 'Wzrost oszczędności', 'Rodzaj inwestycji'], correct: 1 },
  { question: 'Co to jest obligacja?', options: ['Udział w spółce', 'Pożyczka udzielona emitentowi', 'Rodzaj ETF', 'Konto oszczędnościowe'], correct: 1 },
  { question: 'Jaka jest różnica między akcją a obligacją?', options: ['Brak różnicy', 'Akcja to udział, obligacja to dług', 'Obligacja jest droższa', 'Akcja nie daje zysków'], correct: 1 },
  { question: 'Co to jest dywidenda?', options: ['Opłata za ETF', 'Część zysku spółki wypłacana akcjonariuszom', 'Podatek giełdowy', 'Rodzaj obligacji'], correct: 1 },
  { question: 'Co oznacza P/E ratio?', options: ['Profit/Expense', 'Price/Earnings', 'Portfolio/ETF', 'Payment/Exchange'], correct: 1 },
  { question: 'Co to jest IKZE?', options: ['Indywidualne Konto Zabezpieczenia Emerytalnego', 'Indeks Kursów Zagranicznych', 'Instytucja Kontroli Zarobków', 'Inwestycja Krajowa Zorientowana Ekonomicznie'], correct: 0 },
  { question: 'Czym jest rebalancing portfela?', options: ['Sprzedaż wszystkich aktywów', 'Przywracanie pierwotnych proporcji portfela', 'Kupno nowych ETF-ów', 'Zamknięcie konta'], correct: 1 },
  { question: 'Co to jest spread?', options: ['Rodzaj ETF', 'Różnica między ceną kupna a sprzedaży', 'Opłata bankowa', 'Dywidenda kwartalna'], correct: 1 },
  { question: 'Ile spółek zawiera indeks VWCE?', options: ['500', '1000', 'Ponad 3000', '100'], correct: 2 },
  { question: 'Co to jest rynek byka (bull market)?', options: ['Rynek spadkowy', 'Rynek wzrostowy', 'Rynek stabilny', 'Rynek obligacji'], correct: 1 },
  { question: 'Jak działa ETF na indeks?', options: ['Aktywnie wybiera spółki', 'Pasywnie odwzorowuje skład indeksu', 'Inwestuje tylko w obligacje', 'Spekuluje na walutach'], correct: 1 },
  { question: 'Co to jest benchmark?', options: ['Punkt odniesienia do porównania wyników', 'Rodzaj konta maklerskiego', 'Opłata transakcyjna', 'Typ zlecenia giełdowego'], correct: 0 },
  { question: 'Jaki jest historyczny średnioroczny zwrot z S&P 500?', options: ['3-4%', '5-6%', '8-10%', '15-20%'], correct: 2 },
];

const questionsEN: Question[] = [
  { question: 'What is an ETF?', options: ['A bank account', 'An exchange-traded fund', 'A term deposit', 'A mortgage'], correct: 1 },
  { question: 'What does S&P 500 stand for?', options: ['500 most expensive stocks', 'Index of 500 largest US companies', '500 investment funds', 'Banking standard'], correct: 1 },
  { question: 'What is diversification?', options: ['Buying one stock', 'Spreading investments across many assets', 'Selling everything at once', 'A type of tax'], correct: 1 },
  { question: 'What is the capital gains tax in Poland?', options: ['10%', '15%', '19%', '23%'], correct: 2 },
  { question: 'What is compound interest?', options: ['Interest on interest', 'Fixed interest rate', 'Bank commission', 'A type of loan'], correct: 0 },
  { question: 'What does ticker VWCE represent?', options: ['Gold ETF', 'Crypto ETF', 'Global stock market ETF', 'Real estate ETF'], correct: 2 },
  { question: 'What is the recommended investment horizon for equity ETFs?', options: ['1 month', '1 year', 'Minimum 5-10 years', '30 days'], correct: 2 },
  { question: 'What is an emergency fund?', options: ['Vacation fund', 'Savings for 3-6 months of expenses', 'Retirement account', 'Annual deposit'], correct: 1 },
  { question: 'What is TER in an ETF?', options: ['Total annual cost of the fund', 'Stock ticker', 'Transaction type', 'Bond type'], correct: 0 },
  { question: 'Which ETF tracks Nasdaq 100?', options: ['VOO', 'VWCE', 'QQQ', 'IWDA'], correct: 2 },
  { question: 'What is IKE in Poland?', options: ['Individual Retirement Account', 'Issuer Control Institution', 'National Issuer Index', 'European Consumer Inflation'], correct: 0 },
  { question: 'How does an accumulating ETF differ from distributing?', options: ['No difference', 'Accumulating reinvests dividends', 'Distributing is more expensive', 'Accumulating has no fees'], correct: 1 },
  { question: 'What is a bear market?', options: ['Rising market', 'Market declining by over 20%', 'Stable market', 'Crypto market'], correct: 1 },
  { question: 'What is the main index of the Warsaw Stock Exchange?', options: ['DAX', 'WIG20', 'FTSE', 'Nikkei'], correct: 1 },
  { question: 'What is DCA (Dollar Cost Averaging)?', options: ['One-time large investment', 'Regularly investing a fixed amount', 'Currency speculation', 'Algorithmic trading'], correct: 1 },
  { question: 'What does FIRE stand for?', options: ['Fast Investing', 'Financial Independence, Retire Early', 'Fund of Real Investments', 'Federal Market Index'], correct: 1 },
  { question: 'Which institution supervises the financial market in Poland?', options: ['NBP', 'KNF', 'GPW', 'ZUS'], correct: 1 },
  { question: 'What is inflation?', options: ['Increase in money value', 'Decrease in purchasing power', 'Increase in savings', 'A type of investment'], correct: 1 },
  { question: 'What is a bond?', options: ['Company share', 'Loan given to an issuer', 'A type of ETF', 'Savings account'], correct: 1 },
  { question: 'What is the difference between a stock and a bond?', options: ['No difference', 'Stock is ownership, bond is debt', 'Bond is more expensive', 'Stock gives no returns'], correct: 1 },
  { question: 'What is a dividend?', options: ['ETF fee', 'Part of company profit paid to shareholders', 'Stock exchange tax', 'A type of bond'], correct: 1 },
  { question: 'What does P/E ratio mean?', options: ['Profit/Expense', 'Price/Earnings', 'Portfolio/ETF', 'Payment/Exchange'], correct: 1 },
  { question: 'What is IKZE in Poland?', options: ['Individual Retirement Security Account', 'Foreign Rate Index', 'Income Control Institution', 'Economically Oriented National Investment'], correct: 0 },
  { question: 'What is portfolio rebalancing?', options: ['Selling all assets', 'Restoring original portfolio proportions', 'Buying new ETFs', 'Closing the account'], correct: 1 },
  { question: 'What is a spread?', options: ['A type of ETF', 'Difference between buy and sell price', 'Bank fee', 'Quarterly dividend'], correct: 1 },
  { question: 'How many companies does VWCE index contain?', options: ['500', '1000', 'Over 3000', '100'], correct: 2 },
  { question: 'What is a bull market?', options: ['Declining market', 'Rising market', 'Stable market', 'Bond market'], correct: 1 },
  { question: 'How does an index ETF work?', options: ['Actively picks stocks', 'Passively replicates index composition', 'Invests only in bonds', 'Speculates on currencies'], correct: 1 },
  { question: 'What is a benchmark?', options: ['Reference point for comparing results', 'Brokerage account type', 'Transaction fee', 'Order type'], correct: 0 },
  { question: 'What is the historical average annual return of S&P 500?', options: ['3-4%', '5-6%', '8-10%', '15-20%'], correct: 2 },
];

interface RankingEntry {
  nick: string;
  score: number;
  level: string;
}

export default function InvestorTest() {
  const { lang, t } = useLanguage();
  const questions = lang === 'pl' ? questionsPL : questionsEN;

  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [nick, setNick] = useState('');
  const [ranking, setRanking] = useState<RankingEntry[]>([
    { nick: 'FinMaster', score: 30, level: t.investorTest.levels.business },
    { nick: 'ETFWarrior', score: 28, level: t.investorTest.levels.business },
    { nick: 'SaverPro', score: 25, level: t.investorTest.levels.classy },
    { nick: 'InvestKing', score: 22, level: t.investorTest.levels.classy },
    { nick: 'MoneyWise', score: 18, level: t.investorTest.levels.aware },
  ]);

  const score = answers.reduce((acc, ans, i) => acc + (ans === questions[i].correct ? 1 : 0), 0);

  const getLevel = (s: number) => {
    if (s >= 28) return t.investorTest.levels.business;
    if (s >= 21) return t.investorTest.levels.classy;
    if (s >= 11) return t.investorTest.levels.aware;
    return t.investorTest.levels.beginner;
  };

  const getBadges = (s: number) => {
    const badges: { icon: string; name: string }[] = [];
    badges.push({ icon: '🥉', name: 'ETF Explorer' });
    if (s >= 20) badges.push({ icon: '🥈', name: 'Mistrz Oszczędzania' });
    if (s >= 28) badges.push({ icon: '🥇', name: 'Inwestor Biznesmen' });
    if (s === 30) badges.push({ icon: '🏆', name: 'Finansowy Ekspert' });
    return badges;
  };

  const handleAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    setSelectedAnswer(null);

    if (currentQ + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentQ(currentQ + 1);
    }
  };

  const handleSaveScore = () => {
    if (!nick.trim()) return;
    const newEntry: RankingEntry = { nick: nick.trim(), score, level: getLevel(score) };
    const newRanking = [...ranking, newEntry].sort((a, b) => b.score - a.score).slice(0, 10);
    setRanking(newRanking);
    setNick('');
  };

  const handleRetake = () => {
    setStarted(false);
    setCurrentQ(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setFinished(false);
  };

  if (!started) {
    return (
      <section id="test" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.investorTest.title}</h2>
          <p className="text-gray-400 text-lg mb-8">{t.investorTest.subtitle}</p>
          <div className="glass rounded-2xl p-8 glow-border max-w-md mx-auto">
            <div className="text-6xl mb-4">📊</div>
            <p className="text-gray-300 mb-2">30 {t.investorTest.question.toLowerCase()}</p>
            <p className="text-sm text-gray-500 mb-6">~5 min</p>
            <button
              onClick={() => setStarted(true)}
              className="w-full px-8 py-4 bg-gradient-brand text-dark-900 font-semibold rounded-xl hover:shadow-glow-green transition-all"
            >
              {t.investorTest.startTest}
            </button>
          </div>

          {/* Ranking */}
          <div className="mt-12 glass rounded-2xl p-8 glow-border">
            <h3 className="text-xl font-bold mb-6">{t.investorTest.ranking}</h3>
            <div className="space-y-3">
              {ranking.map((entry, i) => (
                <div key={i} className="flex items-center justify-between bg-dark-700/50 rounded-xl px-4 py-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg font-bold text-gray-500 w-6">#{i + 1}</span>
                    <span className="font-medium">{entry.nick}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-400">{entry.level}</span>
                    <span className="font-bold text-brand-green">{entry.score}/30</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (finished) {
    const percent = Math.round((score / 30) * 100);
    const badges = getBadges(score);
    const level = getLevel(score);

    return (
      <section id="test" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.investorTest.yourResult}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Score card */}
            <div className="glass rounded-2xl p-8 glow-border text-center">
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8"/>
                  <circle
                    cx="50" cy="50" r="42" fill="none"
                    stroke="url(#scoreGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${percent * 2.64} ${264 - percent * 2.64}`}
                  />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#00C16A"/>
                      <stop offset="100%" stopColor="#00E0B8"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">{score}</span>
                  <span className="text-xs text-gray-400">/30 {t.investorTest.points}</span>
                </div>
              </div>

              <div className="text-2xl font-bold gradient-text mb-2">{percent}%</div>
              <div className="text-lg text-gray-300 mb-4">{t.investorTest.level}: <span className="font-semibold text-white">{level}</span></div>

              {/* Badges */}
              <div className="mt-6">
                <div className="text-sm text-gray-400 mb-3">{t.investorTest.badges}</div>
                <div className="flex flex-wrap justify-center gap-2">
                  {badges.map((badge, i) => (
                    <div key={i} className="px-3 py-2 rounded-full bg-dark-700 border border-brand-green/20 flex items-center space-x-2">
                      <span>{badge.icon}</span>
                      <span className="text-xs font-medium">{badge.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Certificate & actions */}
            <div className="space-y-6">
              {/* Certificate */}
              <div className="glass rounded-2xl p-6 glow-border text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-green/5 to-brand-teal/5"></div>
                <div className="relative">
                  <div className="text-4xl mb-3">🎓</div>
                  <div className="text-sm text-gray-400 uppercase tracking-wider mb-2">{t.investorTest.certificate}</div>
                  <div className="text-xl font-bold mb-1">{level}</div>
                  <div className="text-sm text-gray-400">{score}/30 {t.investorTest.points} ({percent}%)</div>
                  <div className="mt-3 w-16 h-1 bg-gradient-brand rounded mx-auto"></div>
                </div>
              </div>

              {/* Save score */}
              <div className="glass rounded-2xl p-6 glow-border">
                <div className="text-sm text-gray-400 mb-3">{t.investorTest.saveScore}</div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={nick}
                    onChange={(e) => setNick(e.target.value)}
                    placeholder={t.investorTest.enterNick}
                    className="flex-1 px-4 py-3 bg-dark-700 rounded-xl border border-white/5 text-white placeholder-gray-500 focus:outline-none focus:border-brand-green/50"
                  />
                  <button
                    onClick={handleSaveScore}
                    className="px-6 py-3 bg-gradient-brand text-dark-900 font-semibold rounded-xl hover:shadow-glow-green transition-all"
                  >
                    OK
                  </button>
                </div>
              </div>

              {/* Retake */}
              <button
                onClick={handleRetake}
                className="w-full px-6 py-4 glass glow-border text-white font-semibold rounded-xl hover:bg-white/5 transition-all"
              >
                {t.investorTest.retake}
              </button>
            </div>
          </div>

          {/* Ranking */}
          <div className="mt-12 glass rounded-2xl p-8 glow-border">
            <h3 className="text-xl font-bold mb-6 text-center">{t.investorTest.ranking}</h3>
            <div className="space-y-3">
              {ranking.map((entry, i) => (
                <div key={i} className="flex items-center justify-between bg-dark-700/50 rounded-xl px-4 py-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-lg font-bold text-gray-500 w-6">#{i + 1}</span>
                    <span className="font-medium">{entry.nick}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-400">{entry.level}</span>
                    <span className="font-bold text-brand-green">{entry.score}/30</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Quiz in progress
  const progress = ((currentQ + 1) / questions.length) * 100;

  return (
    <section id="test" className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-800/50">
      <div className="max-w-3xl mx-auto">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>{t.investorTest.question} {currentQ + 1} {t.investorTest.of} {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-brand rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="glass rounded-2xl p-8 glow-border">
          <h3 className="text-xl font-semibold mb-6">{questions[currentQ].question}</h3>
          
          <div className="space-y-3 mb-8">
            {questions[currentQ].options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={`w-full text-left px-6 py-4 rounded-xl border transition-all duration-200 ${
                  selectedAnswer === i
                    ? 'border-brand-green bg-brand-green/10 text-white'
                    : 'border-white/5 bg-dark-700/50 text-gray-300 hover:border-white/20 hover:bg-dark-700'
                }`}
              >
                <span className="flex items-center space-x-3">
                  <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    selectedAnswer === i ? 'border-brand-green' : 'border-gray-600'
                  }`}>
                    {selectedAnswer === i && <span className="w-3 h-3 rounded-full bg-brand-green"></span>}
                  </span>
                  <span>{option}</span>
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={selectedAnswer === null}
            className={`w-full px-8 py-4 font-semibold rounded-xl transition-all ${
              selectedAnswer !== null
                ? 'bg-gradient-brand text-dark-900 hover:shadow-glow-green'
                : 'bg-dark-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            {currentQ + 1 >= questions.length ? t.investorTest.finish : t.investorTest.next}
          </button>
        </div>
      </div>
    </section>
  );
}
