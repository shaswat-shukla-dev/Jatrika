import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

const BUDGETS = [
  { v: 'budget',  l: '₹500 – ₹1,500/day',  s: 'Street food & local rides',    e: '🤑' },
  { v: 'mid',     l: '₹1,500 – ₹4,000/day', s: 'Cafes, autos, comfortable',   e: '💰' },
  { v: 'premium', l: '₹4,000 – ₹8,000/day', s: 'Restaurants, private cabs',   e: '💎' },
  { v: 'luxury',  l: '₹8,000+ /day',         s: 'Fine dining & luxury tours',  e: '👑' },
];
const DURATIONS = [
  { v: '1', l: '1 Day',    s: 'Quick taste of Kolkata',   e: '⚡' },
  { v: '2', l: '2–3 Days', s: 'Discover the essentials',  e: '🌟' },
  { v: '3', l: '4–5 Days', s: 'Deep cultural immersion',  e: '🎭' },
  { v: '4', l: '1 Week+',  s: 'Full Bengal experience',   e: '🗺️' },
];
const COMPANIES = [
  { v: 'solo',   l: 'Solo',   s: 'Independent explorer',  e: '🧭' },
  { v: 'couple', l: 'Couple', s: 'Romantic escape',       e: '❤️' },
  { v: 'family', l: 'Family', s: 'Kids & elders welcome', e: '👨‍👩‍👧‍👦' },
  { v: 'group',  l: 'Group',  s: '4+ friends together',   e: '🎉' },
];
const INTERESTS = [
  { v: 'heritage',     l: 'Heritage & History', e: '🏛️' },
  { v: 'spirituality', l: 'Spirituality',       e: '🙏' },
  { v: 'art',          l: 'Art & Craft',        e: '🎨' },
  { v: 'literature',   l: 'Literature',         e: '📚' },
  { v: 'food',         l: 'Food & Street Food', e: '🍛' },
  { v: 'music',        l: 'Music & Cinema',     e: '🎵' },
  { v: 'nature',       l: 'Nature & Parks',     e: '🌿' },
  { v: 'photography',  l: 'Photography',        e: '📸' },
];
const STEPS = [
  { label: 'Profile',   q: "Let's begin your journey...",        sub: 'Tell us about yourself to personalize everything' },
  { label: 'Budget',    q: 'What is your daily budget?',         sub: 'Per person per day, excluding accommodation' },
  { label: 'Duration',  q: 'How long is your trip?',             sub: "We'll craft the perfect itinerary length" },
  { label: 'Company',   q: "Who's exploring with you?",          sub: "We'll tailor our recommendations" },
  { label: 'Interests', q: 'What excites your soul most?',       sub: 'Select all that resonate with your spirit' },
];

