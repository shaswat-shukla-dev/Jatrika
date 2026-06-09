/**
 * MapView — Smart map component that uses Google Maps if API key present,
 * falls back to free OpenStreetMap embed otherwise.
 */

const GOOGLE_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

/**
 * Build an OpenStreetMap embed URL centered on a place with optional markers.
 */
function buildOSMUrl(lat, lng, zoom = 13) {
  const delta = 0.055;
  const bbox = `${lng - delta},${lat - 0.04},${lng + delta},${lat + 0.04}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik`;
}

/**
 * Build a Google Maps embed URL for showing a route through multiple places.
 */
function buildGoogleEmbedUrl(places) {
  if (!places.length) return '';
  if (places.length === 1) {
    const p = places[0];
    return `https://www.google.com/maps/embed/v1/place?key=${GOOGLE_KEY}&q=${p.lat},${p.lng}&zoom=15`;
  }
  const origin      = `${places[0].lat},${places[0].lng}`;
  const destination = `${places[places.length - 1].lat},${places[places.length - 1].lng}`;
  const waypoints   = places.slice(1, -1).map(p => `${p.lat},${p.lng}`).join('|');
  const wp          = waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : '';
  return `https://www.google.com/maps/embed/v1/directions?key=${GOOGLE_KEY}&origin=${origin}&destination=${destination}${wp}&mode=walking`;
}

/**
 * Build Google Maps directions deep-link for "Open in Maps".
 */
function buildGoogleDirectionsUrl(places) {
  const waypoints = places.map(p => `${p.lat},${p.lng}`).join('/');
  return `https://www.google.com/maps/dir/${waypoints}`;
}

export default function MapView({ places = [], dayNumber = 1, height = 190 }) {
  if (!places.length) return null;

  const center       = places[0];
  const useGoogle    = Boolean(GOOGLE_KEY);
  const embedUrl     = useGoogle
    ? buildGoogleEmbedUrl(places)
    : buildOSMUrl(center.lat, center.lng);
  const openInMapsUrl = buildGoogleDirectionsUrl(places);
  const routeLabel   = places.map(p => p.name).join(' → ');

  return (
    <div
      style={{
        background: 'white',
        borderRadius: '14px',
        border: '1px solid #E0D5C0',
        overflow: 'hidden',
        marginBottom: '11px',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #E0D5C0',
        }}
      >
        <div style={{ fontWeight: 700, color: '#1A1130', fontSize: '12px' }}>
          🗺️ Today's Route — Day {dayNumber}
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {!useGoogle && (
            <span
              style={{
                fontSize: '10px',
                color: '#4A7C59',
                background: '#F0F5F0',
                border: '1px solid #A8C4A8',
                padding: '2px 8px',
                borderRadius: '10px',
              }}
            >
              🆓 Free Map
            </span>
          )}
          <a
            href={openInMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: '11px', color: '#E8871A', textDecoration: 'none', fontWeight: 600 }}
          >
            Open Google Maps ↗
          </a>
        </div>
      </div>

      {/* Map embed */}
      <iframe
        src={embedUrl}
        width="100%"
        height={height}
        style={{ border: 'none', display: 'block' }}
        title={`Day ${dayNumber} route map`}
        loading="lazy"
        allowFullScreen
      />

      {/* Route label */}
      <div
        style={{
          padding: '7px 14px',
          background: '#F5EDD8',
          fontSize: '10px',
          color: '#888',
          display: 'flex',
          alignItems: 'center',
          gap: '5px',
        }}
      >
        <span>📍</span>
        <span
          style={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {routeLabel}
        </span>
        {!useGoogle && (
          <span
            style={{
              marginLeft: 'auto',
              fontSize: '9px',
              color: '#bbb',
              flexShrink: 0,
            }}
          >
            © OpenStreetMap contributors
          </span>
        )}
      </div>
    </div>
  );
}
