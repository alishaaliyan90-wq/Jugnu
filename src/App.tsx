import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { SkyBackdrop } from './components/SkyBackdrop';
import { NavBackContext } from './components/TopNav';
import { AbcPage } from './pages/AbcPage';
import { AlifBayPage } from './pages/AlifBayPage';
import { AnimalsPage } from './pages/AnimalsPage';
import { BodyPartsPage } from './pages/BodyPartsPage';
import { ColoringPage } from './pages/ColoringPage';
import { ColorsPage } from './pages/ColorsPage';
import { DaysMonthsPage } from './pages/DaysMonthsPage';
import { FindColorGamePage } from './pages/FindColorGamePage';
import { FruitsVeggiesPage } from './pages/FruitsVeggiesPage';
import { HomePage } from './pages/HomePage';
import { NumbersPage } from './pages/NumbersPage';
import { OppositesPage } from './pages/OppositesPage';
import { QuizPage } from './pages/QuizPage';
import { RhymesPage } from './pages/RhymesPage';
import { SeasonsPage } from './pages/SeasonsPage';
import { ShapesPage } from './pages/ShapesPage';
import { TracingPage } from './pages/TracingPage';
import { PageId, TracingMode } from './types';
import {
  getIsMuted,
  initSpeech,
  playTapChime,
  setIsMuted,
  stopSpeaking,
  warmUpSpeechOnGesture,
} from './utils/speech';

export default function App() {
  const [page, setPage] = useState<PageId>('home');
  const [history, setHistory] = useState<PageId[]>([]);
  const [tracingMode, setTracingMode] = useState<TracingMode>('abc');
  const [muted, setMuted] = useState<boolean>(() => getIsMuted());

  // Preload best soft female teacher voice as soon as the website opens
  useEffect(() => {
    initSpeech();
    const onFirstGesture = () => {
      warmUpSpeechOnGesture();
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('touchstart', onFirstGesture, true);
    };
    window.addEventListener('pointerdown', onFirstGesture, { passive: true, capture: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true, capture: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('touchstart', onFirstGesture, true);
    };
  }, []);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setIsMuted(next);
    if (!next) {
      warmUpSpeechOnGesture();
      playTapChime();
    }
  };

  const handleNavigate = (nextPage: PageId) => {
    if (nextPage === page) return;
    setHistory((prev) => [...prev.slice(-12), page]);
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenTracing = (mode: TracingMode) => {
    setTracingMode(mode);
    if (page !== 'tracing') {
      setHistory((prev) => [...prev.slice(-12), page]);
    }
    setPage('tracing');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const goBack = () => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setPage('home');
        return [];
      }
      const next = prev[prev.length - 1];
      setPage(next);
      return prev.slice(0, -1);
    });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const goHome = () => {
    if (page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    stopSpeaking();
    setHistory([]);
    setPage('home');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <NavBackContext.Provider value={goBack}>
      <div className="relative min-h-screen w-full overflow-x-hidden pb-20">
        <SkyBackdrop />

        {page === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenTracing={handleOpenTracing}
            muted={muted}
            onToggleMute={handleToggleMute}
          />
        )}
        {page === 'abc' && <AbcPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />}
        {page === 'numbers' && (
          <NumbersPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'colors' && (
          <ColorsPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'animals' && (
          <AnimalsPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'alifbay' && (
          <AlifBayPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'quiz' && <QuizPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />}
        {page === 'tracing' && (
          <TracingPage
            initialMode={tracingMode}
            onHome={goHome}
            muted={muted}
            onToggleMute={handleToggleMute}
          />
        )}
        {page === 'coloring' && (
          <ColoringPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'rhymes' && (
          <RhymesPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'shapes' && (
          <ShapesPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'fruitsveggies' && (
          <FruitsVeggiesPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'bodyparts' && (
          <BodyPartsPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'opposites' && (
          <OppositesPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'daysmonths' && (
          <DaysMonthsPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'seasons' && (
          <SeasonsPage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}
        {page === 'findcolor' && (
          <FindColorGamePage onHome={goHome} muted={muted} onToggleMute={handleToggleMute} />
        )}

        <BottomNav activePage={page} onNavigate={handleNavigate} onHome={goHome} />
      </div>
    </NavBackContext.Provider>
  );
}
