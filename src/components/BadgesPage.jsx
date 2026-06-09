import { CULTURAL_BADGES } from '../data/places.js';

export default function BadgesPage({ itinerary, visitedPlaces, onHome }) {
  const earnedBadges = CULTURAL_BADGES.filter(b =>
    b.requires.some(id => visitedPlaces.has(id))
  );
  const total = earnedBadges.length;
  const allIds = itinerary?.days?.flatMap(d => d.ids || []) || [];

  return (
    <div
      style={{
        background: '#1A1130',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Hind Siliguri', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1A1130, #2A1A48)',
          padding: '22px 18px 18px',
          textAlign: 'center',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            color: '#C8962C',
            fontSize: 'clamp(18px,4vw,26px)',
            fontWeight: 900,
            marginBottom: '5px',
          }}
        >
          🏆 Cultural Achievements
        </div>
        <div style={{ color: 'rgba(255,248,237,.48)', fontSize: '12px', marginBottom: '14px' }}>
          Your Bengal Heritage Journey Badges
        </div>

        {/* Progress ring visual */}
        <div
          style={{
            background: 'rgba(232,135,26,.14)',
            border: '1px solid rgba(232,135,26,.3)',
            borderRadius: '50px',
            padding: '8px 24px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '6px',
          }}
        >
          <span style={{ fontSize: '18px' }}>⭐</span>
          <span style={{ color: '#E8871A', fontWeight: 700, fontSize: '15px' }}>
            {total} / {CULTURAL_BADGES.length} Badges Earned
          </span>
        </div>

        {/* Journey progress */}
        <div style={{ marginTop: '10px' }}>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.35)', marginBottom: '4px' }}>
            {visitedPlaces.size} of {allIds.length} places visited
          </div>
          <div
            style={{
              background: 'rgba(255,255,255,.1)',
              borderRadius: '4px',
              height: '4px',
              width: '200px',
              margin: '0 auto',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                background: 'linear-gradient(90deg, #E8871A, #C8962C)',
                height: '100%',
                width: allIds.length > 0 ? `${(visitedPlaces.size / allIds.length) * 100}%` : '0%',
                borderRadius: '4px',
                transition: 'width .6s ease',
              }}
            />
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px' }}>

        {/* Badge grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '11px',
            marginBottom: '20px',
          }}
        >
          {CULTURAL_BADGES.map((badge, i) => {
            const isEarned = badge.requires.some(id => visitedPlaces.has(id));
            return (
              <div
                key={badge.id}
                className={isEarned ? 'animate-pop' : ''}
                style={{
                  background: isEarned ? badge.color : 'rgba(255,255,255,.05)',
                  borderRadius: '14px',
                  padding: '16px 14px',
                  textAlign: 'center',
                  border: `2px solid ${isEarned ? badge.color : 'rgba(255,255,255,.08)'}`,
                  opacity: isEarned ? 1 : 0.36,
                  animationDelay: `${i * 0.07}s`,
                  transition: 'all .35s ease',
                }}
              >
                <div
                  style={{
                    fontSize: '30px',
                    marginBottom: '7px',
                    filter: isEarned ? 'none' : 'grayscale(1)',
                  }}
                >
                  {badge.emoji}
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    color: 'white',
                    fontSize: '12px',
                    marginBottom: '4px',
                    lineHeight: 1.2,
                  }}
                >
                  {badge.name}
                </div>
                <div
                  style={{
                    fontSize: '10px',
                    color: isEarned ? 'rgba(255,255,255,.72)' : 'rgba(255,255,255,.32)',
                    lineHeight: 1.35,
                  }}
                >
                  {badge.desc}
                </div>
                {isEarned && (
                  <div
                    style={{
                      marginTop: '8px',
                      background: 'rgba(255,255,255,.2)',
                      borderRadius: '7px',
                      padding: '3px 0',
                      fontSize: '10px',
                      color: 'white',
                      fontWeight: 700,
                      letterSpacing: '0.5px',
                    }}
                  >
                    ✓ EARNED!
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Miro share card */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0D2847, #1A3A6A)',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid rgba(91,155,213,.28)',
            marginBottom: '12px',
          }}
        >
          <div style={{ fontWeight: 700, color: 'white', fontSize: '14px', marginBottom: '6px' }}>
            🤝 Share Your Journey on Miro
          </div>
          <p
            style={{
              fontSize: '12px',
              color: 'rgba(255,255,255,.65)',
              marginBottom: '12px',
              lineHeight: 1.55,
            }}
          >
            Create a stunning visual record of your cultural journey on Miro — showcase your badges
            and travel memories with friends!
          </p>
          <a
            href="https://miro.com/templates/travel-planning/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press"
            style={{
              display: 'block',
              width: '100%',
              padding: '10px 0',
              background: '#4461E4',
              border: 'none',
              color: 'white',
              borderRadius: '10px',
              fontSize: '13px',
              cursor: 'pointer',
              fontWeight: 700,
              textAlign: 'center',
              textDecoration: 'none',
            }}
          >
            📌 Share My Journey on Miro →
          </a>
        </div>

        {/* Bengali phrases learned */}
        {itinerary?.words?.length > 0 && (
          <div
            style={{
              background: 'rgba(200,150,44,.1)',
              border: '1px solid rgba(200,150,44,.28)',
              borderRadius: '14px',
              padding: '14px',
              marginBottom: '12px',
            }}
          >
            <div style={{ fontWeight: 700, color: '#C8962C', fontSize: '12px', marginBottom: '9px' }}>
              🗣️ Bengali Phrases You Learned
            </div>
            {itinerary.words.map((word, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '6px 0',
                  borderBottom:
                    i < itinerary.words.length - 1
                      ? '1px solid rgba(255,255,255,.07)'
                      : 'none',
                }}
              >
                <span style={{ color: '#E8871A', fontWeight: 700, fontSize: '14px' }}>
                  {word.b}
                </span>
                <span style={{ color: 'rgba(255,248,237,.5)', fontSize: '13px' }}>{word.m}</span>
              </div>
            ))}
          </div>
        )}

        {/* Motivational message */}
        {total === 0 && (
          <div
            style={{
              background: 'rgba(232,135,26,.08)',
              border: '1px solid rgba(232,135,26,.2)',
              borderRadius: '12px',
              padding: '14px',
              marginBottom: '12px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>🗺️</div>
            <p style={{ color: 'rgba(255,248,237,.65)', fontSize: '13px', lineHeight: 1.5 }}>
              Start visiting places and marking them as visited to unlock your Cultural Badges!
            </p>
          </div>
        )}

        {total === CULTURAL_BADGES.length && (
          <div
            className="animate-pop"
            style={{
              background: 'linear-gradient(135deg, #4A7C59, #2E5C3F)',
              borderRadius: '14px',
              padding: '16px',
              marginBottom: '12px',
              textAlign: 'center',
              border: '2px solid #C8962C',
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>🎉</div>
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                color: '#FFF8ED',
                fontSize: '18px',
                fontWeight: 700,
                marginBottom: '6px',
              }}
            >
              Full Bengal Explorer!
            </div>
            <p style={{ color: 'rgba(255,248,237,.8)', fontSize: '13px' }}>
              You've earned all 8 Cultural Badges — a true Bengal Explorer!
            </p>
          </div>
        )}

        {/* Reset / New journey */}
        <button
          className="btn-press"
          onClick={onHome}
          style={{
            width: '100%',
            padding: '14px',
            background: 'transparent',
            border: '2px solid rgba(200,150,44,.35)',
            borderRadius: '12px',
            color: '#C8962C',
            fontSize: '14px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: "'Hind Siliguri', sans-serif",
            marginBottom: '8px',
          }}
        >
          ↩ Plan Another Journey
        </button>
      </div>
    </div>
  );
}
