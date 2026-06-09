import { CATEGORY_COLORS } from '../data/places.js';

const SECTIONS = [
  { key: 'era',    icon: '📅', title: 'Historical Era',       bg: '#FFF3E0', bd: '#FFD194' },
  { key: 'fact',   icon: '✨', title: 'Surprising Fact',      bg: '#F0F8FF', bd: '#B3D9FF' },
  { key: 'story',  icon: '📖', title: 'The Cultural Story',   bg: '#FFF8ED', bd: '#E8D5A0' },
  { key: 'why',    icon: '🏛️', title: 'Why It Matters',      bg: '#F0F5F0', bd: '#A8C4A8' },
  { key: 'tip',    icon: '💡', title: 'Local Insider Tip',    bg: '#FFF5F0', bd: '#FFB899' },
  { key: 'photo',  icon: '📸', title: 'Best Photo Spot',      bg: '#F5F0FF', bd: '#C4A8FF' },
  { key: 'food',   icon: '🍛', title: 'Nearby Bengali Food',  bg: '#FFF9F0', bd: '#FFD9A0' },
  { key: 'famous', icon: '⭐', title: 'Famous Connections',   bg: '#F5FFED', bd: '#B8DDA8' },
];

export default function InsightsPage({ place, insights, loading, onBack }) {
  const catColor = CATEGORY_COLORS[place?.category] || '#C45C26';

  return (
    <div
      style={{
        background: '#FFF8ED',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Hind Siliguri', sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: '#1A1130',
          padding: '13px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexShrink: 0,
        }}
      >
        <button
          className="btn-press"
          onClick={onBack}
          style={{
            background: 'rgba(255,255,255,.1)',
            border: 'none',
            color: 'rgba(255,255,255,.82)',
            padding: '6px 14px',
            borderRadius: '20px',
            fontSize: '12px',
            cursor: 'pointer',
            fontFamily: "'Hind Siliguri', sans-serif",
          }}
        >
          ← Back to Itinerary
        </button>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            color: '#C8962C',
            fontSize: '17px',
            fontWeight: 700,
            flex: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {place?.name}
        </div>
      </div>

      {/* Hero image */}
      <div
        style={{
          position: 'relative',
          height: '200px',
          overflow: 'hidden',
          background: `linear-gradient(135deg, ${catColor}, #1A1130)`,
          flexShrink: 0,
        }}
      >
        {place?.img && (
          <img
            src={place.img}
            alt={place.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={e => { e.target.style.display = 'none'; }}
          />
        )}
        {/* Overlay gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent 35%, rgba(26,17,48,.92))',
          }}
        />
        {/* Place info */}
        <div style={{ position: 'absolute', bottom: '14px', left: '18px', right: '18px' }}>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              color: 'white',
              fontSize: 'clamp(18px,4vw,26px)',
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: '4px',
            }}
          >
            {place?.emoji} {place?.name}
          </div>
          <div style={{ color: 'rgba(255,255,255,.6)', fontSize: '12px' }}>
            {place?.area} · {place?.category}
          </div>
          <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
            {(place?.tags || []).map(tag => (
              <span
                key={tag}
                style={{
                  background: 'rgba(232,135,26,.3)',
                  border: '1px solid rgba(232,135,26,.5)',
                  color: '#FFD98A',
                  padding: '2px 9px',
                  borderRadius: '12px',
                  fontSize: '10px',
                  fontWeight: 600,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px' }}>
        {loading ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '48px 20px',
            }}
          >
            <div style={{ display: 'flex', marginBottom: '16px' }}>
              {[1, 2, 3, 4, 5].map(i => <span key={i} className="wave-bar" />)}
            </div>
            <p style={{ color: '#999', fontSize: '14px', textAlign: 'center' }}>
              Consulting Bengal's ancient wisdom...
            </p>
          </div>
        ) : insights ? (
          <>
            {SECTIONS.map(({ key, icon, title, bg, bd }, i) =>
              insights[key] ? (
                <div
                  key={key}
                  className="animate-fade-up"
                  style={{
                    background: bg,
                    border: `1px solid ${bd}`,
                    borderRadius: '12px',
                    padding: '13px 15px',
                    marginBottom: '10px',
                    animationDelay: `${i * 0.06}s`,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      color: '#1A1130',
                      fontSize: '12px',
                      marginBottom: '6px',
                      letterSpacing: '0.3px',
                    }}
                  >
                    {icon} {title}
                  </div>
                  <p style={{ fontSize: '13px', color: '#555', lineHeight: 1.65, margin: 0 }}>
                    {insights[key]}
                  </p>
                </div>
              ) : null
            )}

            {/* Quick facts strip */}
            <div
              style={{
                background: '#1A1130',
                borderRadius: '12px',
                padding: '12px 15px',
                marginBottom: '10px',
                display: 'flex',
                justifyContent: 'space-around',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              {[
                { label: 'Duration', val: `${place?.durationMins} min` },
                { label: 'Entry', val: place?.entryFee === 0 ? 'Free' : `₹${place?.entryFee}` },
                { label: 'Opens', val: place?.openTime },
                { label: 'Closes', val: place?.closeTime },
              ].map(({ label, val }) => (
                <div key={label} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.4)', marginBottom: '2px' }}>
                    {label}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#C8962C' }}>{val}</div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#999' }}>
            No insights available yet.
          </div>
        )}
      </div>
    </div>
  );
}
