firebase.initializeApp(window.FIREBASE_CONFIG);
const db = firebase.database(), S = db.ref('alive/state');
let offset = 0;
db.ref('.info/serverTimeOffset').on('value', s => offset = s.val() || 0);
const now = () => Date.now() + offset;
const $ = id => document.getElementById(id);
const ytId = u => { u = (u || '').trim(); const m = u.match(/(?:v=|youtu\.be\/|embed\/|live\/|shorts\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(u) ? u : null); };
const curPos = s => !s ? 0 : (s.pos || 0) + (s.playing ? (now() - (s.at || now())) / 1000 : 0);
const theme = st => { st = st || {}; document.documentElement.style.setProperty('--ac', st.accent || '#e8112d'); };
