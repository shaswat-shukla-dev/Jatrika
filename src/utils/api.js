/**
 * src/utils/api.js
 *
 * All AI calls go through the secure Netlify serverless proxy at
 * /.netlify/functions/groq  — the Groq API key NEVER reaches the browser.
 */

// ─── Internal helper: call the server-side Groq proxy ────────────────────────
async function callGroq(systemPrompt, userPrompt, max_tokens = 1000) {
  const response = await fetch('/.netlify/functions/groq', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      max_tokens,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || `Proxy error ${response.status}`);
  }

  const { text, error } = await response.json();
  if (error) throw new Error(error);
  return text;
}

// ─── Internal helper: safely parse JSON from LLM output ──────────────────────
function parseJSON(raw) {
  let text = raw.trim();
  // Strip markdown fences if the model wraps the output
  if (text.includes('```')) text = text.replace(/```json\n?|```\n?/g, '').trim();
  return JSON.parse(text);
}

// ─── Itinerary generation ─────────────────────────────────────────────────────
export async function generateItinerary(quizData) {
  const durationDays = { '1': 1, '2': 3, '3': 5, '4': 7 };
  const days = durationDays[quizData.duration] || 2;

  const system = 'You are a knowledgeable Bengal heritage travel expert. Always respond with valid JSON only — no markdown, no extra text.';

  const user = `Create a ${days}-day Kolkata heritage itinerary.
Traveler: ${quizData.name || 'explorer'} from ${quizData.from || 'India'}
Budget: ${quizData.budget || 'mid'} | Company: ${quizData.company || 'solo'}
Interests: ${(quizData.interests || []).join(', ')}

Available place IDs: vm,hb,dk,im,ku,cs,kg,bm,ps,jt,tr,rs,sc,mh,nm

RESPOND ONLY with valid JSON (no markdown, no extra text):
{
  "greeting": "warm 1-sentence personalized Bengali-flavored welcome",
  "days": [
    {
      "day": 1,
      "theme": "theme title",
      "ids": ["vm","hb","dk"],
      "meals": {
        "b": "Bengali breakfast suggestion with restaurant name",
        "l": "Bengali lunch suggestion with dish name",
        "d": "Bengali dinner suggestion with dish name"
      },
      "tip": "insider tip for the day",
      "cost": 1800
    }
  ],
  "total": 5000,
  "pack": ["Light cotton clothes","Sunscreen SPF50","Comfortable walking shoes","Small umbrella","Cash for entry fees"],
  "words": [
    {"b": "Nomoshkar", "m": "Hello / Greetings"},
    {"b": "Dhonnobad", "m": "Thank you"},
    {"b": "Kemon acho?", "m": "How are you?"}
  ]
}`;

  try {
    const text = await callGroq(system, user, 1200);
    return parseJSON(text);
  } catch (err) {
    console.error('Itinerary generation failed:', err);
    return getFallbackItinerary(quizData);
  }
}

// ─── Cultural insights ────────────────────────────────────────────────────────
export async function fetchCulturalInsights(placeName) {
  const system = 'You are a Bengali cultural historian. Always respond with valid JSON only — no markdown, no extra text.';

  const user = `Provide rich cultural & historical insights about "${placeName}" in Kolkata, Bengal.
RESPOND ONLY with valid JSON (no markdown):
{
  "era": "historical period when established",
  "fact": "one surprising, lesser-known fact",
  "story": "2-3 sentence fascinating cultural story or legend",
  "why": "why this place matters deeply to Bengal's identity",
  "tip": "insider local tip that tourists rarely know",
  "photo": "best specific photo spot description",
  "food": "Bengali dish recommendation from a nearby eatery",
  "famous": "notable historical figure or cultural connection"
}`;

  try {
    const text = await callGroq(system, user, 1000);
    return parseJSON(text);
  } catch (err) {
    console.error('Cultural insights failed:', err);
    return getFallbackInsights(placeName);
  }
}

