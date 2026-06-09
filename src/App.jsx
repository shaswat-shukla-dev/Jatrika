import ErrorBoundary  from './components/ErrorBoundary.jsx';
import LandingPage    from './components/LandingPage.jsx';
import QuizPage       from './components/QuizPage.jsx';
import LoadingPage    from './components/LoadingPage.jsx';
import ItineraryPage  from './components/ItineraryPage.jsx';
import InsightsPage   from './components/InsightsPage.jsx';
import BadgesPage     from './components/BadgesPage.jsx';
import { useItinerary } from './hooks/useItinerary.js';

export default function App() {
  const {
    page, quizData, itinerary, weather,
    selPlace, insights, insLoading,
    visited, activeDay,
    startJourney, openInsights, toggleVisited,
    setActiveDay, openBadges, backToItinerary, reset, setPage,
  } = useItinerary();

  return (
    <ErrorBoundary>
      <div style={{ height: '100%', overflow: 'hidden' }}>
        {page === 'landing'   && <LandingPage   onStart={() => setPage('quiz')} />}
        {page === 'quiz'      && <QuizPage       onComplete={startJourney} />}
        {page === 'loading'   && <LoadingPage    quizData={quizData} />}
        {page === 'itinerary' && itinerary && (
          <ItineraryPage
            itinerary={itinerary}
            weather={weather}
            quizData={quizData}
            visitedPlaces={visited}
            activeDay={activeDay}
            onSetDay={setActiveDay}
            onToggleVisited={toggleVisited}
            onOpenInsights={openInsights}
            onOpenBadges={openBadges}
          />
        )}
        {page === 'insights' && selPlace && (
          <InsightsPage
            place={selPlace}
            insights={insights}
            loading={insLoading}
            onBack={backToItinerary}
          />
        )}
        {page === 'badges' && (
          <BadgesPage
            itinerary={itinerary}
            visitedPlaces={visited}
            onHome={reset}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}
