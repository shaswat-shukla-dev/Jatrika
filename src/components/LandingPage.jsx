import { useState, useEffect } from 'react';
import KolkataSkyline from './KolkataSkyline.jsx';

const FACTS = [
  "Kolkata: City of Joy — home to 3 Nobel Laureates & Asia's oldest tram network",
  "Bengal gave India its first Nobel Prize, first film studio & first printing press",
  "Kolkata's adda culture — where ideas over chai changed the course of history",
  "The only city where hand-pulled rickshaws still roam the heritage streets",
  "Durga Puja here is the world's largest open-air art festival — listed by UNESCO",
];

const FEATURES = [
  '🤖 AI Itinerary', '🌤️ Live Weather', '🗺️ Route Map',
  '🏆 Culture Badges', '🤝 Miro Planning', '📖 Deep Insights',
];

export default function LandingPage({ onStart }) {
  const [factIdx, setFactIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setFactIdx(i => (i + 1) % FACTS.length), 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ background: '#1A1130', minHeight: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Nav */}
      <nav style={{ padding: '15px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(200,150,44,.18)' }}>
        <div style={{ fontFamily: "'Playfair Display', serif", color: '#C8962C', fontSize: '22px', fontWeight: '900', letterSpacing: '1px' }}>
          জাত্রিকা{' '}
          <span style={{ fontSize: '13px', color: 'rgba(232,135,26,.8)', fontFamily: "'Hind Siliguri', sans-serif", fontWeight: '400', letterSpacing: '3px' }}>
            JATRIKA
          </span>
        </div>
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,.3)', letterSpacing: '2px', textTransform: 'uppercase' }}>
          AI Heritage Guide · Tradition Hacks 2026
        </span>
      </nav>

      {/* Hero */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '20px 16px', position: 'relative' }}>
        {/* Skyline */}
        <div className="animate-fade-up" style={{ width: '100%', maxWidth: '780px', marginBottom: '-12px', zIndex: 1 }}>
          <KolkataSkyline />
        </div>

        {/* Content card */}
        <div
          className="animate-fade-up alpona-bg"
          style={{
            textAlign: 'center', width: '100%', maxWidth: '600px',
            position: 'relative', zIndex: 2, animationDelay: '.2s',
            background: 'rgba(26,17,48,.88)', borderRadius: '20px',
            padding: '30px 26px', border: '1px solid rgba(200,150,44,.22)',
          }}
        >
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(30px,6vw,56px)', fontWeight: '900', color: '#FFF8ED', lineHeight: 1.08, marginBottom: '12px' }}>
            Discover Bengal's{' '}
            <em style={{ color: '#E8871A' }}>Soul</em>
          </h1>
          <p style={{ color: 'rgba(255,248,237,.58)', fontSize: '15px', marginBottom: '20px', lineHeight: 1.65, maxWidth: '480px', margin: '0 auto 20px' }}>
            AI-powered heritage journeys through Kolkata — personalized itineraries, live weather,
            cultural insights & badges to celebrate your adventure
          </p>

          {/* Rotating fact */}
          <div style={{ background: 'rgba(200,150,44,.1)', border: '1px solid rgba(200,150,44,.28)', borderRadius: '50px', padding: '10px 20px', marginBottom: '26px', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span key={factIdx} className="animate-fade-up" style={{ fontSize: '13px', color: '#C8962C', textAlign: 'center', lineHeight: 1.4 }}>
              ✨ {FACTS[factIdx]}
            </span>
          </div>

          {/* CTA */}
          <button
            className="btn-press animate-glow"
            onClick={onStart}
            style={{
              background: 'linear-gradient(135deg, #E8871A, #C45C26)',
              color: 'white', border: 'none', padding: '15px 38px',
              borderRadius: '50px', fontSize: '17px', fontWeight: '700',
              cursor: 'pointer', fontFamily: "'Hind Siliguri', sans-serif",
              boxShadow: '0 8px 30px rgba(232,135,26,.4)', marginBottom: '20px',
            }}
          >
            শুরু করো · Begin Your Journey →
          </button>

          {/* Feature pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', justifyContent: 'center' }}>
            {FEATURES.map(f => (
              <span key={f} style={{ background: 'rgba(255,255,255,.07)', border: '1px solid rgba(255,255,255,.11)', color: 'rgba(255,248,237,.65)', padding: '5px 13px', borderRadius: '20px', fontSize: '11px' }}>
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
