'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/context';

interface CyberQuestion {
  question: string;
  options: string[];
  correct: number;
}

const cyberQuestionsPL: CyberQuestion[] = [
  { question: 'Co to jest phishing?', options: ['Gra komputerowa', 'Próba wyłudzenia danych przez fałszywą stronę/email', 'Antywirus', 'Protokół sieciowy'], correct: 1 },
  { question: 'Jak powinno wyglądać bezpieczne hasło?', options: ['Imię + rok urodzenia', 'Minimum 12 znaków, duże i małe litery, cyfry, znaki specjalne', '123456', 'Słowo ze słownika'], correct: 1 },
  { question: 'Co to jest 2FA?', options: ['Dwa hasła jednocześnie', 'Weryfikacja dwuetapowa (np. kod SMS + hasło)', 'Dwa firewalle', 'Podwójne szyfrowanie'], correct: 1 },
  { question: 'Czy powinieneś używać tego samego hasła na wielu stronach?', options: ['Tak, łatwiej zapamiętać', 'Nie, każde konto powinno mieć unikalne hasło', 'Tak, jeśli hasło jest silne', 'To nie ma znaczenia'], correct: 1 },
  { question: 'Co zrobić gdy otrzymasz podejrzany email z banku?', options: ['Kliknąć link i zalogować się', 'Zignorować i zgłosić phishing', 'Przesłać znajomym', 'Odpowiedzieć z danymi'], correct: 1 },
  { question: 'Czy publiczne WiFi jest bezpieczne do logowania do banku?', options: ['Tak, zawsze', 'Nie, nigdy nie loguj się do banku na publicznym WiFi', 'Tak, jeśli masz antywirusa', 'Tylko w kawiarniach'], correct: 1 },
  { question: 'Co to jest menedżer haseł?', options: ['Notatnik z hasłami', 'Aplikacja bezpiecznie przechowująca hasła', 'Przeglądarka internetowa', 'Program antywirusowy'], correct: 1 },
  { question: 'Jak sprawdzić czy strona jest bezpieczna?', options: ['Ma ładny design', 'Ma kłódkę HTTPS i poprawny adres URL', 'Jest popularna', 'Ma dużo reklam'], correct: 1 },
  { question: 'Co zrobić po wycieku danych?', options: ['Nic', 'Natychmiast zmienić hasła na wszystkich powiązanych kontach', 'Czekać', 'Usunąć email'], correct: 1 },
  { question: 'Czy bank może prosić o podanie pełnego hasła przez telefon?', options: ['Tak, to normalne', 'Nie, to zawsze oszustwo', 'Tylko w godzinach pracy', 'Tak, po weryfikacji'], correct: 1 },
];

const cyberQuestionsEN: CyberQuestion[] = [
  { question: 'What is phishing?', options: ['A computer game', 'An attempt to steal data through a fake site/email', 'An antivirus', 'A network protocol'], correct: 1 },
  { question: 'What should a secure password look like?', options: ['Name + birth year', 'Minimum 12 characters, upper and lower case, numbers, special chars', '123456', 'A dictionary word'], correct: 1 },
  { question: 'What is 2FA?', options: ['Two passwords at once', 'Two-factor authentication (e.g., SMS code + password)', 'Two firewalls', 'Double encryption'], correct: 1 },
  { question: 'Should you use the same password on multiple sites?', options: ['Yes, easier to remember', 'No, each account should have a unique password', 'Yes, if the password is strong', 'It doesn\'t matter'], correct: 1 },
  { question: 'What to do when you receive a suspicious bank email?', options: ['Click the link and log in', 'Ignore it and report phishing', 'Forward to friends', 'Reply with your data'], correct: 1 },
  { question: 'Is public WiFi safe for banking?', options: ['Yes, always', 'No, never log into bank on public WiFi', 'Yes, if you have antivirus', 'Only in cafes'], correct: 1 },
  { question: 'What is a password manager?', options: ['A notebook with passwords', 'An app that securely stores passwords', 'A web browser', 'An antivirus program'], correct: 1 },
  { question: 'How to check if a website is secure?', options: ['Nice design', 'Has HTTPS padlock and correct URL', 'Is popular', 'Has many ads'], correct: 1 },
  { question: 'What to do after a data breach?', options: ['Nothing', 'Immediately change passwords on all related accounts', 'Wait', 'Delete email'], correct: 1 },
  { question: 'Can a bank ask for your full password over the phone?', options: ['Yes, that\'s normal', 'No, that\'s always a scam', 'Only during business hours', 'Yes, after verification'], correct: 1 },
];