export default function QuizPage({ onComplete }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ name: '', from: '', budget: '', duration: '', company: '', interests: [] });

  const set = (k, v) => setData(p => ({ ...p, [k]: v }));
  const toggleInterest = (v) => setData(p => ({
    ...p,
    interests: p.interests.includes(v) ? p.interests.filter(i => i !== v) : [...p.interests, v],
  }));
  const canProceed = () => {
    if (step === 0) return data.name.trim().length > 0;
    if (step === 1) return !!data.budget;
    if (step === 2) return !!data.duration;
    if (step === 3) return !!data.company;
    if (step === 4) return data.interests.length > 0;
    return true;
  };

  const cardStyle = (selected) => ({
    background: selected ? '#1A1130' : 'white',
    border: `2px solid ${selected ? '#E8871A' : '#E0D5C0'}`,
    borderRadius: '14px', padding: '15px', cursor: 'pointer',
    transition: 'all .18s',
  });
  const inpStyle = {
    width: '100%', padding: '13px 16px', border: '2px solid #E0D5C0',
    borderRadius: '12px', fontSize: '15px',
    fontFamily: "'Hind Siliguri', sans-serif",
    outline: 'none', background: 'white', transition: 'border-color .2s',
  };

  return (
    <div style={{ background: '#FFF8ED', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header with progress */}
      <div style={{ background: '#1A1130', padding: '13px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: "'Playfair Display', serif", color: '#C8962C', fontSize: '20px', fontWeight: '700' }}>জাত্রিকা</div>
        <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
          {STEPS.map((_, i) => (
            <div key={i} style={{ width: i === step ? 28 : 22, height: '4px', borderRadius: '2px', background: i <= step ? '#E8871A' : 'rgba(255,255,255,.18)', transition: 'all .3s' }} />
          ))}
        </div>
      </div>

      {/* Quiz body */}
      <div
        className="animate-slide-l"
        key={step}
        style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '24px 20px', maxWidth: '520px', margin: '0 auto', width: '100%' }}
      >
        <div style={{ marginBottom: '26px' }}>
          <div style={{ fontSize: '11px', color: '#C8962C', textTransform: 'uppercase', letterSpacing: '2.5px', fontWeight: '700', marginBottom: '7px' }}>
            Step {step + 1} of {STEPS.length} · {STEPS[step].label}
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(22px,4vw,30px)', color: '#1A1130', marginBottom: '7px', lineHeight: 1.18 }}>
            {STEPS[step].q}
          </h2>
          <p style={{ color: '#777', fontSize: '14px' }}>{STEPS[step].sub}</p>
        </div>

        {/* Step 0 — Profile */}
        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { key: 'name', icon: '👤', label: 'Your Name', placeholder: 'What should we call you?' },
              { key: 'from', icon: '🏙️', label: 'Traveling From', placeholder: 'Your home city (e.g. Mumbai, Delhi)' },
            ].map(({ key, icon, label, placeholder }) => (
              <div key={key}>
                <label style={{ fontSize: '12px', color: '#555', marginBottom: '6px', display: 'block', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {icon} {label}
                </label>
                <input
                  value={data[key]}
                  onChange={e => set(key, e.target.value)}
                  placeholder={placeholder}
                  style={inpStyle}
                  onFocus={e => (e.target.style.borderColor = '#E8871A')}
                  onBlur={e => (e.target.style.borderColor = '#E0D5C0')}
                />
              </div>
            ))}
          </div>
        )}

        {/* Step 1 — Budget */}
        {step === 1 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
            {BUDGETS.map(o => (
              <div key={o.v} onClick={() => set('budget', o.v)} className="hover-lift" style={cardStyle(data.budget === o.v)}>
                <div style={{ fontSize: '26px', marginBottom: '7px' }}>{o.e}</div>
                <div style={{ fontWeight: '700', color: data.budget === o.v ? '#E8871A' : '#1A1130', fontSize: '13px', marginBottom: '3px' }}>{o.l}</div>
                <div style={{ fontSize: '11px', color: data.budget === o.v ? 'rgba(255,255,255,.55)' : '#999' }}>{o.s}</div>
              </div>
            ))}
          </div>
        )}

        {/* Step 2 — Duration */}
        {step === 2 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
            {DURATIONS.map(o => (
              <div key={o.v} onClick={() => set('duration', o.v)} className="hover-lift" style={cardStyle(data.duration === o.v)}>
                <div style={{ fontSize: '26px', marginBottom: '7px' }}>{o.e}</div>
                <div style={{ fontWeight: '700', color: data.duration === o.v ? '#E8871A' : '#1A1130', fontSize: '13px', marginBottom: '3px' }}>{o.l}</div>
                <div style={{ fontSize: '11px', color: data.duration === o.v ? 'rgba(255,255,255,.55)' : '#999' }}>{o.s}</div>
              </div>
            ))}
          </div>
        )}

        {/* Step 3 — Company */}
        {step === 3 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '11px' }}>
            {COMPANIES.map(o => (
              <div key={o.v} onClick={() => set('company', o.v)} className="hover-lift" style={cardStyle(data.company === o.v)}>
                <div style={{ fontSize: '26px', marginBottom: '7px' }}>{o.e}</div>
                <div style={{ fontWeight: '700', color: data.company === o.v ? '#E8871A' : '#1A1130', fontSize: '13px', marginBottom: '3px' }}>{o.l}</div>
                <div style={{ fontSize: '11px', color: data.company === o.v ? 'rgba(255,255,255,.55)' : '#999' }}>{o.s}</div>
              </div>
            ))}
          </div>
        )}

        {/* Step 4 — Interests */}
        {step === 4 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '9px' }}>
            {INTERESTS.map(o => {
              const sel = data.interests.includes(o.v);
              return (
                <div key={o.v} onClick={() => toggleInterest(o.v)} className="hover-lift" style={{ ...cardStyle(sel), display: 'flex', alignItems: 'center', gap: '9px', padding: '11px 14px' }}>
                  <span style={{ fontSize: '18px' }}>{o.e}</span>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: sel ? '#E8871A' : '#1A1130', flex: 1 }}>{o.l}</span>
                  {sel && <CheckCircle size={13} color="#E8871A" />}
                </div>
              );
            })}
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: 'flex', gap: '11px', marginTop: '28px' }}>
          {step > 0 && (
            <button className="btn-press" onClick={() => setStep(s => s - 1)} style={{ flex: 1, padding: '13px', background: 'white', border: '2px solid #E0D5C0', borderRadius: '12px', color: '#666', fontSize: '14px', fontFamily: "'Hind Siliguri', sans-serif" }}>
              ← Back
            </button>
          )}
          {step < STEPS.length - 1 ? (
            <button
              className="btn-press"
              onClick={() => canProceed() && setStep(s => s + 1)}
              disabled={!canProceed()}
              style={{ flex: 2, padding: '13px', background: canProceed() ? 'linear-gradient(135deg,#E8871A,#C45C26)' : '#E0D5C0', border: 'none', borderRadius: '12px', color: 'white', fontSize: '14px', fontWeight: '700', cursor: canProceed() ? 'pointer' : 'not-allowed', fontFamily: "'Hind Siliguri', sans-serif" }}
            >
              Continue →
            </button>
          ) : (
            <button
              className="btn-press"
              onClick={() => canProceed() && onComplete(data)}
              disabled={!canProceed()}
              style={{ flex: 2, padding: '13px', background: canProceed() ? 'linear-gradient(135deg,#E8871A,#C45C26)' : '#E0D5C0', border: 'none', borderRadius: '12px', color: 'white', fontSize: '14px', fontWeight: '700', cursor: canProceed() ? 'pointer' : 'not-allowed', fontFamily: "'Hind Siliguri', sans-serif" }}
            >
              🚀 Generate My Itinerary!
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
