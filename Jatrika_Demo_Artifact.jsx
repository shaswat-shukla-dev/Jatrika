import { useState, useEffect } from "react";
import { Star, CheckCircle, Droplets, Wind } from "lucide-react";

/* ─── GLOBAL STYLES ─────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Hind+Siliguri:wght@300;400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
.J{font-family:'Hind Siliguri','Hind',sans-serif;background:#FFF8ED;min-height:100vh;overflow-x:hidden;}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes wv{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1.7)}}
@keyframes spin{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}
@keyframes tw{0%,100%{opacity:.25}50%{opacity:.9}}
@keyframes slideL{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:translateX(0)}}
@keyframes glow{0%,100%{box-shadow:0 0 18px rgba(232,135,26,.3)}50%{box-shadow:0 0 40px rgba(232,135,26,.7)}}
@keyframes pop{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:scale(1)}}
.fu{animation:fadeUp .55s ease-out both}
.fl{animation:float 3.2s ease-in-out infinite}
.sl{animation:slideL .4s ease-out both}
.sp{animation:spin 1s linear infinite}
.gw{animation:glow 2.5s ease-in-out infinite}
.pk{animation:pop .4s cubic-bezier(.34,1.56,.64,1) both}
.tw{animation:tw 2.2s ease-in-out infinite}
.waves span{display:inline-block;width:4px;height:20px;border-radius:2px;background:#E8871A;margin:0 2px;animation:wv 1.15s ease-in-out infinite}
.waves span:nth-child(2){animation-delay:.18s}
.waves span:nth-child(3){animation-delay:.36s}
.waves span:nth-child(4){animation-delay:.54s}
.waves span:nth-child(5){animation-delay:.72s}
.lh{transition:transform .2s,box-shadow .2s}
.lh:hover{transform:translateY(-3px);box-shadow:0 10px 28px rgba(0,0,0,.13)}
.btn{transition:all .18s;cursor:pointer}
.btn:hover{opacity:.9;transform:translateY(-1px)}
.btn:active{transform:scale(.97)}
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-thumb{background:#E8871A55;border-radius:2px}
.sc{overflow-y:auto}
.alp{background-image:repeating-linear-gradient(45deg,rgba(232,135,26,.04) 0,rgba(232,135,26,.04) 1px,transparent 0,transparent 50%);background-size:22px 22px}
`;

/* ─── KOLKATA PLACES DATA ───────────────────────────────────────────── */
const PLACES = [
  {id:'vm',  n:'Victoria Memorial',         e:'🏛️', a:'Maidan',       cat:'Heritage',   lat:22.5448,lng:88.3426,mins:120,fee:30, op:'10am',cl:'5pm', r:4.8,bl:1,
   tags:['Architecture','Museum','Garden'], d:"Magnificent white marble monument — symbol of Kolkata's colonial grandeur",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Victoria_Memorial_Kolkata_2008.jpg/640px-Victoria_Memorial_Kolkata_2008.jpg'},
  {id:'hb',  n:'Howrah Bridge',             e:'🌉', a:'Howrah',       cat:'Iconic',     lat:22.5851,lng:88.3468,mins:45, fee:0,  op:'24hr',cl:'24hr',r:4.7,bl:0,
   tags:['Photography','Heritage'],         d:"Iconic cantilever bridge over the Hooghly river, the pride of Bengal",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Howrah_Bridge_in_Kolkata.jpg/640px-Howrah_Bridge_in_Kolkata.jpg'},
  {id:'dk',  n:'Dakshineswar Temple',       e:'🛕', a:'Dakshineswar', cat:'Spiritual',  lat:22.6546,lng:88.3574,mins:90, fee:0,  op:'6am', cl:'8pm', r:4.6,bl:0,
   tags:['Spiritual','Temple'],             d:"Sacred Kali temple on Hooghly banks, associated with Sri Ramakrishna",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Dakshineswar.jpg/640px-Dakshineswar.jpg'},
  {id:'im',  n:'Indian Museum',             e:'🏺', a:'Park Street',  cat:'Heritage',   lat:22.5578,lng:88.3505,mins:150,fee:30, op:'10am',cl:'5pm', r:4.4,bl:1,
   tags:['Museum','Art','History'],         d:"Oldest & largest museum in India — home to 120,000 remarkable artefacts",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Indianmuseum_Kolkata.jpg/640px-Indianmuseum_Kolkata.jpg'},
  {id:'ku',  n:'Kumartuli',                 e:'🎨', a:'North Kolkata',cat:'Art',        lat:22.5994,lng:88.3617,mins:60, fee:0,  op:'9am', cl:'6pm', r:4.5,bl:0,
   tags:['Art','Craft','Photography'],      d:"Ancient potter's quarter where master artisans sculpt Durga idols",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Potters_at_Kumortuli.jpg/640px-Potters_at_Kumortuli.jpg'},
  {id:'cs',  n:'College Street (Boi Para)', e:'📚', a:'College Street',cat:'Literary',  lat:22.5776,lng:88.3578,mins:120,fee:0,  op:'10am',cl:'8pm', r:4.5,bl:0,
   tags:['Books','Literature'],             d:"World's largest second-hand book market — a bibliophile's paradise",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Book_shops_at_College_Street%2C_Calcutta.jpg/640px-Book_shops_at_College_Street%2C_Calcutta.jpg'},
  {id:'kg',  n:'Kalighat Temple',           e:'🙏', a:'Kalighat',     cat:'Spiritual',  lat:22.5210,lng:88.3435,mins:60, fee:0,  op:'5am', cl:'10pm',r:4.4,bl:0,
   tags:['Spiritual','Sacred'],             d:"One of 51 Shakti Peethas — most revered Kali temple in India",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Kalighat_Temple.jpg/640px-Kalighat_Temple.jpg'},
  {id:'bm',  n:'Belur Math',                e:'☮️', a:'Belur',        cat:'Spiritual',  lat:22.6345,lng:88.3590,mins:90, fee:0,  op:'6:30am',cl:'5:30pm',r:4.7,bl:0,
   tags:['Spiritual','Architecture'],       d:"HQ of Ramakrishna Math — unique Hindu-Islamic-Christian architecture",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Belur_Math_at_Twilight.jpg/640px-Belur_Math_at_Twilight.jpg'},
  {id:'ps',  n:'Park Street Food Trail',   e:'🍽️', a:'Park Street',  cat:'Food',       lat:22.5514,lng:88.3516,mins:120,fee:0,  op:'12pm',cl:'11pm',r:4.6,bl:2,
   tags:['Food','Nightlife'],               d:"Most famous street in Kolkata — iconic restaurants since colonial era",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Park_Street_Kolkata.jpg/640px-Park_Street_Kolkata.jpg'},
  {id:'jt',  n:'Jorasanko Thakur Bari',    e:'🌸', a:'North Kolkata',cat:'Literary',   lat:22.5853,lng:88.3609,mins:90, fee:20, op:'10:30am',cl:'4:30pm',r:4.4,bl:0,
   tags:['Heritage','Literature'],          d:"Ancestral home of Rabindranath Tagore — a living tribute to Bengal's genius",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Jorasanko_Thakur_Bari.jpg/640px-Jorasanko_Thakur_Bari.jpg'},
  {id:'tr',  n:'Heritage Tram Ride',        e:'🚊', a:'Shyambazar',   cat:'Experience', lat:22.5937,lng:88.3706,mins:60, fee:7,  op:'6am', cl:'10pm',r:4.9,bl:0,
   tags:['Heritage','Unique'],              d:"Asia's oldest running tram — a living piece of Kolkata's soul",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Calcutta_tram.jpg/640px-Calcutta_tram.jpg'},
  {id:'rs',  n:'Rabindra Sarobar Lake',     e:'🌿', a:'South Kolkata',cat:'Nature',     lat:22.5162,lng:88.3575,mins:90, fee:10, op:'5am', cl:'8pm', r:4.3,bl:0,
   tags:['Nature','Lake','Birds'],          d:"Serene artificial lake — the green lungs of South Kolkata",
   img:'https://images.unsplash.com/photo-1601933513793-c3f2de7e11bc?w=640&q=80'},
  {id:'sc',  n:'Science City',              e:'🔬', a:'EM Bypass',    cat:'Education',  lat:22.5197,lng:88.3971,mins:180,fee:60, op:'9am', cl:'8pm', r:4.3,bl:1,
   tags:['Science','Family'],               d:"India's largest science centre with space theatre & interactive exhibits",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Science_City_Kolkata.jpg/640px-Science_City_Kolkata.jpg'},
  {id:'mh',  n:"Mother Teresa's House",    e:'✝️', a:'AJC Bose Rd',  cat:'Spiritual',  lat:22.5500,lng:88.3535,mins:45, fee:0,  op:'8am', cl:'5pm', r:4.7,bl:0,
   tags:['Heritage','Peace'],               d:"HQ of Missionaries of Charity — resting place of Saint Mother Teresa",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Mother_House_Kolkata.jpg/640px-Mother_House_Kolkata.jpg'},
  {id:'nm',  n:'New Market',                e:'🛍️', a:'New Market',   cat:'Shopping',   lat:22.5588,lng:88.3527,mins:120,fee:0,  op:'10am',cl:'8:30pm',r:4.2,bl:1,
   tags:['Shopping','Food'],                d:"Historic 1874 covered market with 2000+ shops — everything Bengali",
   img:'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/New_Market_Kolkata.jpg/640px-New_Market_Kolkata.jpg'},
];

/* ─── QUIZ CONFIG ───────────────────────────────────────────────────── */
const BUDGETS = [
  {v:'budget', l:'₹500 – ₹1,500/day', s:'Street food & local rides',   e:'🤑'},
  {v:'mid',    l:'₹1,500 – ₹4,000/day',s:'Cafes, autos, comfortable',  e:'💰'},
  {v:'premium',l:'₹4,000 – ₹8,000/day',s:'Restaurants, private cabs',  e:'💎'},
  {v:'luxury', l:'₹8,000+ /day',        s:'Fine dining & luxury tours', e:'👑'},
];
const DURATIONS = [
  {v:'1',l:'1 Day',    s:'Quick taste of Kolkata',     e:'⚡'},
  {v:'2',l:'2–3 Days', s:'Discover the essentials',    e:'🌟'},
  {v:'3',l:'4–5 Days', s:'Deep cultural immersion',    e:'🎭'},
  {v:'4',l:'1 Week+',  s:'Full Bengal experience',     e:'🗺️'},
];
const COMPANIES = [
  {v:'solo',  l:'Solo',   s:'Independent explorer',   e:'🧭'},
  {v:'couple',l:'Couple', s:'Romantic escape',        e:'❤️'},
  {v:'family',l:'Family', s:'Kids & elders welcome',  e:'👨‍👩‍👧‍👦'},
  {v:'group', l:'Group',  s:'4+ friends together',    e:'🎉'},
];
const INTERESTS = [
  {v:'heritage',    l:'Heritage & History', e:'🏛️'},
  {v:'spirituality',l:'Spirituality',       e:'🙏'},
  {v:'art',         l:'Art & Craft',        e:'🎨'},
  {v:'literature',  l:'Literature',         e:'📚'},
  {v:'food',        l:'Food & Street Food', e:'🍛'},
  {v:'music',       l:'Music & Cinema',     e:'🎵'},
  {v:'nature',      l:'Nature & Parks',     e:'🌿'},
  {v:'photography', l:'Photography',        e:'📸'},
];

/* ─── BADGES ────────────────────────────────────────────────────────── */
const BADGES = [
  {id:'heritage', n:'Heritage Walker',   d:'Visited 3+ heritage sites',          e:'🏛️', c:'#C45C26', ids:['vm','hb','im']},
  {id:'foodie',   n:'Foodie of Bengal',  d:'Savored authentic Bengali cuisine',  e:'🍛', c:'#E8871A', ids:['ps','nm']},
  {id:'literary', n:'Literary Soul',     d:'Explored Boi Para & Tagore's home', e:'📚', c:'#4A7C59', ids:['cs','jt']},
  {id:'spiritual',n:'Spiritual Seeker',  d:'Visited sacred temples & shrines',   e:'🙏', c:'#8B1E3F', ids:['dk','kg','bm','mh']},
  {id:'tram',     n:'Tram Traveler',     d:'Rode Asia's oldest tram',           e:'🚊', c:'#2355BE', ids:['tr']},
  {id:'art',      n:'Art Connoisseur',   d:'Explored art & craft quarters',      e:'🎨', c:'#C8962C', ids:['ku','im']},
  {id:'green',    n:'Green Soul',        d:'Discovered Kolkata's natural spaces',e:'🌿', c:'#2E6B3E', ids:['rs']},
  {id:'explorer', n:'Bengal Explorer',   d:'Completed the full journey!',        e:'🗺️', c:'#1A1130', ids:['vm','hb','dk','tr','cs']},
];

/* ─── CATEGORY COLORS ───────────────────────────────────────────────── */
const CAT_COLOR = {Heritage:'#C45C26',Iconic:'#2355BE',Spiritual:'#8B1E3F',Art:'#C8962C',Literary:'#4A7C59',Food:'#E8871A',Nature:'#2E6B3E',Education:'#4B6EA8',Experience:'#6B3AA6',Shopping:'#888'};

/* ─── API: GENERATE ITINERARY ───────────────────────────────────────── */
async function genItinerary(q) {
  const dMap = {'1':1,'2':3,'3':5,'4':7};
  const days = dMap[q.dur] || 2;
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{role:"user", content:
          `Create a ${days}-day Kolkata itinerary.
Traveler: ${q.name||'explorer'}, Budget: ${q.budget||'mid'}, Company: ${q.co||'solo'}, Interests: ${(q.interests||[]).join(',')}
Available IDs: vm,hb,dk,im,ku,cs,kg,bm,ps,jt,tr,rs,sc,mh,nm
RESPOND ONLY valid JSON, no markdown, no explanation:
{"greeting":"warm 1-sentence personalized welcome","days":[{"day":1,"theme":"theme title","ids":["vm","hb","dk"],"meals":{"b":"Bengali breakfast suggestion","l":"Bengali lunch suggestion","d":"Bengali dinner suggestion"},"tip":"insider tip for the day","cost":1800}],"total":5000,"pack":["item1","item2","item3","item4","item5"],"words":[{"b":"Nomoshkar","m":"Hello"},{"b":"Dhonnobad","m":"Thank you"},{"b":"Kothay jabo","m":"Where shall we go?"}]}`
        }]
      })
    });
    const data = await r.json();
    let t = data.content[0].text.trim();
    if (t.includes('```')) t = t.replace(/```json\n?|```\n?/g,'').trim();
    return JSON.parse(t);
  } catch {
    return {
      greeting: `Welcome to Kolkata, ${q.name||'dear explorer'}! আপনাকে স্বাগতম — Bengal's soul awaits.`,
      days: [
        {day:1, theme:'Colonial Grandeur & Icons', ids:['vm','hb','im','ps'],
         meals:{b:'Kochuri & Alur Torkari at a para stall',l:'Luchi & Kosha Mangsho at Sree Annapurna',d:'Fish curry & Mishti Doi at Bhojohori Manna'},
         tip:'Start Victoria Memorial before 10am for magical morning light and fewer crowds', cost:2200},
        {day:2, theme:'Spiritual North & Literary Soul', ids:['dk','bm','cs','ku'],
         meals:{b:'Radhaballabi at Hindustan Hotel',l:'Mughlai Paratha at a College Street canteen',d:'Mutton Biryani at Arsalan'},
         tip:'Visit Dakshineswar at sunrise and watch the Hooghly glow gold', cost:1800},
      ],
      total: 4000,
      pack: ['Light cotton clothes','Sunscreen SPF50','Comfortable walking shoes','Small umbrella','Cash for entry fees'],
      words: [{b:'Nomoshkar',m:'Hello/Greetings'},{b:'Dhonnobad',m:'Thank you'},{b:'Kemon acho?',m:'How are you?'}]
    };
  }
}

/* ─── API: CULTURAL INSIGHTS ────────────────────────────────────────── */
async function getInsights(name) {
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{role:"user", content:
          `Provide rich cultural & historical insights about "${name}" in Kolkata, Bengal.
RESPOND ONLY valid JSON no markdown:
{"era":"historical period","fact":"one surprising fact","story":"2-3 sentence fascinating cultural story or legend","why":"why this place matters deeply to Bengal","tip":"insider local tip","photo":"best photo spot","food":"Bengali food recommendation nearby","famous":"notable historical figure or connection"}`
        }]
      })
    });
    const data = await r.json();
    let t = data.content[0].text.trim();
    if (t.includes('```')) t = t.replace(/```json\n?|```\n?/g,'').trim();
    return JSON.parse(t);
  } catch {
    return {
      era:"Colonial Bengal (18th–20th century)",
      fact:"This site has witnessed over 200 years of Bengal's remarkable transformation",
      story:"Every stone here whispers tales of luminaries — poets, freedom fighters, and saints who shaped Bengal's soul. The walls carry echoes of adda sessions that once changed the course of Indian thought and culture forever.",
      why:"A cornerstone of Bengal's cultural identity, bridging ancient traditions with the modern spirit of a great city",
      tip:"Visit on Tuesday–Thursday mornings for a quieter, more intimate experience",
      photo:"The main entrance at golden hour (6–7am) offers the most iconic photograph",
      food:"Try kochuri with alur dom from the street stalls just outside the main gate",
      famous:"Rabindranath Tagore, Swami Vivekananda, and Netaji Subhas Chandra Bose all share deep connections to this landmark"
    };
  }
}

/* ─── API: WEATHER (Open-Meteo — free, no key) ──────────────────────── */
async function fetchWeather() {
  try {
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=22.5726&longitude=88.3639&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&timezone=Asia%2FKolkata&forecast_days=5');
    return r.json();
  } catch { return null; }
}

/* ─── HELPERS ───────────────────────────────────────────────────────── */
const WE = c => { if(!c&&c!==0)return'☀️'; if(c<=1)return'☀️'; if(c<=2)return'⛅'; if(c<=3)return'☁️'; if(c<=48)return'🌫️'; if(c<=67)return'🌧️'; if(c<=82)return'🌦️'; return'⛈️'; };
const WD = c => { if(!c&&c!==0)return'Clear'; if(c<=1)return'Clear sky'; if(c<=2)return'Partly cloudy'; if(c<=3)return'Overcast'; if(c<=48)return'Foggy'; if(c<=67)return'Rainy'; if(c<=82)return'Showers'; return'Thunderstorm'; };
const DN = i => ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][(new Date().getDay()+i)%7];
const GP = id => PLACES.find(p=>p.id===id) || PLACES[0];

/* ─── KOLKATA SKYLINE SVG ────────────────────────────────────────────── */
const KolkataSky = () => (
  <svg viewBox="0 0 800 220" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',display:'block',marginBottom:'-4px'}}>
    {[[80,18],[170,12],[310,8],[480,15],[610,9],[720,22],[150,32],[430,28],[570,6],[740,35]].map(([x,y],i)=>(
      <circle key={i} cx={x} cy={y} r={i%3===0?1.5:1} fill="#FFD700" opacity={.55} className="tw" style={{animationDelay:`${i*.28}s`}}/>
    ))}
    <circle cx="700" cy="30" r="19" fill="#FFF3CD" opacity=".88"/>
    <circle cx="712" cy="24" r="16" fill="#1A1130"/>
    <rect x="40" y="108" width="16" height="94" fill="#C8962C" opacity=".85"/>
    <rect x="36" y="102" width="24" height="9" fill="#C8962C" opacity=".9"/>
    <polygon points="48,86 36,102 60,102" fill="#C8962C" opacity=".9"/>
    <rect x="168" y="108" width="16" height="94" fill="#C8962C" opacity=".85"/>
    <rect x="164" y="102" width="24" height="9" fill="#C8962C" opacity=".9"/>
    <polygon points="176,86 164,102 188,102" fill="#C8962C" opacity=".9"/>
    <path d="M48,98 Q112,54 176,98" fill="none" stroke="#C8962C" strokeWidth="3.5" opacity=".88"/>
    {[60,78,96,124,152].map((x,i)=>(
      <line key={i} x1={x} y1={i%2===0?96:88} x2={x} y2={158} stroke="#C8962C" strokeWidth=".9" opacity=".45"/>
    ))}
    <rect x="32" y="158" width="174" height="7" fill="#C8962C" opacity=".65"/>
    <path d="M0 185 Q120,179 240,185 Q360,191 480,185 Q600,179 720,185 Q760,188 800,185" fill="none" stroke="#2A2A6A" strokeWidth="1.8" opacity=".5"/>
    <path d="M0 193 Q200,188 400,193 Q600,198 800,193" fill="none" stroke="#2A2A6A" strokeWidth="1.2" opacity=".3"/>
    {[[240,152,11],[268,145,9],[290,150,10],[540,155,9],[568,148,11],[594,152,10]].map(([x,y,rx],i)=>(
      <ellipse key={i} cx={x} cy={y} rx={rx} ry={rx*1.35} fill="#152A1E" opacity=".72"/>
    ))}
    {[[242,167],[270,165],[292,168],[542,169],[570,165],[596,168]].map(([x,y],i)=>(
      <rect key={i} x={x-2} y={y} width={4} height={200-y} fill="#101E14" opacity=".6"/>
    ))}
    <ellipse cx="400" cy="118" rx="34" ry="42" fill="#261545" stroke="#C8962C" strokeWidth="1.4" opacity=".9"/>
    <ellipse cx="400" cy="122" rx="26" ry="34" fill="#1E1040" opacity=".85"/>
    <path d="M378,118 Q400,80 422,118" fill="none" stroke="#C8962C" strokeWidth="1" opacity=".35"/>
    <ellipse cx="360" cy="143" rx="17" ry="21" fill="#1E1040" stroke="#C8962C" strokeWidth="1" opacity=".78"/>
    <ellipse cx="440" cy="143" rx="17" ry="21" fill="#1E1040" stroke="#C8962C" strokeWidth="1" opacity=".78"/>
    <rect x="348" y="160" width="104" height="34" fill="#180D3C" opacity=".85"/>
    <rect x="368" y="155" width="64" height="7" fill="#221448" opacity=".8"/>
    {[356,370,384,400,416,430,444].map((x,i)=>(
      <line key={i} x1={x} y1={160} x2={x} y2={194} stroke="#C8962C" strokeWidth=".7" opacity=".25"/>
    ))}
    <polygon points="668,78 658,172 678,172" fill="#1C0E2A" stroke="#C8962C" strokeWidth="1.4" opacity=".9"/>
    {[105,125,148].map((y,i)=>(
      <rect key={i} x={654+i} y={y} width={28-i*2} height="4" fill="#C8962C" opacity=".45"/>
    ))}
    <polygon points="644,97 636,168 652,168" fill="#1C0E2A" opacity=".68"/>
    <polygon points="692,102 684,168 700,168" fill="#1C0E2A" opacity=".68"/>
    <rect x="320" y="172" width="80" height="22" rx="3" fill="#E8871A" opacity=".88"/>
    <rect x="326" y="164" width="68" height="10" rx="1" fill="#C8731A" opacity=".82"/>
    {[330,347,364,381].map((x,i)=>(
      <rect key={i} x={x} y={176} width="13" height="9" rx="1" fill="#FFD98A" opacity=".58"/>
    ))}
    <circle cx="340" cy="194" r="5" fill="#5C3A14" opacity=".82"/>
    <circle cx="380" cy="194" r="5" fill="#5C3A14" opacity=".82"/>
    <line x1="240" y1="160" x2="510" y2="160" stroke="#777" strokeWidth=".8" opacity=".5"/>
    <line x1="355" y1="160" x2="355" y2="164" stroke="#777" strokeWidth="1" opacity=".5"/>
    <line x1="0" y1="197" x2="800" y2="197" stroke="#C8962C" strokeWidth=".8" opacity=".2"/>
  </svg>
);

/* ─── LANDING PAGE ──────────────────────────────────────────────────── */
const Landing = ({onStart}) => {
  const facts = [
    "Kolkata: City of Joy — home to 3 Nobel Laureates & Asia's oldest tram network",
    "Bengal gave India its first Nobel Prize, first film studio & first printing press",
    "Kolkata's adda culture — where ideas over chai changed the course of history",
    "The only city in the world where hand-pulled rickshaws still roam the streets",
  ];
  const [fi, setFi] = useState(0);
  useEffect(() => { const t = setInterval(()=>setFi(i=>(i+1)%facts.length), 3200); return ()=>clearInterval(t); }, []);

  return (
    <div style={{background:'#1A1130',minHeight:'100vh',display:'flex',flexDirection:'column',overflow:'hidden'}}>
      <nav style={{padding:'15px 24px',display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid rgba(200,150,44,.18)'}}>
        <div style={{fontFamily:"'Playfair Display',serif",color:'#C8962C',fontSize:'22px',fontWeight:'900',letterSpacing:'1px'}}>
          জাত্রিকা <span style={{fontSize:'13px',color:'rgba(232,135,26,.8)',fontFamily:"'Hind Siliguri',sans-serif",fontWeight:'400',letterSpacing:'3px'}}>JATRIKA</span>
        </div>
        <span style={{fontSize:'11px',color:'rgba(255,255,255,.35)',letterSpacing:'2px',textTransform:'uppercase'}}>AI Heritage Guide · Tradition Hacks 2026</span>
      </nav>

      <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',padding:'20px 16px',position:'relative'}}>
        <div style={{width:'100%',maxWidth:'760px',marginBottom:'-12px',zIndex:1}} className="fu">
          <KolkataSky/>
        </div>

        <div className="fu alp" style={{textAlign:'center',width:'100%',maxWidth:'600px',position:'relative',zIndex:2,animationDelay:'.18s',background:'rgba(26,17,48,.85)',borderRadius:'20px',padding:'28px 24px',border:'1px solid rgba(200,150,44,.2)'}}>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(30px,6vw,54px)',fontWeight:'900',color:'#FFF8ED',lineHeight:1.08,marginBottom:'10px'}}>
            Discover Bengal's <em style={{color:'#E8871A'}}>Soul</em>
          </h1>
          <p style={{color:'rgba(255,248,237,.58)',fontSize:'15px',marginBottom:'20px',lineHeight:1.6,maxWidth:'480px',margin:'0 auto 20px'}}>
            AI-powered heritage journeys through Kolkata — personalized itineraries, live weather, cultural insights, and badges to celebrate your adventure
          </p>

          <div style={{background:'rgba(200,150,44,.1)',border:'1px solid rgba(200,150,44,.28)',borderRadius:'50px',padding:'10px 18px',marginBottom:'24px',minHeight:'42px',display:'flex',alignItems:'center',justifyContent:'center'}}>
            <span key={fi} className="fu" style={{fontSize:'13px',color:'#C8962C',textAlign:'center',lineHeight:1.4}}>
              ✨ {facts[fi]}
            </span>
          </div>

          <button className="btn gw" onClick={onStart} style={{background:'linear-gradient(135deg,#E8871A,#C45C26)',color:'white',border:'none',padding:'15px 36px',borderRadius:'50px',fontSize:'17px',fontWeight:'700',cursor:'pointer',fontFamily:"'Hind Siliguri',sans-serif",boxShadow:'0 8px 28px rgba(232,135,26,.38)',marginBottom:'18px'}}>
            শুরু করো · Begin Your Journey →
          </button>

          <div style={{display:'flex',flexWrap:'wrap',gap:'7px',justifyContent:'center'}}>
            {['🤖 AI Itinerary','🌤️ Live Weather','🗺️ Route Map','🏆 Culture Badges','🤝 Miro Planning','📖 Deep Insights'].map(f=>(
              <span key={f} style={{background:'rgba(255,255,255,.07)',border:'1px solid rgba(255,255,255,.11)',color:'rgba(255,248,237,.65)',padding:'5px 12px',borderRadius:'20px',fontSize:'11px'}}>
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── QUIZ PAGE ──────────────────────────────────────────────────────── */
const Quiz = ({onComplete}) => {
  const [step, setStep] = useState(0);
  const [d, setD] = useState({name:'',from:'',budget:'',dur:'',co:'',interests:[]});

  const STEPS = [
    {label:'Profile',  q:"Let's begin your journey...",     sub:'Tell us about yourself to personalize everything'},
    {label:'Budget',   q:'What is your daily budget?',      sub:'Per person per day, excluding accommodation'},
    {label:'Duration', q:'How long is your trip?',          sub:"We'll craft the perfect itinerary"},
    {label:'Company',  q:"Who's exploring with you?",       sub:"We'll tailor our recommendations accordingly"},
    {label:'Interests',q:'What excites your soul most?',    sub:'Select everything that resonates with your spirit'},
  ];
  const cur = STEPS[step];
  const toggle = v => setD(p=>({...p, interests: p.interests.includes(v)?p.interests.filter(i=>i!==v):[...p.interests,v]}));
  const ok = () => { if(step===0)return d.name.trim().length>0; if(step===1)return!!d.budget; if(step===2)return!!d.dur; if(step===3)return!!d.co; if(step===4)return d.interests.length>0; return true; };
  const inpStyle = {width:'100%',padding:'13px 16px',border:'2px solid #E0D5C0',borderRadius:'12px',fontSize:'15px',fontFamily:"'Hind Siliguri',sans-serif",outline:'none',background:'white',transition:'border-color .2s'};

  return (
    <div style={{background:'#FFF8ED',minHeight:'100vh',display:'flex',flexDirection:'column'}}>
      <div style={{background:'#1A1130',padding:'13px 22px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{fontFamily:"'Playfair Display',serif",color:'#C8962C',fontSize:'20px',fontWeight:'700'}}>জাত্রিকা</div>
        <div style={{display:'flex',gap:'5px',alignItems:'center'}}>
          {STEPS.map((_,i)=>(
            <div key={i} style={{width:i===step?28:22,height:'4px',borderRadius:'2px',background:i<=step?'#E8871A':'rgba(255,255,255,.18)',transition:'all .3s'}}/>
          ))}
        </div>
      </div>

      <div style={{flex:1,display:'flex',flexDirection:'column',justifyContent:'center',padding:'24px 20px',maxWidth:'520px',margin:'0 auto',width:'100%'}} className="sl" key={step}>
        <div style={{marginBottom:'26px'}}>
          <div style={{fontSize:'11px',color:'#C8962C',textTransform:'uppercase',letterSpacing:'2.5px',fontWeight:'700',marginBottom:'7px'}}>
            Step {step+1} of {STEPS.length} · {cur.label}
          </div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(22px,4vw,30px)',color:'#1A1130',marginBottom:'7px',lineHeight:1.18}}>
            {cur.q}
          </h2>
          <p style={{color:'#777',fontSize:'14px'}}>{cur.sub}</p>
        </div>

        {step===0 && (
          <div style={{display:'flex',flexDirection:'column',gap:'14px'}}>
            <div>
              <label style={{fontSize:'12px',color:'#555',marginBottom:'6px',display:'block',fontWeight:'600',letterSpacing:'1px',textTransform:'uppercase'}}>👤 Your Name</label>
              <input value={d.name} onChange={e=>setD(p=>({...p,name:e.target.value}))} placeholder="What should we call you?" style={inpStyle}
                onFocus={e=>e.target.style.borderColor='#E8871A'} onBlur={e=>e.target.style.borderColor='#E0D5C0'}/>
            </div>
            <div>
              <label style={{fontSize:'12px',color:'#555',marginBottom:'6px',display:'block',fontWeight:'600',letterSpacing:'1px',textTransform:'uppercase'}}>🏙️ Traveling From</label>
              <input value={d.from} onChange={e=>setD(p=>({...p,from:e.target.value}))} placeholder="Your home city (e.g. Delhi, Mumbai)" style={inpStyle}
                onFocus={e=>e.target.style.borderColor='#E8871A'} onBlur={e=>e.target.style.borderColor='#E0D5C0'}/>
            </div>
          </div>
        )}

        {step===1 && (
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'11px'}}>
            {BUDGETS.map(o=>(
              <div key={o.v} onClick={()=>setD(p=>({...p,budget:o.v}))} className="lh" style={{background:d.budget===o.v?'#1A1130':'white',border:`2px solid ${d.budget===o.v?'#E8871A':'#E0D5C0'}`,borderRadius:'14px',padding:'15px',cursor:'pointer',transition:'all .18s'}}>
                <div style={{fontSize:'26px',marginBottom:'7px'}}>{o.e}</div>
                <div style={{fontWeight:'700',color:d.budget===o.v?'#E8871A':'#1A1130',fontSize:'13px',marginBottom:'3px'}}>{o.l}</div>
                <div style={{fontSize:'11px',color:d.budget===o.v?'rgba(255,255,255,.55)':'#999'}}>{o.s}</div>
              </div>
            ))}
          </div>
        )}

        {step===2 && (
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'11px'}}>
            {DURATIONS.map(o=>(
              <div key={o.v} onClick={()=>setD(p=>({...p,dur:o.v}))} className="lh" style={{background:d.dur===o.v?'#1A1130':'white',border:`2px solid ${d.dur===o.v?'#E8871A':'#E0D5C0'}`,borderRadius:'14px',padding:'15px',cursor:'pointer',transition:'all .18s'}}>
                <div style={{fontSize:'26px',marginBottom:'7px'}}>{o.e}</div>
                <div style={{fontWeight:'700',color:d.dur===o.v?'#E8871A':'#1A1130',fontSize:'13px',marginBottom:'3px'}}>{o.l}</div>
                <div style={{fontSize:'11px',color:d.dur===o.v?'rgba(255,255,255,.55)':'#999'}}>{o.s}</div>
              </div>
            ))}
          </div>
        )}

        {step===3 && (
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'11px'}}>
            {COMPANIES.map(o=>(
              <div key={o.v} onClick={()=>setD(p=>({...p,co:o.v}))} className="lh" style={{background:d.co===o.v?'#1A1130':'white',border:`2px solid ${d.co===o.v?'#E8871A':'#E0D5C0'}`,borderRadius:'14px',padding:'15px',cursor:'pointer',transition:'all .18s'}}>
                <div style={{fontSize:'26px',marginBottom:'7px'}}>{o.e}</div>
                <div style={{fontWeight:'700',color:d.co===o.v?'#E8871A':'#1A1130',fontSize:'13px',marginBottom:'3px'}}>{o.l}</div>
                <div style={{fontSize:'11px',color:d.co===o.v?'rgba(255,255,255,.55)':'#999'}}>{o.s}</div>
              </div>
            ))}
          </div>
        )}

        {step===4 && (
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'9px'}}>
            {INTERESTS.map(o=>{
              const sel = d.interests.includes(o.v);
              return (
                <div key={o.v} onClick={()=>toggle(o.v)} className="lh" style={{background:sel?'#1A1130':'white',border:`2px solid ${sel?'#E8871A':'#E0D5C0'}`,borderRadius:'12px',padding:'11px 14px',cursor:'pointer',display:'flex',alignItems:'center',gap:'9px',transition:'all .18s'}}>
                  <span style={{fontSize:'19px'}}>{o.e}</span>
                  <span style={{fontSize:'12px',fontWeight:'700',color:sel?'#E8871A':'#1A1130',flex:1}}>{o.l}</span>
                  {sel && <CheckCircle size={13} color="#E8871A"/>}
                </div>
              );
            })}
          </div>
        )}

        <div style={{display:'flex',gap:'11px',marginTop:'28px'}}>
          {step>0 && (
            <button className="btn" onClick={()=>setStep(s=>s-1)} style={{flex:1,padding:'13px',background:'white',border:'2px solid #E0D5C0',borderRadius:'12px',color:'#666',fontSize:'14px',cursor:'pointer',fontFamily:"'Hind Siliguri',sans-serif"}}>
              ← Back
            </button>
          )}
          {step<STEPS.length-1 ? (
            <button className="btn" onClick={()=>ok()&&setStep(s=>s+1)} style={{flex:2,padding:'13px',background:ok()?'linear-gradient(135deg,#E8871A,#C45C26)':'#E0D5C0',border:'none',borderRadius:'12px',color:'white',fontSize:'14px',fontWeight:'700',cursor:ok()?'pointer':'not-allowed',fontFamily:"'Hind Siliguri',sans-serif"}}>
              Continue →
            </button>
          ) : (
            <button className="btn" onClick={()=>ok()&&onComplete(d)} style={{flex:2,padding:'13px',background:ok()?'linear-gradient(135deg,#E8871A,#C45C26)':'#E0D5C0',border:'none',borderRadius:'12px',color:'white',fontSize:'14px',fontWeight:'700',cursor:ok()?'pointer':'not-allowed',fontFamily:"'Hind Siliguri',sans-serif"}}>
              🚀 Generate My Itinerary!
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

/* ─── LOADING PAGE ───────────────────────────────────────────────────── */
const Loading = ({quiz}) => {
  const msgs = [
    `Crafting your perfect Kolkata story, ${quiz.name||'explorer'}...`,
    'Consulting the spirit of Rabindranath Tagore...',
    'Mapping routes through heritage alleys & adda lanes...',
    'Fetching live weather from the banks of Hooghly River...',
    'Calculating the best budget-perfect experiences for you...',
    'Selecting cultural badges waiting to be earned...',
  ];
  const [mi, setMi] = useState(0);
  useEffect(()=>{ const t=setInterval(()=>setMi(i=>(i+1)%msgs.length),1700); return()=>clearInterval(t); },[]);

  return (
    <div style={{background:'#1A1130',minHeight:'100vh',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',padding:'40px 20px'}}>
      <div className="fl" style={{fontSize:'60px',marginBottom:'20px'}}>🏛️</div>
      <h2 style={{fontFamily:"'Playfair Display',serif",color:'#FFF8ED',fontSize:'clamp(18px,3.5vw,26px)',textAlign:'center',marginBottom:'10px'}}>
        Weaving Your Bengal Story...
      </h2>
      <div className="waves" style={{marginBottom:'20px'}}><span/><span/><span/><span/><span/></div>
      <p key={mi} className="fu" style={{color:'rgba(255,248,237,.55)',fontSize:'14px',textAlign:'center',maxWidth:'300px',minHeight:'42px',lineHeight:1.5}}>
        {msgs[mi]}
      </p>
      <div style={{display:'flex',gap:'18px',marginTop:'36px',opacity:.35}}>
        {['🌟','🎭','🍛','🚊','📚','🙏'].map(e=><span key={e} style={{fontSize:'24px'}}>{e}</span>)}
      </div>
    </div>
  );
};

/* ─── ITINERARY PAGE ────────────────────────────────────────────────── */
const Itinerary = ({itin, weather, quiz, onInsights, onBadges, visited, onVisit}) => {
  const [day, setDay] = useState(0);
  const [showMiro, setShowMiro] = useState(false);
  const [showPack, setShowPack] = useState(false);
  const [removed, setRemoved] = useState({});

  const curDay = itin.days[day];
  const allIds = itin.days.flatMap(d=>d.ids||[]);
  const progress = allIds.length>0 ? Math.round((visited.size/allIds.length)*100) : 0;

  const rmKey = (di,id) => `${di}_${id}`;
  const remove = (di,id) => setRemoved(p=>({...p,[rmKey(di,id)]:true}));
  const restore = (di,id) => setRemoved(p=>{ const n={...p}; delete n[rmKey(di,id)]; return n; });
  const isRm = (di,id) => !!removed[rmKey(di,id)];

  const activeIds = (curDay.ids||[]).filter(id=>!isRm(day,id));
  const mapLat = activeIds.length>0 ? GP(activeIds[0]).lat : 22.5726;
  const mapLng = activeIds.length>0 ? GP(activeIds[0]).lng : 88.3639;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${mapLng-.055},${mapLat-.042},${mapLng+.055},${mapLat+.042}&layer=mapnik`;
  const gMapsUrl = `https://www.google.com/maps/dir/${activeIds.map(id=>{const p=GP(id);return`${p.lat},${p.lng}`}).join('/')}`;

  const S = (style) => style;

  return (
    <div style={{background:'#FFF8ED',minHeight:'100vh',display:'flex',flexDirection:'column'}}>
      {/* ── Header ── */}
      <div style={{background:'#1A1130',padding:'13px 18px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'10px'}}>
          <div style={{fontFamily:"'Playfair Display',serif",color:'#C8962C',fontSize:'20px',fontWeight:'700'}}>জাত্রিকা</div>
          <div style={{display:'flex',gap:'7px'}}>
            <button className="btn" onClick={onBadges} style={{background:'rgba(232,135,26,.18)',border:'1px solid rgba(232,135,26,.35)',color:'#E8871A',padding:'5px 12px',borderRadius:'20px',fontSize:'11px',cursor:'pointer',fontWeight:'600'}}>
              🏆 Badges
            </button>
          </div>
        </div>
        <div>
          <div style={{display:'flex',justifyContent:'space-between',marginBottom:'4px'}}>
            <span style={{fontSize:'11px',color:'rgba(255,255,255,.5)'}}>Journey Progress</span>
            <span style={{fontSize:'11px',color:'#E8871A',fontWeight:'600'}}>{visited.size}/{allIds.length} places · {progress}%</span>
          </div>
          <div style={{background:'rgba(255,255,255,.1)',borderRadius:'4px',height:'5px',overflow:'hidden'}}>
            <div style={{background:'linear-gradient(90deg,#E8871A,#C8962C)',height:'100%',width:`${progress}%`,borderRadius:'4px',transition:'width .5s'}}/>
          </div>
        </div>
      </div>

      {/* ── Greeting + Weather ── */}
      <div style={{background:'linear-gradient(135deg,#241848,#1A1130)',padding:'14px 18px'}}>
        <p className="fu" style={{fontFamily:"'Playfair Display',serif",fontSize:'clamp(13px,2.2vw,16px)',color:'#FFF8ED',marginBottom:'11px',fontStyle:'italic',lineHeight:1.4}}>
          "{itin.greeting}"
        </p>
        {weather?.current && (
          <div style={{display:'flex',gap:'8px',overflowX:'auto',paddingBottom:'2px'}}>
            <div style={{background:'rgba(255,255,255,.09)',border:'1px solid rgba(255,255,255,.12)',borderRadius:'11px',padding:'8px 13px',display:'flex',alignItems:'center',gap:'8px',minWidth:'fit-content',flexShrink:0}}>
              <span style={{fontSize:'22px'}}>{WE(weather.current.weather_code)}</span>
              <div>
                <div style={{fontSize:'18px',fontWeight:'700',color:'#FFF8ED'}}>{Math.round(weather.current.temperature_2m)}°C</div>
                <div style={{fontSize:'10px',color:'rgba(255,248,237,.55)'}}>{WD(weather.current.weather_code)} · Feels {Math.round(weather.current.apparent_temperature)}°</div>
              </div>
            </div>
            {weather?.daily?.time?.slice(1,5).map((_,i)=>(
              <div key={i} style={{background:'rgba(255,255,255,.06)',border:'1px solid rgba(255,255,255,.08)',borderRadius:'10px',padding:'7px 11px',minWidth:'58px',textAlign:'center',flexShrink:0}}>
                <div style={{fontSize:'10px',color:'rgba(255,248,237,.45)',marginBottom:'2px'}}>{DN(i+1)}</div>
                <div style={{fontSize:'15px'}}>{WE(weather.daily.weather_code[i+1])}</div>
                <div style={{fontSize:'10px',color:'rgba(255,248,237,.7)',fontWeight:'600'}}>{Math.round(weather.daily.temperature_2m_max[i+1])}°</div>
                {weather.daily.precipitation_probability_max[i+1]>30 && <div style={{fontSize:'9px',color:'#5B9BD5'}}>💧{weather.daily.precipitation_probability_max[i+1]}%</div>}
              </div>
            ))}
            <div style={{background:'rgba(255,255,255,.06)',border:'1px solid rgba(255,255,255,.08)',borderRadius:'10px',padding:'7px 11px',display:'flex',flexDirection:'column',justifyContent:'center',gap:'4px',minWidth:'fit-content',flexShrink:0}}>
              <div style={{display:'flex',alignItems:'center',gap:'5px'}}><Droplets size={11} color="#5B9BD5"/><span style={{fontSize:'11px',color:'rgba(255,248,237,.65)'}}>{weather.current.relative_humidity_2m}% humidity</span></div>
              <div style={{display:'flex',alignItems:'center',gap:'5px'}}><Wind size={11} color="#5B9BD5"/><span style={{fontSize:'11px',color:'rgba(255,248,237,.65)'}}>{Math.round(weather.current.wind_speed_10m)} km/h</span></div>
            </div>
          </div>
        )}
      </div>

      {/* ── Budget strip ── */}
      <div style={{display:'flex',gap:'8px',padding:'10px 18px',background:'#F5EDD8',borderBottom:'1px solid #E0D5C0'}}>
        <div style={{flex:1,background:'white',borderRadius:'9px',padding:'9px 13px',border:'1px solid #E0D5C0'}}>
          <div style={{fontSize:'10px',color:'#999',marginBottom:'1px'}}>Est. Total Budget</div>
          <div style={{fontWeight:'700',color:'#1A1130',fontSize:'15px'}}>₹{(itin.total||0).toLocaleString()}</div>
        </div>
        <div onClick={()=>setShowPack(!showPack)} className="lh" style={{flex:1,background:'white',borderRadius:'9px',padding:'9px 13px',border:'1px solid #E0D5C0',cursor:'pointer'}}>
          <div style={{fontSize:'10px',color:'#999',marginBottom:'1px'}}>Packing List</div>
          <div style={{fontWeight:'600',color:'#E8871A',fontSize:'12px'}}>{showPack?'▲ Hide':'▼ View '+`${itin.pack?.length||0} items`}</div>
        </div>
        <div style={{flex:1,background:'white',borderRadius:'9px',padding:'9px 13px',border:'1px solid #E0D5C0'}}>
          <div style={{fontSize:'10px',color:'#999',marginBottom:'1px'}}>Today's Budget</div>
          <div style={{fontWeight:'700',color:'#4A7C59',fontSize:'15px'}}>₹{(curDay.cost||0).toLocaleString()}</div>
        </div>
      </div>

      {showPack && (
        <div className="fu" style={{background:'#FFFBF2',borderBottom:'1px solid #E8D5A0',padding:'11px 18px'}}>
          <div style={{fontWeight:'700',color:'#1A1130',marginBottom:'7px',fontSize:'12px'}}>🎒 What to Carry</div>
          <div style={{display:'flex',flexWrap:'wrap',gap:'5px'}}>
            {(itin.pack||[]).map((item,i)=>(
              <span key={i} style={{background:'#FFF8ED',border:'1px solid #E8D5A0',padding:'4px 11px',borderRadius:'14px',fontSize:'12px',color:'#555'}}>{item}</span>
            ))}
          </div>
          {weather?.current?.weather_code >= 51 && (
            <div style={{marginTop:'8px',background:'rgba(91,155,213,.1)',border:'1px solid rgba(91,155,213,.3)',borderRadius:'8px',padding:'6px 10px',fontSize:'12px',color:'#2355BE'}}>
              ☔ Rain expected — carry an umbrella and waterproof bag!
            </div>
          )}
        </div>
      )}

      {/* ── Day Tabs ── */}
      <div style={{overflowX:'auto',borderBottom:'2px solid #E0D5C0',background:'white'}}>
        <div style={{display:'flex',padding:'0 14px',minWidth:'fit-content'}}>
          {itin.days.map((d,i)=>(
            <button key={i} onClick={()=>setDay(i)} style={{padding:'11px 14px',border:'none',background:'none',cursor:'pointer',fontWeight:day===i?'700':'400',color:day===i?'#E8871A':'#777',borderBottom:day===i?'3px solid #E8871A':'3px solid transparent',fontSize:'12px',whiteSpace:'nowrap',fontFamily:"'Hind Siliguri',sans-serif",transition:'all .18s'}}>
              Day {d.day}: {d.theme}
            </button>
          ))}
        </div>
      </div>

      {/* ── Day Content ── */}
      <div className="sc" style={{flex:1,padding:'14px 18px'}} key={day}>
        {/* Place Cards */}
        {activeIds.map((id,i)=>{
          const place = GP(id);
          const isV = visited.has(id);
          const catC = CAT_COLOR[place.cat]||'#888';
          return (
            <div key={id} className="fu lh" style={{background:'white',borderRadius:'14px',marginBottom:'11px',border:`2px solid ${isV?'#E8871A':'#E0D5C0'}`,overflow:'hidden',animationDelay:`${i*.08}s`,position:'relative'}}>
              <div style={{display:'flex'}}>
                <div style={{width:'90px',minHeight:'85px',position:'relative',overflow:'hidden',flexShrink:0,background:`linear-gradient(135deg,${catC},#1A1130)`}}>
                  <img src={place.img} alt={place.n} style={{width:'100%',height:'100%',objectFit:'cover',position:'absolute',top:0,left:0}}
                    onError={e=>{e.target.style.display='none';}}/>
                  {isV && <div style={{position:'absolute',inset:0,background:'rgba(232,135,26,.55)',display:'flex',alignItems:'center',justifyContent:'center'}}><CheckCircle size={24} color="white"/></div>}
                  <div style={{position:'absolute',bottom:'5px',left:'5px',fontSize:'20px'}}>{place.e}</div>
                </div>
                <div style={{flex:1,padding:'10px 11px',overflow:'hidden'}}>
                  <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between',marginBottom:'3px'}}>
                    <div>
                      <div style={{fontWeight:'700',color:'#1A1130',fontSize:'13px',lineHeight:1.2}}>{place.n}</div>
                      <div style={{fontSize:'10px',color:catC,marginTop:'1px',fontWeight:'600'}}>{place.cat} · {place.a}</div>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:'2px',flexShrink:0}}>
                      <Star size={10} color="#E8871A" fill="#E8871A"/>
                      <span style={{fontSize:'11px',fontWeight:'700',color:'#1A1130'}}>{place.r}</span>
                    </div>
                  </div>
                  <p style={{fontSize:'11px',color:'#777',marginBottom:'7px',lineHeight:1.4}}>{place.d}</p>
                  <div style={{display:'flex',gap:'5px',flexWrap:'wrap',marginBottom:'8px'}}>
                    <span style={{fontSize:'10px',color:'#999'}}>⏱ {place.mins}min</span>
                    <span style={{fontSize:'10px',color:'#999'}}>🕐 {place.op}–{place.cl}</span>
                    <span style={{fontSize:'10px',color:place.fee===0?'#4A7C59':'#999',fontWeight:place.fee===0?'600':'400'}}>
                      {place.fee===0?'🆓 Free':'₹'+place.fee+' entry'}
                    </span>
                    {(curDay.ids||[]).length > 1 && (
                      <span style={{fontSize:'10px',color:'#aaa',cursor:'pointer',textDecoration:'underline'}} onClick={()=>remove(day,id)}>remove ✕</span>
                    )}
                  </div>
                  <div style={{display:'flex',gap:'6px'}}>
                    <button className="btn" onClick={()=>onInsights(place)} style={{flex:1,padding:'6px 0',background:'#1A1130',border:'none',color:'#E8871A',borderRadius:'8px',fontSize:'11px',cursor:'pointer',fontWeight:'700'}}>
                      📖 History & Insights
                    </button>
                    <button className="btn" onClick={()=>onVisit(id)} style={{flex:1,padding:'6px 0',background:isV?'#E8871A':'transparent',border:`1.5px solid ${isV?'#E8871A':'#E0D5C0'}`,color:isV?'white':'#666',borderRadius:'8px',fontSize:'11px',cursor:'pointer',fontWeight:'600'}}>
                      {isV?'✓ Visited':'Mark Visited'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Removed place restore */}
        {(curDay.ids||[]).filter(id=>isRm(day,id)).map(id=>(
          <div key={id} style={{background:'#F5EDD8',borderRadius:'10px',padding:'8px 14px',marginBottom:'8px',display:'flex',justifyContent:'space-between',alignItems:'center',border:'1px dashed #E0D5C0'}}>
            <span style={{fontSize:'12px',color:'#999'}}>{GP(id).e} {GP(id).n} — removed</span>
            <button className="btn" onClick={()=>restore(day,id)} style={{fontSize:'11px',color:'#E8871A',background:'none',border:'none',cursor:'pointer',fontWeight:'600'}}>+ Restore</button>
          </div>
        ))}

        {/* ── Map ── */}
        <div style={{background:'white',borderRadius:'14px',border:'1px solid #E0D5C0',overflow:'hidden',marginBottom:'11px'}}>
          <div style={{padding:'10px 14px',display:'flex',alignItems:'center',justifyContent:'space-between',borderBottom:'1px solid #E0D5C0'}}>
            <div style={{fontWeight:'700',color:'#1A1130',fontSize:'12px'}}>🗺️ Today's Route — Day {day+1}</div>
            <a href={gMapsUrl} target="_blank" rel="noopener noreferrer" style={{fontSize:'11px',color:'#E8871A',textDecoration:'none',fontWeight:'600'}}>Open Google Maps ↗</a>
          </div>
          <iframe src={mapUrl} width="100%" height="185" style={{border:'none',display:'block'}} title={`Day ${day+1} map`} loading="lazy"/>
          <div style={{padding:'8px 14px',background:'#F5EDD8',fontSize:'11px',color:'#888'}}>
            📍 Showing: {activeIds.map(id=>GP(id).n).join(' → ')}
          </div>
        </div>

        {/* ── Meals ── */}
        {curDay.meals && (
          <div style={{background:'white',borderRadius:'14px',border:'1px solid #E0D5C0',padding:'13px',marginBottom:'11px'}}>
            <div style={{fontWeight:'700',color:'#1A1130',fontSize:'12px',marginBottom:'9px'}}>🍽️ Suggested Meals</div>
            {[['b','☕ Breakfast'],['l','🍛 Lunch'],['d','🌙 Dinner']].map(([k,lbl])=>(
              <div key={k} style={{display:'flex',gap:'10px',marginBottom:'7px'}}>
                <span style={{fontSize:'11px',fontWeight:'700',color:'#C45C26',minWidth:'70px'}}>{lbl}</span>
                <span style={{fontSize:'12px',color:'#666',flex:1,lineHeight:1.4}}>{curDay.meals[k]}</span>
              </div>
            ))}
          </div>
        )}

        {/* ── Jatrika Tip ── */}
        {curDay.tip && (
          <div style={{background:'linear-gradient(135deg,#1A1130,#2A1A48)',borderRadius:'14px',padding:'13px',marginBottom:'11px'}}>
            <div style={{fontSize:'10px',color:'#C8962C',fontWeight:'700',letterSpacing:'1.5px',textTransform:'uppercase',marginBottom:'4px'}}>💡 Jatrika Tip</div>
            <p style={{fontSize:'13px',color:'rgba(255,248,237,.82)',lineHeight:1.5}}>{curDay.tip}</p>
          </div>
        )}

        {/* ── Bengali Phrases ── */}
        {itin.words && (
          <div style={{background:'#F5EDD8',borderRadius:'14px',border:'1px solid #E8D5A0',padding:'13px',marginBottom:'11px'}}>
            <div style={{fontWeight:'700',color:'#1A1130',fontSize:'12px',marginBottom:'8px'}}>🗣️ Bengali Phrases to Impress Locals</div>
            <div style={{display:'flex',flexWrap:'wrap',gap:'7px'}}>
              {itin.words.map((w,i)=>(
                <div key={i} style={{background:'white',border:'1px solid #E8D5A0',borderRadius:'9px',padding:'7px 11px'}}>
                  <div style={{fontWeight:'700',color:'#C45C26',fontSize:'13px'}}>{w.b}</div>
                  <div style={{fontSize:'11px',color:'#999'}}>{w.m}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Miro Collaboration ── */}
        <div style={{background:'linear-gradient(135deg,#0D2847,#1A3A6A)',borderRadius:'14px',padding:'15px',marginBottom:'11px',border:'1px solid rgba(91,155,213,.28)'}}>
          <div style={{display:'flex',alignItems:'center',gap:'9px',marginBottom:'8px'}}>
            <span style={{fontSize:'22px'}}>🤝</span>
            <div>
              <div style={{fontWeight:'700',color:'white',fontSize:'13px'}}>Plan Together on Miro</div>
              <div style={{fontSize:'11px',color:'rgba(255,255,255,.5)'}}>Collaborative trip planning board</div>
            </div>
          </div>
          <p style={{fontSize:'12px',color:'rgba(255,255,255,.65)',marginBottom:'11px',lineHeight:1.5}}>
            Share your itinerary on a Miro board — your travel companions can add notes, photos, and vote on activities in real-time.
          </p>
          <div style={{display:'flex',gap:'7px'}}>
            <a href="https://miro.com/app/board/new" target="_blank" rel="noopener noreferrer" className="btn" style={{flex:1,padding:'8px 0',background:'#4461E4',border:'none',color:'white',borderRadius:'9px',fontSize:'12px',cursor:'pointer',fontWeight:'700',textAlign:'center',textDecoration:'none',display:'block'}}>
              📌 Create Miro Board
            </a>
            <button className="btn" onClick={()=>setShowMiro(!showMiro)} style={{flex:1,padding:'8px 0',background:'rgba(255,255,255,.1)',border:'1px solid rgba(255,255,255,.18)',color:'rgba(255,255,255,.8)',borderRadius:'9px',fontSize:'12px',cursor:'pointer'}}>
              {showMiro?'▲ Hide Board':'▼ Kanban Preview'}
            </button>
          </div>
        </div>

        {/* ── Miro-style Kanban Preview ── */}
        {showMiro && (
          <div className="fu" style={{background:'#F2F0FA',borderRadius:'14px',border:'1px solid #DDD8EE',padding:'13px',marginBottom:'11px'}}>
            <div style={{fontSize:'12px',fontWeight:'700',color:'#333',marginBottom:'9px'}}>📌 Collaborative Trip Board (Miro Preview)</div>
            <div style={{display:'flex',gap:'8px',overflowX:'auto',paddingBottom:'5px'}}>
              {itin.days.map((d,di)=>(
                <div key={di} style={{minWidth:'130px',background:'white',borderRadius:'10px',padding:'10px',boxShadow:'0 2px 8px rgba(68,97,228,.1)',border:'1px solid #E8E5F5',flexShrink:0}}>
                  <div style={{fontSize:'10px',fontWeight:'700',color:'#4461E4',marginBottom:'5px',textTransform:'uppercase',letterSpacing:'1px'}}>Day {d.day}</div>
                  <div style={{fontSize:'10px',color:'#888',marginBottom:'6px',lineHeight:1.3}}>{d.theme}</div>
                  {(d.ids||[]).slice(0,3).map(id=>{
                    const p=GP(id);
                    return (
                      <div key={id} style={{background:'#FFF9E6',border:'1px solid #FFE0A0',borderRadius:'6px',padding:'5px 7px',marginBottom:'4px',fontSize:'10px',color:'#333',lineHeight:1.3}}>
                        {p.e} {p.n}
                      </div>
                    );
                  })}
                  {(d.ids||[]).length>3 && <div style={{fontSize:'10px',color:'#aaa',textAlign:'center'}}>+{d.ids.length-3} more</div>}
                </div>
              ))}
              <div style={{minWidth:'110px',background:'rgba(68,97,228,.06)',border:'2px dashed rgba(68,97,228,.2)',borderRadius:'10px',padding:'10px',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,cursor:'pointer'}}>
                <span style={{fontSize:'12px',color:'#4461E4',textAlign:'center',fontWeight:'600'}}>+ Add Notes on Miro</span>
              </div>
            </div>
          </div>
        )}

        {/* ── Complete Journey Button ── */}
        {visited.size >= Math.ceil(allIds.length * 0.5) && (
          <button className="btn pk" onClick={onBadges} style={{width:'100%',padding:'15px',background:'linear-gradient(135deg,#4A7C59,#2E5C3F)',border:'none',borderRadius:'14px',color:'white',fontSize:'15px',fontWeight:'700',cursor:'pointer',marginBottom:'11px',fontFamily:"'Hind Siliguri',sans-serif",boxShadow:'0 6px 20px rgba(74,124,89,.35)'}}>
            🏆 Claim Your Cultural Badges! →
          </button>
        )}
      </div>
    </div>
  );
};

/* ─── INSIGHTS PAGE ─────────────────────────────────────────────────── */
const InsightsPage = ({place, insights, loading, onBack}) => {
  const secs = insights ? [
    {icon:'📅',title:'Historical Era',       content:insights.era,   bg:'#FFF3E0',bd:'#FFD194'},
    {icon:'✨',title:'Surprising Fact',      content:insights.fact,  bg:'#F0F8FF',bd:'#B3D9FF'},
    {icon:'📖',title:'The Cultural Story',   content:insights.story, bg:'#FFF8ED',bd:'#E8D5A0'},
    {icon:'🏛️',title:'Why It Matters',      content:insights.why,   bg:'#F0F5F0',bd:'#A8C4A8'},
    {icon:'💡',title:'Local Insider Tip',    content:insights.tip,   bg:'#FFF5F0',bd:'#FFB899'},
    {icon:'📸',title:'Best Photo Spot',      content:insights.photo, bg:'#F5F0FF',bd:'#C4A8FF'},
    {icon:'🍛',title:'Nearby Bengali Food',  content:insights.food,  bg:'#FFF9F0',bd:'#FFD9A0'},
    {icon:'⭐',title:'Famous Connections',   content:insights.famous,bg:'#F5FFED',bd:'#B8DDA8'},
  ] : [];

  return (
    <div style={{background:'#FFF8ED',minHeight:'100vh',display:'flex',flexDirection:'column'}}>
      <div style={{background:'#1A1130',padding:'13px 18px',display:'flex',alignItems:'center',gap:'11px'}}>
        <button className="btn" onClick={onBack} style={{background:'rgba(255,255,255,.1)',border:'none',color:'rgba(255,255,255,.8)',padding:'6px 13px',borderRadius:'20px',fontSize:'12px',cursor:'pointer'}}>
          ← Back
        </button>
        <div style={{fontFamily:"'Playfair Display',serif",color:'#C8962C',fontSize:'17px',fontWeight:'700',flex:1,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{place?.n}</div>
      </div>

      <div style={{position:'relative',height:'190px',overflow:'hidden',flexShrink:0,background:`linear-gradient(135deg,${CAT_COLOR[place?.cat]||'#C45C26'},#1A1130)`}}>
        <img src={place?.img} alt={place?.n} style={{width:'100%',height:'100%',objectFit:'cover'}}
          onError={e=>{e.target.style.display='none';}}/>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(to bottom,transparent 40%,rgba(26,17,48,.9))'}}/>
        <div style={{position:'absolute',bottom:'14px',left:'18px',right:'18px'}}>
          <div style={{fontFamily:"'Playfair Display',serif",color:'white',fontSize:'clamp(20px,4vw,26px)',fontWeight:'900',lineHeight:1.1}}>{place?.e} {place?.n}</div>
          <div style={{color:'rgba(255,255,255,.65)',fontSize:'12px',marginTop:'3px'}}>{place?.a} · {place?.cat}</div>
          <div style={{display:'flex',gap:'5px',marginTop:'6px',flexWrap:'wrap'}}>
            {(place?.tags||[]).map(t=>(
              <span key={t} style={{background:'rgba(232,135,26,.3)',border:'1px solid rgba(232,135,26,.5)',color:'#FFD98A',padding:'2px 9px',borderRadius:'12px',fontSize:'10px',fontWeight:'600'}}>#{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="sc" style={{flex:1,padding:'16px 18px'}}>
        {loading ? (
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',padding:'36px 20px'}}>
            <div className="waves" style={{marginBottom:'14px'}}><span/><span/><span/><span/><span/></div>
            <p style={{color:'#999',fontSize:'14px',textAlign:'center'}}>Consulting Bengal's ancient wisdom...</p>
          </div>
        ) : secs.map(({icon,title,content,bg,bd},i)=>(
          <div key={i} className="fu" style={{background:bg,border:`1px solid ${bd}`,borderRadius:'12px',padding:'13px',marginBottom:'10px',animationDelay:`${i*.06}s`}}>
            <div style={{fontWeight:'700',color:'#1A1130',fontSize:'12px',marginBottom:'5px'}}>{icon} {title}</div>
            <p style={{fontSize:'13px',color:'#555',lineHeight:1.6}}>{content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── BADGES PAGE ───────────────────────────────────────────────────── */
const BadgesPage = ({itin, visited, onHome}) => {
  const earned = BADGES.filter(b => b.ids.some(id => visited.has(id)));
  const total = earned.length;

  return (
    <div style={{background:'#1A1130',minHeight:'100vh',display:'flex',flexDirection:'column'}}>
      <div style={{background:'linear-gradient(135deg,#1A1130,#2A1A48)',padding:'20px 18px',textAlign:'center'}}>
        <div style={{fontFamily:"'Playfair Display',serif",color:'#C8962C',fontSize:'clamp(20px,4vw,26px)',fontWeight:'900',marginBottom:'4px'}}>
          🏆 Cultural Achievements
        </div>
        <div style={{color:'rgba(255,248,237,.5)',fontSize:'12px',marginBottom:'14px'}}>Your Bengal Heritage Journey Badges</div>
        <div style={{background:'rgba(232,135,26,.15)',border:'1px solid rgba(232,135,26,.3)',borderRadius:'50px',padding:'8px 20px',display:'inline-flex',alignItems:'center',gap:'8px'}}>
          <span style={{fontSize:'18px'}}>⭐</span>
          <span style={{color:'#E8871A',fontWeight:'700',fontSize:'15px'}}>{total} / {BADGES.length} Badges Earned</span>
        </div>
      </div>

      <div className="sc" style={{flex:1,padding:'16px 18px'}}>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'11px',marginBottom:'18px'}}>
          {BADGES.map((b,i)=>{
            const isE = b.ids.some(id=>visited.has(id));
            return (
              <div key={b.id} className={`fu ${isE?'pk':''}`} style={{background:isE?b.c:'rgba(255,255,255,.05)',borderRadius:'14px',padding:'15px',textAlign:'center',border:`2px solid ${isE?b.c:'rgba(255,255,255,.08)'}`,opacity:isE?1:0.38,animationDelay:`${i*.07}s`,transition:'all .35s'}}>
                <div style={{fontSize:'30px',marginBottom:'7px',filter:isE?'none':'grayscale(1)'}}>{b.e}</div>
                <div style={{fontWeight:'700',color:'white',fontSize:'12px',marginBottom:'3px',lineHeight:1.2}}>{b.n}</div>
                <div style={{fontSize:'10px',color:isE?'rgba(255,255,255,.72)':'rgba(255,255,255,.35)',lineHeight:1.3}}>{b.d}</div>
                {isE && <div style={{marginTop:'8px',background:'rgba(255,255,255,.2)',borderRadius:'7px',padding:'3px 0',fontSize:'10px',color:'white',fontWeight:'700'}}>✓ EARNED!</div>}
              </div>
            );
          })}
        </div>

        {/* Miro Share */}
        <div style={{background:'linear-gradient(135deg,#0D2847,#1A3A6A)',borderRadius:'14px',padding:'15px',border:'1px solid rgba(91,155,213,.28)',marginBottom:'11px'}}>
          <div style={{fontWeight:'700',color:'white',fontSize:'13px',marginBottom:'6px'}}>🤝 Share Badges on Miro</div>
          <p style={{fontSize:'12px',color:'rgba(255,255,255,.65)',marginBottom:'11px',lineHeight:1.5}}>
            Create a beautiful visual record of your cultural journey on Miro — share your badges and memories with friends and family!
          </p>
          <a href="https://miro.com/templates/travel-planning/" target="_blank" rel="noopener noreferrer" className="btn" style={{display:'block',width:'100%',padding:'10px 0',background:'#4461E4',border:'none',color:'white',borderRadius:'10px',fontSize:'13px',cursor:'pointer',fontWeight:'700',textAlign:'center',textDecoration:'none'}}>
            📌 Share My Journey on Miro →
          </a>
        </div>

        {/* Bengali phrases */}
        {itin?.words?.length > 0 && (
          <div style={{background:'rgba(200,150,44,.1)',border:'1px solid rgba(200,150,44,.28)',borderRadius:'14px',padding:'13px',marginBottom:'11px'}}>
            <div style={{fontWeight:'700',color:'#C8962C',fontSize:'12px',marginBottom:'8px'}}>🗣️ Bengali Phrases You Learned</div>
            {itin.words.map((w,i)=>(
              <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'5px 0',borderBottom:i<itin.words.length-1?'1px solid rgba(255,255,255,.07)':'none'}}>
                <span style={{color:'#E8871A',fontWeight:'700',fontSize:'13px'}}>{w.b}</span>
                <span style={{color:'rgba(255,248,237,.55)',fontSize:'13px'}}>{w.m}</span>
              </div>
            ))}
          </div>
        )}

        <button className="btn" onClick={onHome} style={{width:'100%',padding:'13px',background:'transparent',border:'2px solid rgba(200,150,44,.35)',borderRadius:'12px',color:'#C8962C',fontSize:'14px',fontWeight:'700',cursor:'pointer',fontFamily:"'Hind Siliguri',sans-serif"}}>
          ↩ Plan Another Journey
        </button>
      </div>
    </div>
  );
};

/* ─── MAIN APP ───────────────────────────────────────────────────────── */
export default function Jatrika() {
  const [page, setPage]         = useState('landing');
  const [quiz, setQuiz]         = useState({});
  const [itin, setItin]         = useState(null);
  const [weather, setWeather]   = useState(null);
  const [selPlace, setSelPlace] = useState(null);
  const [insData, setInsData]   = useState(null);
  const [insLoad, setInsLoad]   = useState(false);
  const [visited, setVisited]   = useState(new Set());

  const handleQuizDone = async (q) => {
    setQuiz(q); setPage('loading');
    const [it, wx] = await Promise.all([genItinerary(q), fetchWeather()]);
    setItin(it); setWeather(wx); setPage('itinerary');
  };

  const handleInsights = async (place) => {
    setSelPlace(place); setInsData(null); setInsLoad(true); setPage('insights');
    const d = await getInsights(place.n);
    setInsData(d); setInsLoad(false);
  };

  const toggleVisit = (id) => setVisited(prev => {
    const n = new Set(prev);
    n.has(id) ? n.delete(id) : n.add(id);
    return n;
  });

  return (
    <div className="J">
      <style>{CSS}</style>
      {page==='landing'   && <Landing onStart={()=>setPage('quiz')}/>}
      {page==='quiz'      && <Quiz onComplete={handleQuizDone}/>}
      {page==='loading'   && <Loading quiz={quiz}/>}
      {page==='itinerary' && itin && (
        <Itinerary
          itin={itin} weather={weather} quiz={quiz}
          onInsights={handleInsights}
          onBadges={()=>setPage('badges')}
          visited={visited}
          onVisit={toggleVisit}
        />
      )}
      {page==='insights' && selPlace && (
        <InsightsPage place={selPlace} insights={insData} loading={insLoad} onBack={()=>setPage('itinerary')}/>
      )}
      {page==='badges' && (
        <BadgesPage itin={itin} visited={visited} onHome={()=>{setVisited(new Set());setPage('landing');}}/>
      )}
    </div>
  );
}
