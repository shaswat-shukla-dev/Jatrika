/**
 * useItinerary — Custom hook that manages the full Jatrika app state and
 * orchestrates API calls for itinerary generation, weather, and insights.
 */
import { useState, useCallback } from 'react';
import { generateItinerary, fetchWeather, fetchCulturalInsights } from '../utils/api.js';

const INITIAL_STATE = {
  page:        'landing',   // 'landing' | 'quiz' | 'loading' | 'itinerary' | 'insights' | 'badges'
  quizData:    {},
  itinerary:   null,
  weather:     null,
  selPlace:    null,
  insights:    null,
  insLoading:  false,
  visited:     new Set(),
  activeDay:   0,
  error:       null,
};

export function useItinerary() {
  const [state, setState] = useState(INITIAL_STATE);

  const set = useCallback((partial) =>
    setState(prev => ({ ...prev, ...partial })), []);

  /** Called when the user completes the quiz. Fires AI + weather in parallel. */
  const startJourney = useCallback(async (quizData) => {
    set({ quizData, page: 'loading', error: null });
    try {
      const [itinerary, weather] = await Promise.all([
        generateItinerary(quizData),
        fetchWeather(),
      ]);
      set({ itinerary, weather, page: 'itinerary', activeDay: 0 });
    } catch (err) {
      console.error('[useItinerary] startJourney error:', err);
      set({ error: err.message, page: 'itinerary' });
    }
  }, [set]);

  /** Open cultural insights for a place (lazy-loads AI data). */
  const openInsights = useCallback(async (place) => {
    set({ selPlace: place, insights: null, insLoading: true, page: 'insights' });
    try {
      const insights = await fetchCulturalInsights(place.name);
      set({ insights, insLoading: false });
    } catch (err) {
      console.error('[useItinerary] openInsights error:', err);
      set({ insLoading: false });
    }
  }, [set]);

  /** Toggle visited state for a place. */
  const toggleVisited = useCallback((placeId) => {
    setState(prev => {
      const next = new Set(prev.visited);
      next.has(placeId) ? next.delete(placeId) : next.add(placeId);
      return { ...prev, visited: next };
    });
  }, []);

  /** Change active day tab. */
  const setActiveDay = useCallback((idx) => set({ activeDay: idx }), [set]);

  /** Navigate to badges page. */
  const openBadges = useCallback(() => set({ page: 'badges' }), [set]);

  /** Navigate back to itinerary. */
  const backToItinerary = useCallback(() => set({ page: 'itinerary' }), [set]);

  /** Reset everything and go home. */
  const reset = useCallback(() => setState(INITIAL_STATE), []);

  // Derived
  const allPlaceIds   = state.itinerary?.days.flatMap(d => d.ids || []) || [];
  const journeyProgress = allPlaceIds.length > 0
    ? Math.round((state.visited.size / allPlaceIds.length) * 100) : 0;
  const canClaimBadges = state.visited.size >= Math.ceil(allPlaceIds.length * 0.5);

  return {
    ...state,
    // Actions
    startJourney,
    openInsights,
    toggleVisited,
    setActiveDay,
    openBadges,
    backToItinerary,
    reset,
    setPage: (page) => set({ page }),
    // Derived values
    allPlaceIds,
    journeyProgress,
    canClaimBadges,
  };
}
