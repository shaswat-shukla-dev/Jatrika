import { useState, useEffect } from 'react';

const MESSAGES = (name) => [
  `Crafting your perfect Kolkata story, ${name}...`,
  'Consulting the spirit of Rabindranath Tagore...',
  'Mapping routes through heritage alleys & adda lanes...',
  'Fetching live weather from the banks of Hooghly River...',
  'Calculating the best budget-perfect experiences for you...',
  'Selecting cultural badges waiting to be earned...',
  'Weaving together 200 years of Bengal history just for you...',
];

export default function LoadingPage({ quizData = {} }) {
  const name = quizData.name || 'explorer';
  const msgs = MESSAGES(name);
  const [msgIdx, setMsgIdx] = useState(0);
  const [dotCount, setDotCount] = useState(0);

  useEffect(() => {
    const t1 = setInterval(() => setMsgIdx(i => (i + 1) % msgs.length), 1700);
    const t2 = setInterval(() => setDotCount(d => (d + 1) % 4), 450);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);

  return (
    <div
      style={{
        background: '#1A1130',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px 20px',
        fontFamily: "'Hind Siliguri', sans-serif",
      }}
    >
      {/* Floating icon */}
      <div className="animate-float" style={{ fontSize: '64px', marginBottom: '24px' }}>🏛️</div>

      {/* Title */}
      <h2
        style={{
          fontFamily: "'Playfair Display', serif",
          color: '#FFF8ED',
          fontSize: 'clamp(18px,3.5vw,28px)',
          textAlign: 'center',
          marginBottom: '6px',
          fontWeight: 700,
        }}
      >
        Weaving Your Bengal Story
        {'.'.repeat(dotCount + 1)}
      </h2>
      <p style={{ color: 'rgba(255,248,237,.4)', fontSize: '13px', marginBottom: '22px' }}>
        Powered by Claude AI · Open-Meteo Weather · Kolkata Heritage Data
      </p>

      {/* Wave bars */}
      <div style={{ display: 'flex', marginBottom: '22px' }}>
        {[1, 2, 3, 4, 5].map(i => (
          <span key={i} className="wave-bar" />
        ))}
      </div>

      {/* Rotating message */}
      <p
        key={msgIdx}
        className="animate-fade-up"
        style={{
          color: 'rgba(255,248,237,.6)',
          fontSize: '14px',
          textAlign: 'center',
          maxWidth: '320px',
          minHeight: '48px',
          lineHeight: 1.55,
        }}
      >
        {msgs[msgIdx]}
      </p>

      {/* Progress indicators */}
      <div
        style={{
          display: 'flex',
          gap: '20px',
          marginTop: '40px',
          opacity: 0.28,
        }}
      >
        {['🌟', '🎭', '🍛', '🚊', '📚', '🙏'].map(e => (
          <span key={e} style={{ fontSize: '26px' }}>{e}</span>
        ))}
      </div>

      {/* Branding footer */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontSize: '12px',
          color: 'rgba(200,150,44,.4)',
          letterSpacing: '2px',
        }}
      >
        জাত্রিকা · JATRIKA
      </div>
    </div>
  );
}