// ─── Open-Meteo API (free weather — no API key needed) ───────────────────────
export async function fetchWeather() {
  try {
    const url = [
      'https://api.open-meteo.com/v1/forecast',
      '?latitude=22.5726&longitude=88.3639',
      '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature',
      '&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code',
      '&timezone=Asia%2FKolkata&forecast_days=5',
    ].join('');
    const res = await fetch(url);
    return res.json();
  } catch (err) {
    console.error('Weather fetch failed:', err);
    return null;
  }
}

// ─── Google Maps Directions URL (for linking out) ────────────────────────────
export function buildGoogleMapsDirectionsUrl(places) {
  const waypoints = places.map(p => `${p.lat},${p.lng}`).join('/');
  return `https://www.google.com/maps/dir/${waypoints}`;
}

// ─── OpenStreetMap embed URL (free, no API key) ──────────────────────────────
export function buildOSMEmbedUrl(centerLat, centerLng, zoom = 13) {
  const delta = 0.055;
  const bbox = `${centerLng - delta},${centerLat - 0.04},${centerLng + delta},${centerLat + 0.04}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`;
}

// ─── Fallbacks ────────────────────────────────────────────────────────────────
function getFallbackItinerary(q) {
  return {
    greeting: `Welcome to Kolkata, ${q.name || 'dear explorer'}! আপনাকে স্বাগতম — Bengal's soul awaits you.`,
    days: [
      {
        day: 1, theme: 'Colonial Grandeur & Iconic Kolkata',
        ids: ['vm', 'hb', 'im', 'ps'],
        meals: {
          b: 'Kochuri & Alur Torkari at a local para stall near College Street',
          l: 'Luchi & Kosha Mangsho at Sree Annapurna Restaurant',
          d: 'Fish Curry & Mishti Doi at Bhojohori Manna, Park Street',
        },
        tip: 'Start Victoria Memorial before 10am for magical morning light and fewer tourists',
        cost: 2200,
      },
      {
        day: 2, theme: 'Spiritual North & Literary Bengal',
        ids: ['dk', 'bm', 'cs', 'ku'],
        meals: {
          b: 'Radhaballabi & Dal at Hindustan Hotel, College Street',
          l: 'Mughlai Paratha at a College Street canteen',
          d: 'Mutton Biryani & Rezala at Arsalan Restaurant',
        },
        tip: 'Visit Dakshineswar at sunrise and watch the Hooghly River glow gold',
        cost: 1800,
      },
    ],
    total: 4000,
    pack: ['Light cotton clothes', 'Sunscreen SPF50', 'Comfortable walking shoes', 'Small umbrella', 'Cash for entry fees'],
    words: [
      { b: 'Nomoshkar', m: 'Hello / Greetings' },
      { b: 'Dhonnobad', m: 'Thank you' },
      { b: 'Kemon acho?', m: 'How are you?' },
    ],
  };
}

function getFallbackInsights(name) {
  return {
    era: 'Colonial Bengal (18th–20th century)',
    fact: `${name} has witnessed over 200 years of Bengal's remarkable transformation`,
    story: `Every stone here whispers tales of luminaries — poets, freedom fighters, and saints who shaped Bengal's soul. The walls carry echoes of adda sessions that once changed the course of Indian thought and culture forever.`,
    why: "A cornerstone of Bengal's cultural identity, bridging ancient traditions with the modern spirit of a great city",
    tip: 'Visit on Tuesday–Thursday mornings for a quieter, more intimate experience away from weekend crowds',
    photo: 'The main entrance at golden hour (6–7am or 5–6pm) offers the most iconic photograph',
    food: 'Try fresh kochuri with alur dom from the street stalls just outside the main gate',
    famous: 'Rabindranath Tagore, Swami Vivekananda, and Netaji Subhas Chandra Bose all share deep connections to this landmark',
  };
}

// ─── Weather helpers ─────────────────────────────────────────────────────────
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

export const dayAbbr = (offsetFromToday) =>
  ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
    (new Date().getDay() + offsetFromToday) % 7
  ];
