# Contributing to Jatrika 🛕

Thank you for your interest in contributing to **Jatrika — AI-Powered Bengal Heritage Travel Guide**!

## 🚀 Quick Start

```bash
git clone https://github.com/your-username/jatrika.git
cd jatrika
npm install
cp .env.example .env
npm run dev
```

## 📁 Project Structure

| Path | Purpose |
|------|---------|
| `src/App.jsx` | Root component + page routing |
| `src/hooks/useItinerary.js` | Central state management hook |
| `src/components/` | All page & UI components |
| `src/data/places.js` | Kolkata landmark data + badges |
| `src/utils/api.js` | Claude AI, Weather, Maps API calls |
| `src/utils/helpers.js` | Shared utilities & formatters |
| `src/utils/miroUtils.js` | Miro board integration helpers |

## 🏛️ Adding New Kolkata Places

Edit `src/data/places.js` and add an entry to `KOLKATA_PLACES`:

```js
{
  id: 'your_id',           // unique snake_case ID
  name: 'Place Name',      // display name
  emoji: '🏛️',            // representative emoji
  area: 'Area Name',       // neighbourhood in Kolkata
  category: 'Heritage',    // Heritage|Iconic|Spiritual|Art|Literary|Food|Nature|Education|Experience|Shopping
  lat: 22.5726,            // GPS latitude
  lng: 88.3639,            // GPS longitude
  durationMins: 90,        // recommended visit duration
  entryFee: 0,             // 0 for free
  openTime: '09:00',
  closeTime: '17:00',
  rating: 4.5,             // out of 5
  budgetLevel: 0,          // 0=free, 1=budget, 2=mid, 3=premium
  tags: ['Heritage', 'Photography'],
  description: 'Short description (1-2 sentences)',
  img: 'https://...',      // Wikimedia Commons preferred (public domain)
  googleMapsUrl: 'https://maps.google.com/?q=...',
}
```

## 🏆 Adding New Badges

Edit `CULTURAL_BADGES` in `src/data/places.js`:

```js
{
  id: 'badge_id',
  name: 'Badge Name',
  desc: 'Short description of how to earn it',
  emoji: '🎨',
  color: '#C8962C',        // badge background colour
  requires: ['place_id1', 'place_id2'], // earn badge when ANY of these are visited
}
```

## 🎨 Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| Saffron | `#E8871A` | Primary CTA |
| Gold | `#C8962C` | Headings, decorations |
| Dark Navy | `#1A1130` | Backgrounds |
| Terracotta | `#C45C26` | Heritage accent |
| Sage | `#4A7C59` | Nature, success |
| Ivory | `#FFF8ED` | Light backgrounds |

## 🧪 Testing Checklist

Before submitting a PR, verify:
- [ ] `npm run build` completes without errors
- [ ] Quiz flow works end-to-end (all 5 steps)
- [ ] AI itinerary generates (or falls back gracefully)
- [ ] Weather widget shows data
- [ ] OpenStreetMap embed loads
- [ ] Cultural insights modal works
- [ ] All 8 badges can be earned
- [ ] Miro board link opens correctly
- [ ] No console errors in production build
- [ ] Mobile layout looks good at 375px width

## 📝 Commit Convention

```
feat: add new heritage place (Marble Palace)
fix: weather fallback when API is down
style: improve badge grid spacing on mobile
docs: add Miro integration guide to README
```

## 🌐 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_GOOGLE_MAPS_API_KEY` | Optional | Enables Google Maps embed & Places photos |
| `VITE_MIRO_CLIENT_ID` | Optional | Enables programmatic Miro board creation |

The app works **fully without any API keys** using OpenStreetMap + Open-Meteo.

---

*Questions? Open an issue or reach out — আপনাকে স্বাগতম!*