export default function CyberTest() {
  const { lang, t } = useLanguage();
  const questions = lang === 'pl' ? cyberQuestionsPL : cyberQuestionsEN;

  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const score = answers.reduce((acc, ans, i) => acc + (ans === questions[i].correct ? 1 : 0), 0);

  const getLevel = (s: number) => {
    if (s >= 8) return t.cyberTest.levels.expert;
    if (s >= 4) return t.cyberTest.levels.aware;
    return t.cyberTest.levels.poor;
  };

  const getLevelColor = (s: number) => {
    if (s >= 8) return 'text-brand-green';
    if (s >= 4) return 'text-yellow-400';
    return 'text-red-400';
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

  const handleRetake = () => {
    setStarted(false);
    setCurrentQ(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setFinished(false);
  };

  if (!started) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.cyberTest.title}</h2>
          <p className="text-gray-400 text-lg mb-8">{t.cyberTest.subtitle}</p>
          <div className="glass rounded-2xl p-8 glow-border max-w-md mx-auto">
            <div className="text-6xl mb-4">🔒</div>
            <p className="text-gray-300 mb-2">10 pytań</p>
            <p className="text-sm text-gray-500 mb-6">~2 min</p>
            <button
              onClick={() => setStarted(true)}
              className="w-full px-8 py-4 bg-gradient-brand text-dark-900 font-semibold rounded-xl hover:shadow-glow-green transition-all"
            >
              {t.cyberTest.startTest}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (finished) {
    const percent = Math.round((score / 10) * 100);

    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">{t.cyberTest.title}</h2>
          
          <div className="glass rounded-2xl p-8 glow-border">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8"/>
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke={score >= 8 ? '#00C16A' : score >= 4 ? '#FBBF24' : '#EF4444'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${percent * 2.64} ${264 - percent * 2.64}`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold">{score}</span>
                <span className="text-xs text-gray-400">/10</span>
              </div>
            </div>

            <div className={`text-2xl font-bold mb-2 ${getLevelColor(score)}`}>{getLevel(score)}</div>
            <div className="text-gray-400 mb-6">{percent}% poprawnych odpowiedzi</div>

            <div className="space-y-3 text-left max-w-md mx-auto mb-6">
              {score < 8 && (
                <div className="bg-dark-700/50 rounded-xl p-4 text-sm text-gray-300">
                  💡 {lang === 'pl' 
                    ? 'Zalecamy włączenie 2FA na wszystkich kontach i korzystanie z menedżera haseł.'
                    : 'We recommend enabling 2FA on all accounts and using a password manager.'
                  }
                </div>
              )}
              {score >= 8 && (
                <div className="bg-brand-green/10 rounded-xl p-4 text-sm text-brand-green">
                  ✅ {lang === 'pl' 
                    ? 'Świetnie! Twoje nawyki bezpieczeństwa są na wysokim poziomie.'
                    : 'Great! Your security habits are at a high level.'
                  }
                </div>
              )}
            </div>

            <button
              onClick={handleRetake}
              className="px-8 py-3 glass glow-border text-white font-semibold rounded-xl hover:bg-white/5 transition-all"
            >
              🔄 {lang === 'pl' ? 'Rozwiąż ponownie' : 'Retake'}
            </button>
          </div>
        </div>
      </section>
    );
  }

  const progress = ((currentQ + 1) / questions.length) * 100;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Pytanie {currentQ + 1} z {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-brand rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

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
            {currentQ + 1 >= questions.length ? (lang === 'pl' ? 'Zakończ test' : 'Finish test') : (lang === 'pl' ? 'Następne' : 'Next')}
          </button>
        </div>
      </div>
    </section>
  );
}
