import { useState } from 'react';
import { Star, CheckCircle, Droplets, Wind } from 'lucide-react';
import { KOLKATA_PLACES, CATEGORY_COLORS } from '../data/places.js';
import { weatherEmoji, weatherDescription, dayAbbr, buildGoogleMapsDirectionsUrl, buildOSMEmbedUrl } from '../utils/api.js';

const getPlace = (id) => KOLKATA_PLACES.find(p => p.id === id) || KOLKATA_PLACES[0];

export default function ItineraryPage({ itinerary, weather, quizData, visitedPlaces, activeDay: dayIdxProp = 0, onSetDay, onToggleVisited, onOpenInsights, onOpenBadges }) {
  
  const [showPack, setShowPack] = useState(false);
  const [showMiro, setShowMiro] = useState(false);
  const [removed, setRemoved]   = useState({});
  const [dayIdx,  setDayIdx]    = useState(dayIdxProp ?? 0);

  const curDay  = itinerary.days[dayIdx] ?? itinerary.days[0];
  const allIds  = itinerary.days.flatMap(d => d.ids || []);
  const progress = allIds.length > 0 ? Math.round((visitedPlaces.size / allIds.length) * 100) : 0;

  const rmKey    = (di, id) => `${di}_${id}`;
  const remove   = (di, id) => setRemoved(p => ({ ...p, [rmKey(di, id)]: true }));
  const restore  = (di, id) => setRemoved(p => { const n = { ...p }; delete n[rmKey(di, id)]; return n; });
  const isRm     = (di, id) => !!removed[rmKey(di, id)];

  const activeIds = (curDay.ids || []).filter(id => !isRm(dayIdx, id));
  const mapPlaces = activeIds.map(getPlace);
  const centerPlace = mapPlaces[0] || { lat: 22.5726, lng: 88.3639 };
  const osmUrl  = buildOSMEmbedUrl(centerPlace.lat, centerPlace.lng);
  const gmapsUrl = buildGoogleMapsDirectionsUrl(mapPlaces);

  return (
    <div style={{ background: '#FFF8ED', height: '100%', display: 'flex', flexDirection: 'column' }}>

      {/* ── Top Header ── */}
      <div style={{ background: '#1A1130', padding: '12px 18px', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '9px' }}>
          <div style={{ fontFamily: "'Playfair Display', serif", color: '#C8962C', fontSize: '20px', fontWeight: '700' }}>জাত্রিকা</div>
          <button className="btn-press" onClick={onOpenBadges} style={{ background: 'rgba(232,135,26,.18)', border: '1px solid rgba(232,135,26,.35)', color: '#E8871A', padding: '5px 13px', borderRadius: '20px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>
            🏆 Badges
          </button>
        </div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,.45)' }}>Journey Progress</span>
            <span style={{ fontSize: '11px', color: '#E8871A', fontWeight: '600' }}>{visitedPlaces.size}/{allIds.length} · {progress}%</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,.1)', borderRadius: '4px', height: '5px', overflow: 'hidden' }}>
            <div style={{ background: 'linear-gradient(90deg,#E8871A,#C8962C)', height: '100%', width: `${progress}%`, borderRadius: '4px', transition: 'width .5s' }} />
          </div>
        </div>
      </div>

      {/* ── Greeting + Weather Strip ── */}
      <div style={{ background: 'linear-gradient(135deg,#241848,#1A1130)', padding: '13px 18px', flexShrink: 0 }}>
        <p className="animate-fade-up" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(12px,2vw,15px)', color: '#FFF8ED', marginBottom: '11px', fontStyle: 'italic', lineHeight: 1.45 }}>
          "{itinerary.greeting}"
        </p>
        {weather?.current && (
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '2px' }}>
            {/* Current */}
            <div style={{ background: 'rgba(255,255,255,.09)', border: '1px solid rgba(255,255,255,.12)', borderRadius: '11px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px', minWidth: 'fit-content', flexShrink: 0 }}>
              <span style={{ fontSize: '22px' }}>{weatherEmoji(weather.current.weather_code)}</span>
              <div>
                <div style={{ fontSize: '17px', fontWeight: '700', color: '#FFF8ED' }}>{Math.round(weather.current.temperature_2m)}°C</div>
                <div style={{ fontSize: '10px', color: 'rgba(255,248,237,.5)' }}>{weatherDescription(weather.current.weather_code)} · Feels {Math.round(weather.current.apparent_temperature)}°</div>
              </div>
            </div>
            {/* 4-day forecast */}
            {weather.daily?.time?.slice(1, 5).map((_, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '10px', padding: '7px 11px', minWidth: '56px', textAlign: 'center', flexShrink: 0 }}>
                <div style={{ fontSize: '10px', color: 'rgba(255,248,237,.4)', marginBottom: '2px' }}>{dayAbbr(i + 1)}</div>
                <div style={{ fontSize: '14px' }}>{weatherEmoji(weather.daily.weather_code[i + 1])}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,248,237,.7)', fontWeight: '600' }}>{Math.round(weather.daily.temperature_2m_max[i + 1])}°</div>
                {weather.daily.precipitation_probability_max[i + 1] > 30 && (
                  <div style={{ fontSize: '9px', color: '#5B9BD5' }}>💧{weather.daily.precipitation_probability_max[i + 1]}%</div>
                )}
              </div>
            ))}
            {/* Humidity/Wind */}
            <div style={{ background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.08)', borderRadius: '10px', padding: '7px 11px', display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 'fit-content', flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Droplets size={11} color="#5B9BD5" />
                <span style={{ fontSize: '11px', color: 'rgba(255,248,237,.6)' }}>{weather.current.relative_humidity_2m}%</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Wind size={11} color="#5B9BD5" />
                <span style={{ fontSize: '11px', color: 'rgba(255,248,237,.6)' }}>{Math.round(weather.current.wind_speed_10m)} km/h</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Budget / Packing strip ── */}
      <div style={{ display: 'flex', gap: '8px', padding: '10px 18px', background: '#F5EDD8', borderBottom: '1px solid #E0D5C0', flexShrink: 0 }}>
        <div style={{ flex: 1, background: 'white', borderRadius: '9px', padding: '8px 12px', border: '1px solid #E0D5C0' }}>
          <div style={{ fontSize: '10px', color: '#aaa', marginBottom: '1px' }}>Total Budget Est.</div>
          <div style={{ fontWeight: '700', color: '#1A1130', fontSize: '14px' }}>₹{(itinerary.total || 0).toLocaleString()}</div>
        </div>
        <div onClick={() => setShowPack(!showPack)} className="hover-lift" style={{ flex: 1, background: 'white', borderRadius: '9px', padding: '8px 12px', border: '1px solid #E0D5C0', cursor: 'pointer' }}>
          <div style={{ fontSize: '10px', color: '#aaa', marginBottom: '1px' }}>Packing List</div>
          <div style={{ fontWeight: '600', color: '#E8871A', fontSize: '12px' }}>{showPack ? '▲ Hide' : `▼ ${itinerary.pack?.length || 0} items`}</div>
        </div>
        <div style={{ flex: 1, background: 'white', borderRadius: '9px', padding: '8px 12px', border: '1px solid #E0D5C0' }}>
          <div style={{ fontSize: '10px', color: '#aaa', marginBottom: '1px' }}>Today's Budget</div>
          <div style={{ fontWeight: '700', color: '#4A7C59', fontSize: '14px' }}>₹{(curDay.cost || 0).toLocaleString()}</div>
        </div>
      </div>

      {showPack && (
        <div className="animate-fade-up" style={{ background: '#FFFBF2', borderBottom: '1px solid #E8D5A0', padding: '10px 18px', flexShrink: 0 }}>
          <div style={{ fontWeight: '700', color: '#1A1130', marginBottom: '7px', fontSize: '12px' }}>🎒 What to Carry</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {(itinerary.pack || []).map((item, i) => (
              <span key={i} style={{ background: '#FFF8ED', border: '1px solid #E8D5A0', padding: '4px 11px', borderRadius: '14px', fontSize: '12px', color: '#555' }}>{item}</span>
            ))}
          </div>
          {weather?.current?.weather_code >= 51 && (
            <div style={{ marginTop: '8px', background: 'rgba(91,155,213,.1)', border: '1px solid rgba(91,155,213,.3)', borderRadius: '8px', padding: '6px 10px', fontSize: '12px', color: '#2355BE' }}>
              ☔ Rain expected — pack an umbrella and waterproof bag!
            </div>
          )}
        </div>
      )}

      {/* ── Day Tabs ── */}
      <div style={{ overflowX: 'auto', borderBottom: '2px solid #E0D5C0', background: 'white', flexShrink: 0 }}>
        <div style={{ display: 'flex', padding: '0 14px', minWidth: 'fit-content' }}>
          {itinerary.days.map((d, i) => (
            <button key={i} onClick={() => setDayIdx(i)} style={{ padding: '11px 13px', border: 'none', background: 'none', cursor: 'pointer', fontWeight: dayIdx === i ? '700' : '400', color: dayIdx === i ? '#E8871A' : '#777', borderBottom: dayIdx === i ? '3px solid #E8871A' : '3px solid transparent', fontSize: '12px', whiteSpace: 'nowrap', fontFamily: "'Hind Siliguri', sans-serif", transition: 'all .18s' }}>
              Day {d.day}: {d.theme}
            </button>
          ))}
        </div>
      </div>

      {/* ── Day Content (scrollable) ── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 18px' }} key={dayIdx}>

        {/* Place cards */}
        {activeIds.map((id, i) => {
          const place = getPlace(id);
          const isVisited = visitedPlaces.has(id);
          const catColor = CATEGORY_COLORS[place.category] || '#888';
          return (
            <div key={id} className="animate-fade-up hover-lift" style={{ background: 'white', borderRadius: '14px', marginBottom: '11px', border: `2px solid ${isVisited ? '#E8871A' : '#E0D5C0'}`, overflow: 'hidden', animationDelay: `${i * 0.08}s`, position: 'relative' }}>
              <div style={{ display: 'flex' }}>
                {/* Image */}
                <div style={{ width: '90px', minHeight: '85px', position: 'relative', overflow: 'hidden', background: `linear-gradient(135deg,${catColor},#1A1130)`, flexShrink: 0 }}>
                  <img src={place.img} alt={place.name} style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }}
                    onError={e => { e.target.style.display = 'none'; }} />
                  {isVisited && (
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(232,135,26,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <CheckCircle size={24} color="white" />
                    </div>
                  )}
                  <div style={{ position: 'absolute', bottom: '5px', left: '5px', fontSize: '20px' }}>{place.emoji}</div>
                </div>
                {/* Info */}
                <div style={{ flex: 1, padding: '10px 11px', overflow: 'hidden' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '3px' }}>
                    <div>
                      <div style={{ fontWeight: '700', color: '#1A1130', fontSize: '13px', lineHeight: 1.2 }}>{place.name}</div>
                      <div style={{ fontSize: '10px', color: catColor, marginTop: '1px', fontWeight: '600' }}>{place.category} · {place.area}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
                      <Star size={10} color="#E8871A" fill="#E8871A" />
                      <span style={{ fontSize: '11px', fontWeight: '700', color: '#1A1130' }}>{place.rating}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: '11px', color: '#777', marginBottom: '7px', lineHeight: 1.4 }}>{place.description}</p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span style={{ fontSize: '10px', color: '#999' }}>⏱ {place.durationMins}min</span>
                    <span style={{ fontSize: '10px', color: '#999' }}>🕐 {place.openTime}–{place.closeTime}</span>
                    <span style={{ fontSize: '10px', color: place.entryFee === 0 ? '#4A7C59' : '#999', fontWeight: place.entryFee === 0 ? '600' : '400' }}>
                      {place.entryFee === 0 ? '🆓 Free Entry' : `₹${place.entryFee} entry`}
                    </span>
                    {activeIds.length > 1 && (
                      <span onClick={() => remove(dayIdx, id)} style={{ fontSize: '10px', color: '#ccc', cursor: 'pointer', textDecoration: 'underline' }}>remove ✕</span>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button className="btn-press" onClick={() => onOpenInsights(place)} style={{ flex: 1, padding: '6px 0', background: '#1A1130', border: 'none', color: '#E8871A', borderRadius: '8px', fontSize: '11px', cursor: 'pointer', fontWeight: '700' }}>
                      📖 Cultural Insight
                    </button>
                    <button className="btn-press" onClick={() => onToggleVisited(id)} style={{ flex: 1, padding: '6px 0', background: isVisited ? '#E8871A' : 'transparent', border: `1.5px solid ${isVisited ? '#E8871A' : '#E0D5C0'}`, color: isVisited ? 'white' : '#666', borderRadius: '8px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>
                      {isVisited ? '✓ Visited' : 'Mark Visited'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Restore removed places */}
        {(curDay.ids || []).filter(id => isRm(dayIdx, id)).map(id => (
          <div key={id} style={{ background: '#F5EDD8', borderRadius: '10px', padding: '8px 14px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px dashed #E0D5C0' }}>
            <span style={{ fontSize: '12px', color: '#aaa' }}>{getPlace(id).emoji} {getPlace(id).name} — removed</span>
            <button className="btn-press" onClick={() => restore(dayIdx, id)} style={{ fontSize: '11px', color: '#E8871A', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600' }}>+ Restore</button>
          </div>
        ))}

        {/* Map */}
        <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #E0D5C0', overflow: 'hidden', marginBottom: '11px' }}>
          <div style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E0D5C0' }}>
            <div style={{ fontWeight: '700', color: '#1A1130', fontSize: '12px' }}>🗺️ Today's Route — Day {dayIdx + 1}</div>
            <a href={gmapsUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '11px', color: '#E8871A', textDecoration: 'none', fontWeight: '600' }}>Open Google Maps ↗</a>
          </div>
          <iframe src={osmUrl} width="100%" height="190" style={{ border: 'none', display: 'block' }} title={`Day ${dayIdx + 1} route`} loading="lazy" />
          <div style={{ padding: '7px 14px', background: '#F5EDD8', fontSize: '10px', color: '#888' }}>
            📍 {activeIds.map(id => getPlace(id).name).join(' → ')}
          </div>
        </div>

        {/* Meals */}
        {curDay.meals && (
          <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #E0D5C0', padding: '13px', marginBottom: '11px' }}>
            <div style={{ fontWeight: '700', color: '#1A1130', fontSize: '12px', marginBottom: '9px' }}>🍽️ Suggested Meals</div>
            {[['b','☕ Breakfast'],['l','🍛 Lunch'],['d','🌙 Dinner']].map(([k, lbl]) => (
              <div key={k} style={{ display: 'flex', gap: '10px', marginBottom: '7px' }}>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#C45C26', minWidth: '72px' }}>{lbl}</span>
                <span style={{ fontSize: '12px', color: '#666', flex: 1, lineHeight: 1.4 }}>{curDay.meals[k]}</span>
              </div>
            ))}
          </div>
        )}

        {/* Jatrika Tip */}
        {curDay.tip && (
          <div style={{ background: 'linear-gradient(135deg,#1A1130,#2A1A48)', borderRadius: '14px', padding: '13px', marginBottom: '11px' }}>
            <div style={{ fontSize: '10px', color: '#C8962C', fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '4px' }}>💡 JATRIKA TIP</div>
            <p style={{ fontSize: '13px', color: 'rgba(255,248,237,.82)', lineHeight: 1.5 }}>{curDay.tip}</p>
          </div>
        )}

        {/* Bengali phrases */}
        {itinerary.words?.length > 0 && (
          <div style={{ background: '#F5EDD8', borderRadius: '14px', border: '1px solid #E8D5A0', padding: '13px', marginBottom: '11px' }}>
            <div style={{ fontWeight: '700', color: '#1A1130', fontSize: '12px', marginBottom: '8px' }}>🗣️ Bengali Phrases to Impress Locals</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {itinerary.words.map((w, i) => (
                <div key={i} style={{ background: 'white', border: '1px solid #E8D5A0', borderRadius: '9px', padding: '7px 11px' }}>
                  <div style={{ fontWeight: '700', color: '#C45C26', fontSize: '13px' }}>{w.b}</div>
                  <div style={{ fontSize: '11px', color: '#999' }}>{w.m}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Miro Collaboration */}
        <div style={{ background: 'linear-gradient(135deg,#0D2847,#1A3A6A)', borderRadius: '14px', padding: '15px', marginBottom: '11px', border: '1px solid rgba(91,155,213,.28)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '8px' }}>
            <span style={{ fontSize: '22px' }}>🤝</span>
            <div>
              <div style={{ fontWeight: '700', color: 'white', fontSize: '13px' }}>Plan Together on Miro</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.5)' }}>Collaborative real-time trip planning board</div>
            </div>
          </div>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,.65)', marginBottom: '11px', lineHeight: 1.5 }}>
            Share your itinerary on a Miro board — travel companions can add notes, vote on activities, and plan together in real-time!
          </p>
          <div style={{ display: 'flex', gap: '7px' }}>
            <a href="https://miro.com/app/board/new" target="_blank" rel="noopener noreferrer" className="btn-press" style={{ flex: 1, padding: '8px 0', background: '#4461E4', border: 'none', color: 'white', borderRadius: '9px', fontSize: '12px', cursor: 'pointer', fontWeight: '700', textAlign: 'center', textDecoration: 'none', display: 'block' }}>
              📌 Create Miro Board
            </a>
            <button className="btn-press" onClick={() => setShowMiro(!showMiro)} style={{ flex: 1, padding: '8px 0', background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.18)', color: 'rgba(255,255,255,.8)', borderRadius: '9px', fontSize: '12px', cursor: 'pointer' }}>
              {showMiro ? '▲ Hide Board' : '▼ Board Preview'}
            </button>
          </div>
        </div>

        {/* Miro-style Kanban Preview */}
        {showMiro && (
          <div className="animate-fade-up" style={{ background: '#F2F0FA', borderRadius: '14px', border: '1px solid #DDD8EE', padding: '13px', marginBottom: '11px' }}>
            <div style={{ fontSize: '12px', fontWeight: '700', color: '#333', marginBottom: '9px' }}>📌 Collaborative Trip Board Preview</div>
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
              {itinerary.days.map((d, di) => (
                <div key={di} style={{ minWidth: '130px', background: 'white', borderRadius: '10px', padding: '10px', boxShadow: '0 2px 8px rgba(68,97,228,.1)', border: '1px solid #E8E5F5', flexShrink: 0 }}>
                  <div style={{ fontSize: '10px', fontWeight: '700', color: '#4461E4', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>Day {d.day}</div>
                  <div style={{ fontSize: '10px', color: '#888', marginBottom: '6px', lineHeight: 1.3 }}>{d.theme}</div>
                  {(d.ids || []).slice(0, 3).map(id => {
                    const p = KOLKATA_PLACES.find(pl => pl.id === id);
                    return p ? (
                      <div key={id} style={{ background: '#FFF9E6', border: '1px solid #FFE0A0', borderRadius: '6px', padding: '5px 7px', marginBottom: '4px', fontSize: '10px', color: '#333', lineHeight: 1.3 }}>
                        {p.emoji} {p.name}
                      </div>
                    ) : null;
                  })}
                  {(d.ids || []).length > 3 && <div style={{ fontSize: '10px', color: '#aaa', textAlign: 'center' }}>+{d.ids.length - 3} more</div>}
                </div>
              ))}
              <div style={{ minWidth: '110px', background: 'rgba(68,97,228,.06)', border: '2px dashed rgba(68,97,228,.25)', borderRadius: '10px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, cursor: 'pointer' }}>
                <span style={{ fontSize: '11px', color: '#4461E4', textAlign: 'center', fontWeight: '600' }}>+ Add to Miro Board</span>
              </div>
            </div>
          </div>
        )}

        {/* Claim badges CTA */}
        {visitedPlaces.size >= Math.ceil(allIds.length * 0.5) && (
          <button className="btn-press animate-pop" onClick={onOpenBadges} style={{ width: '100%', padding: '15px', background: 'linear-gradient(135deg,#4A7C59,#2E5C3F)', border: 'none', borderRadius: '14px', color: 'white', fontSize: '15px', fontWeight: '700', cursor: 'pointer', marginBottom: '11px', fontFamily: "'Hind Siliguri', sans-serif", boxShadow: '0 6px 20px rgba(74,124,89,.35)' }}>
            🏆 Claim Your Cultural Badges! →
          </button>
        )}
      </div>
    </div>
  );
}
