/**
 * helpers.js — Shared utility functions for Jatrika
 */

// ── Currency & number formatting ─────────────────────────────────────────────
export const formatRupees = (n) =>
  `₹${Number(n || 0).toLocaleString('en-IN')}`;

export const formatDuration = (mins) => {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

// ── Date & time ───────────────────────────────────────────────────────────────
export const dayAbbr = (offsetFromToday) =>
  ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
    (new Date().getDay() + offsetFromToday) % 7
  ];

export const todayDateString = () =>
  new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

// ── Weather helpers ───────────────────────────────────────────────────────────
export const weatherEmoji = (code) => {
  if (!code && code !== 0) return '☀️';
  if (code <= 1)  return '☀️';
  if (code <= 2)  return '⛅';
  if (code <= 3)  return '☁️';
  if (code <= 48) return '🌫️';
  if (code <= 67) return '🌧️';
  if (code <= 82) return '🌦️';
  return '⛈️';
};

export const weatherDescription = (code) => {
  if (!code && code !== 0) return 'Clear';
  if (code <= 1)  return 'Clear sky';
  if (code <= 2)  return 'Partly cloudy';
  if (code <= 3)  return 'Overcast';
  if (code <= 48) return 'Foggy';
  if (code <= 67) return 'Rainy';
  if (code <= 82) return 'Showers';
  return 'Thunderstorm';
};

export const isRainy = (code) => code >= 51;

/**
 * Returns packing suggestions based on weather code + base packing list.
 */
export const getWeatherPackingSuggestions = (weatherCode, basePack = []) => {
  const extra = [];
  if (isRainy(weatherCode)) {
    extra.push('Foldable umbrella (essential!)');
    extra.push('Waterproof bag / zip-lock for electronics');
  }
  if (weatherCode <= 3) {
    extra.push('Sunglasses & wide-brim hat');
    extra.push('Sunscreen SPF 50+');
  }
  if (weatherCode >= 3 && weatherCode <= 48) {
    extra.push('Light jacket or shawl for foggy mornings');
  }
  // Deduplicate
  return [...new Set([...basePack, ...extra])];
};

// ── Budget helpers ────────────────────────────────────────────────────────────
export const BUDGET_LABELS = {
  budget:  'Budget (₹500–1,500/day)',
  mid:     'Mid-range (₹1,500–4,000/day)',
  premium: 'Premium (₹4,000–8,000/day)',
  luxury:  'Luxury (₹8,000+/day)',
};

export const BUDGET_DAILY_RANGE = {
  budget:  [500,  1500],
  mid:     [1500, 4000],
  premium: [4000, 8000],
  luxury:  [8000, 20000],
};

// ── Category colours ──────────────────────────────────────────────────────────
export const CATEGORY_COLORS = {
  Heritage:   '#C45C26',
  Iconic:     '#2355BE',
  Spiritual:  '#8B1E3F',
  Art:        '#C8962C',
  Literary:   '#4A7C59',
  Food:       '#E8871A',
  Nature:     '#2E6B3E',
  Education:  '#4B6EA8',
  Experience: '#6B3AA6',
  Shopping:   '#888888',
};

export const categoryColor = (cat) => CATEGORY_COLORS[cat] || '#888888';

// ── Badge evaluation ──────────────────────────────────────────────────────────
import { CULTURAL_BADGES } from '../data/places.js';

/**
 * Returns an array of badge IDs that have been earned given a Set of visited place IDs.
 */
export const evaluateBadges = (visitedSet) =>
  CULTURAL_BADGES.filter(b => b.requires.some(id => visitedSet.has(id)));

// ── String helpers ────────────────────────────────────────────────────────────
export const truncate = (str, max = 80) =>
  str && str.length > max ? str.slice(0, max).trimEnd() + '…' : (str || '');

export const slugify = (str) =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// ── Scroll to top ─────────────────────────────────────────────────────────────
export const scrollToTop = (containerRef) => {
  if (containerRef?.current) containerRef.current.scrollTop = 0;
};
