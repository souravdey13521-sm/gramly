'use strict';
/* ================= CORE ================= */
const LS='gramly.v1';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-3);
const rnd=n=>Math.floor(Math.random()*n);
let GEN=0;const later=(fn,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)fn()},ms)};
const fmt=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+'M':n>=1e4?(n/1e3).toFixed(n>=1e5?0:1).replace('.0','')+'K':n.toLocaleString();
function ago(ts,short){const s=(Date.now()-ts)/1e3;if(s<60)return short?'now':'Just now';const m=s/60;if(m<60)return Math.floor(m)+(short?'m':' minutes ago');const h=m/60;if(h<24)return Math.floor(h)+(short?'h':' hours ago');const d=h/24;if(d<7)return Math.floor(d)+(short?'d':' days ago');return new Date(ts).toLocaleDateString(undefined,{month:short?'short':'long',day:'numeric'})}
const dayKey=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const I18N={en:{settings:'Settings and activity',messages:'Messages',notifs:'Notifications',explore:'Search',following:'Following',favorites:'Favorites',requests:'Requests',primary:'Primary',general:'General',share:'Share',posts:'posts',followers:'followers',following2:'following'},
 es:{settings:'Configuración y actividad',messages:'Mensajes',notifs:'Notificaciones',explore:'Buscar',following:'Siguiendo',favorites:'Favoritos',requests:'Solicitudes',primary:'Principal',general:'General',share:'Compartir',posts:'publicaciones',followers:'seguidores',following2:'seguidos'},
 hi:{settings:'सेटिंग्स और गतिविधि',messages:'संदेश',notifs:'सूचनाएं',explore:'खोजें',following:'फ़ॉलोइंग',favorites:'पसंदीदा',requests:'अनुरोध',primary:'प्राइमरी',general:'सामान्य',share:'शेयर',posts:'पोस्ट',followers:'फ़ॉलोअर्स',following2:'फ़ॉलोइंग'},
 bn:{settings:'সেটিংস ও কার্যকলাপ',messages:'বার্তা',notifs:'বিজ্ঞপ্তি',explore:'অনুসন্ধান',following:'ফলোইং',favorites:'প্রিয়',requests:'অনুরোধ',primary:'প্রাথমিক',general:'সাধারণ',share:'শেয়ার',posts:'পোস্ট',followers:'ফলোয়ার',following2:'ফলোইং'}};
const LANGS={en:'English',es:'Español',hi:'हिन्दी',bn:'বাংলা'};
const T=k=>{const l=(DB&&me()?.s?.lang)||'en';return (I18N[l]&&I18N[l][k])||I18N.en[k]||k};

/* icons */
const P={
repost:'<path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
userplus:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M19 8v6M16 11h6"/>',
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6.5H9V21H4a1 1 0 0 1-1-1z"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/>',
plus:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>',
plus2:'<path d="M12 5v14M5 12h14"/>',
reels:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M3 8.5h18M8.5 3l3 5.5M14 3l3 5.5"/><path d="m10.5 12.5 4.5 2.700-4.500 2.800z"/>',
reelsf:'<rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor"/><path d="M3 8.5h18M8.5 3l3 5.5M14 3l3 5.5" stroke="var(--bg)"/><path d="m10.5 12.5 4.5 2.700-4.500 2.800z" fill="var(--bg)" stroke="var(--bg)"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/>',
heart:'<path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938z"/>',
comment:'<path d="M21 11.500a8.500 8.500 0 0 1-12.400 7.500L3 20.500l1.600-5.200A8.500 8.500 0 1 1 21 11.500z"/>',

sendp:'<line x1="22" y1="3" x2="9.200" y2="10.100"/><polygon points="11.700 20.300 22 3 2 8.800 11.700 20.300"/>',
bookmark:'<path d="M5 3h14v18l-7-5-7 5z"/>',
more:'<circle cx="5" cy="12" r="1.600" fill="currentColor"/><circle cx="12" cy="12" r="1.600" fill="currentColor"/><circle cx="19" cy="12" r="1.600" fill="currentColor"/>',
back:'<path d="M15 4 7 12l8 8"/>',chev:'<path d="m9 4 8 8-8 8"/>',down:'<path d="m5 9 7 7 7-7"/>',up:'<path d="m5 15 7-7 7 7"/>',
x:'<path d="M5 5l14 14M19 5 5 19"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',
grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
tagu:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M6 19c.5-3 3-4.500 6-4.500s5.500 1.500 6 4.500"/>',
cam:'<path d="M4 8h3l1.500-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.800"/><path d="m21 16-5-5-9 9"/>',
mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.500" r=".6" fill="currentColor"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
music:'<path d="M9 18V5l11-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/>',
vol:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 5 6M22 9l-5 6"/>',
pin:'<path d="M12 21s-7-6-7-11.500a7 7 0 0 1 14 0C19 15 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 21h4"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900 7 7M17 17l2.100 2.100M4.900 19.100 7 17M17 7l2.100-2.100"/>',
shield:'<path d="M12 3 4 6v6c0 5 3.500 8 8 9 4.500-1 8-4 8-9V6z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
eyeoff:'<path d="M3 3l18 18M10.500 6.200A9 9 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3 3.500M6.300 6.800C3.700 8.500 2 12 2 12s4 7 10 7c1.600 0 3-.4 4.300-1"/>',
star:'<path d="m12 3 2.800 5.700 6.200.9-4.500 4.400 1 6.200L12 17.200 6.500 20.200l1-6.200L3 9.600l6.200-.9z"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
user2:'<circle cx="9" cy="8" r="3.500"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.500 3.500 0 0 1 0 7M22 20c0-3-1.500-5-4-5.700"/>',
ban:'<circle cx="12" cy="12" r="9"/><path d="m5.600 5.600 12.800 12.800"/>',
msg:'<path d="M3 5h18v12H8l-5 4z"/>',
phone:'<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3z"/>',
dl:'<path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',
flag:'<path d="M5 21V4h12l-2 4 2 4H5"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
link:'<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
moon:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',
play:'<path d="m7 4 13 8-13 8z" fill="currentColor"/>',
pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',
smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14s1.500 2.500 4 2.500 4-2.500 4-2.500"/><circle cx="9" cy="10" r=".8" fill="currentColor"/><circle cx="15" cy="10" r=".8" fill="currentColor"/>',
poll:'<path d="M4 6h10M4 12h16M4 18h7"/>',
q:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .9-1 1.700M12 17v.1"/>',
list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
rot:'<path d="M3 12a9 9 0 1 0 3-6.700L3 8"/><path d="M3 3v5h5"/>',
live:'<circle cx="12" cy="12" r="3"/><path d="M7 7a7 7 0 0 0 0 10M17 7a7 7 0 0 1 0 10"/>',
at:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
clip:'<path d="m21 11-8.500 8.500a5 5 0 0 1-7-7L14 4a3.500 3.500 0 0 1 5 5l-8.500 8.500a2 2 0 0 1-3-3L15 7"/>',
phoff:'<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2zM3 3l18 18"/>',
micoff:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M3 3l18 18"/>',
tag:'<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.500" cy="7.500" r="1.500"/>'
};
function ic(n,fill,s=24,sw=1.8){const k=fill&&P[n+'f']?n+'f':n;const f=fill&&!P[n+'f']?'currentColor':'none';return `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${f}" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`}
const VER='<svg class="ver" viewBox="0 0 24 24"><path fill="#0095f6" d="M12 1.500l2.600 1.700 3.100-.3 1.200 2.900 2.700 1.600-.6 3.100L22 12l-1.500 2.500.6 3.100-2.700 1.600-1.200 2.900-3.100-.3L12 22.500l-2.600-1.700-3.100.3-1.200-2.900-2.700-1.600.6-3.100L2 12l1.500-2.500-.6-3.100 2.700-1.600 1.200-2.900 3.100.3z"/><path d="m8 12.300 2.800 2.700L16 9.500" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* generated artwork (no external assets) */
const PALS=[['#ff9a8b','#ff6a88','#4a1942','#ffe29f'],['#667eea','#764ba2','#1b1b3a','#f6d365'],['#43cea2','#185a9d','#0b2447','#fff1a8'],['#f7971e','#ffd200','#c94b4b','#ffffff'],['#a18cd1','#fbc2eb','#3b2667','#fff6b7'],['#2c5364','#203a43','#0f2027','#ffd194'],['#ee9ca7','#ffdde1','#7b4397','#ffffff'],['#56ab2f','#a8e063','#134e5e','#fffbd5']];
function rng(s){let a=(s*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const AC=new Map();
function art(s){if(AC.has(s))return AC.get(s);const r=rng(s*97+13),P=PALS[s%PALS.length],ty=Math.floor(s/PALS.length)%4;
let o=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 750'><defs><linearGradient id='g' x1='0' y1='0' x2='.35' y2='1'><stop offset='0' stop-color='${P[0]}'/><stop offset='.55' stop-color='${P[1]}'/><stop offset='1' stop-color='${P[2]}'/></linearGradient></defs><rect width='600' height='750' fill='url(#g)'/>`;
if(ty===0){o+=`<circle cx='${150+r()*300}' cy='${220+r()*60}' r='${70+r()*40}' fill='${P[3]}' opacity='.92'/>`;[['#0003',420],['#0005',500],['#0007',590]].forEach(([c,y],i)=>{let d=`M0 750V${y}`;for(let x=0;x<=600;x+=75)d+=`L${x} ${y-r()*120-20*i}`;o+=`<path d='${d}V750Z' fill='${P[2]}' opacity='${.35+i*.25}'/>`})}
else if(ty===1){for(let i=0;i<9;i++)o+=`<circle cx='${r()*600}' cy='${r()*750}' r='${30+r()*140}' fill='${P[i%4]}' opacity='${.18+r()*.4}'/>`;o+=`<circle cx='300' cy='375' r='90' fill='none' stroke='#fff' stroke-width='3' opacity='.6'/>`}
else if(ty===2){for(let i=0;i<8;i++){const y=250+i*62;o+=`<path d='M0 ${y}Q150 ${y-50-r()*40} 300 ${y}T600 ${y}V750H0Z' fill='${P[i%3]}' opacity='${.22+i*.07}'/>`}o+=`<circle cx='${100+r()*400}' cy='150' r='60' fill='${P[3]}' opacity='.9'/>`}
else{let x=0;while(x<600){const w=40+r()*60,h=150+r()*380;o+=`<rect x='${x}' y='${750-h}' width='${w-4}' height='${h}' fill='${P[2]}' opacity='${.55+r()*.4}'/>`;for(let j=0;j<h/30;j++)if(r()>.55)o+=`<rect x='${x+8+r()*(w-26)}' y='${750-h+10+j*28}' width='7' height='9' fill='${P[3]}' opacity='.9'/>`;x+=w}o+=`<circle cx='480' cy='140' r='50' fill='${P[3]}' opacity='.85'/>`}
o+='</svg>';const u='data:image/svg+xml;utf8,'+encodeURIComponent(o);AC.set(s,u);return u}
const mSrc=m=>m.art!=null?art(m.art):m.src;
const FILTERS=[['Normal','none'],['Clarendon','contrast(1.2) saturate(1.35)'],['Moon','grayscale(1) contrast(1.1) brightness(1.1)'],['Warm','sepia(.35) saturate(1.3) hue-rotate(-10deg) brightness(1.03)']];
const fstyle=f=>(FILTERS.find(x=>x[0]===f)||FILTERS[0])[1];

/* ================= DATA ================= */
let DB;
const blank=()=>({v:1,users:[],posts:[],stories:[],dms:{},notifs:{},seen:{},deleted:[],session:null,theme:'dark',seeded:false});
let saveT=0,saveWarned=0;
function load(){try{const raw=localStorage.getItem(LS);if(raw){const d=JSON.parse(raw);if(d&&d.v)return d}}catch(e){try{localStorage.setItem(LS+'.corrupt',localStorage.getItem(LS))}catch(_){}}return blank()}
function prune(){DB.deleted=DB.deleted.slice(-5);Object.keys(DB.seen).forEach(k=>{DB.seen[k]=DB.seen[k].slice(-200)});Object.values(DB.notifs).forEach(l=>{if(l.length>60)l.splice(60)})}
function persist(){saveT=0;if(!DB)return false;const run=()=>localStorage.setItem(LS,JSON.stringify(DB));try{run();saveWarned=0;return true}catch(e){try{prune();run();return true}catch(e2){if(!saveWarned){saveWarned=1;toast('Storage is full - delete some posts or photos to keep saving')}return false}}}
function save(){if(!saveT)saveT=setTimeout(persist,200);if(typeof synSoon==='function')synSoon()}
function flush(){if(saveT){clearTimeout(saveT);persist()}}
const defS=()=>({twofa:false,savedLogin:true,hideCounts:false,archive:true,download:false,reduceMotion:false,lang:'en',dataSaver:false,sensitive:'standard',msgReplies:'everyone',tags:'everyone',commentsWho:'everyone',hiddenOn:true,limit:false,pro:false,pauseAll:false,nPosts:true,nStories:true,nComments:true,nMsgs:true,nLive:true,activity:true,readReceipts:true,private:false,time:{},reminder:0,history:[],phone:'',dob:''});
function mkUser(o){return Object.assign({id:rid(),username:'',name:'',email:'',pass:'',bio:'',link:'',cat:'',country:'',avatar:null,seed:1+rnd(90),verified:false,bot:false,joined:Date.now(),followers:[],following:[],fBase:0,gBase:0,saved:[],hidden:[],muted:[],blocked:[],restricted:[],favorites:[],closeFriends:[],hiddenWords:[],highlights:[],note:null,online:false,s:defS()},o)}
const me=()=>DB&&DB.users.find(u=>u.id===DB.session);
const U=id=>(id&&id.length>2&&id[0]==='g'&&id[1]==='_')?GU(id):DB.users.find(u=>u.id===id);
const GRP=()=>(DB.groups=DB.groups||{});const GUC={};
function groupAv(n,id){const P=['#f58529','#dd2a7b','#8134af','#515bd4','#0aa5a5','#1ba85f'];let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))>>>0;const a=P[h%6],b=P[(h>>3)%6];return 'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='a' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='100' height='100' fill='url(#a)'/><text x='50' y='66' font-size='46' font-family='Arial' font-weight='700' text-anchor='middle' fill='#fff'>${(n||'G').trim()[0].toUpperCase().replace(/[<>&]/g,'')}</text></svg>`)}
function GU(id){const g=GRP()[id];if(!g)return null;const k=g.name+'|'+g.mem.length+'|'+(g.dp?1:0);let o=GUC[id];if(o&&o._k===k)return o;
 return GUC[id]={_k:k,id,grp:true,username:g.name.toLowerCase().replace(/\s+/g,'_'),name:g.name,avatar:g.dp||groupAv(g.name,id),bio:'',followers:[],following:[],s:{},verified:false,online:false,note:null,bot:false,seed:3,country:'',blocked:[]}}
const isG=o=>typeof o==='string'&&o.startsWith('g_');
const gmeta=g=>({id:g.id,n:g.name,mem:g.mem,own:g.owner,ts:g.ts||0});
const Pst=id=>DB.posts.find(p=>p.id===id);
function avSrc(u){if(u.avatar)return u.avatar;const P=PALS[(u.seed||1)%PALS.length],l=(u.name||u.username||'?').trim()[0]?.toUpperCase()||'?';return 'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='a' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${P[0]}'/><stop offset='1' stop-color='${P[2]}'/></linearGradient></defs><rect width='100' height='100' fill='url(#a)'/><text x='50' y='67' font-size='46' font-family='Arial' font-weight='700' fill='#fff' text-anchor='middle'>${esc(l)}</text></svg>`)}
const av=(u,s=40,ring='',extra='')=>`<div class="av ${ring}" style="--s:${s}px"><img src="${avSrc(u)}" alt="" loading="lazy">${extra}</div>`;
async function hash(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('gramly:'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of 'gramly:'+s)h=(h*33)^c.charCodeAt(0);return 'x'+(h>>>0).toString(16)}}

/* ---- seed content (demo people, NOT logins) ---- */
const BOT_C=['Love this 😍','Wow, stunning shot!','This is so good 🔥','Goals 🙌','Where was this taken?','Amazing colors!','Obsessed with this ✨','Need to go here asap','Pure vibes 💯','Beautiful 🤍'];
const BOT_R=['Haha love that 😄','Totally! Tell me more','That\'s awesome 🔥','Let\'s catch up soon!','Ahh yes 🙌','Sending good vibes ✨','Ok noted 👍','Wow, really? 😮'];
function purgeDemo(){
 if(DB.yt){DB.yt={on:false,key:'',ts:0,items:[],likes:[],saves:[],reps:[]}}
 const bots=new Set(DB.users.filter(u=>u.bot||/^b\d+$/.test(u.id)).map(u=>u.id));
 if(bots.size){
  DB.users=DB.users.filter(u=>!bots.has(u.id));
  const pids=new Set(DB.posts.filter(p=>bots.has(p.uid)).map(p=>p.id));
  DB.posts=DB.posts.filter(p=>!bots.has(p.uid));
  DB.posts.forEach(p=>{p.likes=(p.likes||[]).filter(x=>!bots.has(x));p.comments=(p.comments||[]).filter(c=>!bots.has(c.uid));if(p.base)p.base=0});
  DB.stories=DB.stories.filter(x=>!bots.has(x.uid));
  bots.forEach(b=>{delete DB.dms[b]});
  Object.keys(DB.dms||{}).forEach(k=>{if(bots.has(k))delete DB.dms[k]});
  Object.values(DB.notifs||{}).forEach((a,i,all)=>{});
  Object.keys(DB.notifs||{}).forEach(k=>{DB.notifs[k]=(DB.notifs[k]||[]).filter(n=>!bots.has(n.from)&&!bots.has(n.uid))});
  DB.users.forEach(u=>{['followers','following','saved','hidden','muted','blocked','restricted','favorites','closeFriends'].forEach(f=>{if(Array.isArray(u[f]))u[f]=u[f].filter(x=>!bots.has(x)&&!pids.has(x))});u.highlights=(u.highlights||[]);u.fBase=0;u.gBase=0});
 }
 DB.users.forEach(u=>{u.fBase=0;u.gBase=0});
 DB.seeded=true;DB.hlSeeded=true;
}
function seedWorld(){
 const now=Date.now(),H=36e5;
 const B=[['aria.lens','Aria Lens','📷 Street & light photographer\nChasing golden hours ✨','Photographer',1,12400,0,'Golden hour only',1],
 ['nomad.jay','Jay Nomad','🌍 41 countries · slow travel\nBackpack, notebook, repeat','Travel blogger',2,88300,0,'Offline mode on 🏔',1],
 ['chef.mira','Mira Cooks','🍝 Recipes you can actually make\nCookbook out now','Chef',3,356000,1,'',0],
 ['pixel.pup','Biscuit the Pup','🐶 Professional good boy\nDM for treats','Pet',4,41900,0,'Zoomies 🐾',1],
 ['urban.sketch','Urban Sketch Co.','✏️ Drawing cities one line at a time','Artist',5,9200,0,'',0],
 ['fit.with.kai','Kai Moreno','💪 Strength coach · 5am club\nTrain smart','Fitness trainer',6,127000,1,'Leg day…',1],
 ['luna.reads','Luna','📚 Book reviews & cozy corners','Writer',7,5400,0,'',0],
 ['coffee.lab','Coffee Lab','☕ Small-batch roasters\nBrew guides weekly','Coffee shop',0,23100,0,'',1]];
 B.forEach((b,i)=>DB.users.push(mkUser({id:'b'+(i+1),bot:true,country:['Portugal','Japan','United States','Canada','Greece','Iceland','Morocco','South Africa'][i],username:b[0],name:b[1],bio:b[2],cat:b[3],seed:b[4]||8,fBase:b[5],verified:!!b[6],note:b[7]?{text:b[7],ts:now-rnd(20)*H}:null,online:!!b[8],gBase:200+rnd(600),joined:now-(400+i*60)*24*H,link:i%2?b[0].split('.')[0]+'.com':''})));
 const loc=['Lisbon, Portugal','Kyoto, Japan','Brooklyn, NY','Banff National Park','Santorini, Greece','Reykjavík','Marrakech','Cape Town'];
 const cap=['Golden hour never disappoints ✨ #goldenhour #photography','Slow mornings and long roads. #travel #wanderlust','Sunday pasta, the only plan. 🍝 #homecooking #pasta','Someone said "walk"? 🐾 #dogsofgram','Rooftops of the old town in 20 minutes of ink. #sketch #urbansketch','Rise and grind. 5am club #fitness #strength','Cozy chapter, warm light, tea. 📖 #bookstagram','Pour-over, light roast, zero regrets. ☕ #coffee','City lights after the rain. #nightphotography #city','Found the quietest beach on the coast 🌊 #beach #travel','New recipe up on the blog — link in bio! #recipe','Training day: heavy singles and good music 🎧 #gym'];
 const defs=[[0,[0,8,16],0,0,2],[1,[9,17],1,1,5],[2,[2,10],2,2,9],[3,[3],3,3,12],[4,[4,12,20],4,4,20],[5,[5],5,5,26],[6,[6,14],6,6,30],[7,[15],7,7,34],[0,[24],8,0,40],[1,[26,34],9,1,48],[2,[18],10,2,54],[5,[13],11,5,60]];
 defs.forEach((d,i)=>DB.posts.push({id:'p'+(i+1),uid:'b'+(d[0]+1),type:'post',media:d[1].map(a=>({art:a,filter:i%4==1?'Clarendon':i%5==2?'Warm':'Normal'})),caption:cap[d[2]],loc:loc[d[3]],audio:i==3?'Original audio · Biscuit the Pup':'',ts:now-d[4]*H,likes:[],base:300+rnd(9000),comments:[],hideLikes:false,noComments:false,sens:i==11}));
 const RE=[[0,'Golden hour sync 🌅','Original audio · aria.lens',3,18000],[1,'POV: sunrise from the summit 🏔','Peaceful Piano · Ludo',7,42000],[2,'30-second carbonara 🍝','Cooking Beats · Mira',11,96000],[3,'Biscuit vs the vacuum 😂','Funny Moments · Pup',15,230000],[5,'Morning mobility flow','Lofi Gym · Kai',22,31000],[7,'Latte art for beginners ☕','Chill Beats',28,12000]];
 RE.forEach((r,i)=>DB.posts.push({id:'r'+(i+1),uid:'b'+(r[0]+1),type:'reel',media:[{art:40+i*7,filter:'Normal'}],caption:r[1]+' #reels',loc:'',audio:r[2],ts:now-r[3]*H,likes:[],base:r[4],comments:[],hideLikes:false,noComments:false}));
 DB.posts[0].comments.push({id:rid(),uid:'b2',text:'This light! 😍',ts:now-H,likes:[]},{id:rid(),uid:'b4',text:'Where is this??',ts:now-H*.8,likes:[]});
 DB.posts[2].comments.push({id:rid(),uid:'b8',text:'Need this recipe now',ts:now-H*5,likes:[]});
 const SB=[[0,[[2,'Morning walk ☀️',0]],0],[1,[[3,'Next stop: Porto'],[9,'']],1],[2,[[4,'Fresh pasta day 🍝']],0],[3,[[5,'Zoomies!!']],1],[5,[[6,'5am. Who\'s up?']],0],[7,[[8,'New beans in']],0]];
 SB.forEach(s=>s[1].forEach((it,j)=>DB.stories.push({id:rid(),uid:'b'+(s[0]+1),ts:null,art:it[0]+10+s[0]*3,text:it[1],stk:j===0&&s[0]===1?[{k:'poll',q:'Porto or Lisbon next?',a:'Porto',b:'Lisbon',v:{}}]:j===0&&s[0]===2?[{k:'loc',name:'Mira\'s Kitchen'}]:[],aud:s[2]&&j===0?'cf':'all',likes:[]})));
 DB.seeded=true;
}
function seedFor(u){u.following=[];u.favorites=[];DB.notifs[u.id]=[]}

/* ================= UI INFRA ================= */
const ACT={},ACT_IN={};
let toastT;
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2600)}
function sheet(fn,cls=''){const w=document.createElement('div');w.className='sw';w.innerHTML=`<div class="bk" data-a="sclose"></div><div class="sh ${cls}"><i class="hdl"></i><div class="sb"></div></div>`;const b=$('.sb',w);const o={el:w,body:b,close(){if(w._c)return;w._c=1;w.classList.remove('in');w.classList.add('out');setTimeout(()=>w.remove(),300);o.onclose&&o.onclose()},refresh(){const sc=b.scrollTop;b.innerHTML=fn(o);b.scrollTop=sc}};w._o=o;b.innerHTML=fn(o);$('#layer').append(w);requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add('in')));return o}
const PG=[];
const hdr=(title,right='')=>`<div class="pgh"><button data-a="back" aria-label="Back">${ic('back',0,26)}</button><h2 ${right?'style="margin-right:0"':''}>${title}</h2>${right||''}</div>`;
function page(fn,opt={}){const el=document.createElement('section');el.className='pg';el.style.zIndex=30+PG.length;
 const o={el,fn,dm:opt.dm,prof:opt.prof,chat:opt.chat,pid:opt.pid,onclose:opt.onclose,refresh(){if(opt.onrefresh){opt.onrefresh(o);return}const b=$('.pgb',el),sc=b?b.scrollTop:0;el.innerHTML=fn(o);const nb=$('.pgb',el);if(nb)nb.scrollTop=sc;opt.after&&opt.after(o)}};
 el.innerHTML=fn(o);$('#layer').append(el);PG.push(o);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('in')));opt.after&&opt.after(o);return o}
function popPage(){const o=PG.pop();if(!o)return;o.el.classList.remove('in');o.el.classList.add('out');setTimeout(()=>o.el.remove(),320);o.onclose&&o.onclose();const t=PG[PG.length-1];if(t)t.refresh();syncAudio()}
const refreshTop=()=>PG.length&&PG[PG.length-1].refresh();
function modal(inner){const m=document.createElement('div');m.className='md';m.innerHTML=`<div>${inner}</div>`;$('#layer').append(m);return m}
function confirmM(title,msg,ok='OK',danger){return new Promise(res=>{const m=modal(`<h3>${esc(title)}</h3><p>${esc(msg)}</p><div class="bt"><button data-r="0">Cancel</button><button data-r="1" class="${danger?'d':'p'}">${esc(ok)}</button></div>`);m.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){m.remove();res(b.dataset.r==='1')}else if(e.target===m){m.remove();res(false)}})})}
function ask(title,fields,ok='Done',msg=''){return new Promise(res=>{const m=modal(`<h3>${esc(title)}</h3>${msg?`<p>${esc(msg)}</p>`:''}<div class="fl">${fields.map((f,i)=>f.area?`<textarea rows="3" data-i="${i}" placeholder="${esc(f.ph||'')}" maxlength="${f.max||300}">${esc(f.val||'')}</textarea>`:`<input data-i="${i}" type="${f.type||'text'}" placeholder="${esc(f.ph||'')}" value="${esc(f.val||'')}" maxlength="${f.max||100}" autocapitalize="none">`).join('')}</div><div class="bt"><button data-r="0">Cancel</button><button data-r="1" class="p">${esc(ok)}</button></div>`);
 const get=()=>fields.map((f,i)=>$(`[data-i="${i}"]`,m).value.trim());
 m.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){const v=b.dataset.r==='1'?get():null;m.remove();res(v)}else if(e.target===m){m.remove();res(null)}});
 m.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){const v=get();m.remove();res(v)}});
 const f=$('[data-i]',m);f&&setTimeout(()=>f.focus(),60)})}
function textModal(title,body){const m=modal(`<h3>${esc(title)}</h3><div class="mb">${body}</div><div class="bt"><button data-r="1" class="p">Close</button></div>`);m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-r]'))m.remove()})}
function scaleImg(url,max){return new Promise(res=>{const i=new Image();i.onload=()=>{const k=Math.min(1,Math.min(max,1080)/Math.max(i.width,i.height));const c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.72))};i.onerror=()=>res(null);i.src=url})}
function pickImages(multi,max,cb){const f=$('#fileIn');f.multiple=!!multi;f.value='';f.onchange=async()=>{const out=[];const lim=me()&&me().s.dataSaver?Math.min(max,640):max;for(const file of [...f.files].slice(0,10)){const url=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(file)});const s=await scaleImg(url,lim);if(s)out.push(s)}if(out.length)cb(out)};f.click()}
function copyText(s){try{navigator.clipboard.writeText(s).then(()=>toast('Link copied'),()=>fb())}catch(e){fb()}function fb(){const a=document.createElement('textarea');a.value=s;document.body.append(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();toast('Link copied')}}
function applyTheme(){const th=DB.theme==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):DB.theme;document.documentElement.dataset.theme=th;{let m=$('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}m.content=th==='dark'?'#000000':'#ffffff'}}
const applyPrefs=()=>{const s=me()&&me().s;document.body.classList.toggle('reduce',!!(s&&s.reduceMotion));document.body.classList.toggle('saver',!!(s&&s.dataSaver))};
const closeAll=()=>{$('#layer').innerHTML='';PG.length=0};

/* ================= AUTH ================= */
const unFmt=v=>String(v).toLowerCase().replace(/[^a-z0-9._]/g,'').slice(0,30);
const unOK=u=>/^[a-z0-9._]{3,30}$/.test(u)&&!/^\.|\.$|\.\./.test(u);
const UN_MSG="Usernames can only use lowercase letters, numbers, periods and underscores. They can't start or end with a period or have two periods in a row (3–30 characters).";
function showAuth(mode,add){
 closeAll();const a=$('#auth');a.classList.remove('hide');$('#shell').classList.add('hide');
 const su=mode==='signup';
 a.innerHTML=`<div class="logo">Muhu</div>${su?'<div class="sub">Sign up to see photos and videos from your friends.</div>':''}<form id="af" autocomplete="off">${su?`<input name="name" placeholder="Full name" maxlength="40" required><input name="username" placeholder="Username" maxlength="30" required autocapitalize="none" autocorrect="off" spellcheck="false" data-input="unfmt">`:''}<input name="${su?'email':'id'}" placeholder="${su?'Email':'Username or email'}" ${su?'type="email"':''} required autocapitalize="none"><input name="pass" type="password" placeholder="Password" required ${su?'minlength="6"':''}>${su?'<input name="pass2" type="password" placeholder="Confirm password" required>':''}<div class="err" id="aerr"></div><button class="btn" type="submit">${su?'Sign up':'Log in'}</button></form><div class="swap">${su?'Have an account? <b data-a="authmode" data-m="login">Log in</b>':'Don\'t have an account? <b data-a="authmode" data-m="signup">Sign up</b>'}</div>${su?'':'<div class="swap"><b data-a="forgot">Forgot password?</b></div>'}${add?'<div class="swap"><b data-a="authcancel">Cancel</b></div>':''}`;
 a._add=add;
 $('#af').onsubmit=async ev=>{ev.preventDefault();const f=Object.fromEntries(new FormData(ev.target));const err=m=>{$('#aerr').textContent=m;if(m&&!su){const pp=$('#af input[name=pass]');if(pp)pp.value=''}};err('');
  const btn=$('#af button.btn');if(btn)btn.disabled=true;const done=()=>{if(btn)btn.disabled=false};
  try{
  if(su){const un=f.username.trim().toLowerCase();
   if(!unOK(un))return err(UN_MSG);
   if(DB.users.some(u=>u.username===un))return err('That username is taken.');
   const em=f.email.trim().toLowerCase();if(!mailRe.test(em))return err('Enter a valid email address.');
   if(f.pass.length<6)return err('Password must be at least 6 characters.');if(f.pass!==f.pass2)return err('Passwords do not match.');
   try{if(await sbFindUser(un))return err('That username is taken.')}catch(e){return err(sbErr(e))}
   let sg;try{sg=await sbSignup(em,f.pass,{un,name:f.name.trim()})}catch(e){return err(NETRE.test(e.message)?sbErr(e):e.message)}
   const fin=s=>{const u=mkUser({id:s.user.id,name:f.name.trim(),username:un,email:em,ae:em});DB.users.push(u);seedFor(u);DB.tok[u.id]=tokOf(s);e2Login(u.id,f.pass).catch(()=>{});DB.session=u.id;save();flush();enterApp();synSoon(100)};
   if(sg.access_token)return err('Email verification is switched off on the server, so accounts cannot be created.');askCode(a,em,fin)}
  else{const id=f.id.trim().toLowerCase();let ae=null,j=null;
   if(id.includes('@'))ae=id;
   else{const lu=DB.users.find(x=>!x.bot&&x.username===id);if(lu&&lu.ae&&!isSynAe(lu.ae))ae=lu.ae}
   if(ae){try{j=await sbLogin(ae,f.pass)}catch(e){
     if(e.message==='unconfirmed'){try{await sbResend(ae)}catch(x){return err(x.message)}return askCode(a,ae,s2=>{loginFin(a,s2,f.pass,{ae,verified:true})})}
     return err(e.message==='bad'?'Incorrect username/email or password.':sbErr(e))}}
   else{const r=await srvOp('login',{id,pass:f.pass});
    if(r.s===200&&r.j&&r.j.session&&r.j.session.access_token)j=r.j.session;
    else if(r.s===0)return err("Can't reach the server. Check your internet.");
    else if(r.j&&r.j.err==='unconfirmed')return err('Confirm your email first, then log in.');
    else if(r.s===401||(r.j&&r.j.err==='bad'))return err('Incorrect username or password.');
    else return err('Username login needs a server update. Log in with your email for now.')}
   await loginFin(a,j,f.pass,{ae:ae||(j.user&&j.user.email),verified:false})}
  }finally{done()}}}
ACT.forgot=async()=>{
 const r=await ask('Reset password',[{ph:'Username or email address'}],'Send code','We will email a 6-digit code to the email of this account. If you log in on a new phone after this, chats that were only on your old phone will not appear there, unless you saved a chat backup (Settings > Chat backup).');
 if(!r)return;const id=r[0].trim().toLowerCase();if(!id)return;const viaMail=id.includes('@');
 if(viaMail&&!mailRe.test(id))return toast('Enter a valid email address');
 if(!viaMail&&!unOK(id))return toast('Enter a valid username or email');
 if(viaMail){const x=await sbRaw('/auth/v1/recover',{m:'POST',b:{email:id}});if(!x.ok&&x.s!==400)return toast(x.s===429?'Too many tries. Wait a minute.':'Could not send the code. Try again.')}
 else{const x=await srvOp('recover',{id});if(x.s===0)return toast("Can't reach the server. Check your internet.");if(x.s===429)return toast('Too many tries. Wait a minute.');if(x.s!==200)return toast('Username reset needs a server update. Use your email for now.')}
 toast('If this account exists, a code was sent');
 for(let i=0;i<4;i++){
  const c=await ask('Enter the code',[{ph:'6-digit code',max:8},{ph:'New password (6+ characters)',type:'password'},{ph:'Confirm new password',type:'password'}],'Reset password','Check the email of your account.');
  if(!c)return;if(c[1].length<6){toast('Password must be at least 6 characters');continue}if(c[1]!==c[2]){toast('Passwords do not match');continue}
  let sess=null;
  if(viaMail){const v=await sbRaw('/auth/v1/verify',{m:'POST',b:{type:'recovery',email:id,token:c[0].trim()}});
   if(!v.ok||!v.j||!v.j.access_token){toast('Wrong or expired code');continue}
   const u=await sbRaw('/auth/v1/user',{m:'PUT',b:{password:c[1]},h:{Authorization:'Bearer '+v.j.access_token}});
   if(!u.ok){toast('Could not set the new password. Try again.');return}sess=v.j}
  else{const x=await srvOp('reset',{id,token:c[0].trim(),pass:c[1]});
   if(x.s===200&&x.j&&x.j.session&&x.j.session.access_token)sess=x.j.session;
   else if(x.j&&x.j.err==='code'){toast('Wrong or expired code');continue}
   else{toast('Could not reset the password. Try again.');return}}
  try{const k=DB.e2&&DB.e2[sess.user.id];if(k&&k.priv){k.wrap=await e2Wrap(k.priv,c[1]);save()}}catch(e){}
  toast('Password changed. Logging in…');
  const rr=await loginDone(sess,c[1],{ae:sess.user.email,verified:true}).catch(()=>null);
  if(!rr||rr.need||rr.err){showAuth('login');toast('Password changed. Log in with the new password.')}
  return}};
async function srvOp(op,body){try{const r=await fetch(SB_URL+'/functions/v1/hyper-handler',{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+SB_KEY},body:JSON.stringify(Object.assign({op},body))});let j=null;try{j=await r.json()}catch(e){}return{s:r.status,j}}catch(e){return{s:0,j:null}}}
async function sbOtp(em){const r=await sbRaw('/auth/v1/otp',{m:'POST',b:{email:em,create_user:false}});if(!r.ok)throw new Error(r.s===429?'Too many tries. Wait a minute.':'Could not send the code. Try again.')}
async function sbVerifyAny(em,code){for(const t of ['email','magiclink']){const r=await sbRaw('/auth/v1/verify',{m:'POST',b:{type:t,email:em,token:code}});if(r.ok&&r.j&&r.j.access_token)return r.j}throw new Error('Wrong or expired code.')}
const ROLE=uid=>(DB.role&&DB.role[uid])||'f';
const lim=()=>{const m=me();return !!m&&ROLE(m.id)==='l'};
const LIMMSG="This isn't your main account. Link this phone first.";
let OTPPEND=null;
ACT.otpskip=()=>{const p=OTPPEND;OTPPEND=null;if(p)loginFin(p.a,p.j,p.pass,Object.assign({},p.o,{skip:1}))};
async function loginFin(a,j,pass,o){const setErr=m=>{const e=$('#aerr');if(e)e.textContent=m};
 try{
  if(!o.verified&&!o.skip&&!(DB.role&&DB.role[j.user.id]==='f')){const em0=((j.user&&j.user.email)||o.ae||'').toLowerCase();try{await sbOtp(em0)}catch(e){setErr(e.message);return}OTPPEND={a,j,pass,o};askCode(a,em0,s2=>{OTPPEND=null;loginFin(a,s2,pass,{ae:em0,verified:true})},'opt');return}
const r=await loginDone(j,pass,o);
  if(r&&r.need){const em=r.email;try{await sbOtp(em)}catch(e){setErr(e.message);return}askCode(a,em,s2=>{loginFin(a,s2,pass,{ae:em,verified:true})},'dev');return}
  if(r&&r.err)setErr(r.err)}catch(e){setErr(sbErr(e))}}
async function loginDone(j,pass,o){
 const uid=j.user.id,em=((j.user&&j.user.email)||o.ae||'').toLowerCase();
 DB.tok=DB.tok||{};DB.role=DB.role||{};DB.cut=DB.cut||{};DB.devSince=DB.devSince||{};DB.tok[uid]=tokOf(j);
 const had=DB.role[uid];let role=(o.verified||had==='f')?'f':'l';
 const hd={Authorization:'Bearer '+j.access_token};
 let L=null;try{const r=await sbRaw('/rest/v1/docs?select=id,data&coll=eq.dev&deleted=eq.false&owner=eq.'+uid,{h:hd});if(r.ok&&Array.isArray(r.j))L=r.j.filter(x=>x.data)}catch(e){}
 const bail=()=>{delete DB.tok[uid];save();showAuth('login');return{cancel:1}};
 let since=Date.now();
 if(L){const fresh=x=>Date.now()-(x.data.ts||0)<30*864e5,here=L.find(x=>x.id===DEVID),act=L.filter(x=>x.id!==DEVID&&fresh(x));
  if(here)since=here.data.since!=null?here.data.since:0;
  if(!here&&act.length>=2){
   if(!o.verified){delete DB.tok[uid];return{need:1,email:em}}
   const old=act.slice().sort((x,y)=>(x.data.since||0)-(y.data.since||0)),kick=old[old.length-1];
   if(!await confirmM('Device limit reached','Your account is on 2 devices. Log out "'+(kick.data.n||'Device')+'" to continue on this phone?','Log out & continue',true))return bail();
   const rr=await sbRaw('/rest/v1/docs?on_conflict=coll,id',{m:'POST',h:Object.assign({Prefer:'resolution=merge-duplicates,return=minimal'},hd),b:[{coll:'dev',id:kick.id,to_uid:null,data:null,deleted:true}]});
   if(!rr.ok){toast('Could not log out the other device. Try again.');return bail()}
   role='f'}}
 DB.role[uid]=role;DB.devSince[uid]=since;if(role==='f'&&!had&&o.verified)DB.cut[uid]=Date.now();
 if(L){try{await sbRaw('/rest/v1/docs?on_conflict=coll,id',{m:'POST',h:Object.assign({Prefer:'resolution=merge-duplicates,return=minimal'},hd),b:[{coll:'dev',id:DEVID,to_uid:null,data:{n:devName(),ts:Date.now(),since,r:role},deleted:false}]}).then(r0=>{if(r0.ok){DB.devReg=DB.devReg||{};DB.devReg[uid]=1}})}catch(e){}}
 await e2Login(uid,pass).catch(()=>{});let u=U(uid);
 if(!u){let d=null;try{const r=await sbRaw('/rest/v1/docs?select=data&coll=eq.profile&id=eq.'+uid,{h:hd});d=r.j&&r.j[0]&&r.j[0].data}catch(e){}
  if(d){u=userFromDoc(uid,d);u.ae=u.ae||em;u.email=u.email||em}
  else{const md=j.user.user_metadata||{};u=mkUser({id:uid,name:md.name||md.un||'User',username:md.un||em.split('@')[0].replace(/[^a-z0-9._]/g,'').slice(0,30)||'user',email:em,ae:em});seedFor(u)}
  DB.users.push(u)}
 if(u.s&&u.s.twofa){const code=String(100000+rnd(900000));toast('Demo security code: '+code);const r=await ask('Two-factor authentication',[{ph:'6-digit code',max:6}],'Confirm','Enter the code we sent you (shown in the toast for this demo).');if(!r||r[0]!==code)return{err:'Invalid security code.'}}
 DB.session=u.id;save();flush();enterApp();synSoon(100);
 if(role==='l')setTimeout(()=>toast('Logged in. This phone is not linked yet, so chats are locked.'),1200);
 return{ok:1}}
function askCode(a,em,fin,kind){
 a.innerHTML=`<div class="logo">Muhu</div><div class="sub">${kind==='dev'?'Your account is already on 2 devices. ':kind==='opt'?'Verify OTP. ':''}We sent a code to <b>${esc(em)}</b>. ${kind==='dev'?'':kind==='opt'?'Verified phones can use every feature, including messages.':'Enter it below to confirm your email.'}</div><form id="cf" autocomplete="off"><input name="code" inputmode="numeric" autocomplete="one-time-code" placeholder="Confirmation code" maxlength="10" required><div class="err" id="aerr"></div><button class="btn" type="submit">Confirm</button></form><div class="swap"><b id="rs">Resend code</b></div>${kind==='opt'?'<div class="swap"><b data-a="otpskip">Skip. Continue with password only</b></div><div class="swap"><b data-a="authmode" data-m="login">Cancel</b></div>':kind==='dev'?'<div class="swap"><b data-a="authmode" data-m="login">Cancel</b></div>':'<div class="swap"><b data-a="authmode" data-m="signup">Use a different email</b></div>'}`;
 const rs=$('#rs'),err=m=>{$('#aerr').textContent=m};let t=0,iv=0;
 const tick=()=>{if(!rs.isConnected){clearInterval(iv);return}if(t>0){rs.textContent='Resend code in '+t+'s';rs.style.opacity='.5';t--}else{clearInterval(iv);rs.textContent='Resend code';rs.style.opacity=''}};
 const cool=n=>{t=n;clearInterval(iv);tick();iv=setInterval(tick,1000)};cool(45);
 rs.onclick=async()=>{if(t>0||rs.dataset.b)return;rs.dataset.b='1';err('');try{if(kind)await sbOtp(em);else await sbResend(em);err('A new code was sent.');cool(60)}catch(e){err(NETRE.test(e.message)?sbErr(e):e.message)}finally{delete rs.dataset.b}};
 $('#cf').onsubmit=async ev=>{ev.preventDefault();err('');const c=String(new FormData(ev.target).get('code')).replace(/\D/g,'');if(c.length<6)return err('Enter the code from your email.');
  const b=$('#cf button.btn');b.disabled=true;
  try{let s;try{s=kind?await sbVerifyAny(em,c):await sbVerify(em,c)}catch(e){return err(NETRE.test(e.message)?sbErr(e):e.message)}fin(s)}finally{b.disabled=false}};
 const f=$('#cf input');f&&setTimeout(()=>f.focus(),60)}
ACT.authmode=el=>showAuth(el.dataset.m,$('#auth')._add);
ACT.authcancel=()=>{$('#auth').classList.add('hide');$('#shell').classList.remove('hide')};
let TAB='home';const RENDERED={};
let TT=null,NT=null,tickN=0;
function resetUI(){GEN++;synStop();if(TT){clearInterval(TT);TT=null}if(NT){clearInterval(NT);NT=null}
 AUD.stop();PREV=null;VP.stop();stopRec();if(ST)ST.close(true);if(SCR)SCR.close();if(RO){RO.disconnect();RO=null}
 chatOpen=null;REPLY=null;CHATN=0;NEWN=0;Object.keys(TYPING).forEach(k=>delete TYPING[k]);
 SEARCHQ='';SF=false;FEED='all';PTAB='posts';DMT='primary';DMQ='';EXP.clear();SENS_OK.clear();CR=null;HLSEL=new Set();TAB='home';
 Object.keys(RENDERED).forEach(k=>delete RENDERED[k]);closeAll();$$('.view').forEach(v=>{v.innerHTML='';v.classList.toggle('on',v.id==='v-home')});$('#nav').innerHTML=''}
function enterApp(){const a=$('#auth');a.classList.add('hide');const s=$('#shell');s.classList.remove('hide');s.style.animation='none';void s.offsetWidth;s.style.animation='';
 resetUI();applyPrefs();RENDERED.home=1;renderNav();renderHome(true);updBadges();startTimers();setTimeout(devCheck,4000)}
async function logout(){const ok=await confirmM('Log out?','You can log back in any time with your username and password.','Log out',true);if(!ok)return;try{const m0=me();if(m0&&synOK()){await devPut(DEVID,true);if(DB.devReg)delete DB.devReg[m0.id]}}catch(e){}resetUI();if(DB.tok)delete DB.tok[DB.session];if(DB.role)delete DB.role[DB.session];DB.session=null;flush();showAuth('login')}
function startTimers(){synStart();if(TT)return;TT=setInterval(tick,10000);NT=setInterval(noteSweep,30000)}
function tick(){const m=me();if(!m||document.hidden)return;const k=dayKey();m.s.time[k]=(m.s.time[k]||0)+10;const keys=Object.keys(m.s.time);if(keys.length>30)delete m.s.time[keys[0]];
 if(m.s.reminder&&m.s.time[k]/60>=m.s.reminder&&m.s._rem!==k){m.s._rem=k;toast("You've reached your daily time limit")}
 if(++tickN%3===0)save();if(tickN%6===0)devCheck()}
function noteSweep(){const m=me();if(!m)return;let ch=false;if(m.note&&!noteTxt(m.note)){m.note=null;ch=true}DB.users.forEach(u=>{if(u.bot&&u.note&&!noteTxt(u.note)){u.note.ts=Date.now();ch=true}});if(ch){save();if(RENDERED.home)renderHome(false,true);inboxUpd()}}
/* ================= SHELL / NAV ================= */
function renderNav(){const m=me();const TABS=[['home','home'],['reels','reels'],['dm','sendp'],['search','search'],['profile','user']];
 $('#nav').innerHTML=TABS.map(([k,i])=>{const on=TAB===k;const inner=k==='profile'?`<span class="navav ${on?'on':''}"><img src="${avSrc(m)}" alt=""></span>`:k==='dm'?`${ic(i,0,26)}<span class="bdg ${unreadDMs()?'':'hide'}" id="dmb">${unreadDMs()}</span>`:ic(i,on,26,on&&k==='search'?2.8:1.8);return `<button data-a="tab" data-t="${k}" class="${on?'on':''}" aria-label="${k==='dm'?'Messages':k}">${inner}</button>`}).join('')}
function go(tb){if(tb==='create'){openCreate();return}if(tb==='dm'){openDMs();return}
 if(tb===TAB&&RENDERED[tb]){const sc=$('.scr,.rs',$('#v-'+tb));sc&&sc.scrollTo({top:0,behavior:'smooth'});return}
 TAB=tb;$$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+tb));renderNav();
 
 if(!RENDERED[tb]||tb==='profile'){RENDERED[tb]=1;({home:()=>renderHome(true),search:renderSearch,reels:renderReels,profile:renderProfile})[tb]()}
 syncAudio()}
ACT.tab=el=>{PG.length&&el.closest('.pg')&&closeAllPages();go(el.dataset.t)};
const devAccts=()=>DB.users.filter(u=>!u.bot&&(u.id===DB.session||(DB.tok&&DB.tok[u.id])||u.pass));
const closeAllPages=()=>{while(PG.length)popPage()};
(()=>{const nav=$('#nav');let t=0,lp=false,last=0;
 nav.addEventListener('pointerdown',e=>{lp=false;clearTimeout(t);if(e.target.closest('[data-t=profile]'))t=setTimeout(()=>{lp=true;openAccounts()},550)});
 ['pointerup','pointercancel','pointerleave'].forEach(ev=>nav.addEventListener(ev,()=>clearTimeout(t)));
 nav.addEventListener('contextmenu',e=>e.preventDefault());
 nav.addEventListener('click',e=>{if(lp){lp=false;e.stopPropagation();e.preventDefault();return}
  if(e.target.closest('[data-t=profile]')){const n=Date.now();if(n-last<350){last=0;e.stopPropagation();e.preventDefault();openAccounts();return}last=n}},true)})();
ACT.back=()=>popPage();
ACT.sclose=el=>el.closest('.sw')._o.close();
ACT.closesheet=el=>el.closest('.sw')._o.close();
const closeSheets=()=>$$('.sw').forEach(w=>w._o.close());
function unreadNotifs(){return(DB.notifs[DB.session]||[]).filter(n=>!n.read).length}
function unreadDMs(){const m=me();return Object.entries(DB.dms).filter(([k,c])=>k.startsWith(m.id+'|')&&c.tab!=='requests'&&!c.muted&&c.msgs.some(x=>x.from!==m.id&&x.read===false&&!x.del)).length}
function updBadges(){const a=$('#hdot'),b=$('#dmb');if(a)a.classList.toggle('hide',!unreadNotifs());if(b){const n=unreadDMs();b.classList.toggle('hide',!n);b.textContent=n}}
function refreshAll(){if(RENDERED.home)renderHome(false,true);if(RENDERED.search)renderSearch();if(RENDERED.reels)renderReels();if(RENDERED.profile)renderProfile();PG.forEach(p=>p.refresh());updBadges()}

/* ================= HOME ================= */
let FEED='all';const EXP=new Set(),SENS_OK=new Set();
function feedPosts(){const m=me();return DB.posts.filter(p=>{const u=U(p.uid);return (p.type!=='reel'||p.toFeed||FEED==='all')&&u&&!m.blocked.includes(p.uid)&&!m.muted.includes(p.uid)&&!m.hidden.includes(p.id)&&(p.uid===m.id||(FEED==='all'?(!(u.s&&u.s.private)||m.following.includes(p.uid)):FEED==='favorites'?m.favorites.includes(p.uid):m.following.includes(p.uid)||(p.reposts||[]).some(i=>m.following.includes(i))))}).sort(FEED==='all'?((a,b)=>feedSc(b,m)-feedSc(a,m)):((a,b)=>b.ts-a.ts))}
function feedSc(p,m){return rScore(p,m)+(p.uid===m.id&&Date.now()-p.ts<18e5?9:0)}
function skeletonHTML(){const c=Array(6).fill('<div class="tr"><div class="sk" style="width:62px;height:62px;border-radius:50%"></div><div class="sk" style="width:48px;height:9px"></div></div>').join('');
 const p=`<div class="post"><div class="ph"><div class="sk" style="width:32px;height:32px;border-radius:50%"></div><div class="sk" style="width:110px;height:11px"></div></div><div class="sk" style="width:100%;aspect-ratio:4/5;border-radius:0"></div><div style="padding:12px"><div class="sk" style="width:60%;height:11px;margin-bottom:8px"></div><div class="sk" style="width:85%;height:11px"></div></div></div>`;return `<div class="tray">${c}</div>${p}${p}`}
const noteTxt=n=>n&&n.ts&&Date.now()-n.ts<864e5?n.text:'';
function storyOrder(){const m=me();const ids=m.following.filter(id=>U(id)&&!m.blocked.includes(id)&&!m.muted.includes(id)&&activeStories(id).length);ids.sort((a,b)=>(storyState(a)==='r2'?1:0)-(storyState(b)==='r2'?1:0));return activeStories(m.id).length?[m.id,...ids]:ids}
function trayHTML(){const m=me();const ord=storyOrder().filter(i=>i!==m.id);const mn=noteTxt(m.note);
 let h=`<div class="tray"><div class="tr" data-a="ownstory">${av(m,62,storyState(m.id),`<span class="plus" data-a="newstory">${ic('plus2',0,12,3.5)}</span>`)}<small>Your story</small></div>`;
 ord.forEach(id=>{const u=U(id),n=noteTxt(u.note),st=storyState(id);h+=`<div class="tr" data-a="story" data-u="${id}">${av(u,62,st,isOn(u)&&me().s.activity?'<i class="on"></i>':'')}<small class="${st==='r2'?'mu':''}">${esc(u.username)}</small></div>`});
 return h+'</div>'}
let FEEDN=6;
const FMO=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;const el=$('#fmore');if(!el)return;const ps=feedPosts();const old=FEEDN;FEEDN+=6;const html=mixFeed(ps.slice(old,FEEDN),old)+(ps.length>FEEDN?'<div id="fmore" style="height:60px"></div>':'<div class="empty" style="padding:30px"><h3 style="font-size:16px">You\'re all caught up</h3>You\'ve seen all new posts.</div>');FMO.disconnect();el.insertAdjacentHTML('afterend',html);el.remove();feedObs()},{rootMargin:'900px'});
function feedObs(){const s=$('#fmore');if(s)FMO.observe(s)}
function feedHTML(){const ps=feedPosts();if(!ps.length)return `<div class="empty"><h3>${FEED==='favorites'?'No favorites yet':'Welcome to Muhu'}</h3>${FEED==='favorites'?'Add accounts to Favorites in Settings to see them here.':'Follow people to see their photos and videos here.'}<br><button class="btn" style="margin:16px auto 0;width:fit-content" data-a="tab" data-t="search">Find people to follow</button></div>`;
 const more=ps.length>FEEDN;return mixFeed(ps.slice(0,FEEDN))+(more?'<div id="fmore" style="height:60px"></div>':'')+(more?'':'<div class="empty" style="padding:30px"><div style="margin:auto;width:60px;height:60px;border-radius:50%;border:2px solid var(--fg);display:flex;align-items:center;justify-content:center;margin-bottom:10px">'+ic('check',0,30,2)+'</div><h3 style="font-size:16px">You\'re all caught up</h3>You\'ve seen all new posts.</div>')}
function renderHome(sk,keep){const v=$('#v-home');if(!keep)FEEDN=6;setTimeout(feedObs,60);setTimeout(feedObs,600);const old=keep?($('#hs')||{}).scrollTop:0;
 v.innerHTML=`<div class="hbar hb3"><button data-a="tab" data-t="create" aria-label="Create">${ic('plus',0,28)}</button><span class="mlogo" data-a="feedmode" aria-label="Muhu"><svg class="wm" viewBox="0 0 150 48"><use href="#wmk"/></svg>${ic('down',0,14,2.6)}</span><button id="hh" data-a="notifs" aria-label="Notifications">${ic('heart',0,26)}<i class="dot ${unreadNotifs()?'':'hide'}" id="hdot"></i></button></div><div class="scr" id="hs">${sk?skeletonHTML():trayHTML()+feedHTML()}</div>`;
 if(sk){const hs=$('#hs');setTimeout(()=>{if(hs.isConnected){hs.innerHTML=trayHTML()+feedHTML();hs.classList.add('fadein');feedObs()}},350)}
 else if(old)$('#hs').scrollTop=old}
ACT.feedmode=()=>sheet(()=>`<div class="sh-t">${esc('Muhu')}</div>${[['following','Following',T('following'),'user2'],['favorites','Favorites',T('favorites'),'star']].map(([k,_,l,i])=>`<button class="li" data-a="setfeed" data-k="${k}">${ic(i,FEED===k,24)}<div class="gr"><b>${l}</b><small>${k==='following'?'Posts from people you follow':'Posts from your favorite accounts'}</small></div><span class="rad ${FEED===k?'on':''}"></span></button>`).join('')}`);
ACT.setfeed=el=>{FEED=FEED===el.dataset.k?'all':el.dataset.k;closeSheets();renderHome(false)};
ACT.notifs=()=>openNotifs();
ACT.dms=()=>openDMs();

/* ---- posts ---- */
function mediaHTML(p){const ms=p.media;let inner;
 if(ms.length>1)inner=`<div class="car">${ms.map(m=>`<div><img src="${mSrc(m)}" style="filter:${fstyle(m.filter)}" alt="" draggable="false" loading="lazy" decoding="async"></div>`).join('')}</div><div class="cnt">1/${ms.length}</div><button class="arw l" data-a="cprev" aria-label="Previous" style="visibility:hidden">${ic('back',0,16,2.6)}</button><button class="arw r" data-a="cnext" aria-label="Next">${ic('chev',0,16,2.6)}</button>`;
 else inner=ms[0].vid?`<video class="pv" src="${ms[0].vid}" poster="${mSrc(ms[0])}" playsinline muted loop preload="metadata" style="filter:${fstyle(ms[0].filter)};background:#111 url(${mSrc(ms[0])}) center/cover no-repeat"></video><span class="pvb">${ic('play',1,26)}</span><button class="pvs" aria-label="Sound">${ic(FSND?'vol':'mute',0,18)}</button>`:`<img src="${mSrc(ms[0])}" style="filter:${fstyle(ms[0].filter)}" alt="" draggable="false" loading="lazy" decoding="async">`;
 const sens=p.sens&&me().s.sensitive!=='more'&&!SENS_OK.has(p.id)?`<div class="sens-o">${ic('eyeoff',0,30)}<b>Sensitive content</b><small>This photo may contain sensitive content.</small><button class="btn sm sec" data-a="sens" data-id="${p.id}">See photo</button></div>`:'';
 return `<div class="media" data-id="${p.id}">${inner}${sens}</div>`}
function likesHTML(p){const m=me();const n=(p.base||0)+p.likes.length;if(p.hideLikes||m.s.hideCounts)return `<span class="lc">${p.likes.includes(m.id)?'Liked by you and others':'Liked by others'}</span>`;
 if(!n)return '';const L=p.likes.filter(i=>U(i));const who=L.find(i=>i!==m.id&&m.following.includes(i))||L.find(i=>i!==m.id)||L[0];
 if(!who)return `<span class="lc">${fmt(n)} ${n===1?'like':'likes'}</span>`;const o=n-1;
 return `<span class="lc">Liked by ${who===m.id?'<b>you</b>':`<b data-a="prof" data-u="${who}">${esc(U(who).username)}</b>`}${o>0?` and <b>${fmt(o)} ${o===1?'other':'others'}</b>`:''}</span>`}
function cmHTML(p){if(p.noComments)return '<span class="mutd">Comments are turned off</span>';const m=me(),L=visComments(p),nc=L.length;
 const pv=L.slice(-2).map(c=>{const u=U(c.uid),lk=(c.likes||[]).includes(m.id);return `<div class="icm"><span><b data-a="prof" data-u="${u.id}">${esc(u.username)}</b> ${esc(c.text)}</span><button class="cl ${lk?'liked':''}" data-a="clike" data-id="${p.id}" data-c="${c.id}" aria-label="Like comment">${ic('heart',lk,14)}</button></div>`}).join('');
 return pv+(nc>2?`<span class="vc" data-a="comments" data-id="${p.id}">View all ${nc} comments</span>`:`<span class="vc" data-a="comments" data-id="${p.id}">Add a comment…</span>`)}
function rpLabel(p){const m=me();const w=(p.reposts||[]).find(i=>i!==p.uid&&i!==m.id&&m.following.includes(i)&&U(i));return w?`<div class="rpby">${ic('repost',0,14,2.2)} <b data-a="prof" data-u="${w}">${esc(U(w).username)}</b> reposted</div>`:''}
function capHTML(p){const u=U(p.uid),raw=p.caption||'';const long=raw.length>110&&!EXP.has(p.id);const txt=long?raw.slice(0,100).trim()+'…':raw;
 const body=esc(txt).replace(/#(\w+)/g,'<span class="tag" data-a="tag" data-q="$1">#$1</span>').replace(/@(\w[\w.]*)/g,'<span class="tag" data-a="mention" data-q="$1">@$1</span>');
 return `<b data-a="prof" data-u="${u.id}">${esc(u.username)}</b> ${body}${long?` <span class="mo" data-a="cmore" data-id="${p.id}">more</span>`:''}`}
function postHTML(p){const u=U(p.uid),m=me();if(!u)return '';const liked=p.likes.includes(m.id),saved=m.saved.includes(p.id),nc=visComments(p).length;
 const rp=(p.reposts||[]).includes(m.id),np=(p.reposts||[]).length;
 return `<article class="post" data-pid="${p.id}">${rpLabel(p)}<div class="ph"><span data-a="prof" data-u="${u.id}" style="cursor:pointer;display:flex">${av(u,34,storyState(u.id),'')}</span><div class="pn"><b data-a="prof" data-u="${u.id}">${esc(u.username)}${u.verified?VER:''}</b><small>${esc(p.audio&&p.type==='reel'?p.audio:p.loc||'')}</small></div><button data-a="more" data-id="${p.id}" aria-label="More options">${ic('more',0,22)}</button></div>
 ${mediaHTML(p)}
 <div class="acts">${p.media.length>1?`<div class="dots">${p.media.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}<button class="lk ${liked?'liked':''}" data-a="like" data-id="${p.id}" aria-label="Like">${ic('heart',liked,26)}</button><button data-a="comments" data-id="${p.id}" aria-label="Comment">${ic('comment',0,26)}<span class="cn rcc">${nc||''}</span></button><button class="rpb ${rp?'on':''}" data-a="repost" data-id="${p.id}" aria-label="Repost">${ic('repost',0,26)}<span class="cn rpc">${np||''}</span></button><button data-a="share" data-id="${p.id}" aria-label="Share">${ic('sendp',0,26)}</button><span class="sp"></span><button class="svb" data-a="save" data-id="${p.id}" aria-label="Save">${ic('bookmark',saved,26)}</button></div>
 <div class="pt lt">${likesHTML(p)}</div><div class="pt cap">${capHTML(p)}</div>
 <div class="pt cmc">${cmHTML(p)}</div>
 <div class="pt"><time>${ago(p.ts)}</time></div></article>`}
function updPost(id){const p=Pst(id);if(!p)return;const m=me(),liked=p.likes.includes(m.id),saved=m.saved.includes(id),nc=visComments(p).length;
 $$(`[data-pid="${id}"]`).forEach(b=>{const rl=b.classList.contains('reel');const lk=$('.lk',b);if(lk){lk.classList.toggle('liked',liked);lk.innerHTML=ic('heart',liked,rl?30:26)+(rl?`<span>${p.hideLikes||m.s.hideCounts?'Like':fmt((p.base||0)+p.likes.length)}</span>`:'')}
  const lt=$('.lt',b);if(lt)lt.innerHTML=likesHTML(p);
  const sv=$('.svb',b);if(sv)sv.innerHTML=ic('bookmark',saved,rl?28:26)+(rl?'<span>Save</span>':'');
  const cc=$('.cmc',b);if(cc)cc.innerHTML=cmHTML(p);
  const rc=$('.rcc',b);if(rc)rc.textContent=rl&&p.noComments?'Off':(nc||(rl?'0':''));
  const rb=$('.rpb',b);if(rb){rb.classList.toggle('on',(p.reposts||[]).includes(m.id));const c=$('.rpc',rb);if(c)c.textContent=(p.reposts||[]).length||(rl?'0':'')}})}
function dropNotif(uid,fn){const L=DB.notifs[uid];if(L)DB.notifs[uid]=L.filter(n=>!fn(n))}
function toggleLike(id,force){const p=Pst(id),m=me();if(!p)return;const i=p.likes.indexOf(m.id);if(force==='on'&&i>-1){updPost(id);return}
 if(i>-1){p.likes.splice(i,1);dropNotif(p.uid,n=>n.type==='like'&&n.from===m.id&&n.pid===id)}
 else{p.likes.push(m.id);affBump(p,3);const o=U(p.uid);if(o&&!o.bot&&o.id!==m.id)addNotif(o.id,{type:'like',from:m.id,pid:id})}
 save();updPost(id);$$(`[data-pid="${id}"] .lk`).forEach(b=>{b.classList.add('bounce');setTimeout(()=>b.classList.remove('bounce'),460)})}
function likeBurst(box){const b=document.createElement('div');b.className='burst';b.innerHTML=ic('heart',1,100,0);box.append(b);setTimeout(()=>b.remove(),900);const id=box.dataset.id||(box.closest('[data-pid]')||{dataset:{}}).dataset.pid;if(id&&id!=='prev')toggleLike(id,'on');else if(box.dataset&&box.dataset.yt){const b=box.querySelector('[data-a=ytlike]');if(b&&!b.classList.contains('liked'))ACT.ytlike(b)}}
ACT.like=el=>toggleLike(el.dataset.id);
ACT.repost=el=>{const id=el.dataset.id,p=Pst(id),m=me();if(!p)return;if(p.uid===m.id)return toast("You can't repost your own post");p.reposts=p.reposts||[];const i=p.reposts.indexOf(m.id);
 if(i>-1){p.reposts.splice(i,1);dropNotif(p.uid,n=>n.type==='repost'&&n.from===m.id&&n.pid===id);toast('Repost removed')}
 else{p.reposts.push(m.id);const o=U(p.uid);if(o&&!o.bot)addNotif(o.id,{type:'repost',from:m.id,pid:id});toast('Reposted to your profile')}
 save();updPost(id);if(RENDERED.profile)renderProfile()};
ACT.save=el=>{const m=me(),id=el.dataset.id,i=m.saved.indexOf(id);if(i>-1){m.saved.splice(i,1);toast('Removed from saved')}else{m.saved.push(id);affBump(Pst(id),4);toast('Saved')}save();updPost(id);refreshTop()};
ACT.sens=el=>{SENS_OK.add(el.dataset.id);const b=el.closest('.sens-o');b&&b.remove()};
ACT.cmore=el=>{const id=el.dataset.id;EXP.add(id);$$(`[data-pid="${id}"] .cap`).forEach(c=>c.innerHTML=capHTML(Pst(id)))};
function carIdx(c){return c.clientWidth?Math.round(c.scrollLeft/c.clientWidth):0}
function syncCar(c,i){if(i==null)i=carIdx(c);const box=c.closest('.media');if(!box)return;const n=c.children.length;i=Math.max(0,Math.min(n-1,i));const cnt=$('.cnt',box);if(cnt)cnt.textContent=(i+1)+'/'+n;const post=box.closest('.post');if(post)$$('.dots i',post).forEach((x,k)=>x.classList.toggle('on',k===i));const l=$('.arw.l',box),r=$('.arw.r',box);if(l)l.style.visibility=i?'':'hidden';if(r)r.style.visibility=i<n-1?'':'hidden';c.dataset.i=i}
function carGo(el,d){const c=$('.car',el.closest('.media'));const n=c.children.length;const i=Math.max(0,Math.min(n-1,(+c.dataset.i||0)+d));c._tgt=i;c._tgtT=Date.now()+700;c.scrollTo({left:i*c.clientWidth,behavior:'smooth'});syncCar(c,i)}
ACT.cnext=el=>carGo(el,1);ACT.cprev=el=>carGo(el,-1);
document.addEventListener('scroll',e=>{const c=e.target;if(!(c instanceof Element)||!c.classList.contains('car'))return;
 if(c._tgt!=null){if(Math.abs(c.scrollLeft-c._tgt*c.clientWidth)<2||Date.now()>c._tgtT)c._tgt=null;else return}
 cancelAnimationFrame(c._raf);c._raf=requestAnimationFrame(()=>syncCar(c))},true);
ACT.prof=el=>{const id=el.dataset.u;if(id)openProfile(id)};
ACT.mention=el=>{const u=DB.users.find(x=>x.username===el.dataset.q);u?openProfile(u.id):toast('Account not found')};
ACT.tag=el=>{closeAllPages();closeSheets();SEARCHQ='#'+el.dataset.q;go('search');renderSearch()};
ACT.openpost=el=>openPost(el.dataset.id);
function openPost(id){if(!Pst(id))return;page(()=>hdr('Post')+`<div class="pgb">${Pst(id)?postHTML(Pst(id)):'<div class="empty"><h3>Post unavailable</h3>It may have been deleted.</div>'}</div>`,{pid:id})}

/* ---- comments ---- */
const hasHidden=(m,txt)=>m.s.hiddenOn&&m.hiddenWords.some(w=>w&&txt.toLowerCase().includes(w.toLowerCase()));
const visComments=p=>{const m=me();return p.comments.filter(c=>U(c.uid)&&!m.blocked.includes(c.uid)&&!hasHidden(m,c.text))};
function cmtHTML(p,c){const m=me(),u=U(c.uid);const lk=c.likes.includes(m.id);
 return `<div class="cmt">${av(u,34,storyState(u.id))}<div class="bd"><b data-a="prof" data-u="${u.id}" style="cursor:pointer">${esc(u.username)}</b> ${esc(c.text).replace(/@(\w[\w.]*)/g,'<span class="tag">@$1</span>')}<small><time>${ago(c.ts,1)}</time>${c.likes.length?`<em style="font-style:normal">${c.likes.length} like${c.likes.length>1?'s':''}</em>`:''}<span data-a="creply" data-u="${esc(u.username)}">Reply</span>${(c.uid===m.id||p.uid===m.id)?`<span data-a="cdel" data-id="${p.id}" data-c="${c.id}">Delete</span>`:''}</small></div><button class="lk2 ${lk?'liked':''}" data-a="clike" data-id="${p.id}" data-c="${c.id}" aria-label="Like comment">${ic('heart',lk,14)}</button></div>`}
function cListHTML(p){const u=U(p.uid);const cap=p.caption?`<div class="cmt">${av(u,34)}<div class="bd"><b>${esc(u.username)}</b> ${esc(p.caption)}<small><time>${ago(p.ts,1)}</time></small></div></div>`:'';const L=visComments(p);return cap+(L.length?L.map(c=>cmtHTML(p,c)).join(''):'<div class="empty" style="padding:40px"><h3>No comments yet</h3>Start the conversation.</div>')}
function openComments(pid){const p=Pst(pid);if(!p)return;const m=me();
 sheet(()=>`<div class="cmtw"><div class="sh-t">Comments</div><div class="cl" data-cl="${pid}">${cListHTML(p)}</div>${p.noComments?'<div class="sec-s" style="text-align:center;padding:14px">Commenting has been turned off for this post.</div>':`<div class="cf">${av(m,34)}<input id="cin" data-enter="cpost" data-id="${pid}" placeholder="Add a comment for ${esc(U(p.uid).username)}…" maxlength="300"><button data-a="cpost" data-id="${pid}">Post</button></div>`}</div>`,'full nosc')}
const updCList=pid=>{const p=Pst(pid),l=$(`[data-cl="${pid}"]`);if(l&&p)l.innerHTML=cListHTML(p);updPost(pid)};
ACT.comments=el=>openComments(el.dataset.id);
ACT.cpost=el=>{const inp=el.tagName==='INPUT'?el:$('input',el.parentNode);const txt=inp.value.trim();if(!txt)return;const p=Pst(el.dataset.id),m=me();if(!p)return;
 p.comments.push({id:rid(),uid:m.id,text:txt,ts:Date.now(),likes:[]});affBump(p,3);{const o=U(p.uid);if(o&&!o.bot&&o.id!==m.id)addNotif(o.id,{type:'comment',from:m.id,pid:p.id,text:txt})}save();inp.value='';updCList(p.id);const l=$(`[data-cl="${p.id}"]`);l&&(l.scrollTop=l.scrollHeight);
 if(U(p.uid).bot&&Math.random()<.7)later(()=>{if(!Pst(p.id))return;p.comments.push({id:rid(),uid:p.uid,text:'@'+m.username+' '+['Thank you! 🙌','Appreciate it 🤍','So glad you like it!','😊😊'][rnd(4)],ts:Date.now(),likes:[]});save();updCList(p.id)},2500)};
ACT.creply=el=>{const i=$('#cin');if(i){i.value='@'+el.dataset.u+' ';i.focus()}};
ACT.clike=el=>{const p=Pst(el.dataset.id),c=p.comments.find(x=>x.id===el.dataset.c),m=me();const i=c.likes.indexOf(m.id);i>-1?c.likes.splice(i,1):c.likes.push(m.id);save();updCList(p.id);updPost(p.id)};
ACT.cdel=async el=>{const p=Pst(el.dataset.id);p.comments=p.comments.filter(c=>c.id!==el.dataset.c);save();updCList(p.id);toast('Comment deleted')};

/* ---- share ---- */
const SHS=new Set();
function openShare(kind,id){SHS.clear();const m=me();
 sheet(()=>{const us=m.following.map(U).filter(Boolean).concat(Object.keys(GRP()).filter(g=>GRP()[g].mem.includes(m.id)&&!GRP()[g].gone).map(U));return `<div class="sh-t">${T('share')}</div><div class="srch">${ic('search',0,18)}<input data-input="filt" placeholder="Search" aria-label="Search people"></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px 8px;padding:10px 12px" id="shg">${us.map(u=>`<button class="sg" data-n="${esc((u.username+' '+u.name).toLowerCase())}" data-a="shsel" data-u="${u.id}" style="display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;position:relative">${av(u,64)}<i class="shck">✓</i><span>${esc(u.grp?u.name:(u.name.split(' ')[0]||u.username))}</span></button>`).join('')||'<div class="empty" style="grid-column:1/-1">Follow people to send them things.</div>'}</div><div style="padding:0 16px 12px"><button class="btn" id="shgo" data-a="shgo" data-k="${kind}" data-id="${id}" disabled style="width:100%">Send</button></div><div style="border-top:1px solid var(--bd);display:flex;justify-content:space-around;padding:12px 6px;font-size:12px">${kind==='post'?`<button data-a="shstory" data-id="${id}" style="display:flex;flex-direction:column;align-items:center;gap:6px">${ic('plus',0,26)}Add to story</button>`:''}<button data-a="shcopy" data-k="${kind}" data-id="${id}" style="display:flex;flex-direction:column;align-items:center;gap:6px">${ic('link',0,26)}Copy link</button><button data-a="shnative" data-k="${kind}" data-id="${id}" style="display:flex;flex-direction:column;align-items:center;gap:6px">${ic('sendp',0,26)}Share to…</button></div>`},'tall')}
const linkOf=(k,id)=>k==='post'?'https://gramly.app/p/'+id:'https://gramly.app/'+((U(id)||{}).username||'');
ACT.shsel=el=>{const u=el.dataset.u;if(SHS.has(u))SHS.delete(u);else SHS.add(u);el.classList.toggle('sel',SHS.has(u));const b=$('#shgo');if(b){b.disabled=!SHS.size;b.textContent=SHS.size?'Send ('+SHS.size+')':'Send'}};
ACT.shgo=el=>{const {k,id}=el.dataset;if(!SHS.size)return;const n=SHS.size;[...SHS].forEach(u=>{if(k==='post')sendMsg(u,{t:'post',postId:id});else if(k==='yt')sendMsg(u,{t:'text',text:'https://www.youtube.com/shorts/'+id});else sendMsg(u,{t:'text',text:'Check out @'+U(id).username+' on Muhu: '+linkOf('prof',id)})});SHS.clear();closeSheets();toast('Sent to '+n+(n>1?' people':' person'))};
ACT.shcopy=el=>copyText(linkOf(el.dataset.k,el.dataset.id));
ACT.shnative=el=>{const url=linkOf(el.dataset.k,el.dataset.id);if(navigator.share)navigator.share({title:'Muhu',url}).catch(()=>{});else copyText(url)};
ACT.shstory=el=>{closeSheets();const p=Pst(el.dataset.id);openStoryCreator({art:p.media[0].art,src:p.media[0].src})};
ACT.share=el=>{affBump(Pst(el.dataset.id),3);openShare('post',el.dataset.id)};

/* ---- more menu ---- */
function openMore(pid){const p=Pst(pid),m=me(),own=p.uid===m.id,u=U(p.uid);
 sheet(()=>{const li=(k,i,l,red)=>`<button class="li ${red?'red':''}" data-a="mact" data-k="${k}" data-id="${pid}">${ic(i,0,22)}<div class="gr">${l}</div></button>`;
 return `<div style="display:flex;justify-content:space-around;padding:14px 8px;border-bottom:1px solid var(--bd)">${[['save',m.saved.includes(pid)?'bookmark':'bookmark',m.saved.includes(pid)?'Unsave':'Save'],['share','sendp','Share'],['link','link','Copy link']].map(([k,i,l])=>`<button data-a="mact" data-k="${k}" data-id="${pid}" style="display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;width:90px"><span style="width:56px;height:56px;border-radius:50%;border:1px solid var(--bd);display:flex;align-items:center;justify-content:center">${ic(i,k==='save'&&m.saved.includes(pid),24)}</span>${l}</button>`).join('')}</div>`+
 (own?li('edit','edit','Edit caption')+`<button class="li" data-a="mact" data-k="hidelikes" data-id="${pid}">${ic('eyeoff',0,22)}<div class="gr">${p.hideLikes?'Show':'Hide'} like count</div></button><button class="li" data-a="mact" data-k="nocomments" data-id="${pid}">${ic('comment',0,22)}<div class="gr">${p.noComments?'Turn on':'Turn off'} commenting</div></button>`+li('delete','trash','Delete',1)
 :li('notint','eyeoff','Not interested')+li('hide','x','Hide')+li('about','info','About this account')+li('mute','bell','Mute '+esc(u.username))+(m.following.includes(u.id)?li('unfollow','user2','Unfollow'):'')+li('report','flag','Report',1))})}
ACT.more=el=>openMore(el.dataset.id);
ACT.mact=async el=>{const {k,id}=el.dataset,p=Pst(id),m=me(),u=U(p.uid);const cl=()=>closeSheets();
 if(k==='save'){ACT.save(el);cl()}
 else if(k==='share'){cl();setTimeout(()=>openShare('post',id),320)}
 else if(k==='link'){cl();copyText(linkOf('post',id))}
 else if(k==='notint'){affBump(Pst(id),-4);m.hidden.push(id);save();cl();refreshAll();toast("Got it. We'll show fewer posts like this.")}
 else if(k==='hide'){affBump(Pst(id),-2);m.hidden.push(id);save();cl();refreshAll();toast('Post hidden')}
 else if(k==='about'){cl();setTimeout(()=>openAbout(u),320)}
 else if(k==='mute'){cl();if(await confirmM('Mute '+u.username+'?',"You won't see their posts or stories. They won't know you muted them.",'Mute')){m.muted.push(u.id);save();refreshAll();toast('Muted '+u.username)}}
 else if(k==='unfollow'){cl();if(await confirmM('Unfollow '+u.username+'?','You can follow them again any time.','Unfollow',true)){doFollow(u.id,false);refreshAll()}}
 else if(k==='report'){cl();setTimeout(()=>openReport(id),320)}
 else if(k==='edit'){cl();const r=await ask('Edit caption',[{area:1,val:p.caption,max:600}],'Save');if(r){p.caption=r[0];save();refreshAll();toast('Caption updated')}}
 else if(k==='hidelikes'){p.hideLikes=!p.hideLikes;save();cl();refreshAll();toast(p.hideLikes?'Like count hidden':'Like count visible')}
 else if(k==='nocomments'){p.noComments=!p.noComments;save();cl();refreshAll();toast(p.noComments?'Commenting turned off':'Commenting turned on')}
 else if(k==='delete'){cl();if(await confirmM('Delete post?',"It'll be moved to Recently deleted for 30 days.",'Delete',true)){deletePost(id)}}};
function deletePost(id){const p=Pst(id);if(!p)return;const m=me();DB.deleted.push({post:p,ts:Date.now()});DB.posts=DB.posts.filter(x=>x.id!==id);m.saved=m.saved.filter(x=>x!==id);m.hidden=m.hidden.filter(x=>x!==id);
 while(PG.some(o=>o.pid===id))popPage();save();refreshAll();toast('Post deleted')}
function openReport(id){sheet(()=>`<div class="sh-t">Report</div><div class="sec-s" style="padding:12px 16px 4px">Why are you reporting this post?</div>${["It's spam",'Nudity or sexual activity','Hate speech or symbols','Violence or dangerous organizations','Bullying or harassment','False information','Scam or fraud',"I just don't like it"].map(r=>`<button class="li" data-a="rep" data-id="${id}">${esc(r)}<span style="flex:1"></span><span class="ch">${ic('chev',0,16)}</span></button>`).join('')}`,'tall')}
ACT.rep=el=>{const m=me();m.hidden.push(el.dataset.id);save();closeSheets();refreshAll();toast("Thanks for letting us know. We'll review this post.")};
function openAbout(u){sheet(()=>{const st=pstats(u);const rows=[['Username','@'+u.username],['Date joined',new Date(u.joined).toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'})],['Account type',u.cat||(u.s&&u.s.pro?'Professional':'Personal')],['Followers',fmt(st.followers)],['Posts',fmt(st.posts)],['Verified',u.verified?'Yes':'No']];if(u.country)rows.splice(2,0,['Account based in',u.country]);
 return `<div class="sh-t">About this account</div><div style="text-align:center;padding:18px">${av(u,80)}<h3 style="margin-top:8px;display:flex;gap:4px;justify-content:center;align-items:center">${esc(u.username)}${u.verified?VER:''}</h3></div>${rows.map(([a,b])=>`<div class="sr" style="cursor:default"><div class="gr">${a}</div><span class="v">${esc(b)}</span></div>`).join('')}`})}
const doFollow=(id,on)=>{const m=me(),u=U(id);const i=m.following.indexOf(id);if(on&&i<0){affUser(id,4);m.following.push(id);if(!u.followers.includes(m.id))u.followers.push(m.id);if(!u.bot)addNotif(id,{type:'follow',from:m.id})}else if(!on&&i>-1){m.following.splice(i,1);u.followers=u.followers.filter(x=>x!==m.id);m.closeFriends=m.closeFriends.filter(x=>x!==id);m.favorites=m.favorites.filter(x=>x!==id)}save()};

/* ---- notifications ---- */
function addNotif(uidd,n){const m=U(uidd);if(!m||!m.s)return;const s=m.s;if(s.pauseAll)return;const ok={like:s.nPosts,comment:s.nComments,follow:s.nPosts,mention:s.nComments,story:s.nStories,msg:s.nMsgs,live:s.nLive,repost:s.nPosts}[n.type];if(ok===false)return;if(m.blocked.includes(n.from))return;
 (DB.notifs[uidd]=DB.notifs[uidd]||[]).unshift(Object.assign({id:rid(),ts:Date.now(),read:false},n));save();if(DB.session===uidd){updBadges();const f=U(n.from);if(f&&n.type!=='msg')toast(f.username+' '+({like:'liked your post',comment:'commented on your post',follow:'started following you',mention:'mentioned you',story:'liked your story',live:'is live',repost:'reposted your post'}[n.type]||''))}}
function openNotifs(){const m=me();
 page(()=>{const L=DB.notifs[m.id]||[];const row=n=>{const u=U(n.from);if(!u)return '';const p=n.pid&&Pst(n.pid);const tx={like:'liked your photo.',comment:'commented: '+esc(n.text||''),follow:'started following you.',mention:'mentioned you in a comment.',live:'started a live video.',story:'liked your story.',repost:'reposted your post.'}[n.type]||'';const fb=m.following.includes(u.id);
  return `<div class="row" data-a="${p?'openpost':'prof'}" data-id="${p?p.id:''}" data-u="${u.id}" style="cursor:pointer">${av(u,44,storyState(u.id))}<div class="gr"><span><b style="display:inline">${esc(u.username)}</b> ${tx} <small style="display:inline">${ago(n.ts,1)}</small></span></div>${n.type==='follow'?`<button class="btn sm ${fb?'sec':''}" data-a="follow" data-u="${u.id}">${fb?'Following':'Follow back'}</button>`:p?`<img src="${mSrc(p.media[0])}" alt="" style="width:44px;height:44px;object-fit:cover;border-radius:4px">`:''}</div>`};
  const nw=L.filter(n=>!n.read),od=L.filter(n=>n.read);
  return hdr(T('notifs'))+`<div class="pgb">${!L.length?'<div class="empty"><h3>No notifications yet</h3>When people interact with you, you\'ll see it here.</div>':(nw.length?`<div class="sec-t">New</div>${nw.map(row).join('')}`:'')+(od.length?`<div class="sec-t">Earlier</div>${od.map(row).join('')}`:'')}</div>`});
 (DB.notifs[m.id]||[]).forEach(n=>n.read=true);save();updBadges()}
ACT.follow=el=>{const id=el.dataset.u,m=me();const on=!m.following.includes(id);doFollow(id,on);el.textContent=on?'Following':(el.dataset.fb||'Follow');el.classList.toggle('sec',on);if(RENDERED.profile)renderProfile();PG.forEach(p=>p.prof&&p.refresh());if(RENDERED.home)renderHome(false,true);toast(on?'Following '+U(id).username:'Unfollowed '+U(id).username)};

/* ---- simulated community activity ---- */
function botEngage(p){const m=me();const bots=DB.users.filter(u=>u.bot).sort(()=>Math.random()-.5).slice(0,3+rnd(3));
 bots.forEach((b,i)=>later(()=>{if(!Pst(p.id)||DB.session!==m.id)return;if(!p.likes.includes(b.id)){p.likes.push(b.id);save();updPost(p.id);addNotif(m.id,{type:'like',from:b.id,pid:p.id})}
  if(i<2&&!p.noComments&&m.s.commentsWho!=='off'&&(m.s.commentsWho!=='followers'||m.followers.includes(b.id)))later(()=>{if(!Pst(p.id))return;const text=BOT_C[rnd(BOT_C.length)];p.comments.push({id:rid(),uid:b.id,text,ts:Date.now(),likes:[]});save();updCList(p.id);addNotif(m.id,{type:'comment',from:b.id,pid:p.id,text})},3500)},2800+i*4200+rnd(2000)));
 const nb=bots.find(b=>!m.followers.includes(b.id));if(nb)later(()=>{if(DB.session!==m.id)return;m.followers.push(nb.id);nb.following.push(m.id);save();addNotif(m.id,{type:'follow',from:nb.id});if(RENDERED.profile)renderProfile()},12000)}
/* ---- global events ---- */
const TAP=new WeakMap();
function tapGesture(box,onDouble,onSingle){const s=TAP.get(box)||{t:0,timer:0};TAP.set(box,s);const now=Date.now();
 if(s.timer&&now-s.t<320){clearTimeout(s.timer);s.timer=0;s.t=0;onDouble();return}
 s.t=now;clearTimeout(s.timer);s.timer=setTimeout(()=>{s.timer=0;s.t=0;if(onSingle)onSingle()},320)}
function cancelTap(b){const s=TAP.get(b);if(s){clearTimeout(s.timer);s.timer=0;s.t=0}}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');
 if(el){const f=ACT[el.dataset.a];if(f)f(el,e);return}
 const box=e.target.closest('.media');
 if(box&&!e.target.closest('.sens-o')){if(box.dataset.id!=='prev')tapGesture(box,()=>likeBurst(box));return}
 const reel=e.target.closest('.reel');
 if(reel){if(reel._hold)return;tapGesture(reel,()=>likeBurst(reel),()=>{const ps=reel.classList.toggle('paused');reel.classList.remove('hidei');clearTimeout(reel._hi);if(ps)reel._hi=setTimeout(()=>reel.classList.add('hidei'),2000);if(reel.dataset.yt)ytCmd(reel,ps?'pauseVideo':'playVideo');vidSyncAll();syncAudio()});return}
 const b=e.target.closest('.bub[data-mid]');
 if(b){if(b._lp)return;tapGesture(b,()=>reactMsg(b.dataset.mid,'❤️'))}});
document.addEventListener('keydown',e=>{const el=e.target.closest&&e.target.closest('[data-enter]');if(el&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();ACT[el.dataset.enter](el,e)}});
document.addEventListener('input',e=>{const el=e.target.closest&&e.target.closest('[data-input]');if(el)ACT_IN[el.dataset.input](el,e)});

/* ================= STORIES ================= */
const BGS=['linear-gradient(135deg,#f58529,#dd2a7b,#8134af)','linear-gradient(135deg,#0095f6,#4f5bd5)','linear-gradient(135deg,#11998e,#38ef7d)','linear-gradient(135deg,#232526,#414345)','linear-gradient(135deg,#ff9a9e,#fad0c4)','linear-gradient(135deg,#667eea,#764ba2)','linear-gradient(135deg,#f7971e,#ffd200)'];
function activeStories(id){const m=me(),u=U(id);if(!u||!m)return[];return DB.stories.filter(s=>s.uid===id&&(!s.ts||Date.now()-s.ts<864e5)&&(s.aud!=='cf'||id===m.id||u.bot||u.closeFriends.includes(m.id)))}
function storyState(id){const its=activeStories(id);if(!its.length)return '';const seen=DB.seen[me().id]||[];const un=its.filter(s=>!seen.includes(s.id));if(!un.length)return 'r2';return un.some(s=>s.aud==='cf')?'r3':'r1'}
const mtCss=(o,v)=>{const m=o&&o.mt;if(!m)return '';return `transform:translate(${m.x}%,${m.y}%) scale(${m.s});`+(v&&m.f==='contain'?'object-fit:contain;':'')};
const mtCls=o=>o&&o.mt&&o.mt.f==='contain'?' ct':'';
const ddH=it=>it.dd?`<img class="ddl" src="${it.dd}" alt="">`:'';
const bgHTML=it=>ddH(it)+(it.art!=null?`<div class="bgi${mtCls(it)}" style="background-image:url(${art(it.art)});${mtCss(it)}"></div>`:it.src?`<div class="bgi${mtCls(it)}" style="background-image:url(${it.src});${mtCss(it)}"></div>`:`<div class="bgi" style="background:${it.bg||BGS[0]}"></div>`);
const seenCount=it=>Object.keys((DB.sv||{})[it.id]||{}).length;const isOn=u=>!!(u&&u.lastSeen&&Date.now()-u.lastSeen<150000);
const zOf=d=>d&&d.zi?`z-index:${10+d.zi};`:'';
const stkPos=s=>s.x!=null?` style="${zOf(s)}left:${s.x}%;top:${s.y}%;transform:translate(-50%,-50%) rotate(${s.r||0}deg) scale(${s.z||1})"`:'';
function stkHTML(it,m,edit){const h=stkHTML0(it,m);return edit?h.replace(/ data-(a|enter)="[^"]*"/g,''):h}
function stkHTML0(it,m){return(it.stk||[]).map((s,i)=>{
 if(s.k==='poll'){const v=s.v||{};const mine=v[m.id];const A=12+Object.values(v).filter(x=>x==='a').length,B=9+Object.values(v).filter(x=>x==='b').length,tot=A+B;
  return `<div class="stk poll" data-si="${i}"${stkPos(s)}><div class="q">${esc(s.q)}</div><div class="o">${['a','b'].map(k=>{const pc=Math.round((k==='a'?A:B)/tot*100);return `<button data-a="svpoll" data-i="${i}" data-v="${k}">${mine?`<i style="width:${pc}%"></i><span style="position:relative">${esc(s[k])} ${pc}%${mine===k?' ✓':''}</span>`:esc(s[k])}</button>`}).join('')}</div></div>`}
 if(s.k==='music')return `<div class="stk mus" data-a="svmus" data-si="${i}"${stkPos(s)}>${ic('music',0,18)}<span>${esc(s.name)}</span></div>`;
 if(s.k==='loc')return `<div class="stk loc" data-si="${i}"${stkPos(s)}>${ic('pin',0,16)} ${esc(s.name)}</div>`;
 if(s.k==='emo')return `<div class="stk emo" data-si="${i}"${stkPos(s)}>${s.e}</div>`;
 if(s.k==='time')return `<div class="stk tim" data-si="${i}"${stkPos(s)}>${esc(s.t)}</div>`;
 if(s.k==='ment')return `<div class="stk ment" data-si="${i}"${stkPos(s)}>@${esc(s.name)}</div>`;
 if(s.k==='tag')return `<div class="stk ment" data-si="${i}"${stkPos(s)}>#${esc(s.name)}</div>`;
 if(s.k==='cd'){const L=s.end-Date.now();const t=L<=0?'Ended':L>864e5?Math.ceil(L/864e5)+' days left':Math.floor(L/36e5)+'h '+Math.floor(L%36e5/6e4)+'m left';return `<div class="stk cdn" data-si="${i}"${stkPos(s)}><small>${esc(s.title)}</small><b>${t}</b></div>`}
 if(s.k==='img')return `<div class="stk pim sh-${s.shape||'rect'}" data-si="${i}"${stkPos(s)}><div style="background-image:url(${s.src})"></div></div>`;
 if(s.k==='q')return `<div class="stk qa" data-si="${i}"${stkPos(s)}><div>${esc(s.text)}</div><input class="qin" data-enter="svqa" data-i="${i}" placeholder="Type something…" maxlength="120" autocomplete="off"></div>`;return ''}).join('')}
const TSN=['Classic','Label','Colour label','Outline','Neon','Typewriter','Serif','Bold caps'];
const tFg=c=>{const h=(c||'#fff').replace('#','');const n=parseInt(h.length===3?h.split('').map(x=>x+x).join(''):h,16)||16777215;const l=((n>>16)&255)*.3+((n>>8)&255)*.59+(n&255)*.11;return l>150?'#000':'#fff'};
const tVar=d=>`--tc:${d.c||'#fff'};--tf:${tFg(d.c)}`;
const txtsHTML=it=>(it.txts||[]).map((t,i)=>`<div class="sctx ts${t.st||0}" data-ti="${i}" style="${zOf(t)}left:${t.x}%;top:${t.y}%;font-size:${(t.sz*100).toFixed(2)}cqw;color:${t.c||'#fff'};${tVar(t)};transform:translate(-50%,-50%) rotate(${t.r||0}deg)">${esc(t.t)}</div>`).join('');
let ST=null;
function openStories(uids,startUid,opt={}){if(ST)return;const m=me();
 const groups=opt.items?[{uid:uids[0],items:opt.items,hl:1}]:uids.map(u=>({uid:u,items:activeStories(u)})).filter(g=>g.items.length);
 if(!groups.length)return;let gi=Math.max(0,groups.findIndex(g=>g.uid===startUid)),ii=0;
 const seen=DB.seen[m.id]=DB.seen[m.id]||[];
 const first=()=>{const k=groups[gi].items.findIndex(s=>!seen.includes(s.id));ii=k<0?0:k};first();
 const el=document.createElement('div');el.className='sv';$('#layer').append(el);
 let elapsed=0,last=performance.now(),raf=0,hold=false,focus=false,closed=false;let DUR=5000;
 const paused=()=>hold||focus||document.hidden||!!$('.sw:not(.out)')||!!$('.md');
 const likeBtn=(it)=>{const l=(it.likes||[]).includes(m.id);return `<button class="${l?'liked':''}" data-a="svlike" aria-label="Like">${ic('heart',l,28)}</button>`};
 function draw(){const g=groups[gi],it=g.items[ii],u=U(g.uid);if(!g.hl&&!seen.includes(it.id)){seen.push(it.id);DB.svts=DB.svts||{};DB.svts[it.id]=Date.now();save();synSoon(1500)}
  const own=g.uid===m.id;
  el.innerHTML=`<div class="bars">${g.items.map((_,i)=>`<i><b style="width:${i<ii?100:0}%"></b></i>`).join('')}</div><div class="hd">${av(u,34)}<b>${esc(u.username)}</b><small>${it.ts?ago(it.ts,1):''}</small>${it.aud==='cf'?'<span style="background:#1ad65c;border-radius:10px;padding:1px 7px;font-size:11px;font-weight:700">Close Friends</span>':''}<span class="x"><button data-a="svmore" aria-label="More">${ic('more',0,24)}</button><button data-a="svclose" aria-label="Close">${ic('x',0,26)}</button></span></div><div class="svm">${bgHTML(it)}${it.vid?`<video class="svv" src="${it.vid}" poster="${it.src||''}" style="${mtCss(it,1)}" autoplay playsinline loop></video>`:''}${it.text?`<div class="tx" style="color:${it.col||'#fff'};font-size:${it.sz||28}px">${esc(it.text)}</div>`:''}${txtsHTML(it)}<div class="stkw" style="display:contents">${stkHTML(it,m)}</div></div>
  <div class="bt">${own?`<div style="display:flex;justify-content:space-between;align-items:center"><button data-a="svseen" style="display:flex;gap:6px;align-items:center">${ic('eye',0,20)} ${seenCount(it)} viewers</button><button data-a="svdel" aria-label="Delete story">${ic('trash',0,22)}</button></div>`:`<div class="emo">${['❤️','🙌','🔥','😢','😮','😂'].map(e=>`<button data-a="svemo" data-e="${e}">${e}</button>`).join('')}</div><div class="rep"><input id="svin" placeholder="Reply to ${esc(u.username)}…" maxlength="200" data-enter="svreply" autocomplete="off"><span id="svlk">${likeBtn(it)}</span><button data-a="svshare" aria-label="Share">${ic('sendp',0,26)}</button></div>`}</div>`;
  elapsed=0;DUR=it.vid?Math.max(2000,(it.dur||15)*1000):5000;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);syncAudio()}
 function upd(){const it=groups[gi].items[ii];const w=$('.stkw',el);if(w)w.innerHTML=stkHTML(it,m);const l=$('#svlk',el);if(l)l.innerHTML=likeBtn(it)}
 function loop(now){if(closed)return;if(!paused())elapsed+=now-last;last=now;{const v=el.querySelector('video.svv');if(v){if(paused())v.pause();else if(v.paused)v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}}const b=$('.bars i:nth-child('+(ii+1)+') b',el);const pc=Math.min(1,elapsed/DUR);if(b)b.style.width=pc*100+'%';if(pc>=1){next();return}raf=requestAnimationFrame(loop)}
 function next(){const g=groups[gi];if(ii<g.items.length-1){ii++;draw()}else if(gi<groups.length-1){gi++;first();draw()}else close()}
 function prev(){if(ii>0){ii--;draw()}else if(gi>0){gi--;ii=0;draw()}else{elapsed=0;last=performance.now()}}
 function close(silent){if(closed)return;closed=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',onKey);const a=document.activeElement;if(a&&el.contains(a))a.blur();el.style.transition='opacity .2s';el.style.opacity=0;setTimeout(()=>el.remove(),200);if(ST&&ST.el===el)ST=null;syncAudio();if(!silent){refreshAll();inboxUpd()}}
 function onKey(e){const typing=e.target.matches&&e.target.matches('input,textarea');if(e.key==='Escape')close();else if(!typing&&e.key==='ArrowRight')next();else if(!typing&&e.key==='ArrowLeft')prev()}
 document.addEventListener('keydown',onKey);
 let t0=0,x0=0,y0=0,drag=false;
 el.addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))focus=true});
 el.addEventListener('focusout',e=>{if(e.target.matches('input,textarea'))focus=false;last=performance.now()});
 el.addEventListener('pointerdown',e=>{if(e.target.closest('.hd,.bt,[data-a],.stk,input,textarea')||!e.target.closest('.svm'))return;t0=Date.now();x0=e.clientX;y0=e.clientY;hold=true;drag=false;try{el.setPointerCapture(e.pointerId)}catch(_){}});
 el.addEventListener('pointermove',e=>{if(!hold)return;const dy=e.clientY-y0;if(dy>12){drag=true;el.style.transform=`translateY(${dy}px) scale(${Math.max(.8,1-dy/1400)})`;el.style.borderRadius='20px'}});
 const end=e=>{if(!hold)return;hold=false;last=performance.now();const dy=e.clientY-y0,moved=Math.hypot(e.clientX-x0,dy);
  if(drag){if(dy>120){close();return}drag=false;el.style.transform='';el.style.borderRadius='';return}
  if(e.type==='pointerup'&&Date.now()-t0<250&&moved<10){const r=el.getBoundingClientRect();(e.clientX-r.left)<r.width*.3?prev():next()}};
 el.addEventListener('pointerup',end);
 el.addEventListener('pointercancel',e=>{hold=false;drag=false;last=performance.now();el.style.transform='';el.style.borderRadius=''});
 ST={el,close,next,prev,redraw:draw,upd,cur:()=>({g:groups[gi],it:groups[gi].items[ii]})};
 draw()}
const stg=f=>(...a)=>{if(ST)return f(...a)};
ACT.svclose=()=>ST&&ST.close();
ACT.svlike=stg(()=>{const {it,g}=ST.cur();it.likes=it.likes||[];const m=me(),i=it.likes.indexOf(m.id);if(i>-1)it.likes.splice(i,1);else{it.likes.push(m.id);floatEmoji('❤️');const o=U(g.uid);if(o&&!o.bot&&o.id!==m.id)addNotif(o.id,{type:'story',from:m.id})}save();ST.upd()});
function floatEmoji(e){if(!ST)return;const f=document.createElement('div');f.className='fl-e';f.textContent=e;f.style.left=(30+rnd(40))+'%';ST.el.append(f);setTimeout(()=>f.remove(),1400)}
ACT.svemo=stg(el=>{const {g}=ST.cur();floatEmoji(el.dataset.e);sendMsg(g.uid,{t:'story',text:'Reacted '+el.dataset.e+' to your story'})});
ACT.svreply=stg(el=>{const v=el.value.trim();if(!v)return;const {g}=ST.cur();sendMsg(g.uid,{t:'story',text:v});el.value='';el.blur();toast('Reply sent')});
ACT.svqa=stg(el=>{const v=el.value.trim();if(!v)return;const {g,it}=ST.cur();sendMsg(g.uid,{t:'story',text:'Answered "'+it.stk[+el.dataset.i].text+'": '+v});el.value='';el.blur();toast('Answer sent')});
ACT.svshare=stg(()=>{const {g}=ST.cur();openShare('prof',g.uid)});
ACT.svpoll=stg(el=>{const {it}=ST.cur();const s=it.stk[+el.dataset.i];s.v=s.v||{};s.v[me().id]=el.dataset.v;save();ST.upd()});
ACT.svdel=stg(async()=>{const {it}=ST.cur();if(!await confirmM('Delete story?','This story will be removed.','Delete',true))return;if(!ST)return;DB.stories=DB.stories.filter(s=>s.id!==it.id);save();ST.close();toast('Story deleted')});
ACT.svseen=stg(()=>{const {it}=ST.cur();const o=(DB.sv||{})[it.id]||{};const vs=Object.keys(o).map(U).filter(Boolean).sort((x,y)=>o[y.id]-o[x.id]);sheet(()=>`<div class="sh-t">Viewers</div>${vs.length?vs.map(u=>`<div class="row">${av(u,44)}<div class="gr"><b>${esc(u.username)}</b><small>${esc(u.name)}${o[u.id]?' · '+ago(o[u.id],1):''}</small></div></div>`).join(''):'<div class="mu" style="padding:18px;text-align:center">No views yet</div>'}`)});
ACT.svmore=stg(()=>{const {g}=ST.cur(),own=g.uid===me().id,u=U(g.uid);sheet(()=>own?`<button class="li" data-a="svmact" data-k="del">${ic('trash',0,22)}<div class="gr">Delete</div></button><button class="li" data-a="svmact" data-k="save">${ic('dl',0,22)}<div class="gr">Save to archive</div></button>`:`<button class="li" data-a="svmact" data-k="mute">${ic('bell',0,22)}<div class="gr">Mute ${esc(u.username)}</div></button><button class="li red" data-a="svmact" data-k="rep">${ic('flag',0,22)}<div class="gr">Report</div></button>`)});
ACT.svmact=stg(el=>{const k=el.dataset.k,{g}=ST.cur(),m=me();closeSheets();
 if(k==='del')ACT.svdel();else if(k==='save')toast(m.s.archive?'Already saved to your archive':'Turn on archiving in Settings to save stories');
 else if(k==='mute'){if(!m.muted.includes(g.uid))m.muted.push(g.uid);save();ST.close();toast('Muted '+U(g.uid).username)}else if(k==='rep'){toast('Thanks for reporting. We will take a look.')}});
/* creator */
let SCR=null;
const FIL=[['Normal','none'],['Warm','sepia(.35) saturate(1.3)'],['Cool','hue-rotate(190deg) saturate(1.1)'],['B&W','grayscale(1)'],['Fade','contrast(.85) brightness(1.1) saturate(.8)'],['Vivid','saturate(1.6) contrast(1.1)']];
function openStoryCreator(pre={}){if(SCR)return;const m=me();const S={bg:0,art:pre.art??null,src:pre.src??null,text:'',txts:[],sel:-1,sz:28,col:'#fff',stk:[],dd:[],dc:'#ffffff',dw:.012,de:false,ts:0,aud:'all',fi:0,mt:{x:0,y:0,s:1,f:'contain'},step:(pre.art!=null||pre.src)?'edit':'pick'};
 const el=document.createElement('div');el.className='scv';$('#layer').append(el);
 const bgs=()=>S.art!=null?`background:url(${art(S.art)}) center/cover`:S.src?`background:url(${S.src}) center/cover`:`background:${BGS[S.bg]}`;
 function draw(){
  if(S.step==='pick'){el.innerHTML=`<div class="sce"><div class="sct"><button data-a="scclose" aria-label="Close">${ic('x',0,28)}</button><b style="font-size:18px">Add to story</b><span style="width:28px"></span></div><div class="scpk2"><button class="scbig" data-a="sccam"><span>${ic('cam',0,44)}</span>Camera</button><button class="scbig sg" data-a="scphoto"><span>${ic('image',0,44)}</span>Gallery</button></div><div class="scchips"><button data-a="sctextm"><b>Aa</b> Text</button><button data-a="scdood"><b>✎</b> Doodle</button></div><p class="scnote">Take a photo, or choose up to 6 photos from your gallery.</p></div>`;return}
  const photo=S.art!=null||S.src,mus=S.stk.find(x=>x.k==='music');
  el.innerHTML=`<div class="sce${S.dm?' dm':''}"><div class="scc2" style="position:absolute;inset:0">${S.coll?`<div style="position:absolute;inset:0;filter:${FIL[S.fi][1]}">${collHTML(S)}</div>`:`<div class="scbgl${mtCls(S)}" style="${bgs()};filter:${S.src?FIL[S.fi][1]:'none'};${mtCss(S)}"></div>`}${txtsHTML(S)}${stkHTML(S,m,1)}<canvas class="dcv${S.dm?' on':''}"></canvas></div>${S.dm?ddBar(S):''}${(!S.txts.length&&!S.stk.length&&!photo)?'<div class="schint">Tap Aa to add text</div>':''}
  <button class="scback" data-a="scback" aria-label="Back">${ic('back',0,26)}</button>
  <div class="sctools"><button data-a="scfocus" aria-label="Text">Aa</button>${S.txts.length?`<button data-a="scstyle" aria-label="Text style" style="font-size:13px">Aa<small style="display:block;font-size:9px">${TSN[(S.txts[S.sel>=0?S.sel:S.txts.length-1]||{}).st||0]}</small></button>`:''}<button data-a="scstkm" aria-label="Stickers">😊</button><button data-a="scdood" aria-label="Doodle">✎</button>${S.multi&&S.multi.length>1?`<button data-a="sclay" aria-label="Layout">▦</button>`:''}${S.src?`<button data-a="scfil" aria-label="Filter">✨</button>`:''}<button data-a="sccol" aria-label="Text colour"><i style="display:block;width:22px;height:22px;border-radius:50%;background:${S.col};border:2px solid #fff"></i></button></div>
  ${photo?'':`<div class="scsw">${BGS.map((b,i)=>`<span class="swt ${S.bg===i?'on':''}" data-a="scbg" data-i="${i}" style="background:${b}"></span>`).join('')}${[3,9,15,21,27,33].map(a=>`<span class="swt ${S.art===a?'on':''}" data-a="scart" data-i="${a}" style="background-image:url(${art(a)})"></span>`).join('')}</div>`}
  ${S.src&&S.fi?`<div class="scfn">${FIL[S.fi][0]}</div>`:''}${S.slides&&S.slides.length>1?`<div class="scfn" style="top:60px">Slideshow · ${S.slides.length} photos</div>`:''}
  <div class="scbot"><button class="pill" data-a="scgo" data-v="all"><span class="pav">${av(m,26)}</span>Your stories</button><button class="pill" data-a="scgo" data-v="cf"><span class="cfg">★</span>Close Friends</button><button class="gobtn" data-a="scgo" data-v="${S.aud}" aria-label="Share">${ic('chev',0,24)}</button></div></div>`;
  gestures(el,S);bgGestures(el,S);collGestures(el,S);ddInit(el,S)}
 const onKey=e=>{if(e.key==='Escape'&&!$('.sw:not(.out)')&&!$('.md'))SCR&&SCR.close()};document.addEventListener('keydown',onKey);
 SCR={S,el,draw,close(){document.removeEventListener('keydown',onKey);el.remove();SCR=null}};draw()}
ACT.scclose=()=>SCR&&SCR.close();
async function addTxt(){const S=SCR.S;const r=await ask('Add text',[{ph:'Type something…',max:120,area:1}],'Add');if(!r||!r[0].trim()||!SCR)return;S.txts.push({t:r[0].trim(),x:50,y:[45,28,62,18,72][S.txts.length%5],sz:.075,r:0,c:S.col,st:S.ts||0});S.sel=S.txts.length-1;SCR.draw()}
async function editTxt(i){const S=SCR.S,t=S.txts[i];const r=await ask('Edit text',[{ph:'Text',val:t.t,max:120,area:1}],'Save','Leave it empty to delete this text.');if(!r||!SCR)return;if(!r[0].trim()){S.txts.splice(i,1);S.sel=-1}else t.t=r[0].trim();SCR.draw()}
function stkMenu(i){const S=SCR.S,s=S.stk[i];if(!s)return;sheet(()=>`<div class="sh-t">${s.k==='music'?'Music':'Sticker'}</div>${s.k==='music'?`<button class="li" data-a="scmusic">${ic('music',0,22)}<div class="gr">Change song</div></button>`:''}<button class="li" data-a="scstkdel" data-i="${i}">${ic('trash',0,22)}<div class="gr" style="color:var(--red)">Remove</div></button>`)}
ACT.scstkdel=el=>{const S=SCR.S;const s=S.stk[+el.dataset.i];if(s&&s.k==='music')previewAudio(null);S.stk.splice(+el.dataset.i,1);closeSheets();SCR.draw()};
function bgGestures(root,S){const box=$('.scc2',root);if(!box||S.coll||!(S.src||S.art!=null))return;const P=new Map();let g=null,moved=0,t0=0,last=0;
 const el=()=>$('.scbgl',root);
 const ap=()=>{const e=el();if(!e)return;e.style.transform=`translate(${S.mt.x}%,${S.mt.y}%) scale(${S.mt.s})`;e.classList.toggle('ct',S.mt.f==='contain')};
 const st=()=>{const pts=[...P.values()];g={x:S.mt.x,y:S.mt.y,s:S.mt.s,p0:pts.map(p=>({x:p.x,y:p.y}))}};
 box.addEventListener('pointerdown',e=>{if(e.target.closest('.sctx,.stk,.dcv.on'))return;try{box.setPointerCapture(e.pointerId)}catch(_){}if(!P.size){moved=0;t0=Date.now()}P.set(e.pointerId,{x:e.clientX,y:e.clientY});st()});
 box.addEventListener('pointermove',e=>{if(!g||!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const pts=[...P.values()],R=box.getBoundingClientRect();
  if(pts.length===1){const dx=pts[0].x-g.p0[0].x,dy=pts[0].y-g.p0[0].y;moved=Math.max(moved,Math.hypot(dx,dy));S.mt.x=Math.max(-120,Math.min(120,g.x+dx/R.width*100));S.mt.y=Math.max(-120,Math.min(120,g.y+dy/R.height*100))}
  else if(pts.length>=2&&g.p0.length>=2){moved=99;const a=g.p0,b=pts;const d0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,d1=Math.hypot(b[0].x-b[1].x,b[0].y-b[1].y)||1;S.mt.s=Math.max(.4,Math.min(6,g.s*d1/d0));const mx=(b[0].x+b[1].x)/2-(a[0].x+a[1].x)/2,my=(b[0].y+b[1].y)/2-(a[0].y+a[1].y)/2;S.mt.x=Math.max(-120,Math.min(120,g.x+mx/R.width*100));S.mt.y=Math.max(-120,Math.min(120,g.y+my/R.height*100))}
  ap()});
 const end=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size){st();return}g=null;
  if(moved<8&&Date.now()-t0<300){const n=Date.now();if(n-last<350){S.mt={x:0,y:0,s:1,f:S.mt.f==='contain'?'cover':'contain'};ap();toast(S.mt.f==='contain'?'Fit':'Fill');last=0}else last=n}};
 box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end)}
function gestures(root,S){
 const box=$('.scc2',root);if(!box)return;const P=new Map();let tgt=null,g=null,moved=0,t0=0;
 const item=e=>e.target.closest('.sctx,.stk');
 const data=n=>n.classList.contains('sctx')?S.txts[+n.dataset.ti]:S.stk[+n.dataset.si];
 const apply=(n,d)=>{if(n.classList.contains('sctx'))n.style.cssText=`${zOf(d)}left:${d.x}%;top:${d.y}%;font-size:${(d.sz*100).toFixed(2)}cqw;color:${d.c||'#fff'};${tVar(d)};transform:translate(-50%,-50%) rotate(${d.r||0}deg)`;else n.style.cssText=`${zOf(d)}left:${d.x}%;top:${d.y}%;transform:translate(-50%,-50%) rotate(${d.r||0}deg) scale(${d.z||1})`};
 const start=()=>{const d=data(tgt);if(d.x==null){const R=box.getBoundingClientRect(),B=tgt.getBoundingClientRect();d.x=(B.left+B.width/2-R.left)/R.width*100;d.y=(B.top+B.height/2-R.top)/R.height*100}
  const pts=[...P.values()];g={d,x:d.x,y:d.y,r:d.r||0,sz:d.sz,z:d.z||1,p0:pts.map(p=>({x:p.x,y:p.y}))}};
 box.addEventListener('pointerdown',e=>{const n=item(e);if(!n&&!tgt)return;if(n&&!tgt){tgt=n;moved=0;t0=Date.now();const d0=data(n);if(d0){d0.zi=S.zc=(S.zc||0)+1}}if(!tgt)return;e.preventDefault();try{box.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,{x:e.clientX,y:e.clientY});start()});
 box.addEventListener('pointermove',e=>{if(!tgt||!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const pts=[...P.values()],R=box.getBoundingClientRect(),d=g.d;
  if(pts.length===1){const dx=pts[0].x-g.p0[0].x,dy=pts[0].y-g.p0[0].y;moved=Math.max(moved,Math.hypot(dx,dy));d.x=Math.max(2,Math.min(98,g.x+dx/R.width*100));d.y=Math.max(2,Math.min(98,g.y+dy/R.height*100))}
  else if(pts.length>=2){moved=99;const a=g.p0,b=pts;const d0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,d1=Math.hypot(b[0].x-b[1].x,b[0].y-b[1].y)||1;const an0=Math.atan2(a[1].y-a[0].y,a[1].x-a[0].x),an1=Math.atan2(b[1].y-b[0].y,b[1].x-b[0].x);const k=d1/d0;
   if(tgt.classList.contains('sctx'))d.sz=Math.max(.025,Math.min(.25,g.sz*k));else d.z=Math.max(.4,Math.min(3,g.z*k));d.r=g.r+(an1-an0)*180/Math.PI}
  apply(tgt,d)});
 const end=e=>{if(!tgt||!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size===1)start();if(P.size)return;const n=tgt;tgt=null;g=null;
  if(moved<8&&Date.now()-t0<500){if(n.classList.contains('sctx')){S.sel=+n.dataset.ti;editTxt(+n.dataset.ti)}else stkMenu(+n.dataset.si)}};
 box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end)}
const scd=()=>{SCR.draw()};
ACT.scbg=el=>{const S=SCR.S;S.bg=+el.dataset.i;S.art=null;S.src=null;scd()};
ACT.scart=el=>{SCR.S.art=+el.dataset.i;SCR.S.src=null;scd()};
ACT.scphoto=()=>{const f=$('#galIn');f.value='';f.multiple=true;f.onchange=async()=>{const fl=[...f.files];if(!fl.length||!SCR)return;const file=fl[0];if(file.type.startsWith('video/')){const v=await vidMake(file,15);if(!v||!SCR)return;const S=SCR.S;S.src=v.poster;S.vblob=v.blob;S.vdur=v.dur;S.art=null;S.fi=0;S.multi=null;S.slides=null;S.step='edit';scd();return}
 try{const out=[];for(const x of fl.filter(q=>q.type.startsWith('image/')).slice(0,6)){const y=await scaleImg(await rdURL(x),900);if(y)out.push(y)}if(!out.length||!SCR)return;const S=SCR.S;S.coll=null;S.vblob=null;S.art=null;S.src=out[0];S.step='edit';S.multi=out.length>1?out:null;S.slides=null;if(out.length>1){scd();ACT.sclay()}else scd()}catch(e){toast("Couldn't read that photo")}};f.click()};
const LAYS={v2:[[0,0,1,.5],[0,.5,1,.5]],h2:[[0,0,.5,1],[.5,0,.5,1]],t3:[[0,0,1,.5],[0,.5,.5,.5],[.5,.5,.5,.5]],v3:[[0,0,1,1/3],[0,1/3,1,1/3],[0,2/3,1,1/3]],g4:[[0,0,.5,.5],[.5,0,.5,.5],[0,.5,.5,.5],[.5,.5,.5,.5]],g6:[[0,0,.5,1/3],[.5,0,.5,1/3],[0,1/3,.5,1/3],[.5,1/3,.5,1/3],[0,2/3,.5,1/3],[.5,2/3,.5,1/3]]};
const LAYN={v2:'2 stacked',h2:'2 side by side',t3:'3 photos',v3:'3 rows',g4:'4 grid',g6:'6 grid'};
function bakeCollage(srcs,lay){return new Promise(res=>{const R=LAYS[lay],W=1080,H=1920,g=10,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#111';x.fillRect(0,0,W,H);let n=0;R.forEach((r,i)=>{const im=new Image();im.onload=()=>{const bx=r[0]*W+g/2,by=r[1]*H+g/2,bw=r[2]*W-g,bh=r[3]*H-g,k=Math.max(bw/im.width,bh/im.height),w=im.width*k,h=im.height*k;x.save();x.beginPath();x.rect(bx,by,bw,bh);x.clip();x.drawImage(im,bx+(bw-w)/2,by+(bh-h)/2,w,h);x.restore();if(++n===R.length)res(c.toDataURL('image/jpeg',.85))};im.onerror=()=>{if(++n===R.length)res(c.toDataURL('image/jpeg',.85))};im.src=srcs[i%srcs.length]})})}
ACT.sclay=()=>{const S=SCR.S;if(!S.multi)return;const n=S.multi.length;const opts=n===2?['v2','h2']:n===3?['t3','v3']:n===4?['g4']:['g6'];sheet(()=>`<div class="sh-t">${n} photos</div><button class="li" data-a="sclayg" data-k="slide">${ic('play',0,22)}<div class="gr">Slideshow<small>One after another, ${n} slides</small></div></button>${opts.map(k=>`<button class="li" data-a="sclayg" data-k="${k}">${ic('grid',0,22)}<div class="gr">Collage · ${LAYN[k]}<small>All photos in one story</small></div></button>`).join('')}`)};
ACT.sclayg=async el=>{const S=SCR.S,k=el.dataset.k;closeSheets();if(!S.multi)return;if(k==='slide'){S.coll=null;S.src=S.multi[0];S.slides=S.multi.slice();S.mt={x:0,y:0,s:1,f:'contain'};S.fi=0;scd();return}
 S.slides=null;S.src=S.multi[0];S.mt={x:0,y:0,s:1,f:'cover'};S.fi=0;S.coll={lay:k,cells:LAYS[k].map((r,i)=>({src:S.multi[i%S.multi.length],x:0,y:0,s:1}))};scd();toast('Drag a photo to move it, pinch to zoom')};
function collHTML(S){return `<div class="collw">${LAYS[S.coll.lay].map((r,i)=>{const c=S.coll.cells[i];return `<div class="cc" data-ci="${i}" style="left:${r[0]*100}%;top:${r[1]*100}%;width:${r[2]*100}%;height:${r[3]*100}%"><div style="background-image:url(${c.src});transform:translate(${c.x}%,${c.y}%) scale(${c.s})"></div></div>`}).join('')}</div>`}
function collGestures(root,S){if(!S.coll)return;const P=new Map();let cur=null,g=null;const box=$('.collw',root);if(!box)return;
 const ap=n=>{const c=S.coll.cells[+n.dataset.ci];n.firstChild.style.transform=`translate(${c.x}%,${c.y}%) scale(${c.s})`};
 const st=()=>{const pts=[...P.values()];const c=S.coll.cells[+cur.dataset.ci];g={x:c.x,y:c.y,s:c.s,p0:pts.map(p=>({x:p.x,y:p.y}))}};
 box.addEventListener('pointerdown',e=>{const n=e.target.closest('.cc');if(!n)return;if(cur&&cur!==n&&P.size)return;cur=n;try{box.setPointerCapture(e.pointerId)}catch(_){}P.set(e.pointerId,{x:e.clientX,y:e.clientY});st()});
 box.addEventListener('pointermove',e=>{if(!g||!P.has(e.pointerId)||!cur)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const pts=[...P.values()],R=cur.getBoundingClientRect(),c=S.coll.cells[+cur.dataset.ci];
  if(pts.length===1){c.x=Math.max(-100,Math.min(100,g.x+(pts[0].x-g.p0[0].x)/R.width*100));c.y=Math.max(-100,Math.min(100,g.y+(pts[0].y-g.p0[0].y)/R.height*100))}
  else if(pts.length>=2&&g.p0.length>=2){const a=g.p0,b=pts,d0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,d1=Math.hypot(b[0].x-b[1].x,b[0].y-b[1].y)||1;c.s=Math.max(1,Math.min(5,g.s*d1/d0))}
  ap(cur)});
 const end=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size){st();return}g=null;cur=null};
 box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end)}
function bakeLive(S){return new Promise(res=>{const R=LAYS[S.coll.lay],W=1080,H=1920,gp=10,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#111';x.fillRect(0,0,W,H);let n=0;const fin=()=>{if(++n===R.length)res(c.toDataURL('image/jpeg',.85))};
 R.forEach((r,i)=>{const cl=S.coll.cells[i],im=new Image();im.onload=()=>{const bx=r[0]*W+gp/2,by=r[1]*H+gp/2,bw=r[2]*W-gp,bh=r[3]*H-gp,k=Math.max(bw/im.width,bh/im.height)*cl.s,w=im.width*k,h=im.height*k;x.save();x.beginPath();x.rect(bx,by,bw,bh);x.clip();x.drawImage(im,bx+(bw-w)/2+cl.x/100*bw,by+(bh-h)/2+cl.y/100*bh,w,h);x.restore();fin()};im.onerror=fin;im.src=cl.src})})}

ACT.sccam=()=>{const f=$('#camIn');f.value='';f.onchange=async()=>{const file=f.files[0];if(!file||!SCR)return;try{const x=await scaleImg(await rdURL(file),900);if(x){const S=SCR.S;S.vblob=null;S.src=x;S.art=null;S.step='edit';scd()}}catch(e){toast("Couldn't read that photo")}};f.click()};
ACT.sctextm=()=>{SCR.S.step='edit';scd();addTxt()};
ACT.scback=()=>{const S=SCR.S;S.vblob=null;if(S.src||S.art!=null){S.src=null;S.art=null;S.step='pick';S.fi=0;scd()}else{S.step='pick';scd()}};
ACT.scfocus=()=>addTxt();
ACT.scstyle=()=>{const S=SCR.S;const t=S.txts[S.sel>=0?S.sel:S.txts.length-1];if(!t)return;t.st=((t.st||0)+1)%TSN.length;S.ts=t.st;scd()};
const DCOL=['#ffffff','#000000','#ff3b5c','#ffd54a','#34d27b','#2ea8ff','#b05cff'];
const ddBar=S=>`<div class="ddbar"><div class="ddr">${DCOL.map(c=>`<span class="ddc ${S.dc===c&&!S.de?'on':''}" data-a="ddcol" data-c="${c}" style="background:${c}"></span>`).join('')}</div><div class="ddr"><button data-a="ddsz" data-w=".006"><i style="width:6px;height:6px"></i></button><button data-a="ddsz" data-w=".012"><i style="width:12px;height:12px"></i></button><button data-a="ddsz" data-w=".026"><i style="width:20px;height:20px"></i></button><button data-a="ddera" class="${S.de?'on':''}">Eraser</button><button data-a="ddundo">Undo</button><button data-a="dddone" class="ddok">Done</button></div></div>`;
function ddRender(cv,S){const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);x.lineCap='round';x.lineJoin='round';for(const t of S.dd){if(!t.p.length)continue;x.globalCompositeOperation=t.e?'destination-out':'source-over';x.strokeStyle=t.c;x.fillStyle=t.c;x.lineWidth=t.w*cv.width;if(t.p.length===1){x.beginPath();x.arc(t.p[0][0]*cv.width,t.p[0][1]*cv.height,t.w*cv.width/2,0,7);x.fill();continue}x.beginPath();t.p.forEach((q,i)=>{const X=q[0]*cv.width,Y=q[1]*cv.height;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke()}x.globalCompositeOperation='source-over'}
function ddInit(el,S){const cv=$('.dcv',el);if(!cv)return;const R=cv.getBoundingClientRect();cv.width=Math.max(2,Math.round(R.width*2));cv.height=Math.max(2,Math.round(R.height*2));S.dar=R.width/Math.max(1,R.height);ddRender(cv,S);if(!S.dm)return;let cur=null;
 const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
 cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}cur={c:S.dc,w:S.dw,e:S.de,p:[pt(e)]};S.dd.push(cur);ddRender(cv,S)});
 cv.addEventListener('pointermove',e=>{if(!cur)return;cur.p.push(pt(e));ddRender(cv,S)});
 const up=()=>{cur=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
function ddBake(S){if(!S.dd.some(t=>!t.e&&t.p.length))return undefined;const c=document.createElement('canvas');c.width=540;c.height=Math.round(540/(S.dar||.5));ddRender(c,S);return c.toDataURL('image/png')}
ACT.scdood=()=>{const S=SCR.S;S.step='edit';S.dm=true;S.de=false;scd()};
ACT.dddone=()=>{SCR.S.dm=false;scd()};
ACT.ddcol=el=>{const S=SCR.S;S.dc=el.dataset.c;S.de=false;scd()};
ACT.ddsz=el=>{SCR.S.dw=+el.dataset.w;toast('Brush size set')};
ACT.ddera=()=>{const S=SCR.S;S.de=!S.de;scd()};
ACT.ddundo=()=>{const S=SCR.S;S.dd.pop();scd()};

ACT.scfil=()=>{const S=SCR.S;S.fi=(S.fi+1)%FIL.length;scd();toast(FIL[S.fi][0])};
ACT.sccol=()=>{const C=['#ffffff','#000000','#ffd54a','#ff5a7a','#7be0ff'],S=SCR.S;S.col=C[(C.indexOf(S.col)+1)%C.length];const t=S.txts[S.sel>=0?S.sel:S.txts.length-1];if(t)t.c=S.col;scd()};
ACT.scmusx=()=>{const S=SCR.S;S.stk=S.stk.filter(x=>x.k!=='music');scd();previewAudio(null)};
ACT.scmusic=()=>toast('Music is coming soon');
ACT.scstkm=()=>{const L=[['emoji','smile','Emoji'],['img','image','Photo'],['loc','pin','Location'],['ment','at','Mention'],['tag','tag','Hashtag'],['poll','poll','Poll'],['q','q','Question'],['cd','clock','Countdown'],['time','clock','Time']];sheet(()=>`<div class="sh-t">Stickers</div><div class="shg">${L.map(([k,i,l])=>`<button data-a="${k==='emoji'?'scemom':'scstk'}" data-k="${k}">${ic(i,0,26)}<span>${l}</span></button>`).join('')}</div>`)};
const EMOS=['😀','😂','😍','🥰','😎','🤩','😭','😡','👍','🙏','👏','🔥','❤️','💯','🎉','✨','🌹','🌈','☀️','🌙','⭐','🍕','🎂','☕','🎵','📍','💪','👀','🤝','🥳','😴','🤔'];
ACT.scemom=()=>{sheet(()=>`<div class="sh-t">Emoji</div><div class="emg">${EMOS.map(e=>`<button data-a="scemo" data-e="${e}">${e}</button>`).join('')}</div>`)};

ACT.scstk=async el=>{const S=SCR.S,k=el.dataset.k;closeSheets();const MULTI=['emo','img','ment','tag','time'];const i=S.stk.findIndex(s=>s.k===k);if(i>-1&&!MULTI.includes(k))S.stk.splice(i,1);let r;const P0={x:50,y:42+rnd(16),z:1};
 if(k==='poll'){r=await ask('Poll',[{ph:'Ask a question…',max:60},{ph:'Option A',max:20},{ph:'Option B',max:20}],'Add');if(r&&r[0])S.stk.push({k,q:r[0],a:r[1]||'Yes',b:r[2]||'No',v:{}})}
 else if(k==='loc'){r=await ask('Location',[{ph:'Add a location',max:40}],'Add');if(r&&r[0])S.stk.push({k,name:r[0]})}
  else if(k==='time'){const d=new Date();S.stk.push(Object.assign({k,t:d.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})},P0))}
  else if(k==='ment'||k==='tag'){r=await ask(k==='ment'?'Mention':'Hashtag',[{ph:k==='ment'?'username':'hashtag',max:30}],'Add');const v=r&&r[0].replace(/^[@#]/,'').trim();if(v)S.stk.push(Object.assign({k,name:v},P0))}
  else if(k==='cd'){r=await ask('Countdown',[{ph:'Name (e.g. Party)',max:30},{ph:'Hours from now (e.g. 24)',max:4}],'Add');if(r&&r[0]){const h=Math.max(1,Math.min(720,parseInt(r[1])||24));S.stk.push(Object.assign({k,title:r[0],end:Date.now()+h*36e5},P0))}}
  else if(k==='img'){pickImages(false,360,([x])=>{if(!SCR||!x)return;sheet(()=>`<div class="sh-t">Photo shape</div><div class="shg">${['rect','round','circle','heart','star','diamond'].map(sh=>`<button data-a="scimg" data-sh="${sh}"><span class="pim sh-${sh}" style="position:static;display:block"><div style="background-image:url(${x})"></div></span></button>`).join('')}</div>`);SCR.pendImg=x});return}
  else{r=await ask('Question',[{ph:'Ask me anything',max:60}],'Add');if(r&&r[0])S.stk.push({k,text:r[0]})}
 {const l=S.stk[S.stk.length-1];if(l&&l.x==null){l.x=50;l.y=45;l.z=1}}SCR&&SCR.draw()};
ACT.scmus=el=>{const S=SCR.S;S.stk=S.stk.filter(x=>x.k!=='music');S.stk.push({k:'music',name:el.dataset.n});if(S.step==='pick')S.step='edit';closeSheets();scd();previewAudio('m:'+el.dataset.n)};
const bakeImg=(src,f)=>new Promise(r=>{const i=new Image();i.onload=()=>{const k=Math.min(1,1080/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);const x=c.getContext('2d');x.filter=f;x.drawImage(i,0,0,c.width,c.height);r(c.toDataURL('image/jpeg',.72))};i.onerror=()=>r(src);i.src=src});
ACT.scgo=async el=>{const S=SCR.S,m=me();S.ddURL=ddBake(S);if(S.coll){toast('Saving…');S.src=await bakeLive(S);S.mt={x:0,y:0,s:1,f:'cover'};S.vblob=null;if(!SCR)return}S.aud=el.dataset.v==='cf'?'cf':'all';if(S.art==null&&!S.src&&!S.text&&!S.txts.length&&!S.stk.length&&!S.dd.length)return toast('Add text, a photo or a sticker first');
 let src=S.src,vid=null;if(S.vblob&&S.src){vid=await vidUpload(S.vblob);if(!vid)return}else if(src&&S.fi)src=await bakeImg(src,FIL[S.fi][1]);if(!SCR)return;
 DB.stories.push({id:rid(),uid:m.id,ts:Date.now(),bg:BGS[S.bg],art:S.art,src,mt:(S.mt&&(S.src||S.art!=null))?{x:+S.mt.x.toFixed(1),y:+S.mt.y.toFixed(1),s:+S.mt.s.toFixed(3),f:S.mt.f}:undefined,vid:vid||undefined,dur:vid?S.vdur:undefined,text:S.text,sz:S.sz,col:S.col,txts:S.txts.map(t=>({t:t.t,x:+t.x.toFixed(1),y:+t.y.toFixed(1),sz:+t.sz.toFixed(4),r:Math.round(t.r||0),c:t.c,st:t.st||0,zi:t.zi})),stk:S.stk,dd:S.ddURL||undefined,aud:S.aud,likes:[]});if(S.slides&&S.slides.length>1&&!vid){{const f0=DB.stories[DB.stories.length-1]||{};S.slides.slice(1).forEach((sl,j)=>{DB.stories.push(Object.assign(JSON.parse(JSON.stringify(Object.assign({},f0,{src:undefined}))),{id:rid(),ts:Date.now()+j+1,src:sl,mt:{x:0,y:0,s:1,f:'contain'},likes:[],filter:f0.filter}))})}}save();SCR.close();toast('Shared to '+(S.aud==='cf'?'Close Friends':'your story'));renderNav();if(RENDERED.home)renderHome(false,true);if(RENDERED.profile)renderProfile();
 };
ACT.ownstory=el=>{const m=me();if(activeStories(m.id).length)openStories(storyOrder(),m.id);else openStoryCreator()};
ACT.newstory=(el,e)=>{e.stopPropagation();openStoryCreator()};
ACT.story=el=>openStories(storyOrder(),el.dataset.u);
ACT.note=async(el,e)=>{e.stopPropagation();const m=me();const cur=noteTxt(m.note);const r=await ask('Share a note',[{ph:'Share a thought…',val:cur,max:60}],'Share','Notes are visible to followers for 24 hours. Leave blank to remove.');if(!r)return;m.note=r[0]?{text:r[0],ts:Date.now()}:null;save();if(RENDERED.home)renderHome(false,true);toast(r[0]?'Note shared':'Note removed')};

/* ================= DIRECT MESSAGES ================= */
let chatOpen=null,REPLY=null,REC=null,DMT='primary',DMQ='',CHATN=0,NEWN=0;const TYPING={};
const hm=t=>new Date(t).toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'});
const dayLbl=t=>{const d=new Date(t),n=new Date();if(d.toDateString()===n.toDateString())return 'Today';if(new Date(n-864e5).toDateString()===d.toDateString())return 'Yesterday';return d.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short',year:d.getFullYear()===n.getFullYear()?undefined:'numeric'})};
const fmtSz=n=>n<1024?n+' B':n<1048576?Math.round(n/1024)+' KB':(n/1048576).toFixed(1)+' MB';
const callTxt=x=>{const k=x.video?'video call':'voice call',mine=x.from===me().id;return x.res==='missed'?(mine?'No answer':'Missed '+k):x.res==='declined'?'Call declined':(x.video?'Video call':'Voice call')+(x.dur?' · '+fmtT(x.dur):'')};
const fmtT=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const VP={mid:null,t0:0,dur:0,raf:0,a:null,
 toggle(mid,dur){if(this.mid===mid){this.stop();return}this.stop();const c=conv(chatOpen),x=c&&c.msgs.find(y=>y.id===mid);this.mid=mid;this.dur=dur;this.t0=performance.now();
  if(x&&x.src){const a=this.a=new Audio(x.src);a.onended=()=>{if(this.mid===mid)this.stop()};a.play().catch(()=>{toast("Couldn't play this voice message");if(this.mid===mid)this.stop()})}
  const tick=()=>{if(this.mid!==mid)return;const el=this.cur();if(!this.a&&el>=dur){this.stop();return}this.paint(Math.min(el,dur));this.raf=requestAnimationFrame(tick)};this.raf=requestAnimationFrame(tick);this.paint(0)},
 cur(){return this.a&&isFinite(this.a.currentTime)?this.a.currentTime:(performance.now()-this.t0)/1e3},
 stop(){cancelAnimationFrame(this.raf);if(this.a){try{this.a.pause()}catch(e){}this.a=null}const m=this.mid;this.mid=null;if(m)this.paint(null,m)},
 repaint(){if(this.mid)this.paint(Math.min(this.cur(),this.dur))},
 paint(el,mid=this.mid){const v=$(`.bub[data-mid="${mid}"] .vm`);if(!v)return;const d=+v.dataset.d,on=el!=null;v.classList.toggle('pl',on);const b=$('.pb',v);if(b)b.innerHTML=ic(on?'pause':'play',0,18);const t=$('.vt',v);if(t)t.textContent=on?fmtT(el)+' / '+fmtT(d):fmtT(d);$$('.wv i',v).forEach((x,i,a)=>{x.style.opacity=on&&i/a.length<=el/d?1:.45})}};
const THEMES=[['Blue',''],['Purple','#8134af'],['Pink','#dd2a7b'],['Orange','#f58529'],['Green','#1ba85f'],['Teal','#0aa5a5'],['Red','#e0245e']];
const ckey=o=>me().id+'|'+o;
function conv(o,create){const k=ckey(o);let c=DB.dms[k];if(!c&&create)c=DB.dms[k]={id:rid(),with:o,tab:'primary',msgs:[],theme:'',muted:false,vanish:false};return c}
const prevText=x=>x.del?'Message deleted':x.t==='img'?'Photo':x.t==='voice'?'Voice message':x.t==='file'?'File: '+(x.name||''):x.t==='call'?callTxt(x):x.t==='post'?'Post':x.t==='story'?(x.from===me().id?'You replied to a story: ':'Replied to your story: ')+(x.text||''):x.text||'';
function sendMsg(o,msg){const m=me(),c=conv(o,true);const mm=Object.assign({id:rid(),from:m.id,ts:Date.now(),react:{},t:'text'},msg);{const vm=vmOf(c);if(vm==='seen')mm.vanish=true;else if(vm)mm.exp=Date.now()+vm}c.msgs.push(mm);if(c.tab==='requests')c.tab='primary';save();chatUpd(o,true);inboxUpd();if(U(o).bot)botReply(o,mm);return mm}
function botReply(o,mm){const m=me(),b=U(o);if(m.blocked.includes(o)||m.restricted.includes(o))return;
 later(()=>{if(DB.session!==m.id)return;const c=conv(o);if(!c)return;if(m.s.readReceipts){mm.seen=true;save();chatUpd(o)}
  later(()=>{if(DB.session!==m.id||!conv(o))return;TYPING[o]=1;chatUpd(o);
   later(()=>{TYPING[o]=0;const c2=conv(o);if(!c2)return;const tx=mm.text||'';const txt=/^(hi|hey|hello)\b/i.test(tx)?'Hey! 👋 How are you?':tx.includes('?')?'Good question — let me think 🤔 Probably yes!':mm.t==='img'?'Love this photo! 😍':mm.t==='voice'?'Got your voice note 🎧 Replying soon!':mm.t==='post'?'Ooh nice, thanks for sharing!':BOT_R[rnd(BOT_R.length)];
    const r={id:rid(),from:o,ts:Date.now(),t:'text',text:txt,react:{},read:chatOpen===o};if(vmOf(c2)==='seen')r.vanish=true;c2.msgs.push(r);save();chatUpd(o);updBadges();inboxUpd();
    if(chatOpen!==o&&!c2.muted&&m.s.nMsgs&&!m.s.pauseAll)toast(b.username+': '+txt)},1300+rnd(1200))},600+rnd(500))},500+rnd(600))}
const chatStatus=u=>{const m=me();if(u.grp)return ((GRP()[u.id]||{mem:[]}).mem.length)+' members';if(!m.s.activity)return '';if(isOn(u))return 'Active now';return u.lastSeen?'Active '+ago(u.lastSeen,1)+(Date.now()-u.lastSeen<6e4?'':' ago'):''};
function msgsHTML(o){const m=me(),c=conv(o);if(!c)return '';let h='',lt=0;
 if(!c.msgs.length)h=`<div class="empty" style="margin:auto">${av(U(o),80)}<h3 style="margin-top:10px">${esc(U(o).name)}</h3>${esc(U(o).username)} · Muhu<br>Say hi 👋</div>`;
 h=`<div class="e2n">🔒 Messages are end-to-end encrypted. Only you and ${esc(U(o).name||U(o).username)} can read them.</div>`+h;
 c.msgs.forEach(x=>{if(new Date(x.ts).toDateString()!==new Date(lt||0).toDateString())h+=`<div class="tm">${dayLbl(x.ts)}</div>`;lt=x.ts;h+=bubHTML(c,x,m)});
 const lastMine=[...c.msgs].reverse().find(x=>x.from===m.id&&!x.del);if(lastMine&&lastMine.seen&&m.s.readReceipts&&c.msgs[c.msgs.length-1]===lastMine)h+='<div class="seen">Seen</div>';
 if(TYPING[o])h+='<div class="typ"><i></i><i></i><i></i></div>';return h}
function bubHTML(c,x,m){const mine=x.from===m.id;if(x.t==='sys')return `<div class="sysm">${esc(x.text||'')}</div>`;if(x.del)return `<div class="bub ${mine?'me':''} del">${mine?'You deleted this message':'This message was deleted'}<span class="mtm">${hm(x.ts)}</span></div>`;
 const rep=x.reply?c.msgs.find(y=>y.id===x.reply):null;const q=rep?`<div class="q">${rep.from===m.id?'You':esc(U(rep.from).username)}: ${esc(prevText(rep))}</div>`:'';
 const gn=(isG(c.with)&&!mine)?`<b class="gnm">${esc((U(x.from)||{}).username||'')}</b>`:'';let cls='bub '+(mine?'me':'')+(Object.keys(x.react||{}).length?' hasrx':''),body;
 if(x.t==='img'){cls+=' pic';body=`<img class="mi" src="${x.src}" alt="Photo">`}
 else if(x.t==='voice')body=`<div class="vm" data-a="vplay" data-d="${x.dur}"><span class="pb">${ic('play',0,18)}</span><div class="wv">${Array.from({length:22},(_,i)=>`<i style="height:${6+((i*7+x.dur*3)%15)}px;opacity:.45"></i>`).join('')}</div><span class="vt">${fmtT(x.dur)}</span></div>`;
 else if(x.t==='file'){cls+=' fl';body=`<a class="fm" href="${x.src}" download="${esc(x.name||'file')}">${ic('dl',0,22)}<span><b>${esc(x.name||'file')}</b><small>${fmtSz(x.size||0)} · Tap to save</small></span></a>`}
 else if(x.t==='call'){cls+=' cl2';body=`<span class="cli">${ic(x.video?'video':'phone',0,18)}</span> ${esc(callTxt(x))}`}
 else if(x.t==='post'){const p=Pst(x.postId);cls+=' pc';body=p?`<div data-a="openpost" data-id="${p.id}"><img src="${mSrc(p.media[0])}" alt="" style="filter:${fstyle(p.media[0].filter)}"><div><b>${esc(U(p.uid).username)}</b> ${esc((p.caption||'').slice(0,50))}</div></div>`:'<div><i>Post unavailable</i></div>'}
 else if(x.t==='story')body=`<div class="q">${mine?'You replied to a story':'Replied to your story'}</div>${esc(x.text||'')}`;
 else body=q+esc(x.text||'');
 const rx=Object.values(x.react||{});return `<div class="${cls}" data-mid="${x.id}">${gn}${body}<span class="mtm">${hm(x.ts)}${mine?tickHTML(x,c):''}</span>${rx.length?`<span class="rx">${rx.join('')}</span>`:''}</div>`}
function nearBottom(b){return b.scrollHeight-b.scrollTop-b.clientHeight<80}
function newBtn(k){NEWN=k;const e=$('#nmb');if(e){e.classList.toggle('hide',!k);e.textContent=k>1?k+' new messages ↓':'New message ↓'}}
function chatUpd(o,force){if(chatOpen!==o)return;const b=$('#cm');if(!b)return;const c=conv(o);const fresh=c?c.msgs.slice(CHATN).filter(x=>x.from!==me().id).length:0;const stick=force||nearBottom(b),top=b.scrollTop;b.innerHTML=msgsHTML(o);CHATN=c?c.msgs.length:0;
 if(stick){b.scrollTop=b.scrollHeight;newBtn(0)}else{b.scrollTop=top;if(fresh)newBtn(NEWN+fresh)}
 VP.repaint()}
ACT.nmbgo=()=>{const b=$('#cm');if(b)b.scrollTo({top:b.scrollHeight,behavior:'smooth'});newBtn(0)};
function inboxUpd(){const l=$('#cvl');if(l)l.innerHTML=cvListHTML();const t=$('#dmt');if(t)t.innerHTML=dmTabs();const a=$('#dma');if(a)a.innerHTML=activeRow()}
const dmTabs=()=>{const nr=Object.entries(DB.dms).filter(([k,c])=>k.startsWith(me().id+'|')&&c.tab==='requests').length;const na=Object.entries(DB.dms).filter(([k,c])=>k.startsWith(me().id+'|')&&c.arch).length;return [['primary','All'],['unread','Unread'],['calls','Calls'],['requests','Requests'+(nr?' ('+nr+')':'')]].map(([k,l])=>`<button class="${DMT===k?'on':''}" data-a="dmtab" data-k="${k}">${l}</button>`).join('')};
function activeRow(){const m=me();const us=m.following.map(U).filter(u=>u&&!m.blocked.includes(u.id)&&(noteTxt(u.note)||(m.s.activity&&isOn(u))));const mn=noteTxt(m.note);
 return `<div class="tray" style="padding-top:4px"><div class="tr" data-a="note"><div class="note ${mn?'':'nph'}">${esc(mn||'Your note')}</div>${av(m,56)}<small class="mu">Your note</small></div>${us.map(u=>`<div class="tr" data-a="openchat" data-u="${u.id}">${noteTxt(u.note)?`<div class="note">${esc(noteTxt(u.note))}</div>`:''}${av(u,56,'',m.s.activity&&isOn(u)?'<i class="on"></i>':'')}<small>${esc(u.name.split(' ')[0])}</small></div>`).join('')}</div>`}
function cvListHTML(){return (HIDOK?`<button class="cv" data-a="hidopen"><span class="lkic">${ic('eye',0,22)}</span><div class="gr"><b>Hidden chats</b><small>Tap to open</small></div></button>`:'')+(DMT==='primary'&&!DMQ?lkRow()+archRow():'')+cvListHTML0()}
function limList(){const m=me();const ids=[...new Set([...(m.following||[]),...(m.followers||[])])].map(U).filter(u=>u&&!u.bot&&u.id!==m.id);const q=DMQ.toLowerCase();const L=ids.filter(u=>!q||u.username.includes(q)||(u.name||'').toLowerCase().includes(q));
 if(!L.length)return `<div class="empty"><h3>No chats yet</h3>Link this phone to see your chats.</div>`;
 return L.map(u=>`<button class="cv" data-a="openchat" data-u="${u.id}">${av(u,56)}<div class="gr"><b>${esc(u.name||u.username)}</b><small>Tap to message</small></div></button>`).join('')}
function callsHTML(){const m=me(),L=[];Object.entries(DB.dms).forEach(([k,c])=>{if(!k.startsWith(m.id+'|')||c.hid||!U(c.with))return;c.msgs.forEach(x=>{if(x.t==='call'&&!x.del)L.push({c,x})})});L.sort((a,b)=>b.x.ts-a.x.ts);if(!L.length)return '<div class="empty"><h3>No calls yet</h3>Voice and video calls you make or get will show here.</div>';return L.slice(0,60).map(({c,x})=>{const u=U(c.with),out=x.from===m.id,miss=x.res==='missed'||x.res==='declined';return `<div class="cv" style="align-items:center">${av(dpU(u,c),52)}<div class="gr"><b style="${miss&&!out?'color:#ff3b30':''}">${esc(c.nick||u.name||u.username)}</b><small>${out?'↗':'↙'} ${miss?(out?'No answer':'Missed'):(out?'Outgoing':'Incoming')} · ${ago(x.ts,1)}</small></div><button data-a="vcall" data-u="${u.id}"${x.video?' data-v="1"':''} aria-label="Call back" style="padding:8px">${ic(x.video?'video':'phone',0,24)}</button></div>`}).join('')}
function cvListHTML0(){const m=me();if(lim())return limList();if(DMT==='calls')return callsHTML();const L=Object.entries(DB.dms).filter(([k])=>k.startsWith(m.id+'|')).map(([k,c])=>c).filter(c=>{const t=c.tab==='general'?'primary':c.tab;if(c.arch||c.hid)return false;if(DMT==='unread')return t!=='requests'&&c.msgs.some(y=>y.from!==me().id&&y.read===false&&!y.del);return t===DMT}).filter(c=>!c.lock&&U(c.with)&&!U(c.with).bot&&!(isG(c.with)&&(GRP()[c.with]||{}).gone)&&!m.blocked.includes(c.with)&&(c.msgs.length||c.ph)).filter(c=>{const u=U(c.with);const q=DMQ.toLowerCase();return !q||u.username.includes(q)||u.name.toLowerCase().includes(q)}).sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||((b.msgs[b.msgs.length-1]||{}).ts||0)-((a.msgs[a.msgs.length-1]||{}).ts||0));
 if(!L.length)return `<div class="empty"><h3>${DMQ?'No results':DMT==='requests'?'No message requests':DMT==='unread'?'No unread chats':DMT==='archived'?'No archived chats':'No messages'}</h3>${DMQ?'Try a different name.':DMT==='requests'?'Requests from people you don\'t follow show up here.':'Start a conversation with the pencil icon.'}</div>`;
 return L.map(c=>{const u=U(c.with),x=c.msgs[c.msgs.length-1],unn=c.msgs.filter(y=>y.from!==m.id&&y.read===false&&!y.del).length,un=unn>0;return `<button class="cv ${un?'un':''}" data-lp="list" data-a="openchat" data-u="${u.id}">${av(dpU(u,c),56,storyState(u.id),m.s.activity&&isOn(u)?'<i class="on"></i>':'')}<div class="gr"><b>${esc(c.nick||u.name||u.username)}</b><small>${x?`${x.from===m.id?'You: ':''}${esc(prevText(x))} · ${ago(x.ts,1)}`:'Tap to start chatting'}${c.muted?' 🔕':''}</small></div><span class="cvr">${c.pin?`<span style="opacity:.6">${ic('pin',0,14)}</span>`:''}${un?`<b class="ubd">${unn>99?'99+':unn}</b>`:''}</span></button>`}).join('')}
function openDMs(){if(lkNeed()){unlockUI().then(ok=>{if(ok)openDMs()});return}DMT='primary';DMQ='';
 page(()=>{const m=me();return `<div class="pgh"><button data-a="back" aria-label="Back">${ic('back',0,26)}</button><h2 class="l" data-a="acctsw" style="cursor:pointer;display:flex;align-items:center;gap:4px;margin-right:0">${esc(m.username)} ${ic('down',0,16,2.6)}</h2><button data-a="newmsg" aria-label="New message">${ic('edit',0,24)}</button><button data-a="dmmore" aria-label="Message settings">${ic('gear',0,24)}</button></div><div class="pgb"><div class="srch">${ic('search',0,18)}<input data-input="dmq" placeholder="Search" aria-label="Search messages" value="${esc(DMQ)}"></div>${lim()?`<button class="limb" data-a="openlnk"><b>This phone is not linked</b>Chats are locked here. Tap to link with your main phone.</button>`:''}<div id="dma">${activeRow()}</div><div class="sec-t" style="padding-bottom:0">${T('messages')}</div><div class="dmtabs" id="dmt">${dmTabs()}</div><div id="cvl">${cvListHTML()}</div></div>`},{dm:1})}
let HIDOK=false;
ACT_IN.dmq=el=>{DMQ=el.value.trim();HIDOK=false;$('#cvl').innerHTML=cvListHTML()};
document.addEventListener('keydown',e=>{const el=e.target;if(e.key!=='Enter'||!el||!el.matches||!el.matches('input[data-input=dmq]'))return;const c=lkCfg(),q=el.value.trim();if(!c.hpw||q.length<1)return;hash('hp:'+q).then(h=>{if(h===c.hpw&&q===el.value.trim()){HIDOK=true;const l=$('#cvl');if(l)l.innerHTML=cvListHTML();try{el.blur()}catch(_){}}})});
ACT.hidopen=()=>{HIDOK=false;const i=$('input[data-input=dmq]');if(i)i.value='';DMQ='';const l=$('#cvl');if(l)l.innerHTML=cvListHTML();hidOpen()};
ACT.dmtab=el=>{DMT=el.dataset.k;$('#dmt').innerHTML=dmTabs();$('#cvl').innerHTML=cvListHTML()};
ACT.acctsw=()=>openAccounts();
ACT.dmmore=()=>sheet(()=>`<div class="sh-t">Message settings</div>${[['star','Starred messages','Messages you saved','@starred'],['eyeoff','Hidden chats password','Set or change the code to open hidden chats','@hpw'],['user2','Devices','Link your other phone for chats','dmdev'],['at','Who can message you','Messages, tags, comments','interact'],['bell','Notifications','Messages and calls when the app is closed','notif'],['dl','Chat backup','Save or restore your chats','bkp']].map(r=>`<button class="li" data-a="dmgo" data-p="${r[3]}"><span style="width:44px;height:44px;border-radius:50%;background:var(--sec);display:flex;align-items:center;justify-content:center">${ic(r[0],0,22)}</span><div class="gr"><b>${r[1]}</b><small>${r[2]}</small></div></button>`).join('')}`);
ACT.dmgo=el=>{const p=el.dataset.p;closeSheets();if(p==='@starred')ACT.starred();else if(p==='@hpw')ACT.lkhpw();else openSP(p)};
ACT.newmsg=()=>{const m=me();sheet(()=>`<div class="sh-t">New message</div><button class="li" data-a="gnew"><span style="width:44px;height:44px;border-radius:50%;background:var(--sec);display:flex;align-items:center;justify-content:center">${ic('user2',0,22)}</span><div class="gr"><b>New group</b><small>Chat with several people</small></div></button><div class="srch">${ic('search',0,18)}<input data-input="filt" placeholder="Search"></div><div id="shg">${m.following.map(U).filter(Boolean).map(u=>`<button class="li sg" data-n="${esc((u.username+' '+u.name).toLowerCase())}" data-a="openchat" data-u="${u.id}">${av(u,44)}<div class="gr"><b>${esc(u.name)}</b><small>${esc(u.username)}</small></div></button>`).join('')||'<div class="empty">Follow people to message them.</div>'}</div>`,'tall')};
ACT.openchat=el=>{closeSheets();const o=el.dataset.u;if(chatOpen===o){while(PG.length&&PG[PG.length-1].chat!==o)popPage();return}openChat(o)};
const reqBar=o=>`<div class="vanb" style="background:var(--sec);color:var(--fg);padding:10px;display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap">${esc(U(o).name)} wants to send you a message. <button class="btn sm" data-a="reqacc" data-u="${o}">Accept</button><button class="btn sm sec" data-a="reqdel" data-u="${o}">Delete</button></div>`;
ACT.reqacc=el=>{const c=conv(el.dataset.u);c.tab='primary';save();refreshTop();inboxUpd();toast('Request accepted')};
ACT.reqdel=el=>{delete DB.dms[ckey(el.dataset.u)];save();popPage();inboxUpd();toast('Request deleted')};
function compHTML(o){const u=U(o);return `${REPLY?`<div class="rpv"><div>Replying to ${REPLY.from===me().id?'yourself':esc(u.username)}: ${esc(prevText(REPLY))}</div><button data-a="rpx" aria-label="Cancel reply">${ic('x',0,18)}</button></div>`:''}<div class="comp"><button data-a="ccam" aria-label="Camera" style="width:36px;height:36px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center">${ic('cam',0,20)}</button><div class="in"><input id="cmi" data-input="cin" data-enter="csend" data-u="${o}" placeholder="Message…" maxlength="1000" autocomplete="off"><span class="a1" style="gap:12px;display:flex"><button data-a="crec" aria-label="Voice message">${ic('mic',0,22)}</button><button data-a="cimg" aria-label="Gallery">${ic('image',0,22)}</button><button data-a="cfile" aria-label="Attach file">${ic('clip',0,22)}</button></span><button class="a2" style="color:var(--blue);font-weight:600;padding:6px 10px" data-a="csend" data-u="${o}">Send</button></div></div>`}
function chatHead(o){const m=me(),u0=U(o),cc=conv(o,true),u=dpU(u0,cc);return `<div class="pgh"><button data-a="back" aria-label="Back">${ic('back',0,26)}</button><div class="row" style="flex:1;padding:0;min-width:0;cursor:pointer" data-a="cprof" data-u="${o}">${av(u,36,storyState(o),m.s.activity&&isOn(u)?'<i class="on" style="width:11px;height:11px"></i>':'')}<div class="gr"><b style="display:flex;gap:4px;align-items:center">${esc(cc.nick||u.name||u.username)}${u.verified?VER:''}</b><small>${esc(chatStatus(u))}</small></div></div>${u0.grp?'':`<button data-a="vcall" data-u="${o}" aria-label="Call">${ic('phone',0,22)}</button><button data-a="vcall" data-v="1" data-u="${o}" aria-label="Video call">${ic('video',0,24)}</button>`}<button data-a="cinfo" data-u="${o}" aria-label="Details">${ic('info',0,24)}</button></div>${vmOf(cc)?`<div class="vanb" data-a="vsheet" data-u="${o}">Vanish messages: ${vLabel(vmOf(cc))} · tap to change</div>`:''}${cc.tab==='requests'?reqBar(o):''}`}
function openChat(o){const m=me(),u=U(o);if(!u)return;if(lim())return toast(LIMMSG);const c=conv(o,true);if(lkNeed()||(c.lock&&Date.now()-LK.fok>120000)){unlockUI().then(ok=>{if(ok)openChat(o)});return}c.msgs.forEach(x=>{if(x.from!==m.id){x.read=true;if(m.s.readReceipts&&!x.rackd&&!u.bot&&!u.grp&&Date.now()-x.ts<12096e5){x.rackd=1;ACKQ.push({peer:o,id:x.id,w:'read'})}}});if(ACKQ.length)synSoon(300);const cn0=c.msgs.length;{const nw=Date.now();c.msgs=c.msgs.filter(x=>!(x.exp&&x.exp<=nw));if(c.msgs.length!==cn0)save()}save();chatOpen=o;REPLY=null;CHATN=c.msgs.length;NEWN=0;updBadges();inboxUpd();
 page(()=>`<div id="chh">${chatHead(o)}</div><div class="cmw"><div class="cm" id="cm" style="--tc:${conv(o,true).theme||'var(--blue)'}${wallCSS(conv(o,true))}">${msgsHTML(o)}</div><button class="nmb hide" id="nmb" data-a="nmbgo"></button></div><div id="cmp">${compHTML(o)}</div>`,
 {chat:o,
  after:()=>{const b=$('#cm');b.scrollTop=b.scrollHeight;b.onscroll=()=>{if(NEWN&&nearBottom(b))newBtn(0)}},
  onrefresh:()=>{if(chatOpen!==o||!$('#chh'))return;$('#chh').innerHTML=chatHead(o);$('#cm').style.setProperty('--tc',conv(o,true).theme||'var(--blue)');chatUpd(o)},
  onclose:()=>{const cc=conv(o);if(cc){const n0=cc.msgs.length,my=(me()||{}).id;cc.msgs=cc.msgs.filter(x=>!(x.vanish&&(x.from!==my||x.seen)));if(cc.msgs.length!==n0)save()}VP.stop();stopRec();newBtn(0);const nx=[...PG].reverse().find(p=>p.chat);chatOpen=nx?nx.chat:null;REPLY=null;if(nx){const c2=conv(nx.chat);CHATN=c2?c2.msgs.length:0}inboxUpd();updBadges()}})}
ACT_IN.cin=el=>el.closest('.comp').classList.toggle('has',!!el.value.trim());
ACT.csend=el=>{const o=el.dataset.u,inp=$('#cmi');const v=inp.value.trim();if(!v)return;sendMsg(o,{text:v,reply:REPLY?REPLY.id:undefined});REPLY=null;$('#cmp').innerHTML=compHTML(o);$('#cmi').focus()};
ACT.cimg=()=>{const o=chatOpen;pickImages(false,800,([s])=>sendMsg(o,{t:'img',src:s}))};
const rdURL=f=>new Promise((r,j)=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.onerror=j;fr.readAsDataURL(f)});
ACT.ccam=()=>{const o=chatOpen,f=$('#camIn');f.value='';f.onchange=async()=>{const file=f.files[0];if(!file)return;try{const s=await scaleImg(await rdURL(file),me().s.dataSaver?640:800);if(s)sendMsg(o,{t:'img',src:s});else toast("Couldn't read that photo")}catch(e){toast("Couldn't read that photo")}};f.click()};
ACT.cfile=()=>{const o=chatOpen,f=$('#docIn');f.value='';f.onchange=async()=>{const file=f.files[0];if(!file)return;if(file.size>1500000)return toast('File is too big (max 1.5 MB)');try{sendMsg(o,{t:'file',name:file.name.slice(0,80),size:file.size,mime:file.type||'',src:await rdURL(file)})}catch(e){toast("Couldn't read that file")}};f.click()};
ACT.rpx=()=>{REPLY=null;$('#cmp').innerHTML=compHTML(chatOpen)};
function stopRec(){const r=REC;REC=null;if(r){clearInterval(r.iv);r.send=false;try{r.mr&&r.mr.state!=='inactive'&&r.mr.stop()}catch(e){}r.st&&r.st.getTracks().forEach(t=>t.stop())}}
ACT.crec=async()=>{if(REC)return;VP.stop();if(!navigator.mediaDevices||!window.MediaRecorder)return toast("Voice messages aren't supported in this browser");
 REC={busy:1};let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){REC=null;return toast('Allow microphone access to send voice messages')}
 if(!REC){st.getTracks().forEach(t=>t.stop());return}
 const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported(t))||'';
 let mr;try{mr=new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:32000}:{audioBitsPerSecond:32000})}catch(e){st.getTracks().forEach(t=>t.stop());REC=null;return toast("Couldn't start recording")}
 const r=REC={t0:Date.now(),mr,st,ch:[],send:false,o:chatOpen};mr.ondataavailable=e=>{e.data&&e.data.size&&r.ch.push(e.data)};
 mr.onstop=async()=>{st.getTracks().forEach(t=>t.stop());if(!r.send||!r.ch.length)return;try{const src=await rdURL(new Blob(r.ch,{type:mr.mimeType||mt||'audio/webm'}));sendMsg(r.o,{t:'voice',dur:r.d,src})}catch(e){toast("Couldn't send the voice message")}};
 mr.start();
 $('#cmp').innerHTML=`<div class="comp"><span style="width:10px;height:10px;border-radius:50%;background:var(--red);animation:tp 1s infinite"></span><b id="rect" style="flex:1">0:00</b><button class="btn sm sec" data-a="recx">Cancel</button><button class="btn sm" data-a="recok">Send</button></div>`;
 r.iv=setInterval(()=>{const q=Math.floor((Date.now()-r.t0)/1e3);const e=$('#rect');if(e)e.textContent=fmtT(q);if(q>=60)ACT.recok()},500)};
ACT.recx=()=>{stopRec();if(chatOpen)$('#cmp').innerHTML=compHTML(chatOpen)};
ACT.recok=()=>{const r=REC;if(!r||!r.mr)return;const d=Math.min(60,Math.max(1,Math.round((Date.now()-r.t0)/1e3)));clearInterval(r.iv);REC=null;r.d=d;r.send=true;try{r.mr.stop()}catch(e){}if(chatOpen===r.o)$('#cmp').innerHTML=compHTML(r.o)};
ACT.vplay=el=>{const b=el.closest('.bub');if(b)VP.toggle(b.dataset.mid,+el.dataset.d)};
let LP=0,LPX=0,LPY=0,LPB=null;
const lpCancel=()=>{clearTimeout(LP);LP=0};
document.addEventListener('pointerdown',e=>{lpCancel();const b=e.target.closest('.bub[data-mid]');if(!b||e.target.closest('[data-a]'))return;LPX=e.clientX;LPY=e.clientY;LP=setTimeout(()=>{LP=0;LPB=b;b._lp=1;cancelTap(b);msgMenu(b.dataset.mid)},480)});
document.addEventListener('pointermove',e=>{if(LP&&Math.hypot(e.clientX-LPX,e.clientY-LPY)>8)lpCancel()});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{lpCancel();if(LPB){const x=LPB;LPB=null;setTimeout(()=>{x._lp=0},400)}}));
document.addEventListener('scroll',lpCancel,true);
document.addEventListener('contextmenu',e=>{if(e.target.closest('.bub[data-mid]'))e.preventDefault()});
function reactMsg(mid,emo){const c=conv(chatOpen),m=me(),x=c&&c.msgs.find(y=>y.id===mid);if(!x||x.del)return;x.react=x.react||{};if(x.react[m.id]===emo)delete x.react[m.id];else x.react[m.id]=emo;save();chatUpd(chatOpen)}
function msgMenu(mid){const c=conv(chatOpen),m=me(),x=c&&c.msgs.find(y=>y.id===mid);if(!x||x.del)return;
 sheet(()=>`<div style="display:flex;justify-content:space-around;padding:16px 8px 8px;font-size:30px">${['❤️','😂','😮','😢','🔥','👍'].map(e=>`<button data-a="mrx" data-mid="${mid}" data-e="${e}" style="font-size:30px">${e}</button>`).join('')}</div><button class="li" data-a="mreply" data-mid="${mid}">${ic('back',0,22)}<div class="gr">Reply</div></button><button class="li" data-a="mstar" data-mid="${mid}">${ic('star',0,22)}<div class="gr">${x.star?'Unstar':'Star message'}</div></button>${x.text?`<button class="li" data-a="mcopy" data-mid="${mid}">${ic('copy',0,22)}<div class="gr">Copy</div></button>`:''}${x.from===m.id?`<button class="li red" data-a="munsend" data-mid="${mid}">${ic('trash',0,22)}<div class="gr">Delete for everyone</div></button>`:''}`)}
ACT.mrx=el=>{closeSheets();reactMsg(el.dataset.mid,el.dataset.e)};
ACT.mreply=el=>{closeSheets();const c=conv(chatOpen);REPLY=c.msgs.find(y=>y.id===el.dataset.mid);$('#cmp').innerHTML=compHTML(chatOpen);$('#cmi').focus()};
ACT.mstar=el=>{closeSheets();const x=conv(chatOpen).msgs.find(y=>y.id===el.dataset.mid);if(x){x.star=!x.star;save();toast(x.star?'Message starred':'Star removed')}};
ACT.starred=()=>{const m=me();const L=[];Object.entries(DB.dms).forEach(([k,c])=>{if(!k.startsWith(m.id+'|'))return;c.msgs.forEach(x=>{if(x.star&&!x.del)L.push({c,x})})});L.sort((a,b)=>b.x.ts-a.x.ts);page(()=>`<div class="pgh"><button data-a="back" aria-label="Back">${ic('back',0,26)}</button><h2 class="l">Starred messages</h2></div><div class="pgb">${L.length?L.map(({c,x})=>{const u=U(c.with);return `<button class="cv" data-a="openchat" data-u="${c.with}">${av(dpU(u,c),44)}<div class="gr"><b>${esc(c.nick||u.name||u.username)}${x.from===m.id?' · You':''}</b><small>${esc(prevText(x))} · ${ago(x.ts,1)}</small></div>${ic('star',1,16)}</button>`}).join(''):'<div class="empty"><h3>No starred messages</h3>Press and hold a message, then tap Star.</div>'}</div>`)};
ACT.mcopy=el=>{closeSheets();const x=conv(chatOpen).msgs.find(y=>y.id===el.dataset.mid);copyText(x.text);};
ACT.munsend=el=>{closeSheets();const x=conv(chatOpen).msgs.find(y=>y.id===el.dataset.mid);if(VP.mid===x.id)VP.stop();x.del=true;delete x.text;delete x.src;if(x.nosrv&&!isG(chatOpen))sigSend(chatOpen,{k:'del',ids:[x.id]}).catch(()=>{});save();chatUpd(chatOpen);inboxUpd()};
function infoSetHTML(o){const m=me(),u=U(o),c=conv(o,true);const tg=(k,i,l,s,on)=>`<div class="sr" data-a="itg" data-k="${k}" data-u="${o}">${ic(i,0,22)}<div class="gr">${l}${s?`<small>${s}</small>`:''}</div><span class="sw2 ${on?'on':''}"></span></div>`;const tg2=(a,i,l,s,on)=>`<div class="sr" data-a="${a}" data-u="${o}">${ic(i,0,22)}<div class="gr">${l}${s?`<small>${s}</small>`:''}</div><span class="sw2 ${on?'on':''}"></span></div>`;return `${tg('muted','bell','Mute messages','',c.muted)}<button class="li" data-a="vsheet" data-u="${o}">${ic('clock',0,22)}<div class="gr">Vanish messages<small>${vLabel(vmOf(c))}</small></div></button>${tg('rr','eye','Read receipts','Applies to all chats',m.s.readReceipts)}<button class="li" data-a="inick" data-u="${o}">${ic('edit',0,22)}<div class="gr">Nickname<small>${esc(c.nick||'Only you can see this')}</small></div></button>${tg2('ihide','eyeoff','Hide chat','Moves it out of your list. Open with your hidden-chats password',!!c.hid)}${tg2('idphide','image','Show profile photo','Turn off to hide it in this chat',!c.dpHide)}<button class="li" data-a="iwall" data-u="${o}">${ic('image',0,22)}<div class="gr">Chat wallpaper<small>${c.wall?'Custom wallpaper · tap to change':'Pick from your gallery (only on this phone)'}</small></div></button>${c.wall||c.nick?`<button class="li" data-a="ireset" data-u="${o}">${ic('rot',0,22)}<div class="gr">Reset nickname and wallpaper</div></button>`:''}<button class="li" data-a="ilock" data-u="${o}">${ic('lock',0,22)}<div class="gr">${c.lock?'Unlock this chat':'Lock this chat'}<small>Moves it to Locked chats</small></div></button><div class="sec-t" style="font-size:14px">Theme</div><div style="padding:4px 16px 10px;display:flex;gap:10px;overflow-x:auto">${THEMES.map(([n,col])=>`<span class="swt" data-a="ithm" data-u="${o}" data-c="${col}" title="${n}" style="background:${col||'#0095f6'};border:3px solid ${(c.theme||'')===col?'var(--fg)':'transparent'}"></span>`).join('')}</div><button class="li" data-a="irestrict" data-u="${o}">${ic('eyeoff',0,22)}<div class="gr">${m.restricted.includes(o)?'Unrestrict':'Restrict'}<small>Limit interactions without blocking</small></div></button><button class="li red" data-a="iblock" data-u="${o}">${ic('ban',0,22)}<div class="gr">Block</div></button><button class="li red" data-a="ireport" data-u="${o}">${ic('flag',0,22)}<div class="gr">Report</div></button><button class="li red" data-a="idelete" data-u="${o}">${ic('trash',0,22)}<div class="gr">Delete chat</div></button>`}
function openInfo(o){const m=me(),u=U(o);
 sheet(()=>{const c=conv(o,true);
 return `<div style="text-align:center;padding:16px">${av(u,80)}<h3 style="margin-top:8px">${esc(u.name)}</h3><small class="mutd">${esc(u.username)} · Muhu</small><div style="margin-top:10px"><button class="btn sm sec" style="display:inline-flex" data-a="prof" data-u="${o}">View profile</button></div></div>${infoSetHTML(o)}`},'tall')}
ACT.cinfo=el=>openInfo(el.dataset.u);
ACT.itg=el=>{const k=el.dataset.k,m=me(),c=conv(el.dataset.u,true);if(k==='muted')c.muted=!c.muted;else if(k==='vanish'){c.vanish=!c.vanish;if(!c.vanish)c.msgs.forEach(x=>delete x.vanish);toast(c.vanish?'Vanish mode on':'Vanish mode off')}else if(k==='rr')m.s.readReceipts=!m.s.readReceipts;save();$('.sw2',el).classList.toggle('on',k==='muted'?c.muted:k==='vanish'?c.vanish:m.s.readReceipts);if(k==='vanish')refreshTop()};
ACT.ithm=el=>{const c=conv(el.dataset.u,true);c.theme=el.dataset.c;save();$$('[data-a="ithm"]',el.closest('.sb')).forEach(s=>s.style.borderColor=s.dataset.c===c.theme?'var(--fg)':'transparent');const cm=$('#cm');if(cm)cm.style.setProperty('--tc',c.theme||'var(--blue)')};
ACT.irestrict=el=>{const m=me(),o=el.dataset.u,i=m.restricted.indexOf(o);i>-1?m.restricted.splice(i,1):m.restricted.push(o);save();toast(i>-1?'Unrestricted':'Restricted '+U(o).username);closeSheets()};
ACT.iblock=async el=>{const o=el.dataset.u;closeSheets();if(await confirmM('Block '+U(o).username+'?',"They won't be able to message you or see your profile.",'Block',true)){const m=me();if(!m.blocked.includes(o))m.blocked.push(o);doFollow(o,false);save();popPage();inboxUpd();refreshAll();toast('Blocked '+U(o).username)}};
ACT.ireport=el=>{closeSheets();setTimeout(()=>sheet(()=>`<div class="sh-t">Report</div>${['Spam','Harassment','Inappropriate content','Pretending to be someone else','Scam'].map(r=>`<button class="li" data-a="irep">${r}</button>`).join('')}`),320)};
ACT.irep=()=>{closeSheets();toast('Thanks for your report. We\'ll review it.')};
ACT.idelete=async el=>{const o=el.dataset.u;closeSheets();if(await confirmM('Delete chat?','This removes the conversation from your inbox.','Delete',true)){delete DB.dms[ckey(o)];save();{let n=6;while(n--&&PG.length&&!PG[PG.length-1].dm)popPage()}inboxUpd();toast('Chat deleted')}};

/* ================= EXPLORE ================= */
let SEARCHQ='',SF=false;
const hsh=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
function gridHTML(ps,o={}){return `<div class="grid ${o.sq?'sq':''}">${ps.map((p,i)=>{const big=!o.sq&&i%11===4,tall=!o.sq&&!big&&i%7===1;return `<div class="tile ${big?'big':tall?'tall':''}" data-a="openpost" data-id="${p.id}"><img src="${mSrc(p.media[0])}" style="filter:${fstyle(p.media[0].filter)}" alt="" loading="lazy">${p.type==='reel'?`<span class="bd">${ic('play',0,20)}</span>`:p.media.length>1?`<span class="bd">${ic('grid',1,18)}</span>`:''}</div>`}).join('')}</div>`}
const visibleAll=()=>{const m=me();return DB.posts.filter(p=>U(p.uid)&&!m.blocked.includes(p.uid)&&!m.hidden.includes(p.id)&&!(p.sens&&m.s.sensitive==='less'))};
function searchBody(){const m=me(),q=SEARCHQ.trim().toLowerCase();
 if(!q&&SF){const H=m.s.history;return `<div style="display:flex;justify-content:space-between;padding:12px 16px 4px"><b>Recent</b>${H.length?'<button data-a="hclear" style="color:var(--blue);font-weight:600">Clear all</button>':''}</div>${H.length?H.map((h,i)=>`<div class="row"><div class="gr" data-a="hpick" data-q="${esc(h)}" style="cursor:pointer;display:flex;align-items:center;gap:12px"><span style="width:44px;height:44px;border-radius:50%;border:1px solid var(--bd);display:flex;align-items:center;justify-content:center">${ic(h[0]==='#'?'tag':'search',0,20)}</span><b>${esc(h)}</b></div><button data-a="hdel" data-i="${i}" aria-label="Remove">${ic('x',0,18)}</button></div>`).join(''):'<div class="empty" style="padding:30px"><b>No recent searches.</b></div>'}`}
 if(!q)return gridHTML(visibleAll().sort((a,b)=>hsh(a.id)-hsh(b.id)));
 const tag=q[0]==='#';const term=tag?q.slice(1):q;
 const us=tag?[]:DB.users.filter(u=>!m.blocked.includes(u.id)&&(u.username.includes(term)||u.name.toLowerCase().includes(term))).slice(0,12);
 const ps=visibleAll().filter(p=>tag?(p.caption||'').toLowerCase().includes('#'+term):(p.caption||'').toLowerCase().includes(term)||(p.loc||'').toLowerCase().includes(term));
 let h='';if(us.length)h+=`<div class="sec-t">Accounts</div>`+us.map(u=>`<div class="row" style="cursor:pointer" data-a="prof" data-u="${u.id}">${av(u,48,storyState(u.id))}<div class="gr"><b style="display:flex;gap:4px;align-items:center">${esc(u.username)}${u.verified?VER:''}</b><small>${esc(u.name)}${u.id!==m.id?' · '+fmt((u.fBase||0)+u.followers.length)+' followers':''}</small></div></div>`).join('');
 if(ps.length)h+=`<div class="sec-t">${tag?'#'+esc(term):'Posts'}</div>`+gridHTML(ps,{sq:1});
 const yh=ytHits(term);if(yh.length)h+=`<div class="sec-t">YouTube Shorts</div>`+ytGrid(yh);
 return h||`<div class="empty"><h3>No results</h3>No results for "${esc(SEARCHQ)}".</div>`}
function renderSearch(){const v=$('#v-search'),q=SEARCHQ;
 v.innerHTML=`<div class="hbar" style="padding:0 12px 0 0;gap:6px"><div class="srch" style="flex:1;margin:0 0 0 12px">${ic('search',0,18)}<input id="sq" data-input="sq" data-enter="sqgo" placeholder="${T('explore')}" value="${esc(q)}" autocomplete="off" aria-label="Search"><button id="sqx" class="${q?'':'hide'}" data-a="sqclear" aria-label="Clear">${ic('x',0,16)}</button></div><button id="sqc" class="${SF||q?'':'hide'}" data-a="sqcancel" style="font-weight:600">Cancel</button></div><div class="scr" id="sr">${searchBody()}</div>`}
const updSearch=()=>{const b=$('#sr');if(!b)return;b.innerHTML=searchBody();$('#sqx').classList.toggle('hide',!SEARCHQ);$('#sqc').classList.toggle('hide',!(SF||SEARCHQ))};
let SQT=0;
async function remoteUsers(term){
 if(term.length<2||!synOK()||!/^[a-z0-9._ ]+$/i.test(term))return;
 const t=encodeURIComponent('*'+term.replace(/[*%]/g,'')+'*');
 const r=await sbRaw('/rest/v1/docs?select=id,data&coll=eq.profile&deleted=eq.false&or=(data-%3E%3Eun.ilike.'+t+',data-%3E%3Ename.ilike.'+t+')&limit=15').catch(()=>null);
 if(!r||!r.ok||!r.j)return;let add=0;
 r.j.forEach(x=>{if(!x.data||(x.data.ae&&isSynAe(x.data.ae)))return;if(!U(x.id)){DB.users.push(userFromDoc(x.id,x.data));add++}});
 if(add){save();if(SEARCHQ.trim().toLowerCase().replace(/^#/,'')===term)updSearch()}}
ACT_IN.sq=el=>{SEARCHQ=el.value;updSearch();clearTimeout(SQT);const t=SEARCHQ.trim().toLowerCase();if(t&&t[0]!=='#')SQT=setTimeout(()=>remoteUsers(t),400)};
document.addEventListener('focusin',e=>{if(e.target.id==='sq'){SF=true;updSearch()}});
ACT.sqclear=()=>{SEARCHQ='';$('#sq').value='';$('#sq').focus();updSearch()};
ACT.sqcancel=()=>{SEARCHQ='';SF=false;$('#sq').value='';$('#sq').blur();updSearch()};
ACT.sqgo=el=>{const q=el.value.trim();if(!q)return;const H=me().s.history;const i=H.indexOf(q);if(i>-1)H.splice(i,1);H.unshift(q);if(H.length>10)H.pop();save();el.blur();SF=false;updSearch();ytSearch(q)};
ACT.hclear=()=>{me().s.history=[];save();updSearch()};
ACT.hdel=el=>{me().s.history.splice(+el.dataset.i,1);save();updSearch()};
ACT.hpick=el=>{SEARCHQ=el.dataset.q;$('#sq').value=SEARCHQ;SF=false;updSearch()};

/* ================= REELS ================= */
/* ---- Web Audio synth engine ---- */
let RMUTE=false,PREV=null,prevT=0;
const AUD=(()=>{
 const AC=window.AudioContext||window.webkitAudioContext;
 let ctx=null,master=null,timer=0,cur=null,step=0,nextT=0;
 const SCALES=[[0,2,4,7,9],[0,3,5,7,10],[0,2,3,7,8],[0,2,5,7,9]],WAVES=['triangle','sine','square','sawtooth'];
 const hz=m=>440*Math.pow(2,(m-69)/12);
 function mk(key){let h=7;for(const c of String(key))h=(h*31+c.charCodeAt(0))>>>0;const r=rng(h%99991+1);const sc=SCALES[h%4];
  return{key,root:45+(h>>3)%7,spb:60/(84+(h>>5)%44)/4,bass:[0,0,sc[2],sc[1]],wave:WAVES[(h>>4)%4],kick:h%3!==0,pat:Array.from({length:16},(_,i)=>i%4===0||r()>.62?sc[Math.floor(r()*sc.length)]+(r()>.7?12:0):null)}}
 function ensure(){if(!AC)return false;if(!ctx){try{ctx=new AC();master=ctx.createGain();master.gain.value=0;const comp=ctx.createDynamicsCompressor();master.connect(comp);comp.connect(ctx.destination)}catch(e){ctx=null;return false}}return true}
 function tone(f,t,d,type,g){const o=ctx.createOscillator(),v=ctx.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(g,t+.01);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(master);o.start(t);o.stop(t+d+.05)}
 function noise(t,d,g,hp){const n=Math.floor(ctx.sampleRate*d),b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain();s.buffer=b;f.type='highpass';f.frequency.value=hp;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(v);v.connect(master);s.start(t)}
 function kick(t){const o=ctx.createOscillator(),v=ctx.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);v.gain.setValueAtTime(.7,t);v.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(v);v.connect(master);o.start(t);o.stop(t+.2)}
 function sched(){if(!cur||!ctx||ctx.state!=='running')return;while(nextT<ctx.currentTime+.15){const s=step%16,T=cur;if(s%4===0&&T.kick)kick(nextT);if(s%2===1)noise(nextT,.04,.04,7000);if(s%4===2)noise(nextT,.07,.025,3000);
   if(s%4===0)tone(hz(T.root+T.bass[(step>>2)%4]),nextT,T.spb*3.6,'sine',.25);const n=T.pat[s];if(n!=null)tone(hz(T.root+24+n),nextT,T.spb*1.8,T.wave,.06);nextT+=T.spb;step++}}
 const api={
  supported:!!AC,
  cur:()=>cur&&cur.key,
  state:()=>ctx?ctx.state:'none',
  unlock(){if(!ensure())return;if(ctx.state!=='running')ctx.resume().then(()=>{if(cur){nextT=ctx.currentTime+.05}}).catch(()=>{})},
  play(key){if(!ensure())return;if(cur&&cur.key===key&&timer)return;cur=mk(key);step=0;nextT=ctx.currentTime+.05;master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(.55,ctx.currentTime,.03);if(ctx.state!=='running')ctx.resume().catch(()=>{});clearInterval(timer);timer=setInterval(sched,30)},
  stop(){clearInterval(timer);timer=0;cur=null;if(ctx){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(0,ctx.currentTime,.02)}}
 };return api})();
['pointerdown','keydown','touchend'].forEach(ev=>addEventListener(ev,()=>{AUD.unlock();if(AUD.cur()==null)syncAudio()},{capture:true,passive:true}));
function wantedTrack(){
 if(document.hidden||RMUTE)return null;
 return null;
 if(PREV)return PREV;
 if($('.sw:not(.out)')||$('.md'))return null;
 if(ST){const c=ST.cur(),s=(c.it.stk||[]).find(x=>x.k==='music');return s?'m:'+s.name:null}
 if(TAB!=='reels'||PG.length)return null;
 const r=$('#v-reels .reel.act:not(.paused)');return r?((r.dataset.yt||r.dataset.vid)?null:'r:'+r.dataset.id+':'+((Pst(r.dataset.id)||{}).audio||'')):null}
function syncAudio(){if(!DB||!me()){AUD.stop();return}vidSyncAll();
 const v=$('#v-reels');if(v)v.classList.toggle('hold',!(TAB==='reels'&&!PG.length&&!document.hidden&&!ST&&!$('.sw:not(.out)')&&!$('.md')));
 const k=wantedTrack();if(k)AUD.play(k);else AUD.stop()}
function previewAudio(key){PREV=key;clearTimeout(prevT);prevT=setTimeout(()=>{PREV=null;syncAudio()},2500);syncAudio()}
new MutationObserver(()=>syncAudio()).observe($('#layer'),{childList:true});

function reelHTML(p){const u=U(p.uid),m=me(),liked=p.likes.includes(m.id),sv=m.saved.includes(p.id),nc=visComments(p).length,fol=m.following.includes(u.id);
 const cap=esc(p.caption||'').replace(/#(\w+)/g,'<span class="tag" style="color:#fff;font-weight:600" data-a="tag" data-q="$1">#$1</span>');
 return `<section class="reel" data-pid="${p.id}" data-id="${p.id}"${p.media[0].vid?` data-vid="${p.media[0].vid}"`:''}><div class="rv" style="background-image:url(${mSrc(p.media[0])});filter:${fstyle(p.media[0].filter)}"></div><div class="pausei">${ic('play',0,30)}</div><div class="fastb">2x ▶▶</div>
 <div class="rside"><button class="lk ${liked?'liked':''}" data-a="like" data-id="${p.id}" aria-label="Like">${ic('heart',liked,30)}<span>${p.hideLikes||m.s.hideCounts?'Like':fmt((p.base||0)+p.likes.length)}</span></button><button data-a="comments" data-id="${p.id}" aria-label="Comments">${ic('comment',0,30)}<span class="rcc">${p.noComments?'Off':nc}</span></button><button class="rpb ${(p.reposts||[]).includes(m.id)?'on':''}" data-a="repost" data-id="${p.id}" aria-label="Repost">${ic('repost',0,30)}<span class="rpc">${(p.reposts||[]).length}</span></button><button data-a="share" data-id="${p.id}" aria-label="Share">${ic('sendp',0,28)}<span>Share</span></button><button class="svb" data-a="save" data-id="${p.id}" aria-label="Save">${ic('bookmark',sv,28)}<span>Save</span></button><button data-a="more" data-id="${p.id}" aria-label="More">${ic('more',0,24)}</button><div class="disc" style="background-image:url(${avSrc(u)})"></div></div>
 <div class="rbot"><div class="u"><span data-a="prof" data-u="${u.id}" style="cursor:pointer;display:flex">${av(u,34)}</span><span data-a="prof" data-u="${u.id}" style="cursor:pointer">${esc(u.username)}</span>${u.verified?VER:''}${u.id!==m.id&&!fol?`<button class="fb" data-a="rfollow" data-u="${u.id}">Follow</button>`:''}</div><div class="cp">${cap}</div><div class="au">${ic('music',0,14)} <span>${esc(p.audio||'Original audio')}</span></div></div><div class="rprog"></div></section>`}
let RO,RTAB='reels';
function renderReels(){const m=me();const oldTop=($('#rs')||{}).scrollTop||0;const rs=DB.posts.filter(p=>p.type==='reel'&&U(p.uid)&&!U(p.uid).bot&&!m.blocked.includes(p.uid)&&!m.muted.includes(p.uid)&&!m.hidden.includes(p.id)&&(RTAB!=='friends'||(p.uid!==m.id&&(m.following.includes(p.uid)||(p.reposts||[]).some(i=>m.following.includes(i)))))).sort((a,b)=>rScore(b,m)-rScore(a,m));const mixed=ytMix(rs);const sig=RTAB+'|'+RSES[RTAB].order.join(',');if($('#rs')&&sig===RSIG)return;RSIG=sig;
 $('#v-reels').innerHTML=`<div class="rt"><button data-a="tab" data-t="create" aria-label="Create">${ic('plus',0,28)}</button><div class="rtabs"><span class="${RTAB==='reels'?'on':''}" data-a="rtab" data-k="reels">Reels</span><span class="${RTAB==='friends'?'on':''}" data-a="rtab" data-k="friends">Friends</span></div><button data-a="rmute" id="rmute" aria-label="Mute">${ic(RMUTE?'mute':'vol',0,24)}</button></div><div class="rs" id="rs">${mixed?mixed:`<div class="empty" style="margin:auto"><h3>${RTAB==='friends'?'No reels from friends yet':'No reels yet'}</h3>${RTAB==='friends'?'Reels from people you follow appear here.':'Create one from the + button, or turn on YouTube Shorts in Settings.'}</div>`}</div>`;
 ytLoad();if(RO)RO.disconnect();RO=new IntersectionObserver(es=>{es.forEach(e=>{e.target.classList.toggle('act',e.isIntersecting&&e.intersectionRatio>.6);if(e.target.dataset.vid)vidReel(e.target);if(e.target.dataset.yt)ytSync(e.target);rSeenT(e.target);if(!e.isIntersecting)e.target.classList.remove('paused')});syncAudio()},{root:$('#rs'),threshold:[0,.6,1]});$$('.reel').forEach(r=>RO.observe(r));const rsc=$('#rs');if(rsc&&oldTop)rsc.scrollTop=oldTop;syncAudio()}
ACT.rtab=el=>{RTAB=el.dataset.k;renderReels()};
ACT.rmute=()=>{if(!AUD.supported){toast("Sound isn't supported in this browser");return}RMUTE=!RMUTE;DB.rmute=RMUTE;save();AUD.unlock();if(typeof ytMuteAll==='function')ytMuteAll();$$('#rmute').forEach(b=>b.innerHTML=ic(RMUTE?'mute':'vol',0,24));syncAudio();toast(RMUTE?'Sound off':'Sound on')};
ACT.svmus=()=>ACT.rmute();
ACT.rfollow=el=>{const id=el.dataset.u,m=me();const on=!m.following.includes(id);doFollow(id,on);$$(`.fb[data-u="${id}"]`).forEach(b=>on?b.remove():b.textContent='Follow');if(RENDERED.home)renderHome(false,true)};


/* ================= CREATE ================= */
let CR=null;const SAMPLES=[48,57,66,75,84,93,102,111];
function openCreate(){sheet(()=>`<div class="sh-t">Create</div>${[['post','plus','Post','Share photos with a caption and filter'],['story','cam','Story','Disappears after 24 hours'],['reel','reels','Reel','Short vertical video-style post'],['live','live','Live','Go live with your followers']].map(([k,i,l,s])=>`<button class="li" data-a="cnew" data-k="${k}">${ic(i,0,26)}<div class="gr"><b>${l}</b><small>${s}</small></div></button>`).join('')}`)}
ACT.cnew=el=>{const k=el.dataset.k;closeSheets();if(k==='story')openStoryCreator();else if(k==='live')toast('Live video is not available in this demo');else setTimeout(()=>openComposer(k==='reel'),150)};
function openComposer(reel){const m=me();CR={media:[],caption:'',loc:'',tags:[],hideLikes:false,noComments:false,reel:!!reel,filter:'Normal'};
 sheet(()=>`<div style="display:flex;align-items:center;padding:6px 8px"><button data-a="closesheet" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center">${ic('x',0,24)}</button><b style="flex:1;text-align:center">New ${reel?'reel':'post'}</b><button class="btn sm" data-a="cpub">Share</button></div>
 <div id="cPrev"></div><div style="padding:10px 16px;display:flex;gap:8px;align-items:center"><button class="btn sec sm" data-a="cfile">${ic('image',0,18)} Photos</button><button class="btn sec sm" data-a="cvid">${ic('video',0,18)} Video</button><small class="mutd">or pick a sample</small></div><div class="smp" id="cSamples"></div><div class="sec-t" style="font-size:14px;padding-bottom:0">Filters</div><div class="fts" id="cFilters"></div>
 <div style="padding:6px 16px;display:flex;flex-direction:column;gap:10px"><textarea id="ccap" data-input="ccap" rows="3" maxlength="800" placeholder="Write a caption… use #hashtags and @mentions"></textarea><div style="display:flex;gap:8px;align-items:center">${ic('pin',0,20)}<input id="cloc" data-input="cloc" placeholder="Add location" maxlength="50"></div></div>
 <div class="sec-t" style="font-size:14px;padding-bottom:0">Tag people</div><div class="chips" id="cTags">${m.following.map(U).filter(Boolean).map(u=>`<button class="chip" data-a="ctag" data-u="${u.id}">@${esc(u.username)}</button>`).join('')}</div>
 ${[['reel','Share as Reel','Appears in Reels and your feed'],['hideLikes','Hide like count on this post',''],['noComments','Turn off commenting','']].map(([k,l,s])=>`<div class="sr" data-a="ctg" data-k="${k}"><div class="gr">${l}${s?`<small>${s}</small>`:''}</div><span class="sw2 ${CR[k]?'on':''}"></span></div>`).join('')}`,'full');
 updCreate()}
function updCreate(){const pv=$('#cPrev');if(!pv||!CR)return;
 pv.innerHTML=CR.media.length?`<div class="cprev">${mediaHTML({id:'prev',media:CR.media.map(x=>Object.assign({},x,{filter:CR.filter},x.vprev?{vid:x.vprev}:{}))})}</div>`:`<div style="aspect-ratio:4/3;background:var(--sec);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--mut)">${ic('image',0,44,1.4)}<span>Select photos to get started</span></div>`;
 $('#cSamples').innerHTML=SAMPLES.map(a=>{const i=CR.media.findIndex(x=>x.art===a);return `<div class="${i>-1?'on':''}" data-a="csamp" data-i="${a}" data-n="${i+1}"><img src="${art(a)}" alt="Sample ${a}"></div>`}).join('');
 const base=CR.media[0]?mSrc(CR.media[0]):art(48);$('#cFilters').innerHTML=FILTERS.map(([n,f])=>`<div class="${CR.filter===n?'on':''}" data-a="cflt" data-n="${n}"><img src="${base}" style="filter:${f}" alt="">${n}</div>`).join('');
 $$('#cTags .chip').forEach(c=>c.classList.toggle('on',CR.tags.includes(c.dataset.u)))}
ACT_IN.ccap=el=>CR.caption=el.value;ACT_IN.cloc=el=>CR.loc=el.value;
ACT.cfile=()=>pickImages(true,1080,arr=>{arr.forEach(s=>CR.media.length<10&&CR.media.push({src:s}));updCreate()});
ACT.csamp=el=>{const a=+el.dataset.i,i=CR.media.findIndex(x=>x.art===a);i>-1?CR.media.splice(i,1):CR.media.length<10&&CR.media.push({art:a});updCreate()};
ACT.cflt=el=>{CR.filter=el.dataset.n;updCreate()};
ACT.ctag=el=>{const u=el.dataset.u,i=CR.tags.indexOf(u);i>-1?CR.tags.splice(i,1):CR.tags.push(u);updCreate()};
ACT.ctg=el=>{const k=el.dataset.k;CR[k]=!CR[k];$('.sw2',el).classList.toggle('on',CR[k])};
ACT.cpub=async()=>{const m=me();if(!CR.media.length)return toast('Select at least one photo or video');if(CR.media.some(x=>x.vblob)){if(!await vidPublishPrep(CR.media))return}
 const p={id:'u'+rid(),uid:m.id,type:CR.reel?'reel':'post',toFeed:CR.reel,media:CR.media.map(x=>{const y=Object.assign({},x,{filter:CR.filter});delete y.vprev;delete y.vblob;return y}),caption:CR.caption.trim(),loc:CR.loc.trim(),audio:'',ts:Date.now(),likes:[],base:0,comments:[],hideLikes:CR.hideLikes,noComments:CR.noComments,tags:CR.tags};
 DB.posts.push(p);save();closeSheets();CR=null;closeAllPages();toast(p.type==='reel'?'Reel shared':'Post shared');
 if(RENDERED.reels)renderReels();RENDERED.profile&&renderProfile();go('home');renderHome(false);botEngage(p)};

/* ================= PROFILE ================= */
let PTAB='posts';
const pstats=u=>({posts:DB.posts.filter(p=>p.uid===u.id).length,followers:(u.fBase||0)+u.followers.length,following:(u.gBase||0)+u.following.length});
const hlHTML=(u,own)=>`<div class="hl">${own?`<div data-a="hlnew"><div class="c" style="display:flex;align-items:center;justify-content:center;color:var(--mut)">${ic('plus2',0,28)}</div><span>New</span></div>`:''}${u.highlights.map(h=>`<div data-a="hlopen" data-u="${u.id}" data-id="${h.id}"><div class="c"><img src="${mSrc(h.cover)}" alt=""></div><span>${esc(h.title)}</span></div>`).join('')}</div>`;
const catList=['','Personal blog','Photographer','Artist','Musician/band','Writer','Chef','Fitness trainer','Travel blogger','Shop','Education','Entrepreneur'];
function profBody(u){const m=me(),own=u.id===m.id,st=pstats(u),fol=m.following.includes(u.id),hasS=activeStories(u.id).length;
 if(!own&&m.blocked.includes(u.id))return `<div class="empty" style="padding-top:80px">${av(u,90)}<h3 style="margin-top:12px">${esc(u.username)}</h3>You blocked this account.<br><button class="btn sec" style="margin:16px auto 0;width:fit-content" data-a="unblock" data-u="${u.id}">Unblock</button></div>`;
 let tab=PTAB;if(tab==='saved')tab='posts';
 let h=`<div class="pf"><div class="pf-top"><div data-a="${hasS?'story':own?'newstory':'noop'}" data-u="${u.id}" style="cursor:pointer">${av(u,86,storyState(u.id))}</div><div class="stats"><div><b>${fmt(st.posts)}</b><span>${T('posts')}</span></div><div data-a="flist" data-u="${u.id}" data-k="followers"><b>${fmt(st.followers)}</b><span>${T('followers')}</span></div><div data-a="flist" data-u="${u.id}" data-k="following"><b>${fmt(st.following)}</b><span>${T('following2')}</span></div></div></div></div>
 <div class="pbio"><span class="nm">${esc(u.name||u.username)}${u.verified?VER:''}${u.s&&u.s.private?ic('lock',0,14):''}</span>${u.cat?`<span class="cat">${esc(u.cat)}</span>`:''}${u.bio?esc(u.bio).replace(/#(\w+)/g,'<span class="tag" data-a="tag" data-q="$1">#$1</span>').replace(/@(\w[\w.]*)/g,'<span class="tag" data-a="mention" data-q="$1">@$1</span>'):''}${u.link?`<br><a href="https://${esc(u.link.replace(/^https?:\/\//,''))}" target="_blank" rel="noopener">${esc(u.link)}</a>`:''}</div>`;
 h+=own?`<div class="pact"><button class="btn sec" data-a="editprof">Edit profile</button><button class="btn sec" data-a="shareprof" data-u="${u.id}">Share profile</button><button class="btn sec" style="flex:none;padding:7px 12px" data-a="discover" aria-label="Discover people">${ic('userplus',0,18)}</button>${m.s.pro?`<button class="btn sec" data-a="insights">Insights</button>`:''}</div>`:`<div class="pact"><button class="btn ${fol?'sec':''}" data-a="follow" data-u="${u.id}">${fol?'Following':'Follow'}</button><button class="btn sec" data-a="openchat" data-u="${u.id}">Message</button><button class="btn sec" style="flex:none;padding:7px 12px" data-a="shareprof" data-u="${u.id}" aria-label="Share">${ic('sendp',0,18)}</button></div>`;
 if(own||u.highlights.length)h+=hlHTML(u,own);
 const tabs=[['posts','grid'],['reels','reels'],['reposts','repost'],['tagged','tagu']];
 h+=`<div class="ptabs">${tabs.map(([k,i])=>`<button class="${tab===k?'on':''}" data-a="ptab" data-k="${k}" aria-label="${k}">${ic(i,0,24)}</button>`).join('')}</div>`;
 let ps;if(tab==='posts')ps=DB.posts.filter(p=>p.uid===u.id&&p.type==='post').sort((a,b)=>b.ts-a.ts);else if(tab==='reels')ps=DB.posts.filter(p=>p.uid===u.id&&p.type==='reel').sort((a,b)=>b.ts-a.ts);else if(tab==='reposts')ps=DB.posts.filter(p=>(p.reposts||[]).includes(u.id)&&U(p.uid)).sort((a,b)=>b.ts-a.ts);else ps=DB.posts.filter(p=>(p.tags||[]).includes(u.id));
 h+=ps.length?gridHTML(ps,{sq:1}):`<div class="empty"><div style="margin:auto;width:62px;height:62px;border-radius:50%;border:2px solid var(--fg);display:flex;align-items:center;justify-content:center;margin-bottom:12px">${ic(tab==='reposts'?'repost':tab==='tagged'?'tagu':tab==='reels'?'reels':'cam',0,30,1.6)}</div><h3>${tab==='reposts'?'Reposts':tab==='tagged'?'Photos of you':own?'Share a photo':'No posts yet'}</h3>${tab==='reposts'?(own?'Posts you repost will show up here.':''):tab==='tagged'?'When people tag you, it will show up here.':own?'When you share photos, they appear on your profile.':''}${own&&tab==='posts'?'<br><button class="btn" style="margin:14px auto 0;width:fit-content" data-a="tab" data-t="create">Share your first photo</button>':''}</div>`;
 return h}
function renderProfile(){const m=me(),v=$('#v-profile'),old=($('.scr',v)||{}).scrollTop||0;
 v.innerHTML=`<div class="ptop"><div class="pl"><button data-a="tab" data-t="create" aria-label="Create">${ic('plus',0,26)}</button><div class="un" data-a="acctsw" style="cursor:pointer">${m.s.private?ic('lock',0,16):''}${esc(m.username)}${m.verified?VER:''} ${ic('down',0,16,2.6)}</div></div><div><button data-a="settings" aria-label="Menu">${ic('menu',0,26)}</button></div></div><div class="scr">${profBody(m)}</div>`;
 const s=$('.scr',v);if(s)s.scrollTop=old}
ACT.noop=()=>{};
ACT.nodemo=async()=>{const m=me();if(!await confirmM('Remove demo accounts?','You will unfollow the built-in sample accounts and their chats will be deleted.','Remove',true))return;
 DB.users.filter(u=>u.bot&&m.following.includes(u.id)).forEach(b=>doFollow(b.id,false));m.favorites=m.favorites.filter(i=>!(U(i)||{}).bot);
 Object.keys(DB.dms).forEach(k=>{if(k.startsWith(m.id+'|')){const o=U(DB.dms[k].with);if(o&&o.bot)delete DB.dms[k]}});
 DB.notifs[m.id]=(DB.notifs[m.id]||[]).filter(n=>!(U(n.from)||{}).bot);save();refreshAll();inboxUpd();toast('Demo accounts removed')};
ACT.discover=()=>page(()=>{const m=me();const L=DB.users.filter(u=>u.id!==m.id&&!m.following.includes(u.id)&&!m.blocked.includes(u.id)).sort((a,b)=>(a.bot?1:0)-(b.bot?1:0));
 return `<div class="pgh"><button data-a="back" aria-label="Back">${ic('back',0,26)}</button><h2 class="l">Discover people</h2></div><div class="pgb">${L.map(x=>`<div class="row">${av(x,48,storyState(x.id))}<div class="gr" data-a="prof" data-u="${x.id}" style="cursor:pointer"><b style="display:flex;gap:4px;align-items:center">${esc(x.username)}${x.verified?VER:''}</b><small>${esc(x.name)}${x.bot?' · Demo account':''}</small></div><button class="btn sm" data-a="follow" data-u="${x.id}">Follow</button></div>`).join('')||'<div class="empty"><h3>No suggestions right now</h3></div>'}</div>`});
ACT.settings=()=>openSettings();
ACT.ptab=el=>{PTAB=el.dataset.k;if(RENDERED.profile)renderProfile();PG.forEach(p=>p.prof&&p.refresh())};
function openProfile(id){const m=me();if(!U(id))return;if(id===m.id){closeAllPages();closeSheets();go('profile');return}
 if(PG.some(p=>p.prof===id)){closeSheets();return}
 closeSheets();page(()=>{const u=U(id);return `<div class="pgh"><button data-a="back" aria-label="Back">${ic('back',0,26)}</button><h2 class="l" style="display:flex;align-items:center;gap:4px">${esc(u.username)}${u.verified?VER:''}</h2><button data-a="pmore" data-u="${id}" aria-label="More">${ic('more',0,22)}</button></div><div class="pgb">${profBody(u)}</div>`},{prof:id})}
ACT.pmore=el=>{const id=el.dataset.u,m=me();sheet(()=>`<button class="li" data-a="shareprof" data-u="${id}">${ic('sendp',0,22)}<div class="gr">Share this profile</div></button><button class="li" data-a="pcf" data-u="${id}">${ic('star',m.closeFriends.includes(id),22)}<div class="gr">${m.closeFriends.includes(id)?'Remove from':'Add to'} Close Friends</div></button><button class="li" data-a="pfav" data-u="${id}">${ic('star',m.favorites.includes(id),22)}<div class="gr">${m.favorites.includes(id)?'Remove from':'Add to'} Favorites</div></button><button class="li" data-a="pres" data-u="${id}">${ic('eyeoff',0,22)}<div class="gr">${m.restricted.includes(id)?'Unrestrict':'Restrict'}</div></button><button class="li red" data-a="pblock" data-u="${id}">${ic('ban',0,22)}<div class="gr">Block</div></button><button class="li red" data-a="ireport" data-u="${id}">${ic('flag',0,22)}<div class="gr">Report</div></button>`)};
const tgl=(arr,v)=>{const i=arr.indexOf(v);i>-1?arr.splice(i,1):arr.push(v);return i<0};
ACT.pcf=el=>{const m=me(),on=tgl(m.closeFriends,el.dataset.u);save();closeSheets();toast(on?'Added to Close Friends':'Removed from Close Friends');refreshAll()};
ACT.pfav=el=>{const m=me(),on=tgl(m.favorites,el.dataset.u);save();closeSheets();toast(on?'Added to Favorites':'Removed from Favorites');refreshAll()};
ACT.pres=el=>{const m=me(),on=tgl(m.restricted,el.dataset.u);save();closeSheets();toast(on?'Restricted':'Unrestricted')};
ACT.pblock=async el=>{const id=el.dataset.u;closeSheets();if(await confirmM('Block '+U(id).username+'?',"They won't be able to find your profile, posts or story.",'Block',true)){const m=me();if(!m.blocked.includes(id))m.blocked.push(id);doFollow(id,false);save();refreshAll();toast('Blocked '+U(id).username)}};
ACT.unblock=el=>{const m=me();m.blocked=m.blocked.filter(x=>x!==el.dataset.u);save();refreshAll();toast('Unblocked')};
ACT.shareprof=el=>{closeSheets();setTimeout(()=>openShare('prof',el.dataset.u),el.closest('.sw')?320:0)};
ACT.story=el=>{const id=el.dataset.u,ord=storyOrder();openStories(ord.includes(id)?ord:[id],id)};
ACT.flist=el=>{const id=el.dataset.u;page(o=>{o.k=o.k||el.dataset.k;const u=U(id),m=me();const ids=o.k==='followers'?u.followers:u.following;
 return `<div class="pgh"><button data-a="back">${ic('back',0,26)}</button><h2 class="l">${esc(u.username)}</h2></div><div class="dmtabs" style="justify-content:space-around;padding:0">${['followers','following'].map(k=>`<button class="${o.k===k?'on':''}" data-a="fltab" data-k="${k}" style="flex:1">${fmt(pstats(u)[k])} ${k}</button>`).join('')}</div><div class="pgb">${ids.map(U).filter(x=>x&&!m.blocked.includes(x.id)).map(x=>`<div class="row">${av(x,48,storyState(x.id))}<div class="gr" data-a="prof" data-u="${x.id}" style="cursor:pointer"><b style="display:flex;gap:4px;align-items:center">${esc(x.username)}${x.verified?VER:''}</b><small>${esc(x.name)}</small></div>${x.id===m.id?'':u.id===m.id&&o.k==='followers'?`<button class="btn sm sec" data-a="rmfol" data-u="${x.id}">Remove</button>`:`<button class="btn sm ${m.following.includes(x.id)?'sec':''}" data-a="follow" data-u="${x.id}">${m.following.includes(x.id)?'Following':'Follow'}</button>`}</div>`).join('')||`<div class="empty"><h3>No ${o.k} yet</h3></div>`}</div>`})};
ACT.fltab=el=>{const o=PG[PG.length-1];o.k=el.dataset.k;o.refresh()};
ACT.rmfol=async el=>{const id=el.dataset.u,m=me(),x=U(id);m.followers=m.followers.filter(i=>i!==id);x.following=x.following.filter(i=>i!==m.id);save();refreshTop();if(RENDERED.profile)renderProfile();toast('Removed follower')};
/* highlights */
let HLSEL=new Set();
ACT.hlnew=()=>{const m=me(),its=DB.stories.filter(s=>s.uid===m.id);if(!its.length)return toast('Share a story first — your stories appear here'+(m.s.archive?'':' (turn on archiving in Settings)'));HLSEL=new Set();
 sheet(()=>`<div style="display:flex;align-items:center;padding:6px 8px"><button data-a="closesheet" style="width:40px;height:40px;display:flex;align-items:center;justify-content:center">${ic('x',0,24)}</button><b style="flex:1;text-align:center">New highlight</b><button class="btn sm" data-a="hlnext">Next</button></div><div class="sec-s" style="padding:8px 16px">Select stories from your archive</div><div class="smp" style="grid-template-columns:repeat(3,1fr)">${its.map(s=>`<div data-a="hlsel" data-id="${s.id}" data-n="✓" style="aspect-ratio:9/14">${s.art!=null||s.src?`<img src="${s.art!=null?art(s.art):s.src}" alt="">`:`<div style="width:100%;height:100%;background:${s.bg||BGS[0]};color:#fff;font-size:11px;padding:6px;overflow:hidden">${esc(s.text||'')}</div>`}</div>`).join('')}</div>`,'full')};
ACT.hlsel=el=>{const id=el.dataset.id;tgl2(HLSEL,id);el.classList.toggle('on',HLSEL.has(id))};
const tgl2=(s,v)=>s.has(v)?s.delete(v):s.add(v);
ACT.hlnext=async()=>{if(!HLSEL.size)return toast('Select at least one story');const r=await ask('Highlight name',[{ph:'Highlights',val:'Highlights',max:16}],'Add');if(!r)return;const m=me();const items=DB.stories.filter(s=>HLSEL.has(s.id)).map(s=>Object.assign({},s,{id:rid(),ts:null,aud:'all'}));const f=items[0];m.highlights.push({id:rid(),title:r[0]||'Highlights',cover:f.art!=null?{art:f.art}:f.src?{src:f.src}:{art:0},items});save();closeSheets();renderProfile();toast('Highlight added')};
ACT.hlopen=el=>{const u=U(el.dataset.u),h=u.highlights.find(x=>x.id===el.dataset.id);if(h)openStories([u.id],u.id,{items:h.items})};
/* edit profile */
function openEditProfile(){const m=me();
 page(()=>hdr('Edit profile',`<button data-a="epsave" style="width:auto;padding:0 12px;color:var(--blue);font-weight:700">Done</button>`)+`<div class="pgb"><div style="text-align:center;padding:18px" id="epav">${av(m,90)}<div><button data-a="epphoto" style="color:var(--blue);font-weight:600;margin-top:8px">Change profile photo</button></div></div><div style="padding:0 16px 24px;display:flex;flex-direction:column;gap:12px"><label>Name<input id="epn" value="${esc(m.name)}" maxlength="40"></label><label>Username<input id="epu" value="${esc(m.username)}" maxlength="30" autocapitalize="none" autocorrect="off" spellcheck="false" data-input="unfmt"></label><label>Bio<textarea id="epb" rows="3" maxlength="150">${esc(m.bio)}</textarea></label><label>Link<input id="epl" value="${esc(m.link)}" maxlength="80" placeholder="yourwebsite.com"></label><label>Category<select id="epc">${catList.map(c=>`<option ${c===m.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></label></div></div>`)}
ACT.editprof=()=>openEditProfile();
ACT.epphoto=()=>pickImages(false,360,([s])=>{const m=me();m.avatar=s;save();$('#epav .av img').src=s;renderNav()});
ACT.epsave=async()=>{const m=me(),n=$('#epn').value.trim(),un=$('#epu').value.trim().toLowerCase();
 if(!n)return toast('Name can\'t be empty');if(!unOK(un))return toast(UN_MSG);if(DB.users.some(u=>u.username===un&&u.id!==m.id))return toast('That username is taken');if(un!==m.username&&DB.tok[m.id]){try{const f=await sbFindUser(un);if(f&&f.id!==m.id)return toast('That username is taken')}catch(e){return toast(sbErr(e))}}
 Object.assign(m,{name:n,username:un,bio:$('#epb').value.trim(),link:$('#epl').value.trim(),cat:$('#epc').value});save();popPage();renderProfile();renderNav();if(RENDERED.home)renderHome(false,true);toast('Profile updated')};
/* accounts */
function openAccounts(){const m=me();sheet(()=>`<div class="sh-t">${esc(m.username)}</div>${devAccts().map(u=>`<button class="li" data-a="swacct" data-u="${u.id}">${av(u,44)}<div class="gr"><b>${esc(u.username)}</b><small>${esc(u.name)}</small></div><span class="rad ${u.id===m.id?'on':''}"></span></button>`).join('')}<button class="li" data-a="addacct" data-m="login">${ic('user',0,28)}<div class="gr" style="color:var(--blue);font-weight:600">Log into existing account</div></button><button class="li" data-a="addacct" data-m="signup">${ic('plus',0,28)}<div class="gr" style="color:var(--blue);font-weight:600">Create new account</div></button>`)}
ACT.swacct=async el=>{const id=el.dataset.u,m=me(),u=U(id);if(id===m.id)return closeSheets();
 if(!u.s.savedLogin||(DB.tok[id]&&!(await sbToken(id)))||(!DB.tok[id]&&!u.pass)){closeSheets();const r=await ask('Log in as '+u.username,[{ph:'Password',type:'password'}],'Log in');if(!r)return;if(u.pass&&!DB.tok[id]){if(u.pass!==await hash(r[0]))return toast('Incorrect password')}else{try{DB.tok[id]=tokOf(await sbLogin(u.ae||synEmail(u.username),r[0]));e2Login(id,r[0]).catch(()=>{})}catch(e){return toast(e.message==='bad'?'Incorrect password':sbErr(e))}}}
 DB.session=id;save();enterApp();toast('Switched to '+u.username)};
ACT.addacct=el=>showAuth(el.dataset.m,true);

/* ================= SETTINGS ================= */
ACT_IN.unfmt=el=>{const v=el.value,f=unFmt(v);if(v!==f){const c=(el.selectionStart||v.length)-(v.length-f.length);el.value=f;try{el.setSelectionRange(c,c)}catch(e){}}};
ACT_IN.filt=el=>{const q=el.value.toLowerCase();$$('.sg',el.closest('.sw,.pg')).forEach(b=>b.classList.toggle('hide',!b.dataset.n.includes(q)))};
const SEL={msgReplies:['Messages and story replies',[['everyone','Everyone'],['followers','People you follow'],['off','No one']]],tags:['Tags and mentions',[['everyone','Everyone'],['followers','People you follow'],['off','No one']]],commentsWho:['Allow comments from',[['everyone','Everyone'],['followers','Followers'],['off','No one']]],sensitive:['Sensitive content control',[['less','Less'],['standard','Standard'],['more','More']]],lang:['Language',Object.entries(LANGS)],reminder:['Daily time reminder',[[0,'Off'],[15,'15 minutes'],[30,'30 minutes'],[60,'1 hour']]]};
const selLabel=(k,v)=>{const o=SEL[k][1].find(x=>String(x[0])===String(v));return o?o[1]:''};
const sRow=(i,t,s,go,v)=>`<button class="sr" data-a="snav" data-go="${go}">${ic(i,0,24)}<div class="gr">${t}${s?`<small>${s}</small>`:''}</div>${v?`<span class="v">${v}</span>`:''}${ic('chev',0,16)}</button>`;
const sTog=(k,i,t,s,dis)=>`<div class="sr ${dis?'dis':''}" data-a="tg" data-k="${k}" role="switch">${i?ic(i,0,24):''}<div class="gr">${t}${s?`<small>${s}</small>`:''}</div><span class="sw2 ${me().s[k]?'on':''}"></span></div>`;
const sSel=(k,i,t)=>`<button class="sr" data-a="ssel" data-k="${k}">${ic(i,0,24)}<div class="gr">${t}</div><span class="v">${esc(selLabel(k,me().s[k]))}</span>${ic('chev',0,16)}</button>`;
const sSec=(t,s)=>`<div class="sec-t">${t}</div>${s?`<div class="sec-s">${s}</div>`:''}`;
const uRow=(u,btn)=>`<div class="row">${av(u,48)}<div class="gr" data-a="prof" data-u="${u.id}" style="cursor:pointer"><b>${esc(u.username)}</b><small>${esc(u.name)}</small></div>${btn||''}</div>`;
const userList=(ids,btn,empty)=>ids.map(U).filter(Boolean).map(u=>uRow(u,btn(u))).join('')||`<div class="empty" style="padding:40px 30px">${empty}</div>`;
const TITLES={root:T=>T('settings'),acct:()=>'Accounts Center',acct_profiles:()=>'Profiles',acct_personal:()=>'Personal details',acct_pass:()=>'Password and security',interact:()=>'How others can interact with you',hidden:()=>'Hidden words',restricted:()=>'Restricted accounts',what:()=>'What you see',muted:()=>'Muted accounts',favorites:()=>'Favorites',media:()=>'Your app and media',pro:()=>'For professionals',insights:()=>'Insights',activity:()=>'Your activity',time:()=>'Time spent',likes:()=>'Likes',comments:()=>'Comments',deleted:()=>'Recently deleted',notif:()=>'Notifications',privacy:()=>'Privacy and safety',cf:()=>'Close Friends',blocked:()=>'Blocked accounts',help:()=>'Help and info',status:()=>'Account status',archive:()=>'Archive',saved:()=>'Saved'};
const SP={
root(){const m=me();return `<div class="srch">${ic('search',0,18)}<input data-input="filt" placeholder="Search settings" aria-label="Search settings"></div>
 ${lim()?sSec('This phone')+sRow('lock','Link this device','Not linked. Chats are locked here','lnk'):''}${sSec('Your content')}${sRow('bookmark','Saved','Posts and reels you saved','saved')}${sSec('Your account')}${sRow('user2','Accounts Center','Profiles, personal details, security','acct')}
 ${sSec('How you use Muhu')}${sRow('at','How others can interact with you','Messages, tags, comments, hidden words','interact')}${sRow('eye','What you see','Favorites, muted, suggested content','what')}${sRow('lock','Message lock','Fingerprint, face or password','mlock')}${sRow('bell','Notifications','Messages and calls when the app is closed','notif')}${sRow('user','Devices','Where you are logged in','dev')}${YT_FEATURE?sRow('reels','YouTube Shorts','Show Shorts in Reels','yt'):''}${sRow('gear','Your app and media','Theme, accessibility, language, data','media')}${sRow('chart','For professionals','Creator account and insights','pro')}
 ${sSec('Your activity')}${sRow('clock','Your activity','Time spent, likes, comments, deleted','activity')}${sRow('bell','Notifications','Push notification preferences','notif')}${sRow('archive','Chat backup','Save or restore your chats','bkp')}
 ${sSec('Who can see your content')}${sRow('lock','Privacy and safety','Private account, Close Friends, blocked','privacy')}
 ${sSec('More info and support')}${sRow('info','Help and info','Account status, privacy policy','help')}
 ${sSec('Login')}<button class="sr" data-a="addacct" data-m="signup">${ic('plus',0,24)}<div class="gr" style="color:var(--blue)">Add account</div></button><button class="sr" data-a="dologout">${ic('x',0,24)}<div class="gr" style="color:var(--red)">Log out ${esc(m.username)}</div></button>`},
saved(){const ps=me().saved.map(Pst).filter(Boolean),ys=ytSaved();return (ps.length||ys.length)?(ps.length?gridHTML(ps,{sq:1}):'')+ytGrid(ys):`<div class="empty"><h3>Save</h3>Save photos and videos that you want to see again.</div>`},
acct(){const m=me();return `<div style="text-align:center;padding:20px">${av(m,72)}<h3 style="margin-top:8px">${esc(m.name)}</h3><small class="mutd">@${esc(m.username)}</small></div>${sRow('user','Profiles','Your accounts on this device','acct_profiles')}${sRow('list','Personal details','Email, phone, birthday','acct_personal')}${sRow('shield','Password and security','Password, two-factor, saved login','acct_pass')}<button class="sr" data-a="dlinfo">${ic('dl',0,24)}<div class="gr">Download your information<small>Export your data as a JSON file</small></div>${ic('chev',0,16)}</button>`},
acct_profiles(){const m=me();return devAccts().map(u=>uRow(u,`<span class="rad ${u.id===m.id?'on':''}"></span>`)).join('')+`<button class="sr" data-a="addacct" data-m="signup">${ic('plus',0,24)}<div class="gr" style="color:var(--blue)">Create new profile</div></button>`},
acct_personal(){const m=me();const r=(k,l,v)=>`<button class="sr" data-a="pedit" data-k="${k}"><div class="gr"><small style="margin:0 0 2px">${l}</small>${esc(v)||'<span class="mutd">Add</span>'}</div>${ic('chev',0,16)}</button>`;return r('email','Email address',m.email)+r('phone','Phone number',m.s.phone)+r('dob','Birthday',m.s.dob)+r('country','Country or region',m.country)+`<div class="sec-s" style="padding-top:10px">Your birthday and contact info are never shown on your public profile.</div>`},
acct_pass(){return `<button class="sr" data-a="chpass">${ic('key',0,24)}<div class="gr">Change password</div>${ic('chev',0,16)}</button>${sTog('twofa','shield','Two-factor authentication','Ask for a security code when you log in')}${sTog('savedLogin','lock','Saved login','Switch to this account without a password')}`},
interact(){const m=me();return `${sSel('msgReplies','msg','Messages and story replies')}${sSel('tags','tag','Tags and mentions')}${sSel('commentsWho','comment','Comments')}${sRow('eyeoff','Hidden words',m.hiddenWords.length+' word'+(m.hiddenWords.length===1?'':'s'),'hidden')}${sRow('ban','Restricted accounts',m.restricted.length+' account'+(m.restricted.length===1?'':'s'),'restricted')}${sTog('limit','shield','Limit unwanted interactions','Temporarily limit comments and DMs from people who recently followed you')}`},
hidden(){const m=me();return `${sTog('hiddenOn','eyeoff','Hide comments','Comments containing your words are hidden')}<button class="sr" data-a="hwadd">${ic('plus',0,24)}<div class="gr" style="color:var(--blue)">Add a word or phrase</div></button><div class="chips">${m.hiddenWords.map((w,i)=>`<span class="chip">${esc(w)} <button data-a="hwdel" data-i="${i}" aria-label="Remove">${ic('x',0,14)}</button></span>`).join('')||'<span class="sec-s">No custom words yet.</span>'}</div>`},
restricted(){return userList(me().restricted,u=>`<button class="btn sm sec" data-a="unres" data-u="${u.id}">Unrestrict</button>`,'No restricted accounts.<br>Restrict someone from their profile menu.')},
what(){const m=me();return `${sRow('star','Favorites',m.favorites.length+' account'+(m.favorites.length===1?'':'s'),'favorites')}${sRow('bell','Muted accounts',m.muted.length+' account'+(m.muted.length===1?'':'s'),'muted')}${sSel('sensitive','eyeoff','Suggested content')}${sTog('hideCounts','heart','Hide like and share counts','Only you will see total likes on your own posts')}`},
muted(){return userList(me().muted,u=>`<button class="btn sm sec" data-a="unmute" data-u="${u.id}">Unmute</button>`,'No muted accounts.')},
favorites(){const m=me();return `<div class="sec-s" style="padding-top:12px">Posts from favorites show first via the Favorites feed.</div>`+m.following.map(U).filter(Boolean).map(u=>uRow(u,`<button data-a="favtg" data-u="${u.id}" aria-label="Favorite">${ic('star',m.favorites.includes(u.id),26)}</button>`)).join('')},
media(){const th=DB.theme;return `${sSec('Theme')}<div class="seg">${[['light','Light'],['dark','Dark'],['system','System']].map(([k,l])=>`<button class="${th===k?'on':''}" data-a="theme" data-v="${k}">${l}</button>`).join('')}</div>${sTog('archive','clock','Archiving','Save expired stories to your archive')}${sTog('download','dl','Download photos','Allow saving your photos')}${sTog('reduceMotion','rot','Reduce motion','Turn off most animations')}${sSel('lang','globe','Language')}${sTog('dataSaver','chart','Data saver','Lower media quality and stop looping reel motion')}`},
pro(){const m=me();return `${sTog('pro','chart','Switch to professional account','Get Insights and a category badge')}${m.s.pro?sRow('chart','Insights','See how your content performs','insights'):'<div class="sec-s" style="padding-top:12px">Turn on professional account to unlock Insights.</div>'}`},
insights(){const m=me(),ps=DB.posts.filter(p=>p.uid===m.id);const likes=ps.reduce((a,p)=>a+p.likes.length,0),cm=ps.reduce((a,p)=>a+p.comments.length,0),reach=120+ps.length*340+likes*37+m.followers.length*21;const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return[d.toLocaleDateString(undefined,{weekday:'short'}).slice(0,2),Math.round(20+((hsh(m.id+i)%60))+ps.filter(p=>dayKey(p.ts)===dayKey(d.getTime())).length*40)]});const mx=Math.max(...days.map(x=>x[1]));
 return `<div class="ins"><div><b>${fmt(reach)}</b><small>Accounts reached</small></div><div><b>${fmt(likes+cm)}</b><small>Interactions</small></div><div><b>${fmt(m.followers.length)}</b><small>Followers</small></div><div><b>${ps.length}</b><small>Content shared</small></div></div>${sSec('Last 7 days')}<div class="bar" style="margin-bottom:26px">${days.map(([d,v])=>`<div style="height:${Math.round(v/mx*100)}%"><span>${d}</span></div>`).join('')}</div>${sSec('Top content')}${ps.sort((a,b)=>b.likes.length-a.likes.length).slice(0,3).map(p=>`<div class="row" data-a="openpost" data-id="${p.id}" style="cursor:pointer"><img src="${mSrc(p.media[0])}" style="width:56px;height:56px;border-radius:6px;object-fit:cover" alt=""><div class="gr"><b>${esc((p.caption||'Post').slice(0,30))}</b><small>${p.likes.length} likes · ${p.comments.length} comments</small></div></div>`).join('')||'<div class="sec-s">Share a post to see insights.</div>'}`},
activity(){return `${sRow('clock','Time spent','Daily average and reminder','time')}${sRow('heart','Likes','Posts you\'ve liked','likes')}${sRow('comment','Comments','Comments you\'ve posted','comments')}${sRow('trash','Recently deleted','Posts you deleted in the last 30 days','deleted')}${sRow('dl','Archive','Your expired stories','archive')}`},
time(){const m=me(),t=m.s.time;const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return[d.toLocaleDateString(undefined,{weekday:'short'}).slice(0,2),Math.round((t[dayKey(d.getTime())]||0)/60*10)/10]});const mx=Math.max(1,...days.map(x=>x[1])),avg=days.reduce((a,x)=>a+x[1],0)/7;
 return `<div style="text-align:center;padding:20px 16px 4px"><div style="font-size:34px;font-weight:700">${avg.toFixed(1)} min</div><small class="mutd">Daily average (last 7 days)</small></div><div class="bar" style="margin-bottom:26px">${days.map(([d,v])=>`<div style="height:${Math.max(3,Math.round(v/mx*100))}%"><span>${d}</span></div>`).join('')}</div><div class="sec-s" style="text-align:center">Today: ${((t[dayKey()]||0)/60).toFixed(1)} min</div>${sSel('reminder','clock','Daily time reminder')}`},
likes(){const m=me(),ps=DB.posts.filter(p=>p.likes.includes(m.id)&&U(p.uid));return ps.length?`<div class="sec-s" style="padding-top:12px">Tap a post to open it and unlike.</div>${gridHTML(ps,{sq:1})}`:'<div class="empty"><h3>No likes yet</h3>Posts you like will appear here.</div>'},
comments(){const m=me(),L=[];DB.posts.forEach(p=>p.comments.forEach(c=>{if(c.uid===m.id)L.push([p,c])}));return L.map(([p,c])=>`<div class="row"><img src="${mSrc(p.media[0])}" data-a="openpost" data-id="${p.id}" style="width:48px;height:48px;border-radius:6px;object-fit:cover;cursor:pointer" alt=""><div class="gr"><b>${esc(c.text)}</b><small>on ${esc((U(p.uid)||{}).username||'')}'s post · ${ago(c.ts,1)}</small></div><button data-a="hcdel" data-id="${p.id}" data-c="${c.id}" aria-label="Delete">${ic('trash',0,20)}</button></div>`).join('')||'<div class="empty"><h3>No comments</h3>Comments you post will appear here.</div>'},
deleted(){return DB.deleted.filter(d=>d.post.uid===me().id).map(d=>`<div class="row"><img src="${mSrc(d.post.media[0])}" style="width:56px;height:56px;border-radius:6px;object-fit:cover" alt=""><div class="gr"><b>${esc((d.post.caption||'Post').slice(0,28))}</b><small>Deleted ${ago(d.ts,1)} · removed in ${Math.max(1,30-Math.floor((Date.now()-d.ts)/864e5))} days</small></div><button class="btn sm sec" data-a="drest" data-id="${d.post.id}">Restore</button><button data-a="dkill" data-id="${d.post.id}" aria-label="Delete forever">${ic('trash',0,20)}</button></div>`).join('')||'<div class="empty"><h3>Nothing here</h3>Deleted posts stay for 30 days.</div>'},
notif(){const p=me().s.pauseAll;return `${sTog('pauseAll','bell','Pause all','Temporarily stop all notifications')}${sSec('Notification types')}${[['nPosts','heart','Posts, likes and follows'],['nStories','plus','Stories'],['nComments','comment','Comments and mentions'],['nMsgs','msg','Messages'],['nLive','live','Live videos']].map(([k,i,l])=>sTog(k,i,l,'',p)).join('')}`},
privacy(){const m=me();return `${sTog('private','lock','Private account','Only approved followers can see your photos and videos')}${sRow('star','Close Friends',m.closeFriends.length+' people','cf')}${sRow('ban','Blocked accounts',m.blocked.length+' account'+(m.blocked.length===1?'':'s'),'blocked')}${sTog('activity','clock','Activity status','Allow accounts you follow to see when you were last active')}`},
cf(){const m=me();return `<div class="srch">${ic('search',0,18)}<input data-input="filt" placeholder="Search"></div><div class="sec-s">Only people on this list can see your Close Friends stories.</div>`+m.following.map(U).filter(Boolean).map(u=>`<div class="row sg" data-n="${esc((u.username+' '+u.name).toLowerCase())}" data-a="cftg" data-u="${u.id}" style="cursor:pointer">${av(u,48)}<div class="gr"><b>${esc(u.username)}</b><small>${esc(u.name)}</small></div><span class="chk ${m.closeFriends.includes(u.id)?'on':''}">${ic('check',0,14,3)}</span></div>`).join('')},
blocked(){return userList(me().blocked,u=>`<button class="btn sm sec" data-a="unblock" data-u="${u.id}">Unblock</button>`,'You haven\'t blocked anyone.')},
help(){return `${sRow('user','Account status','See if your account is in good standing','status')}<button class="sr" data-a="policy">${ic('shield',0,24)}<div class="gr">Privacy policy</div>${ic('chev',0,16)}</button><button class="sr" data-a="terms">${ic('list',0,24)}<div class="gr">Terms of use</div>${ic('chev',0,16)}</button><button class="sr" data-a="addacct" data-m="login">${ic('plus',0,24)}<div class="gr">Add account</div></button><button class="sr" data-a="dologout">${ic('x',0,24)}<div class="gr" style="color:var(--red)">Log out</div></button><div class="sec-s" style="text-align:center;padding:20px">Muhu demo · v1.0 · All data stays in this browser</div>`},
archive(){const m=me();const its=DB.stories.filter(s=>s.uid===m.id).sort((a,b)=>b.ts-a.ts);return its.length?`<div class="sec-s" style="padding-top:12px">${m.s.archive?'Stories are saved here after they expire. Tap one to delete it.':'Archiving is off - expired stories are deleted.'}</div><div class="smp" style="grid-template-columns:repeat(3,1fr)">${its.map(s=>`<div style="aspect-ratio:9/14" data-a="arcdel" data-id="${s.id}">${s.art!=null||s.src?`<img src="${s.art!=null?art(s.art):s.src}" alt="">`:`<div style="width:100%;height:100%;background:${s.bg||BGS[0]};color:#fff;font-size:11px;padding:6px;overflow:hidden">${esc(s.text||'')}</div>`}</div>`).join('')}</div>`:'<div class="empty"><h3>No archived stories</h3>Share a story to see it here.</div>'},
status(){const m=me();return `<div style="text-align:center;padding:30px 20px"><div style="width:72px;height:72px;border-radius:50%;background:#1ad65c;color:#fff;margin:auto;display:flex;align-items:center;justify-content:center">${ic('check',0,40,3)}</div><h3 style="margin-top:14px">Your account is in good standing</h3><p class="mutd" style="margin-top:6px">No violations found for @${esc(m.username)}.</p></div>${[['Member since',new Date(m.joined).toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'})],['Content removed','0 items'],['Features you can\'t use','None']].map(([a,b])=>`<div class="sr" style="cursor:default"><div class="gr">${a}</div><span class="v">${b}</span></div>`).join('')}`}};
function openSP(id){page(()=>hdr(esc((TITLES[id]||(()=>id))(T)))+`<div class="pgb">${SP[id]()}</div>`);if(id==='dev')setTimeout(devPage,50);if(id==='lnk')setTimeout(lnkStart,50)}
const openSettings=()=>openSP('root');
const openInsights=()=>openSP('insights');
ACT.insights=openInsights;
ACT.snav=el=>openSP(el.dataset.go);
const AFTER={private:m=>toast(m.s.private?'Your account is now private':'Your account is now public'),reduceMotion:()=>applyPrefs(),hideCounts:()=>refreshAll(),pro:m=>{refreshTop();renderProfile();toast(m.s.pro?'Switched to a professional account':'Switched to a personal account')},pauseAll:()=>refreshTop(),twofa:m=>toast(m.s.twofa?'Two-factor authentication on':'Two-factor authentication off'),activity:()=>inboxUpd(),dataSaver:()=>applyPrefs(),limit:m=>toast(m.s.limit?'Unwanted interactions limited for 7 days':'Limits removed')};
ACT.tg=el=>{const m=me(),k=el.dataset.k;m.s[k]=!m.s[k];save();$('.sw2',el).classList.toggle('on',m.s[k]);AFTER[k]&&AFTER[k](m)};
ACT.ssel=el=>{const k=el.dataset.k,[title,opts]=SEL[k];sheet(()=>`<div class="sh-t">${title}</div>${opts.map(([v,l])=>`<button class="li" data-a="spick" data-k="${k}" data-v="${v}"><div class="gr">${l}</div><span class="rad ${String(me().s[k])===String(v)?'on':''}"></span></button>`).join('')}`)};
ACT.spick=el=>{const m=me(),k=el.dataset.k;m.s[k]=k==='reminder'?+el.dataset.v:el.dataset.v;m.s._rem=null;save();closeSheets();refreshTop();if(k==='lang'){try{localStorage.setItem('muhu.lang',m.s.lang)}catch(e){}refreshAll()}};
ACT.theme=el=>{DB.theme=el.dataset.v;save();applyTheme();refreshTop()};
ACT.dologout=()=>logout();
ACT.dlinfo=()=>{const m=me();const d={account:{name:m.name,username:m.username,email:m.email,bio:m.bio,link:m.link,joined:new Date(m.joined).toISOString(),settings:m.s},followers:m.followers,following:m.following,saved:m.saved,posts:DB.posts.filter(p=>p.uid===m.id).map(p=>({...p,media:p.media.map(x=>x.art!=null?{art:x.art,filter:x.filter}:{image:'[embedded image]',filter:x.filter})})),stories:DB.stories.filter(s=>s.uid===m.id).map(s=>({...s,src:s.src?'[embedded image]':null})),comments:DB.posts.flatMap(p=>p.comments.filter(c=>c.uid===m.id).map(c=>({post:p.id,...c}))),messages:Object.entries(DB.dms).filter(([k])=>k.startsWith(m.id+'|')).map(([k,c])=>({with:(U(c.with)||{}).username,messages:c.msgs.map(x=>({...x,src:x.src?'[embedded image]':undefined}))}))};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));a.download='muhu-'+m.username+'-data.json';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Your information is downloading')};
ACT.pedit=async el=>{const m=me(),k=el.dataset.k;const top=k==='email'||k==='country';const v=top?m[k]:m.s[k];const ttl={email:'Email address',phone:'Phone number',dob:'Birthday',country:'Country or region'}[k];
 const r=await ask(ttl,[{ph:k==='dob'?'YYYY-MM-DD':'',val:v,type:k==='email'?'email':k==='dob'?'date':'text',max:60}],'Save');if(!r)return;
 if(k==='email'){if(!/^\S+@\S+\.\S+$/.test(r[0]))return toast('Enter a valid email');if(DB.users.some(u=>u.email===r[0].toLowerCase()&&u.id!==m.id))return toast('Email already in use');m.email=r[0].toLowerCase()}else if(k==='country')m.country=r[0];else m.s[k]=r[0];save();refreshTop();toast('Saved')};
ACT.chpass=async()=>{const m=me();const r=await ask('Change password',[{ph:'Current password',type:'password'},{ph:'New password (6+ characters)',type:'password'},{ph:'Confirm new password',type:'password'}],'Update');if(!r)return;if(r[1].length<6)return toast('New password is too short');if(r[1]!==r[2])return toast('Passwords do not match');if(DB.tok[m.id]){let j;try{j=await sbLogin(m.ae||synEmail(m.username),r[0])}catch(e){return toast(e.message==='bad'?'Current password is incorrect':sbErr(e))}DB.tok[m.id]=tokOf(j);const u=await sbq('/auth/v1/user',{m:'PUT',b:{password:r[1]}}).catch(()=>null);if(!u||!u.ok)return toast('Could not change the password');if(DB.e2&&DB.e2[m.id]){try{DB.e2[m.id].wrap=await e2Wrap(DB.e2[m.id].priv,r[1]);save()}catch(e){}}return toast('Password updated')}if(m.pass!==await hash(r[0]))return toast('Current password is incorrect');m.pass=await hash(r[1]);save();toast('Password updated')};
ACT.hwadd=async()=>{const r=await ask('Add hidden word',[{ph:'Word or phrase',max:30}],'Add');if(!r||!r[0])return;const m=me();if(!m.hiddenWords.includes(r[0].toLowerCase()))m.hiddenWords.push(r[0].toLowerCase());save();refreshTop();refreshAll()};
ACT.hwdel=el=>{me().hiddenWords.splice(+el.dataset.i,1);save();refreshAll()};
ACT.unres=el=>{const m=me();m.restricted=m.restricted.filter(x=>x!==el.dataset.u);save();refreshTop();toast('Unrestricted')};
ACT.unmute=el=>{const m=me();m.muted=m.muted.filter(x=>x!==el.dataset.u);save();refreshTop();refreshAll();toast('Unmuted')};
ACT.favtg=el=>{const m=me();tgl(m.favorites,el.dataset.u);save();refreshAll()};
ACT.cftg=el=>{const m=me();const on=tgl(m.closeFriends,el.dataset.u);save();$('.chk',el).classList.toggle('on',on);if(RENDERED.home)renderHome(false,true)};
ACT.arcdel=async el=>{if(!await confirmM('Delete this story?','It will be removed from your archive.','Delete',true))return;DB.stories=DB.stories.filter(s=>s.id!==el.dataset.id);save();refreshAll()};
ACT.hcdel=el=>{const p=Pst(el.dataset.id);p.comments=p.comments.filter(c=>c.id!==el.dataset.c);save();refreshAll();toast('Comment deleted')};
ACT.drest=el=>{const i=DB.deleted.findIndex(d=>d.post.id===el.dataset.id);DB.posts.push(DB.deleted[i].post);DB.deleted.splice(i,1);save();refreshTop();refreshAll();toast('Post restored')};
ACT.dkill=async el=>{if(!await confirmM('Delete forever?',"This post can't be restored.",'Delete',true))return;DB.deleted=DB.deleted.filter(d=>d.post.id!==el.dataset.id);save();refreshTop()};
ACT.policy=()=>textModal('Privacy policy','<p><b>Your account is stored online.</b> Your profile, posts, comments, likes, follows, stories and messages are saved on a Supabase database so your friends can see them. Passwords are handled by Supabase and are never stored by this app.</p><p style="margin-top:8px">Messages can be read by the project owner who runs the database. Use "Download your information" to export a copy.</p><p style="margin-top:8px">Demo accounts and their content are generated locally for illustration.</p>');
ACT.terms=()=>textModal('Terms of use','<p>Muhu is a local demonstration app. Be kind, don\'t upload anything you don\'t have rights to, and remember there is no real network or moderation behind it.</p>');

/* ================= CLOUD SYNC (Supabase) ================= */
const SB_URL='https://sqqxiedzzvmqfacbepns.supabase.co',SB_KEY='sb_publishable_9LWGTvPUcVUUNlC1p3myhg_g93jBJWx';
const SYS=(()=>{try{return JSON.parse(localStorage.getItem('gramly.sync'))||{}}catch(e){return{}}})();SYS.last=SYS.last||{};SYS.cur=SYS.cur||{};
function sysSave(){try{localStorage.setItem('gramly.sync',JSON.stringify(SYS))}catch(e){}}
const synEmail=un=>un+'@gramly.app',isSynAe=x=>!x||/@gramly\.app$/.test(x)||/^gramly\.[^@]+@gmail\.com$/.test(x);
const mailRe=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,NETRE=/Failed to fetch|NetworkError|Load failed/i;
function fh(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(36)+s.length}
function light(d){return fh(JSON.stringify(d,(k,v)=>{if(typeof v==='string'&&v.length>2000){let h=2166136261;const st=Math.max(1,v.length/4000|0);for(let i=0;i<v.length;i+=st)h=Math.imul(h^v.charCodeAt(i),16777619);return 'L'+v.length+':'+(h>>>0)}return v}))}
async function sbRaw(path,o={}){const h=Object.assign({apikey:SB_KEY,'Content-Type':'application/json'},o.h||{});const r=await fetch(SB_URL+path,{method:o.m||'GET',headers:h,body:o.b==null?undefined:JSON.stringify(o.b)});let j=null;const t=await r.text();if(t){try{j=JSON.parse(t)}catch(e){}}return{ok:r.ok,s:r.status,j}}
const tokOf=j=>({a:j.access_token,r:j.refresh_token,x:Date.now()+(j.expires_in||3600)*1000});
let REF=null;
async function sbToken(uid){uid=uid||DB.session;const t=DB.tok&&DB.tok[uid];if(!t)return null;if(t.x-45e3>Date.now())return t.a;
 if(!REF)REF=(async()=>{try{const r=await sbRaw('/auth/v1/token?grant_type=refresh_token',{m:'POST',b:{refresh_token:t.r}});if(r.ok&&r.j&&r.j.access_token){DB.tok[uid]=tokOf(r.j);save();return DB.tok[uid].a}if(r.s>=400&&r.s<500){delete DB.tok[uid];save()}return null}catch(e){return null}finally{setTimeout(()=>{REF=null},0)}})();
 return REF}
async function sbq(path,o={}){const a=await sbToken();if(!a)throw new Error('auth');o.h=Object.assign({Authorization:'Bearer '+a},o.h||{});let r=await sbRaw(path,o);if(r.s===401&&DB.tok[DB.session]){DB.tok[DB.session].x=0;const a2=await sbToken();if(!a2)throw new Error('auth');o.h.Authorization='Bearer '+a2;r=await sbRaw(path,o)}return r}
const sbErr=e=>/Failed to fetch|NetworkError|Load failed|network/i.test(String(e&&e.message))?"Can't reach the server. Check your internet.":'Something went wrong. Try again.';
const sbMsg=r=>((r.j&&(r.j.msg||r.j.message||r.j.error_description||r.j.error_code))||'')+'';
async function sbSignup(em,pw,md){const r=await sbRaw('/auth/v1/signup',{m:'POST',b:{email:em,password:pw,data:md}});
 if(r.ok){const j=r.j||{};if(!j.access_token&&j.identities&&!j.identities.length)throw new Error('That email already has an account. Log in instead.');return j}
 const m=sbMsg(r);
 if(r.s===429||/rate limit/i.test(m))throw new Error('Too many tries. Wait a minute and try again.');
 if(/already|registered|exists/i.test(m))throw new Error('That email already has an account. Log in instead.');
 if(/password/i.test(m))throw new Error('Password is too weak. Use 6+ characters.');
 if(/email/i.test(m)&&/invalid/i.test(m))throw new Error('That email address is not valid.');
 if(r.s>=500||/sending|smtp/i.test(m))throw new Error("Couldn't send the code. Try again in a minute.");
 throw new Error(m||'Sign up failed.')}
async function sbVerify(em,code){const r=await sbRaw('/auth/v1/verify',{m:'POST',b:{type:'signup',email:em,token:code}});
 if(r.ok&&r.j&&r.j.access_token)return r.j;
 if(r.s===429)throw new Error('Too many tries. Wait a minute and try again.');if(r.s>=500)throw new Error('Server error. Try again in a minute.');throw new Error('Wrong or expired code.')}
async function sbResend(em){const r=await sbRaw('/auth/v1/resend',{m:'POST',b:{type:'signup',email:em}});
 if(!r.ok)throw new Error(r.s===429||/rate|seconds/i.test(sbMsg(r))?'Please wait a minute before asking for another code.':"Couldn't send the code. Try again in a minute.")}
async function sbLogin(email,pw){const r=await sbRaw('/auth/v1/token?grant_type=password',{m:'POST',b:{email,password:pw}});if(!r.ok||!r.j||!r.j.access_token){if(/not confirmed/i.test(sbMsg(r))||(r.j&&r.j.error_code==='email_not_confirmed'))throw new Error('unconfirmed');throw new Error('bad')}return r.j}
async function sbFindUser(un){const r=await sbRaw('/rest/v1/docs?select=id,data&coll=eq.profile&deleted=eq.false&data-%3E%3Eun=eq.'+encodeURIComponent(un)+'&limit=1');if(!r.ok)throw new Error('lookup');return(r.j&&r.j[0])||null}
function pubOf(m){return Object.assign({pk:(DB.e2&&DB.e2[m.id]&&DB.e2[m.id].pub)||undefined,un:m.username,name:m.name,bio:m.bio||'',link:m.link||'',cat:m.cat||'',country:m.country||'',avatar:m.avatar||null,seed:m.seed,joined:m.joined,note:m.note||null,cf:m.closeFriends||[],pro:!!(m.s&&m.s.pro)},isSynAe(m.ae)?{ae:m.ae||synEmail(m.username)}:{})}
function userFromDoc(id,d){return mkUser({pk:d.pk,id,username:d.un,name:d.name,bio:d.bio,link:d.link,cat:d.cat,country:d.country,avatar:d.avatar,seed:d.seed||1,joined:d.joined||Date.now(),note:d.note||null,closeFriends:d.cf||[],ae:d.ae})}
/* build the list of cloud documents that belong to the current account */
function synDocs(m){const M=new Map();const put=(coll,id,data,to)=>M.set(coll+'|'+id,{coll,id,data,to});
 put('profile',m.id,pubOf(m));
 const pv={saved:m.saved,hidden:m.hidden,muted:m.muted,blocked:m.blocked,restricted:m.restricted,favorites:m.favorites,closeFriends:m.closeFriends,hiddenWords:m.hiddenWords,s:Object.assign({},m.s,{time:undefined,_rem:undefined}),e2:(DB.e2&&DB.e2[m.id]&&DB.e2[m.id].wrap)?{pub:DB.e2[m.id].pub,wrap:DB.e2[m.id].wrap}:undefined};put('priv',m.id,pv);
 DB.posts.forEach(p=>{const o=U(p.uid);if(p.uid===m.id){const d=Object.assign({},p);delete d.likes;delete d.comments;delete d.reposts;put('post',p.id,d)}
  if(o&&!o.bot){if(p.likes.includes(m.id))put('like',p.id+'|'+m.id,{pid:p.id});if((p.reposts||[]).includes(m.id))put('like',p.id+'|'+m.id+'|r',{pid:p.id,r:1});p.comments.forEach(c=>{if(c.uid===m.id)put('comment',c.id,{pid:p.id,text:c.text,ts:c.ts})})}});
 (DB.seen[m.id]||[]).forEach(sid=>{const st=DB.stories.find(x=>x.id===sid);if(st&&st.uid!==m.id){const o=U(st.uid);if(o&&!o.bot)put('like','sv|'+sid+'|'+m.id,{sv:sid,ts:(DB.svts&&DB.svts[sid])||0})}});
 if(m.s.activity&&!document.hidden)put('like','pr|'+m.id,{pr:1,ts:Math.floor(Date.now()/6e4)*6e4});
 m.following.forEach(id=>{const o=U(id);if(o&&!o.bot)put('follow',m.id+'|'+id,{to:id})});
 DB.stories.forEach(s=>{if(s.uid===m.id){const d=Object.assign({},s);delete d.likes;put('story',s.id,d)}});
 Object.entries(DB.dms).forEach(([k,c])=>{if(!k.startsWith(m.id+'|'))return;if(isG(c.with)){const g=GRP()[c.with];if(!g)return;c.msgs.forEach(x=>{if(x.from===m.id&&!x.nosrv){const d=Object.assign({},x);delete d.read;delete d.dlv;delete d.seen;delete d.gd;d.g=gmeta(g);g.mem.forEach(mm=>{if(mm!==m.id&&!(x.gd||{})[mm])put('msg',x.id+'~'+mm,{m:d},mm)})}});return}
  const o=U(c.with);if(!o||o.bot)return;c.msgs.forEach(x=>{if(x.from===m.id&&!x.nosrv){const d=Object.assign({},x);delete d.read;delete d.dlv;delete d.seen;put('msg',x.id,{m:d},c.with)}})});
 if(ROLE(m.id)==='f'){const lk=lkCfg();put('mir',m.id+'|cfg',{w:m.id,m:{id:'cfg~lk',ts:1,t:'sys',text:'',cp:2,lk:{pin:lk.pin||'',pl:lk.pl,mode:lk.mode,hpw:lk.hpw||''}}},m.id);
  Object.entries(DB.dms).forEach(([k,c])=>{if(!k.startsWith(m.id+'|')||isG(c.with)||!(c.msgs.length||c.ph))return;const o=U(c.with);if(!o||o.bot)return;put('mir',m.id+'|cp~'+c.with,{w:c.with,m:{id:'cp~'+c.with,ts:1,t:'sys',text:'',cp:1,cs:{lock:!!c.lock,hid:!!c.hid,arch:!!c.arch,pin:!!c.pin,muted:!!c.muted,nick:c.nick||''}}},m.id)})}
 if(DB.mirror&&DB.mirror[m.id]&&ROLE(m.id)==='f'){Object.entries(DB.dms).forEach(([k,c])=>{if(!k.startsWith(m.id+'|'))return;const g=isG(c.with)?GRP()[c.with]:null;if(isG(c.with)&&!g)return;if(!isG(c.with)){const o=U(c.with);if(!o||o.bot)return}
  c.msgs.forEach(x=>{if(x.undec||x.t==='sig'||(x.src&&String(x.src).length>600000))return;const d=Object.assign({},x);delete d.read;delete d.dlv;delete d.seen;delete d.gd;put('mir',m.id+'|'+x.id,{w:c.with,m:d,g:g?gmeta(g):undefined},m.id)})})}
 return M}
let SYN={t:0,soon:0,busy:false,again:false,fail:0,quiet:false};
function synOK(){const m=me();return !!(m&&DB.tok&&DB.tok[m.id]&&navigator.onLine!==false)}
function synSoon(ms){if(!DB||!DB.session||!synOK())return;clearTimeout(SYN.soon);SYN.soon=setTimeout(synRun,ms||1200)}
function synStop(){clearTimeout(SYN.t);clearTimeout(SYN.soon);SYN.t=0}
function synLoop(){clearTimeout(SYN.t);SYN.t=setTimeout(async()=>{if(!document.hidden)await synRun();if(SYN.t)synLoop()},CL.s?1000:chatOpen?2000:Math.min(25000,10000+SYN.fail*4000))}
function synStart(){synStop();if(!synOK())return;setTimeout(()=>{const u=DB&&DB.session;if(u&&DB.tok[u])e2Ensure(u).catch(()=>{})},2500);SYN.t=1;synLoop();synSoon(200)}
async function synRun(){if(SYN.busy){SYN.again=true;return}if(!synOK())return;SYN.busy=true;const uid=DB.session,g=GEN;try{if(!SYS.cur[uid])await synPull(uid,g);await synPush(uid,g);await synPull(uid,g);await ackFlush(uid);SYN.fail=0}catch(e){SYN.fail++}finally{SYN.busy=false;if(SYN.again){SYN.again=false;synSoon(400)}}}
async function synPush(uid,g){const m=U(uid);if(!m)return;const cur=synDocs(m);const L=SYS.last[uid]=SYS.last[uid]||{};const out=[];
 for(const[k,d]of cur){const h=light(d.data);if(L[k]!==h)out.push({k,h,row:{coll:d.coll,id:d.id,to_uid:d.to||null,data:d.data,deleted:false}})}
 for(const k of Object.keys(L)){if(!cur.has(k)){const i=k.indexOf('|');out.push({k,h:null,row:{coll:k.slice(0,i),id:k.slice(i+1),to_uid:null,data:null,deleted:true}})}}
 await E2.p[uid];
 for(let j=out.length-1;j>=0;j--){const x=out[j];if(x.row.coll==='mir'&&x.row.data){try{if(!pkOf(uid)&&DB.e2&&DB.e2[uid])E2.tmp[uid]=DB.e2[uid].pub;const enc=await e2Enc(uid,uid,x.row.data);if(!enc){out.splice(j,1);continue}enc.k='x';x.row.data=enc}catch(e){out.splice(j,1)}continue}
  if(x.row.coll==='msg'&&x.row.data){try{await e2Peer(x.row.to_uid);const enc=await e2Enc(uid,x.row.to_uid,x.row.data);if(!enc){out.splice(j,1);continue}{const m0=x.row.data.m||{};enc.k=m0.t==='sig'?(m0.k==='offer'?'c':'a'):'m'}x.row.data=enc}catch(e){out.splice(j,1)}}}
 if(g!==GEN||DB.session!==uid)return;
 if(!out.length)return;
 let i=0;while(i<out.length){let sz=0;const ch=[];while(i<out.length&&(ch.length<25)&&(sz<700000||!ch.length)){sz+=JSON.stringify(out[i].row).length;ch.push(out[i++])}
  const r=await sbq('/rest/v1/docs?on_conflict=coll,id',{m:'POST',h:{Prefer:'resolution=merge-duplicates,return=minimal'},b:ch.map(x=>x.row)});
  if(g!==GEN||DB.session!==uid)return;
  if(!r.ok){if(r.s>=400&&r.s<500&&ch.length>1){/* retry one by one so one bad row cannot block the rest */for(const x of ch){const r2=await sbq('/rest/v1/docs?on_conflict=coll,id',{m:'POST',h:{Prefer:'resolution=merge-duplicates,return=minimal'},b:[x.row]});if(r2.ok){if(x.h===null)delete L[x.k];else L[x.k]=x.h}}continue}throw new Error('push')}
  ch.forEach(x=>{if(x.h===null)delete L[x.k];else L[x.k]=x.h})}
 sysSave()}
async function synPull(uid,g){const first=!SYS.cur[uid];SYN.quiet=first;let cur=SYS.cur[uid]||'1970-01-01T00:00:00Z',n=0,since=Date.parse(cur)-5000;let ch={};
 while(n++<30){const r=await sbq('/rest/v1/docs?select=coll,id,owner,to_uid,data,deleted,updated_at&updated_at=gt.'+encodeURIComponent(new Date(Math.max(0,since)).toISOString())+'&order=updated_at.asc&limit=200');
  if(!r.ok)throw new Error('pull');if(g!==GEN||DB.session!==uid)return;const rows=r.j||[];if(!rows.length)break;
  await e2Rows(uid,rows);if(g!==GEN||DB.session!==uid)return;synApply(uid,rows,ch);const mx=rows[rows.length-1].updated_at;if(Date.parse(mx)>Date.parse(cur))cur=mx;since=Date.parse(cur);if(rows.length<200)break}
 SYS.cur[uid]=cur;sysSave();SYN.quiet=false;synUI(ch)}
const SYP={profile:0,post:1,story:2,follow:3,like:4,comment:5,msg:6,priv:7,mir:8};
function synApply(uid,rows,ch){const m=U(uid);if(!m)return;const L=SYS.last[uid]=SYS.last[uid]||{};const adopt=[];
 rows.sort((a,b)=>(SYP[a.coll]??9)-(SYP[b.coll]??9)||Date.parse(a.updated_at)-Date.parse(b.updated_at));
 const q=SYN.quiet;
 for(const r of rows){const key=r.coll+'|'+r.id,own=r.owner===uid,d=r.data;
  if(own&&L[key]!==undefined&&r.coll!=='mir')continue;
  try{switch(r.coll){
  case 'profile':{if(own){if(!r.deleted&&d){const u=U(uid);if(u&&u.username!==d.un){/* keep local */}}adopt.push(key);break}
   if(r.deleted||!d||(d.ae&&isSynAe(d.ae)))break;let u=U(r.id);if(!u){u=userFromDoc(r.id,d);DB.users.push(u)}else Object.assign(u,{username:d.un,name:d.name,bio:d.bio,link:d.link,cat:d.cat,country:d.country,avatar:d.avatar,seed:d.seed||u.seed,joined:d.joined||u.joined,note:d.note||null,closeFriends:d.cf||[],ae:d.ae||u.ae,pk:d.pk||u.pk});
   if(u.s)u.s.pro=!!d.pro;ch.prof=1;break}
  case 'post':{if(own){if(!r.deleted&&d&&!Pst(r.id)){DB.posts.push(Object.assign({likes:[],comments:[]},d));ch.feed=1;adopt.push(key)}break}
   if(r.deleted||!d){if(Pst(r.id)){DB.posts=DB.posts.filter(p=>p.id!==r.id);const mm=me();mm.saved=mm.saved.filter(x=>x!==r.id);ch.feed=1;ch.del=r.id}break}
   const p=Pst(r.id);if(p)Object.assign(p,d,{likes:p.likes,comments:p.comments,reposts:p.reposts});else DB.posts.push(Object.assign({likes:[],comments:[]},d));ch.feed=1;break}
  case 'story':{if(own){if(!r.deleted&&d&&!DB.stories.some(s=>s.id===r.id)){DB.stories.push(Object.assign({likes:[]},d));adopt.push(key);ch.feed=1}break}
   if(r.deleted||!d){DB.stories=DB.stories.filter(s=>s.id!==r.id);ch.feed=1;break}
   if(d.ts&&Date.now()-d.ts>=864e5)break;const s=DB.stories.find(x=>x.id===r.id);if(s)Object.assign(s,d,{likes:s.likes});else DB.stories.push(Object.assign({likes:[]},d));ch.feed=1;break}
  case 'follow':{const a=U(r.owner),b=d&&U(d.to);if(own){if(!r.deleted&&d&&b){if(!m.following.includes(d.to))m.following.push(d.to);if(!b.followers.includes(uid))b.followers.push(uid);adopt.push(key);ch.prof=1}break}
   const tid=d?d.to:r.id.split('|')[1],bb=U(tid);if(!a||!bb)break;
   if(r.deleted||!d){a.following=a.following.filter(x=>x!==tid);bb.followers=bb.followers.filter(x=>x!==a.id);if(tid===uid)dropNotif(uid,n=>n.k===key)}
   else{if(!a.following.includes(tid))a.following.push(tid);if(!bb.followers.includes(a.id)){bb.followers.push(a.id);if(tid===uid&&!q)addNotif(uid,{type:'follow',from:a.id,k:key})}}
   ch.prof=1;ch.feed=1;break}
  case 'like':{if(r.id.slice(0,3)==='pr|'){if(!own&&d&&!r.deleted){const u=U(r.owner);if(u){u.lastSeen=d.ts||Date.now();ch.pres=1}}else if(!own){const u=U(r.owner);if(u){u.lastSeen=u.lastSeen||0}}break}
   if(r.id.slice(0,3)==='sv|'){if(d&&d.sv&&!r.deleted&&U(r.owner)){DB.sv=DB.sv||{};(DB.sv[d.sv]=DB.sv[d.sv]||{})[r.owner]=d.ts||Date.now();ch.sv=1}break}
   const pid=d?d.pid:r.id.split('|')[0],p=Pst(pid);if(!p)break;
   if(r.id.split('|')[2]==='r'){p.reposts=p.reposts||[];
    if(own){if(!r.deleted&&d&&!p.reposts.includes(uid)){p.reposts.push(uid);adopt.push(key);ch.prof=1;(ch.upd=ch.upd||new Set()).add(pid)}break}
    if(r.deleted||!d){p.reposts=p.reposts.filter(x=>x!==r.owner);dropNotif(uid,n=>n.k===key)}
    else if(!p.reposts.includes(r.owner)){p.reposts.push(r.owner);if(p.uid===uid&&!q)addNotif(uid,{type:'repost',from:r.owner,pid,k:key})}
    (ch.upd=ch.upd||new Set()).add(pid);ch.prof=1;ch.feed=1;break}
   if(own){if(!r.deleted&&!p.likes.includes(uid)){p.likes.push(uid);adopt.push(key);(ch.upd=ch.upd||new Set()).add(pid)}break}
   if(r.deleted||!d){p.likes=p.likes.filter(x=>x!==r.owner);dropNotif(uid,n=>n.k===key)}
   else if(!p.likes.includes(r.owner)){p.likes.push(r.owner);if(p.uid===uid&&!q)addNotif(uid,{type:'like',from:r.owner,pid,k:key})}
   (ch.upd=ch.upd||new Set()).add(pid);break}
  case 'comment':{const pid=d&&d.pid;let p=pid&&Pst(pid);if(!p){if(!r.deleted)break;p=DB.posts.find(x=>x.comments.some(c=>c.id===r.id));if(!p)break}
   if(r.deleted||!d){p.comments=p.comments.filter(c=>c.id!==r.id);(ch.cm=ch.cm||new Set()).add(p.id);break}
   if(own){if(!p.comments.some(c=>c.id===r.id)){p.comments.push({id:r.id,uid,text:d.text,ts:d.ts,likes:[]});adopt.push(key);(ch.cm=ch.cm||new Set()).add(p.id)}break}
   const c=p.comments.find(x=>x.id===r.id);if(c)c.text=d.text;else{p.comments.push({id:r.id,uid:r.owner,text:d.text,ts:d.ts,likes:[]});if(p.uid===uid&&!q)addNotif(uid,{type:'comment',from:r.owner,pid,text:d.text,k:key})}
   (ch.cm=ch.cm||new Set()).add(p.id);break}
  case 'mir':{if(!own||r.deleted||!d||!d.m||!d.w)break;if(ROLE(uid)==='l')break;const x0=d.m;
   if(x0.cp===2){const k=lkCfg(),l=x0.lk||{};if(!k.pin&&l.pin){k.pin=l.pin;k.pl=l.pl;k.mode=l.mode&&l.mode!=='off'?l.mode:'exit'}if(!k.hpw&&l.hpw)k.hpw=l.hpw;adopt.push(key);break}
   if(x0.cp===1){const w=d.w;if(!w||isG(w)||!U(w)){break}const kk=uid+'|'+w;let c=DB.dms[kk];const fresh=!c;if(!c)c=DB.dms[kk]={id:rid(),with:w,tab:'primary',msgs:[],theme:'',muted:false,vanish:false,ph:true};if(fresh||(c.ph&&!c.msgs.length)){const z=x0.cs||{};c.lock=!!z.lock;c.hid=!!z.hid;c.arch=!!z.arch;c.pin=!!z.pin;c.muted=!!z.muted;if(z.nick)c.nick=z.nick}adopt.push(key);(ch.chat=ch.chat||new Set()).add(w);break}
   if((x0.ts||0)<((DB.cut&&DB.cut[uid])||0))break;const w=d.w;
   if(isG(w)){const G=GRP();if(!G[w]){if(!d.g)break;G[w]={id:w,name:d.g.n,mem:d.g.mem,owner:d.g.own,ts:d.g.ts||0,left:[]}}if(G[w].gone||!G[w].mem.includes(uid))break}else if(!U(w))break;
   {const k=uid+'|'+w;let c=DB.dms[k];if(!c)c=DB.dms[k]={id:rid(),with:w,tab:'primary',msgs:[],theme:'',muted:false,vanish:false};const ex=c.msgs.find(y=>y.id===x0.id);if(!ex){c.msgs.push(Object.assign({react:{}},x0,{read:true,nosrv:true}));c.msgs.sort((a2,b2)=>a2.ts-b2.ts)}else{if(x0.del&&!ex.del){ex.del=true;delete ex.text;delete ex.src}if(x0.react)ex.react=Object.assign({},ex.react||{},x0.react);if(x0.star!==undefined&&ex.star===undefined)ex.star=x0.star}}
   adopt.push(key);(ch.chat=ch.chat||new Set()).add(w);break}
  case 'msg':{if(r.deleted||!d||!d.m)break;if(ROLE(uid)==='l')break;if(d.m.t!=='sig'&&d.m.ts&&d.m.ts<((DB.cut&&DB.cut[uid])||0))break;const o=own?r.to_uid:r.owner;if(d.m.t==='sig'){if(!own){if(d.m.k==='ack')ackIn(uid,o,d.m,ch);else if(d.m.k==='del')delIn(uid,o,d.m,ch);else callSig(uid,o,d.m)}break}if(d.m.g&&d.m.g.id){const gm=d.m.g,gid=gm.id,base=r.id.split('~')[0],G=GRP(),old=G[gid];
    if(!old||(gm.ts||0)>=(old.ts||0))G[gid]=Object.assign({},old||{},{id:gid,name:gm.n,mem:gm.mem.filter(z=>!((old&&old.left)||[]).includes(z)),owner:gm.own,ts:gm.ts||0,left:(old&&old.left)||[]});
    const g=G[gid];if(d.m.left&&!g.left.includes(d.m.left)){g.left.push(d.m.left);g.mem=g.mem.filter(z=>z!==d.m.left)}
    if(!g.mem.includes(uid)||g.gone)break;
    if(!own&&!q)grpFetch(g.mem);
    const k2=uid+'|'+gid;let c2=DB.dms[k2];if(!c2)c2=DB.dms[k2]={id:rid(),with:gid,tab:'primary',msgs:[],theme:'',muted:false,vanish:false};
    const x2=c2.msgs.find(y=>y.id===base);
    if(x2){if(!own&&d.m.del&&!x2.del){x2.del=true;delete x2.text;delete x2.src}}
    else{const nm=Object.assign({react:{}},d.m,{id:base,from:own?uid:r.owner,read:own?true:false});delete nm.g;c2.msgs.push(nm);c2.msgs.sort((a,b)=>a.ts-b.ts);
     if(!own&&!q&&chatOpen!==gid&&!m.blocked.includes(r.owner)&&!c2.muted&&nm.t!=='sys'){toast('New message in '+g.name)}}
    if(own)adopt.push(key);else{ACKQ.push({peer:r.owner,id:r.id,w:'dlv'})}
    (ch.chat=ch.chat||new Set()).add(gid);break}
   if(!U(o))break;const k=uid+'|'+o;let c=DB.dms[k];
   if(!c)c=DB.dms[k]={id:rid(),with:o,tab:(own||m.following.includes(o))?'primary':'requests',msgs:[],theme:'',muted:false,vanish:false};
   const x=c.msgs.find(y=>y.id===r.id);
   if(x){if(!own&&!d.m.undec){Object.assign(x,{del:d.m.del,text:d.m.text});if(d.m.del)delete x.src}}
   else{const nm=Object.assign({react:{}},d.m,{from:own?uid:r.owner,read:own?true:false});c.msgs.push(nm);c.msgs.sort((a,b)=>a.ts-b.ts);if(!own&&c.arch&&!c.muted)c.arch=false;if(!own&&!(U(o)||{}).bot){ACKQ.push({peer:o,id:nm.id,w:'dlv'});if(chatOpen===o&&m.s.readReceipts)ACKQ.push({peer:o,id:nm.id,w:'read'})}if(own)adopt.push(key);else if(!q&&chatOpen!==o&&!m.blocked.includes(o)&&!c.muted){const f=U(o);toast(c.lock?'New message':'New message from '+(f.username||'someone'))}}
   (ch.chat=ch.chat||new Set()).add(o);break}
  case 'priv':{if(!own||r.deleted||!d)break;['saved','hidden','muted','blocked','restricted','favorites','closeFriends','hiddenWords'].forEach(k=>{if(Array.isArray(d[k]))m[k]=d[k]});if(d.s)m.s=Object.assign(m.s,d.s,{time:m.s.time,_rem:m.s._rem});adopt.push(key);ch.set=1;break}
  }}catch(e){}}
 if(adopt.length){const cur=synDocs(m);adopt.forEach(k=>{const d=cur.get(k);if(d)L[k]=light(d.data)})}
 sysSave();save()}
function synUI(ch){if(!ch||!me())return;
 if(ch.del)PG.forEach(p=>{if(p.pid===ch.del)popPage()});
 if(ch.feed&&RENDERED.home)renderHome(false,true);
 if(ch.upd)ch.upd.forEach(id=>updPost(id));
 if(ch.cm)ch.cm.forEach(id=>{updCList(id)});
 if(ch.prof){if(RENDERED.profile)renderProfile();PG.forEach(p=>p.prof&&p.refresh())}
 if(ch.feed&&RENDERED.reels&&!ch.upd)renderReels();
 if(ch.chat){ch.chat.forEach(o=>{if(chatOpen===o){const c=conv(o);if(c)c.msgs.forEach(x=>{if(x.from!==me().id)x.read=true});chatUpd(o)}});inboxUpd();updBadges()}
 if(ch.set){applyPrefs()}}

/* ================= BOOT ================= */
function seedHL(){if(DB.hlSeeded)return;DB.users.filter(u=>u.bot).slice(0,4).forEach((u,i)=>{const its=DB.stories.filter(s=>s.uid===u.id).slice(0,2);if(its.length)u.highlights.push({id:rid(),title:['Travel','Moments','Food','Pup'][i],cover:{art:its[0].art??0},items:its.map(s=>Object.assign({},s,{id:rid(),ts:null,aud:'all'}))})});DB.hlSeeded=true}
function maintain(){const now=Date.now();DB.deleted=DB.deleted.filter(d=>now-d.ts<30*864e5);DB.users.forEach(u=>{if(u.bot&&u.note&&!noteTxt(u.note))u.note.ts=now});
 Object.keys(DB.seen).forEach(k=>{DB.seen[k]=DB.seen[k].slice(-500)});
 DB.stories=DB.stories.filter(s=>{if(!s.ts||now-s.ts<864e5)return true;const u=U(s.uid);return !u||u.bot||u.s.archive})}
addEventListener('pagehide',flush);addEventListener('beforeunload',flush);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&DB)flush();syncAudio()});
{const mq=matchMedia('(prefers-color-scheme: dark)');const onMq=()=>{if(DB&&DB.theme==='system')applyTheme()};if(mq.addEventListener)mq.addEventListener('change',onMq);else if(mq.addListener)mq.addListener(onMq)}
addEventListener('DOMContentLoaded',()=>{
 DB=load();DB.tok=DB.tok||{};try{const u0=DB.session&&DB.users.find(x=>x.id===DB.session);if(u0&&u0.s&&u0.s.lang)localStorage.setItem('muhu.lang',u0.s.lang)}catch(e){}purgeDemo();maintain();RMUTE=!!DB.rmute;persist();applyTheme();
 const sp=$('#splash');let left=false,t2=0;
 const leave=()=>{if(left)return;left=true;clearTimeout(t1);if(window.__splOut)window.__splOut(()=>sp.remove());else{sp.classList.add('out');t2=setTimeout(()=>sp.remove(),700)}
  purgeLegacy().then(()=>{if(DB.session&&me()){enterApp();if(QRP){QRP=null;toast('Log out first to link this QR code')}if(LNKP){const lp=LNKP;LNKP=null;setTimeout(()=>lnkApprove(lp),1500)}}else{DB.session=null;LNKP=null;if(!QRP&&gateNeeded())showGate();else showAuth('login');if(QRP){const p=QRP;QRP=null;qrLogin(p)}}})};
 const t1=setTimeout(leave,3400);sp.addEventListener('click',leave)});

/* ===== v45: first-launch permissions + disclaimer gate ===== */
const GT={en:{w:'Welcome to Muhu',ws:'Muhu works best with a few permissions. Each is used only when you use that feature, and you can change it any time in your phone settings.',p:[['camera','Camera','Take photos and videos, scan QR codes'],['mic','Microphone','Voice messages, video and audio calls'],['bell','Notifications','Tell you about messages and calls']],allow:'Allow access',skip:'Not now',dt:'Before you start',ds:'Please read this short note. It is written in plain words.',
 S:[['Early version','Muhu is a demo. It may have bugs, change, or stop working. It is provided "as is" with no guarantee, so please keep your own copy of anything important.'],['Your content is yours to answer for','You are responsible for what you post and send. Only share things you have the right to share. Please do not post anything illegal, hateful, threatening, harassing or sexual involving minors, and do not impersonate anyone or share other people\'s private details. Content that breaks these rules can be removed and accounts can be limited.'],['Age','You must be at least 13, or the minimum age in your country. If you are under 18, please use Muhu with a parent or guardian\'s permission.'],['Privacy','We keep the details you give us (email, username, profile, posts) with trusted service providers that host the app and send emails. Private chats are end-to-end encrypted, so we cannot read them. If you lose all your devices and your password, old messages may not be recoverable. Camera, microphone and notifications are used only for the features you start.'],['Staying safe','You can block, mute and report people and posts at any time. Be careful about meeting people you only know online. Muhu is not an emergency service. In an emergency, call your local emergency number.'],['The legal part','Please use Muhu only in ways that are legal where you live. If the law requires it, information may be shared with the authorities. To the fullest extent the law allows, the creator of Muhu is not responsible for what users post or for losses from using the app. Using Muhu means you accept these terms. Your local laws still apply.']],chk:'I have read this and I agree',go:'Continue'},
bn:{w:'Muhu-তে স্বাগতম',ws:'কয়েকটি অনুমতি দিলে Muhu ভালো চলে। যে ফিচার ব্যবহার করবেন শুধু তখনই অনুমতি কাজে লাগবে, আর ফোনের সেটিংস থেকে যেকোনো সময় বদলাতে পারবেন।',p:[['camera','ক্যামেরা','ছবি, ভিডিও তোলা ও QR স্ক্যান করা'],['mic','মাইক্রোফোন','ভয়েস মেসেজ, ভিডিও ও অডিও কল'],['bell','নোটিফিকেশন','মেসেজ ও কলের খবর দিতে']],allow:'অনুমতি দিন',skip:'এখন নয়',dt:'শুরু করার আগে',ds:'একটু সহজ ভাষার নোটটি পড়ে নিন।',
 S:[['প্রাথমিক সংস্করণ','Muhu একটি ডেমো অ্যাপ। এতে ভুল থাকতে পারে, বদলাতে পারে বা বন্ধও হয়ে যেতে পারে। অ্যাপটি "যেমন আছে তেমন" দেওয়া হয়, কোনো গ্যারান্টি নেই। তাই জরুরি কিছুর কপি নিজের কাছেও রাখুন।'],['আপনার কনটেন্টের দায় আপনার','যা পোস্ট বা সেন্ড করবেন তার দায়িত্ব আপনার। শুধু সেটাই শেয়ার করুন যা শেয়ার করার অধিকার আপনার আছে। বেআইনি, ঘৃণামূলক, হুমকি, হয়রানি বা নাবালকদের নিয়ে যৌন কনটেন্ট পোস্ট করবেন না। অন্যের পরিচয় নিয়ে চলবেন না, অন্যের ব্যক্তিগত তথ্য দেবেন না। নিয়ম ভাঙলে কনটেন্ট সরানো ও অ্যাকাউন্ট সীমিত করা হতে পারে।'],['বয়স','কমপক্ষে ১৩ বছর বা আপনার দেশের নির্ধারিত ন্যূনতম বয়স হতে হবে। ১৮-র নিচে হলে বাবা-মা বা অভিভাবকের অনুমতি নিয়ে ব্যবহার করুন।'],['গোপনীয়তা','আপনার দেওয়া তথ্য (ইমেইল, ইউজারনেম, প্রোফাইল, পোস্ট) অ্যাপ চালানো ও ইমেইল পাঠানোর বিশ্বস্ত সার্ভিসে থাকে। ব্যক্তিগত চ্যাট এন্ড-টু-এন্ড এনক্রিপ্টেড, আমরা পড়তে পারি না। সব ডিভাইস ও পাসওয়ার্ড হারালে পুরোনো মেসেজ ফেরত নাও পাওয়া যেতে পারে। ক্যামেরা, মাইক্রোফোন ও নোটিফিকেশন শুধু আপনার শুরু করা ফিচারে ব্যবহার হয়।'],['নিরাপদ থাকুন','যেকোনো সময় কাউকে ব্লক, মিউট বা রিপোর্ট করতে পারবেন। শুধু অনলাইনে চেনা মানুষের সঙ্গে দেখা করতে সাবধান থাকুন। Muhu জরুরি সেবা নয়, বিপদে নিজের এলাকার জরুরি নম্বরে ফোন করুন।'],['আইনি অংশ','আপনি যেখানে থাকেন সেখানকার আইন মেনেই Muhu ব্যবহার করুন। আইন চাইলে তথ্য কর্তৃপক্ষকে দেওয়া হতে পারে। আইনে যতটা অনুমতি আছে, ব্যবহারকারীদের পোস্ট বা অ্যাপ ব্যবহারে হওয়া ক্ষতির দায় Muhu-র নির্মাতার নয়। Muhu ব্যবহার করা মানে এই শর্তে রাজি। আপনার দেশের আইন সবসময় প্রযোজ্য।']],chk:'আমি পড়েছি এবং রাজি',go:'এগিয়ে যান'}};
function gateNeeded(){try{if(navigator.webdriver&&!/gate=1/.test(location.search))return false;return localStorage.getItem('muhu.terms')!=='1'}catch(e){return false}}
function showGate(){closeAll();const a=$('#auth');a.classList.remove('hide');$('#shell').classList.add('hide');let L='en';try{const l=localStorage.getItem('muhu.lang');if(l==='bn')L='bn'}catch(e){}
 const step1=()=>{const T=GT[L];a.innerHTML=`<div class="logo">Muhu</div><div style="width:100%;max-width:380px"><div style="font-weight:800;font-size:20px;text-align:center">${T.w}</div><div class="sub" style="margin:8px 0 16px">${T.ws}</div>${T.p.map(x=>`<div class="sr" style="padding:10px 0;cursor:default">${ic(x[0]==='mic'?'mic':x[0]==='bell'?'bell':'cam',0,26)}<div class="gr" style="margin-left:12px">${x[1]}<small>${x[2]}</small></div></div>`).join('')}<button class="btn" id="gal" style="width:100%;margin-top:18px">${T.allow}</button><button class="btn sec" id="gsk" style="width:100%;margin-top:8px">${T.skip}</button><div style="text-align:center;margin-top:14px"><a id="glg" style="color:var(--mut);font-weight:600;font-size:13px">${L==='bn'?'English':'বাংলা'}</a></div></div>`;
  $('#glg').onclick=()=>{L=L==='bn'?'en':'bn';try{localStorage.setItem('muhu.lang',L)}catch(e){}step1()};$('#gsk').onclick=step2;
  $('#gal').onclick=async()=>{$('#gal').disabled=true;try{if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){let s=null;try{s=await navigator.mediaDevices.getUserMedia({video:true,audio:true})}catch(e){try{s=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e2){}}if(s)s.getTracks().forEach(t=>t.stop())}}catch(e){}try{if('Notification' in window&&Notification.permission==='default')await Notification.requestPermission()}catch(e){}step2()}};
 const step2=()=>{const T=GT[L];a.innerHTML=`<div style="width:100%;max-width:380px;display:flex;flex-direction:column;max-height:100%"><div style="font-weight:800;font-size:20px;text-align:center">${T.dt}</div><div class="sub" style="margin:6px 0 10px">${T.ds}</div><div id="gbox" style="overflow:auto;flex:1;min-height:0;max-height:52vh;border:1px solid var(--line,rgba(128,128,128,.3));border-radius:12px;padding:12px 14px;font-size:13.5px;line-height:1.5">${T.S.map((x,i)=>`<div style="font-weight:700;margin-top:${i?12:0}px">${i+1}. ${x[0]}</div><div style="color:var(--mut)">${x[1]}</div>`).join('')}</div><label style="display:flex;gap:10px;align-items:center;margin:14px 2px 10px;font-weight:600;font-size:14px"><input type="checkbox" id="gck" style="width:22px;height:22px;flex:none;margin:0"> <span>${T.chk}</span></label><button class="btn" id="ggo" style="width:100%" disabled>${T.go}</button></div>`;
  const ck=$('#gck'),go=$('#ggo');ck.onchange=()=>{go.disabled=!ck.checked};go.onclick=()=>{if(!ck.checked)return;try{localStorage.setItem('muhu.terms','1');localStorage.setItem('muhu.terms.at',String(Date.now()))}catch(e){}showAuth('login')}};
 step1()}

/* ===== v6: OTP-only accounts ===== */
function dropUsers(ids){const S=new Set(ids);DB.users=DB.users.filter(u=>!S.has(u.id));DB.posts=DB.posts.filter(p=>!S.has(p.uid));DB.posts.forEach(p=>{p.likes=p.likes.filter(x=>!S.has(x));p.reposts=(p.reposts||[]).filter(x=>!S.has(x));p.comments=p.comments.filter(c=>!S.has(c.uid))});
 DB.stories=DB.stories.filter(x=>!S.has(x.uid));DB.users.forEach(u=>{u.followers=u.followers.filter(x=>!S.has(x));u.following=u.following.filter(x=>!S.has(x))});
 Object.keys(DB.dms).forEach(k=>{const c=DB.dms[k];if(S.has(k.split('|')[0])||S.has(c.with))delete DB.dms[k]});
 ids.forEach(id=>{delete DB.notifs[id];delete DB.tok[id];if(DB.e2)delete DB.e2[id];delete SYS.last[id];delete SYS.cur[id];});
 if(S.has(DB.session))DB.session=null;save();try{sysSave()}catch(e){}}
async function purgeLegacy(){return;try{const bad=DB.users.filter(u=>!u.bot&&(u.pass||(u.ae&&isSynAe(u.ae))||(DB.tok[u.id]&&isSynAe(u.ae))));if(!bad.length)return;
  const mine=bad.filter(u=>u.pass||DB.tok[u.id]);
  if(mine.length){const ok=await confirmM('Remove old accounts?','Muhu now allows only email-verified (OTP) accounts. These accounts were made without verification and will be removed from this phone: '+mine.map(u=>u.username).join(', ')+'.','Remove',true);if(!ok)return}
  dropUsers(bad.map(u=>u.id));toast('Old accounts removed')}catch(e){}}

/* ===== v6: end-to-end encryption (ECDH P-256 + AES-GCM) ===== */
const E2={sh:{},p:{},tmp:{},asking:0};
const b64=b=>{let s='';new Uint8Array(b).forEach(c=>s+=String.fromCharCode(c));return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const ECA={name:'ECDH',namedCurve:'P-256'};
async function e2Kdf(pass,salt){const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function e2Wrap(priv,pass){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const k=await e2Kdf(pass,salt);return{s:b64(salt),iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(priv))))}}
async function e2Unwrap(w,pass){const k=await e2Kdf(pass,unb64(w.s));return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(w.iv)},k,unb64(w.ct))))}
async function e2Gen(uid,pass){const kp=await crypto.subtle.generateKey(ECA,true,['deriveBits']);const pub=await crypto.subtle.exportKey('jwk',kp.publicKey),priv=await crypto.subtle.exportKey('jwk',kp.privateKey);DB.e2=DB.e2||{};DB.e2[uid]={pub,priv,wrap:await e2Wrap(priv,pass)};save();synSoon(300)}
function e2Login(uid,pass){if(!window.crypto||!crypto.subtle)return Promise.resolve();DB.e2=DB.e2||{};
 return E2.p[uid]=(async()=>{const k=DB.e2[uid];if(k&&k.priv){if(!k.wrap){k.wrap=await e2Wrap(k.priv,pass);save();synSoon(300)}return}
  try{const r=await sbRaw('/rest/v1/docs?select=data&coll=eq.priv&id=eq.'+uid,{h:{Authorization:'Bearer '+DB.tok[uid].a}});const w=r.j&&r.j[0]&&r.j[0].data&&r.j[0].data.e2;
   if(w&&w.wrap){try{const priv=await e2Unwrap(w.wrap,pass);DB.e2[uid]={pub:w.pub,priv,wrap:w.wrap};save();return}catch(e){}}}catch(e){}
  await e2Gen(uid,pass)})()}
async function e2Ensure(uid){if(!window.crypto||!crypto.subtle||E2.asking)return;const k=DB.e2&&DB.e2[uid];if(k&&k.priv&&k.wrap)return;const m=U(uid);if(!m)return;E2.asking=1;
 try{for(let i=0;i<3;i++){const r=await ask('Turn on end-to-end encryption',[{ph:'Your password',type:'password'}],'Turn on','Enter your password once so your chats are protected on every device.');if(!r||DB.session!==uid)return;
   try{await sbLogin(m.ae,r[0])}catch(e){if(e.message==='bad'){toast('Incorrect password');continue}return}await e2Login(uid,r[0]);toast('Chats are now end-to-end encrypted');return}}finally{E2.asking=0}}
const pkOf=o=>(U(o)&&U(o).pk)||E2.tmp[o]||null;
async function e2Peer(o){if(pkOf(o))return pkOf(o);try{const r=await sbq('/rest/v1/docs?select=data&coll=eq.profile&id=eq.'+encodeURIComponent(o));const d=r.j&&r.j[0]&&r.j[0].data;if(d&&d.pk){if(U(o))U(o).pk=d.pk;else E2.tmp[o]=d.pk}}catch(e){}return pkOf(o)}
async function e2Key(uid,o){const mine=DB.e2&&DB.e2[uid],pk=pkOf(o);if(!mine||!pk)return null;const id=uid+'|'+o+'|'+mine.pub.x+pk.x+pk.y;if(E2.sh[id])return E2.sh[id];
 const priv=await crypto.subtle.importKey('jwk',mine.priv,ECA,false,['deriveBits']),pub=await crypto.subtle.importKey('jwk',pk,ECA,false,[]);
 const bits=await crypto.subtle.deriveBits({name:'ECDH',public:pub},priv,256);const hk=await crypto.subtle.importKey('raw',bits,'HKDF',false,['deriveKey']);
 return E2.sh[id]=await crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:new Uint8Array(32),info:new TextEncoder().encode('gramly-e2e-v1')},hk,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function e2Enc(uid,o,obj){const k=await e2Key(uid,o);if(!k)return null;const iv=crypto.getRandomValues(new Uint8Array(12));return{e:1,iv:b64(iv),ct:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(obj))))}}
async function e2Dec(uid,o,d){const k=await e2Key(uid,o);if(!k)throw new Error('nokey');return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(d.iv)},k,unb64(d.ct))))}
async function e2Rows(uid,rows){for(const r of rows){if((r.coll!=='msg'&&r.coll!=='mir')||r.deleted||!r.data||!r.data.e)continue;const peer=r.coll==='mir'||r.owner===uid?(r.coll==='mir'?uid:r.to_uid):r.owner;let m=null;if(r.coll==='mir'&&!pkOf(uid)&&DB.e2&&DB.e2[uid])E2.tmp[uid]=DB.e2[uid].pub;
  try{if(!pkOf(peer)){const pr=rows.find(z=>z.coll==='profile'&&z.id===peer&&z.data&&z.data.pk);if(pr)E2.tmp[peer]=pr.data.pk;else await e2Peer(peer)}
   m=await e2Dec(uid,peer,r.data)}catch(e){try{if(U(peer))U(peer).pk=null;delete E2.tmp[peer];await e2Peer(peer);m=await e2Dec(uid,peer,r.data)}catch(e2){}}
  r.data=m||(r.coll==='mir'?null:{m:{id:r.id,ts:Date.parse(r.updated_at)||Date.now(),t:'text',text:'🔒 This message could not be decrypted',undec:1}})}}

/* ===== v6: voice & video calls (WebRTC, signalling through encrypted msg docs) ===== */
const CL={s:null,seen:{}};
const ICE=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'},{urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}];
const iceDone=pc=>new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const f=()=>{if(pc.iceGatheringState==='complete'){pc.removeEventListener('icegatheringstatechange',f);r()}};pc.addEventListener('icegatheringstatechange',f);setTimeout(r,3500)});
async function sigSend(o,obj){const uid=DB.session;await E2.p[uid];await e2Peer(o);const enc=await e2Enc(uid,o,{m:Object.assign({t:'sig',ts:Date.now()},obj)});if(!enc)throw new Error('nokey');
 const r=await sbq('/rest/v1/docs?on_conflict=coll,id',{m:'POST',h:{Prefer:'resolution=merge-duplicates,return=minimal'},b:[{coll:'msg',id:'sg'+rid()+rid(),to_uid:o,data:enc,deleted:false}]});if(!r.ok)throw new Error('send')}
function callUI(){const c=CL.s;if(!c)return;let el=$('#cl');const u=U(c.peer);
 if(!el){el=document.createElement('div');el.id='cl';el.className='callv';$('#layer').append(el)}
 const st=c.st,vid=c.video;
 const status=st==='ring'?'Incoming '+(vid?'video':'voice')+' call…':st==='dial'?'Calling…':st==='conn'?'<span id="clt">'+fmtT((Date.now()-c.t0)/1e3)+'</span>':st==='wait'?'Connecting…':'Call ended';
 el.innerHTML=`<video id="clR" autoplay playsinline class="${vid&&st==='conn'?'on':''}"></video>${vid?`<video id="clL" autoplay playsinline muted class="${c.cam===false?'off':''} ${c.fm==='environment'?'bk':''}"></video>`:''}<div class="clh">${st==='conn'&&vid?'':av(u,110)}<h2>${esc(u.name||u.username)}</h2><p>${status}</p></div><div class="clb">${st==='ring'?callBtn('cldec','phone','Decline','r')+callBtn('clacc',vid?'video':'phone','Accept','g'):callBtn('clmute',c.mute?'micoff':'mic','Mute',c.mute?'on':'')+(vid?callBtn('clcam','video','Camera',c.cam===false?'on':'')+callBtn('clflip','rot','Flip'):'')+callBtn('clns','live','Noise cancel',c.ns!==false?'on':'')+callBtn('clend','phone','End','r')}</div>`;
 const R=$('#clR',el);if(R&&c.rs)R.srcObject=c.rs;const L=$('#clL',el);if(L&&c.ls)L.srcObject=c.ls}
function callTick(){const e=$('#clt');if(e&&CL.s&&CL.s.t0)e.textContent=fmtT((Date.now()-CL.s.t0)/1e3)}
setInterval(callTick,500);
let RING=null;
function ringOn(){try{navigator.vibrate&&navigator.vibrate([500,300,500,300,500])}catch(e){}try{const A=window.AudioContext||window.webkitAudioContext,x=new A();const b=()=>{if(!CL.s||CL.s.st!=='ring'){x.close();return}const o=x.createOscillator(),g=x.createGain();o.frequency.value=480;g.gain.value=.08;o.connect(g);g.connect(x.destination);o.start();o.stop(x.currentTime+.5);RING=setTimeout(b,1800)};b()}catch(e){}}
function mkPC(c){const pc=c.pc=new RTCPeerConnection({iceServers:ICE});c.rs=new MediaStream();
 pc.ontrack=e=>{e.streams[0]?e.streams[0].getTracks().forEach(t=>c.rs.addTrack(t)):c.rs.addTrack(e.track);const R=$('#clR');if(R){R.srcObject=c.rs;R.play&&R.play().catch(()=>{})}};
 pc.onconnectionstatechange=()=>{if(CL.s!==c)return;const s=pc.connectionState;if(s==='connected'&&c.st!=='conn'){c.st='conn';c.t0=Date.now();callUI()}else if(s==='failed'){toast("Call couldn't connect. The network may block calls.");endCall(true,'failed')}};return pc}
async function getMedia(video){try{return await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:video?{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:24}}:false})}catch(e){toast(video?'Allow camera and microphone access for video calls':'Allow microphone access for calls');return null}}
async function startCall(o,video){const u=U(o);if(CL.s)return toast('You are already in a call');if(!u||u.bot)return toast("Calls aren't available with demo accounts");if(!synOK())return toast('You need an internet connection to call');
 if(!window.RTCPeerConnection||!navigator.mediaDevices)return toast("Calls aren't supported in this browser");
 if(!await e2Peer(o))return toast(u.name+' needs to open the updated Muhu first');
 const ls=await getMedia(video);if(!ls)return;const c=CL.s={cid:rid(),peer:o,video,dir:'out',st:'dial',ls,mute:false};
 try{const pc=mkPC(c);ls.getTracks().forEach(t=>pc.addTrack(t,ls));await pc.setLocalDescription(await pc.createOffer());callUI();await iceDone(pc);if(CL.s!==c)return;
  await sigSend(o,{k:'offer',cid:c.cid,video,sdp:pc.localDescription.sdp});c.to=setTimeout(()=>{if(CL.s===c&&c.st==='dial'){toast('No answer');endCall(true,'missed')}},45000)}catch(e){if(CL.s===c){toast("Couldn't start the call");endCall(false,'failed')}}}
async function acceptCall(){const c=CL.s;if(!c||c.st!=='ring')return;clearTimeout(RING);const ls=await getMedia(c.video);if(!ls)return declineCall();c.ls=ls;c.st='wait';callUI();
 try{const pc=mkPC(c);ls.getTracks().forEach(t=>pc.addTrack(t,ls));await pc.setRemoteDescription({type:'offer',sdp:c.sdp});await pc.setLocalDescription(await pc.createAnswer());await iceDone(pc);if(CL.s!==c)return;await sigSend(c.peer,{k:'answer',cid:c.cid,sdp:pc.localDescription.sdp});
  c.to=setTimeout(()=>{if(CL.s===c&&c.st!=='conn'){toast("Call couldn't connect");endCall(true,'failed')}},30000)}catch(e){if(CL.s===c){toast("Couldn't join the call");endCall(true,'failed')}}}
function declineCall(){const c=CL.s;if(!c)return;sigSend(c.peer,{k:'end',cid:c.cid,why:'declined'}).catch(()=>{});endCall(false,'declined')}
function endCall(send,why){const c=CL.s;if(!c)return;CL.s=null;clearTimeout(RING);clearTimeout(c.to);
 if(send)sigSend(c.peer,{k:'end',cid:c.cid,why:why||'ended'}).catch(()=>{});
 try{c.pc&&c.pc.close()}catch(e){}[c.ls,c.rs].forEach(s=>s&&s.getTracks().forEach(t=>t.stop()));const el=$('#cl');if(el)el.remove();
 if(c.dir==='out'&&U(c.peer)){const dur=c.t0?Math.round((Date.now()-c.t0)/1e3):0;const res=dur?'ended':(why==='declined'?'declined':'missed');try{sendMsg(c.peer,{t:'call',video:c.video,dur,res})}catch(e){}}}
function callSig(uid,o,m){if(m.ts&&Date.now()-m.ts>60000)return;const key=m.cid+m.k;if(CL.seen[key])return;CL.seen[key]=1;const c=CL.s;
 if(m.k==='offer'){if(c){sigSend(o,{k:'end',cid:m.cid,why:'busy'}).catch(()=>{});return}if(!U(o)||me().blocked.includes(o))return;CL.s={cid:m.cid,peer:o,video:!!m.video,dir:'in',st:'ring',sdp:m.sdp};callUI();ringOn();CL.s.to=setTimeout(()=>{if(CL.s&&CL.s.cid===m.cid&&CL.s.st==='ring')endCall(false,'missed')},45000)}
 else if(m.k==='answer'){if(c&&c.cid===m.cid&&c.dir==='out'&&c.pc&&c.st==='dial'){c.st='wait';clearTimeout(c.to);callUI();c.pc.setRemoteDescription({type:'answer',sdp:m.sdp}).catch(()=>endCall(true,'failed'));c.to=setTimeout(()=>{if(CL.s===c&&c.st!=='conn'){toast("Call couldn't connect");endCall(true,'failed')}},30000)}}
 else if(m.k==='end'){if(c&&c.cid===m.cid){if(m.why==='busy')toast('User is busy');else if(m.why==='declined'&&c.dir==='out')toast('Call declined');endCall(false,m.why==='declined'?'declined':c.st==='conn'?'ended':'missed')}}}
ACT.vcall=el=>startCall(el.dataset.u,!!el.dataset.v);
ACT.clacc=()=>acceptCall();ACT.cldec=()=>declineCall();ACT.clend=()=>endCall(true,'ended');
ACT.clmute=()=>{const c=CL.s;if(!c||!c.ls)return;c.mute=!c.mute;c.ls.getAudioTracks().forEach(t=>t.enabled=!c.mute);callUI()};
ACT.clcam=()=>{const c=CL.s;if(!c||!c.ls)return;c.cam=c.cam===false;c.ls.getVideoTracks().forEach(t=>t.enabled=c.cam!==false);callUI()};

/* ===== v6: Android back button (History API) ===== */
const BK={h:0,skip:0};
const bkTop=()=>[...$('#layer').children].filter(e=>!e.classList.contains('out')&&!e._c).pop();
function bkDepth(){if(!DB||!DB.session||!me())return 0;let n=PG.length+$$('#layer > .sw:not(.out)').length+$$('#layer > .md').length+(ST?1:0)+(SCR?1:0)+(CL.s?1:0);return n+(TAB!=='home'?1:0)}
function bkSync(){if(BK.skip)return;const D=bkDepth();if(D>BK.h){while(BK.h<D)history.pushState({g:1,d:++BK.h},'')}else if(D<BK.h){const n=BK.h-D;BK.h=D;BK.skip++;history.go(-n)}}
addEventListener('popstate',()=>{if(BK.skip){BK.skip--;return}if(BK.h>0)BK.h--;
 if(CL.s){bkSync();return}
 if(ST){ST.close();return}if(SCR){SCR.close();return}
 const t=bkTop();
 if(t&&t.classList.contains('md')){t.click();return}
 if(t&&t.classList.contains('sw')&&t._o){t._o.close();return}
 if(PG.length){ACT.back();return}
 if(TAB!=='home')go('home')});
setInterval(bkSync,120);

/* ===== v7: vanish messages, ticks, acks ===== */
const ACKQ=[];
const vmOf=c=>c?(c.vm!==undefined?c.vm:(c.vanish?'seen':0)):0;
const vLabel=vm=>vm==='seen'?"Once they're seen":({86400000:'24 hours',604800000:'7 days',2592000000:'30 days',7776000000:'90 days'})[vm]||'Off';
const VOPTS=[['0','Off'],['seen',"Once they're seen"],['86400000','24 hours'],['604800000','7 days'],['2592000000','30 days'],['7776000000','90 days']];
const wallCSS=c=>c&&c.wall?`;background:url(${c.wall}) center/cover`:'';
function vsheet(o){const c=conv(o,true);sheet(()=>`<div class="sh-t">Vanish messages</div><div class="sec-s" style="padding:0 16px 8px">Pick when new messages in this chat disappear.</div>${VOPTS.map(([k,l])=>`<button class="li" data-a="vset" data-u="${o}" data-k="${k}"><div class="gr"><b>${l}</b></div><span class="rad ${String(vmOf(c))===k?'on':''}"></span></button>`).join('')}`)}
ACT.vsheet=el=>vsheet((el&&el.dataset&&el.dataset.u)||chatOpen);
ACT.vset=el=>{const o=el.dataset.u,c=conv(o,true),k=el.dataset.k;c.vm=k==='0'?0:k==='seen'?'seen':+k;c.vanish=!!c.vm;save();closeSheets();if(chatOpen===o){const h=$('#chh');if(h)h.innerHTML=chatHead(o)}refreshTop();toast(c.vm?'Vanish messages: '+vLabel(c.vm):'Vanish messages off')};
setInterval(()=>{if(!DB||!DB.session)return;let ch=0;const nw=Date.now();Object.values(DB.dms).forEach(c=>{const n=c.msgs.length;c.msgs=c.msgs.filter(x=>!(x.exp&&x.exp<=nw));if(c.msgs.length!==n)ch=1});if(ch){save();if(chatOpen)chatUpd(chatOpen);inboxUpd()}},15000);
function tickHTML(x,c){if(x.del)return '';const mm=me(),b=(U(c.with)||{}).bot;const sent=b||x.dlv||x.nosrv||x.gd||(isG(c.with)&&Object.keys(SYS.last[mm.id]||{}).some(k=>k.startsWith('msg|'+x.id+'~')))||(SYS.last[mm.id]||{})['msg|'+x.id]!==undefined;
 const one='<svg class="tk" width="14" height="10" viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m1 6 3.500 3.500L11 2"/></svg>';
 const two='<svg class="tk" width="18" height="10" viewBox="0 0 20 11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m1 6 3.500 3.500L11 2M8 8.500 9.500 10 16 2"/></svg>';
 if(!sent)return '<span class="tkw">🕓</span>';if(x.seen&&mm.s.readReceipts)return `<span class="tkw seen">${two}</span>`;return `<span class="tkw">${(x.dlv||b)?two:one}</span>`}
function ackIn(uid,o,m,ch){(m.ids||[]).filter(id=>id.includes('~')).forEach(did=>{const base=did.split('~')[0];const c2=Object.values(DB.dms).find(cc=>isG(cc.with)&&cc.msgs.some(y=>y.id===base&&y.from===uid));if(!c2)return;const x=c2.msgs.find(y=>y.id===base);x.gd=x.gd||{};x.gd[o]=1;const g=GRP()[c2.with];if(g&&g.mem.filter(z=>z!==uid).every(z=>x.gd[z])){x.dlv=1;x.nosrv=1}(ch.chat=ch.chat||new Set()).add(c2.with)});
 const c=DB.dms[uid+'|'+o];if(!c)return;(m.ids||[]).forEach(id=>{const x=c.msgs.find(y=>y.id===id&&y.from===uid);if(!x)return;x.dlv=1;x.nosrv=1;if(m.w==='read')x.seen=1});
 if(chatOpen!==o)c.msgs=c.msgs.filter(x=>!(x.vanish&&x.seen));(ch.chat=ch.chat||new Set()).add(o)}
function delIn(uid,o,m,ch){const c=DB.dms[uid+'|'+o];if(!c)return;(m.ids||[]).forEach(id=>{const x=c.msgs.find(y=>y.id===id&&y.from===o);if(x){x.del=true;delete x.text;delete x.src}});(ch.chat=ch.chat||new Set()).add(o)}
async function ackFlush(uid){if(!ACKQ.length)return;const q=ACKQ.splice(0),by={};q.forEach(a=>{const k=a.peer+'|'+a.w;(by[k]=by[k]||{peer:a.peer,w:a.w,ids:[]}).ids.push(a.id)});
 for(const g of Object.values(by)){try{await sigSend(g.peer,{k:'ack',w:g.w,ids:g.ids})}catch(e){g.ids.forEach(id=>ACKQ.push({peer:g.peer,id,w:g.w}))}}}
/* pull up in a chat = vanish options; swipe a message right = reply */
let VT=null,SWP=null;
document.addEventListener('touchstart',e=>{const t=e.touches[0];const cm=chatOpen&&e.target.closest('#cm,#cmp');const b=$('#cm');VT=cm&&b?{y:t.clientY,x:t.clientX,b:nearBottom(b)}:null;const bb=chatOpen&&e.target.closest('.bub[data-mid]');SWP=bb?{b:bb,x:t.clientX,y:t.clientY,on:0}:null},{passive:true});
document.addEventListener('touchmove',e=>{if(!SWP)return;const t=e.touches[0],dx=t.clientX-SWP.x,dy=t.clientY-SWP.y;if(!SWP.on&&dx>12&&dx>Math.abs(dy)*1.5)SWP.on=1;if(SWP.on){SWP.b.style.transition='none';SWP.b.style.transform='translateX('+Math.min(dx,80)+'px)';lpCancel();cancelTap(SWP.b)}},{passive:true});
document.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(SWP){const w=SWP;SWP=null;if(w.on){w.b.style.transition='transform .2s';w.b.style.transform='';if(t.clientX-w.x>60){const c=conv(chatOpen),x=c&&c.msgs.find(y=>y.id===w.b.dataset.mid);if(x&&!x.del){REPLY=x;$('#cmp').innerHTML=compHTML(chatOpen);const i=$('#cmi');i&&i.focus();try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}}}VT=null;return}}
 if(VT){const v=VT;VT=null;vphHide();if(v.b&&chatOpen&&t.clientY-v.y<-260&&Math.abs(t.clientX-v.x)<60)vanimGo()}},{passive:true});
ACT.inick=async el=>{const o=el.dataset.u,c=conv(o,true);const r=await ask('Nickname',[{ph:'Nickname (only you see it)',val:c.nick||'',max:30}],'Save');if(!r)return;c.nick=r[0]||'';save();closeSheets();refreshTop();const h=$('#chh');if(h&&chatOpen===o)h.innerHTML=chatHead(o);inboxUpd()};
ACT.idp=el=>ACT.idphide(el);
ACT.iwall=el=>{const o=el.dataset.u;pickImages(false,720,([s])=>{conv(o,true).wall=s;save();closeSheets();const b=$('#cm');if(b&&chatOpen===o)b.style.background='url('+s+') center/cover';toast('Wallpaper set on this phone')})};
ACT.ireset=el=>{const o=el.dataset.u,c=conv(o,true);delete c.nick;delete c.dp;delete c.wall;save();closeSheets();const b=$('#cm');if(b)b.style.background='';const h=$('#chh');if(h&&chatOpen===o)h.innerHTML=chatHead(o);inboxUpd();toast('Reset')};

/* ===== v7: reels hold-for-2x ===== */
let RH=null;
const reelRate=(r,v)=>{try{r.getAnimations({subtree:true}).forEach(a=>a.playbackRate=v)}catch(e){}$$('video',r).forEach(x=>x.playbackRate=v)};
document.addEventListener('pointerdown',e=>{const r=e.target.closest('.reel');if(!r||e.target.closest('[data-a],.rside,.rt'))return;const rc=r.getBoundingClientRect();if(e.clientX<rc.left+rc.width*.5)return;clearTimeout(RH);RH=setTimeout(()=>{RH=null;r._hold=1;r.classList.add('fast');reelRate(r,2)},350)});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{clearTimeout(RH);RH=null;$$('.reel.fast').forEach(r=>{r.classList.remove('fast');reelRate(r,1);setTimeout(()=>{r._hold=0},300)})}));

/* ===== v7: calls extras ===== */
const callBtn=(a,i,l,cls='')=>`<div class="cb"><button class="cbtn ${cls}" data-a="${a}" aria-label="${l}">${ic(i,0,26)}</button><small>${l}</small></div>`;
ACT.clns=()=>{const c=CL.s;if(!c||!c.ls)return;c.ns=c.ns===false;c.ls.getAudioTracks().forEach(t=>t.applyConstraints({noiseSuppression:c.ns,echoCancellation:true}).catch(()=>{}));callUI();toast(c.ns?'Noise cancellation on':'Noise cancellation off')};
ACT.clflip=async()=>{const c=CL.s;if(!c||!c.video||!c.pc)return;const fm=c.fm==='environment'?'user':'environment';try{const ns=await navigator.mediaDevices.getUserMedia({video:{facingMode:fm}});const nt=ns.getVideoTracks()[0];const snd=c.pc.getSenders().find(x=>x.track&&x.track.kind==='video');if(snd)await snd.replaceTrack(nt);c.ls.getVideoTracks().forEach(t=>{t.stop();c.ls.removeTrack(t)});c.ls.addTrack(nt);c.fm=fm;callUI()}catch(e){toast("Couldn't switch the camera")}};

/* ===== v7: message lock (fingerprint / face / password) + locked chats ===== */
const LK={locked:true,left:0,fok:0};
const lkCfg=()=>DB.lk=DB.lk||{mode:'off',pin:'',bio:'',hideF:false};
function lkNeed(){const c=lkCfg();return c.mode!=='off'&&(c.pin||c.bio)&&LK.locked}
async function bioSetup(){try{const a=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'Muhu'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'gramly-lock',displayName:'Muhu lock'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},timeout:60000}});lkCfg().bio=b64(a.rawId);save();return true}catch(e){return false}}
async function bioCheck(){try{const a=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:unb64(lkCfg().bio)}],userVerification:'required',timeout:60000}});return !!a}catch(e){return false}}
function unlockUI(){return new Promise(res=>{const c=lkCfg();const m=modal(`<h3>Unlock messages</h3><p>${c.bio?'Use your fingerprint or face, or your Muhu message password.':'Enter your Muhu message password.'}</p>${c.bio?'<button class="btn" data-r="bio" style="width:100%;margin-bottom:10px">Use fingerprint / face</button>':''}${c.pin?'<div class="fl"><input type="password" data-i="0" placeholder="Message password" autocapitalize="none"></div>':''}<div class="bt"><button data-r="0">Cancel</button>${c.pin?'<button data-r="1" class="p">Unlock</button>':''}</div>`);
 let fin=0;const done=ok=>{if(fin)return;fin=1;m.remove();if(ok){LK.locked=false;LK.fok=Date.now()}res(ok)};
 const tryPin=async()=>{const v=$('input',m).value;if(await hash('lk:'+v)===c.pin)done(true);else toast('Wrong password')};
 m.addEventListener('click',async e=>{const b=e.target.closest('[data-r]');if(b){if(b.dataset.r==='0')return done(false);if(b.dataset.r==='bio'){if(await bioCheck())done(true);else toast('Not recognised');return}tryPin()}else if(e.target===m)done(false)});
 m.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT')tryPin()});
 if(c.bio)setTimeout(async()=>{if(!fin&&await bioCheck())done(true)},350)})}
setInterval(()=>{if(!DB||!DB.session)return;const c=lkCfg(),inM=PG.some(p=>p.dm||p.chat);if(inM)LK.left=0;else if(!LK.left)LK.left=Date.now();
 if(!inM&&((c.mode==='exit')||(c.mode==='1m'&&Date.now()-LK.left>=60000)))LK.locked=true},1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&DB&&lkCfg().mode==='app')LK.locked=true});
function lkRow(){if(!me())return '';const n=Object.entries(DB.dms).filter(([k,c])=>k.startsWith(me().id+'|')&&c.lock&&!c.hid&&(c.msgs.length||c.ph)).length;if(!n)return '';return `<button class="cv" data-a="lkfolder"><span class="lkic">🔒</span><div class="gr"><b>Locked chats</b><small>${n} chat${n>1?'s':''} · tap to unlock</small></div></button>`}
const lkRows=(L,ctx)=>L.map(c=>{const u=U(c.with);return `<button class="cv" data-lp="${ctx}" data-a="openchat" data-u="${u.id}">${av(dpU(u,c),56)}<div class="gr"><b>${esc(c.nick||u.name||u.username)}${c.pin?' 📌':''}</b><small>${c.msgs.length?esc(prevText(c.msgs[c.msgs.length-1])).slice(0,40):'No messages'}</small></div></button>`}).join('');
const dmList=f=>{const m=me();return Object.entries(DB.dms).filter(([k,c])=>k.startsWith(m.id+'|')&&U(c.with)&&f(c)).map(([k,c])=>c).sort((a,b)=>((b.msgs[b.msgs.length-1]||{}).ts||0)-((a.msgs[a.msgs.length-1]||{}).ts||0))};
const listPage=(title,f,ctx,more,empty,hint)=>page(()=>`<div class="pgh"><button data-a="back" aria-label="Back">${ic('back',0,26)}</button><h2 class="l" style="flex:1">${title}</h2>${more?`<button data-a="${more}" aria-label="More">${ic('more',0,24)}</button>`:''}</div><div class="pgb">${(()=>{const L=dmList(f);return L.length?lkRows(L,ctx)+(hint?`<div class="sec-s" style="padding:14px 16px">${hint}</div>`:''):`<div class="empty"><h3>${empty}</h3>${hint||''}</div>`})()}</div>`);
function lkOpen(){listPage('Locked chats',c=>c.lock&&!c.hid,'lock','lkset','No locked chats','Press and hold a chat for more options.')}
function archOpen(){listPage('Archived',c=>c.arch&&!c.lock&&!c.hid,'arch','','No archived chats','')}
function hidOpen(){listPage('Hidden chats',c=>c.hid,'hid','','No hidden chats','Press and hold a chat to unhide it.')}
const archRow=()=>{const n=dmList(c=>c.arch&&!c.lock&&!c.hid).length;return n?`<button class="cv" data-a="archopen"><span class="lkic">${ic('dl',0,22)}</span><div class="gr"><b>Archived</b></div><span style="color:var(--mu);font-size:13px">${n}</span></button>`:''};
ACT.archopen=()=>archOpen();
ACT.lkset=()=>{sheet(()=>`<div class="sh-t">Locked chats</div><button class="li" data-a="lkpin">${ic('key',0,22)}<div class="gr">${lkCfg().pin?'Change lock PIN':'Set lock PIN'}</div></button><button class="li" data-a="lkopts">${ic('gear',0,22)}<div class="gr">Lock settings<small>Fingerprint, when to lock</small></div></button>`)};
ACT.lkopts=()=>{closeSheets();openSP('mlock')};

ACT.lkfolder=()=>{unlockUI().then(ok=>{if(ok)lkOpen()})};
ACT.ilock=async el=>{const o=el.dataset.u,c=conv(o,true),k=lkCfg();if(!c.lock&&!k.pin&&!k.bio){closeSheets();toast('First set a PIN');await ACT.lkpin();if(!lkCfg().pin)return}c.lock=!c.lock;if(c.lock&&k.mode==='off')k.mode='exit';save();closeSheets();toast(c.lock?'Chat locked. Find it in Locked chats':'Chat unlocked');if(c.lock){let n=8;while(n--&&PG.length&&!PG[PG.length-1].dm)popPage()}inboxUpd()};
TITLES.mlock=()=>'Message lock';
SP.mlock=()=>{const c=lkCfg();const opt=(k,l)=>`<button class="li" data-a="lkmode" data-k="${k}"><div class="gr"><b>${l}</b></div><span class="rad ${c.mode===k?'on':''}"></span></button>`;
 return `<div class="sec-s" style="padding-top:12px">Lock the Messages screen with your fingerprint, face or a Muhu message password. This lock is on this phone only.</div><button class="sr" data-a="lkpin">${ic('key',0,24)}<div class="gr">${c.pin?'Change message password':'Set message password'}</div>${ic('chev',0,16)}</button><button class="sr" data-a="lkbio">${ic('shield',0,24)}<div class="gr">Fingerprint / face unlock<small>${c.bio?'On · tap to turn off':'Off · tap to turn on'}</small></div>${ic('chev',0,16)}</button>${sSec('When to lock')}${opt('off','Never (lock off)')}${opt('exit','Right after I leave Messages')}${opt('1m','1 minute after I leave Messages')}${opt('app','When I leave the app')}${sSec('Locked chats')}<div class="sr" data-a="lkhide" role="switch"><div class="gr">Hide Locked chats folder<small>Type your message password in the Messages search box to open it</small></div><span class="sw2 ${c.hideF?'on':''}"></span></div>`};
ACT.lkmode=el=>{const c=lkCfg(),k=el.dataset.k;if(k!=='off'&&!c.pin&&!c.bio)return toast('First set a message password or fingerprint');c.mode=k;LK.locked=k!=='off'?LK.locked:false;save();refreshTop()};
ACT.lkpin=async()=>{const r=await ask('Message password',[{ph:'New password (4+ characters)',type:'password'},{ph:'Confirm password',type:'password'}],'Save');if(!r)return;if(r[0].length<4)return toast('Use at least 4 characters');if(r[0]!==r[1])return toast('Passwords do not match');lkCfg().pin=await hash('lk:'+r[0]);save();refreshTop();toast('Message password saved')};
ACT.lkbio=async()=>{const c=lkCfg();if(c.bio){c.bio='';if(!c.pin)c.mode='off';save();refreshTop();return toast('Fingerprint / face unlock off')}if(!window.PublicKeyCredential)return toast("This browser can't use fingerprint or face unlock");if(await bioSetup()){refreshTop();toast('Fingerprint / face unlock on')}else toast("Couldn't turn it on. Is a screen lock set on this phone?")};
ACT.lkhide=()=>{const c=lkCfg();if(!c.pin)return toast('First set a message password');c.hideF=!c.hideF;save();refreshTop()};

/* ===== v8 ===== */
const BLANKAV="data:image/svg+xml;utf8,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='#9aa0a6'/><circle cx='50' cy='38' r='18' fill='#e8eaed'/><ellipse cx='50' cy='92' rx='34' ry='28' fill='#e8eaed'/></svg>");
const dpU=(u,c)=>c&&c.dpHide?Object.assign({},u,{avatar:BLANKAV}):c&&c.dp?Object.assign({},u,{avatar:c.dp}):u;
ACT.idp0=el=>{const o=el.dataset.u,c=conv(o,true);sheet(()=>`<div class="sh-t">Chat photo</div><button class="li" data-a="idpick" data-u="${o}">${ic('image',0,22)}<div class="gr">Choose from gallery<small>Only on this phone</small></div></button><button class="li" data-a="idphide" data-u="${o}">${ic('eyeoff',0,22)}<div class="gr">${c.dpHide?'Show photo':'Hide photo (show a blank picture)'}</div></button>${c.dp?`<button class="li" data-a="idpdel" data-u="${o}">${ic('trash',0,22)}<div class="gr">Remove my custom photo</div></button>`:''}`)};
const dpRef=o=>{closeSheets();save();const h=$('#chh');if(h&&chatOpen===o)h.innerHTML=chatHead(o);inboxUpd();const ip=$('#ipb');if(ip)ip.dataset.k&&infoBody(o)};
ACT.idpick=el=>{const o=el.dataset.u;closeSheets();pickImages(false,320,([x])=>{const c=conv(o,true);c.dp=x;c.dpHide=false;dpRef(o);toast('Chat photo set on this phone')})};
ACT.idphide=el=>{const o=el.dataset.u,c=conv(o,true);c.dpHide=!c.dpHide;save();const sw=$('.sw2',el);if(sw)sw.classList.toggle('on',!c.dpHide);const h=$('#chh');if(h&&chatOpen===o)h.innerHTML=chatHead(o);inboxUpd()};
ACT.idpdel=el=>{const o=el.dataset.u,c=conv(o,true);delete c.dp;c.dpHide=false;dpRef(o)};
/* chat info page */
let IPT='media';
function infoBody(o){const c=conv(o,true),b=$('#ipb');if(!b)return;b.dataset.k=IPT;
 const media=c.msgs.filter(x=>x.t==='img'&&x.src&&!x.del),files=c.msgs.filter(x=>x.t==='file'&&x.src&&!x.del),links=[];c.msgs.forEach(x=>{if(x.del||!x.text)return;(x.text.match(/https?:\/\/[^\s]+/g)||[]).forEach(l=>links.push({l,ts:x.ts}))});
 const tabs=[['media','Media',media.length],['links','Links',links.length],['files','Files',files.length]];
 let body='';if(IPT==='media')body=media.length?`<div class="ipg">${media.map(x=>`<img src="${x.src}" alt="">`).join('')}</div>`:'<div class="empty">No photos shared yet</div>';
 else if(IPT==='links')body=links.length?links.map(x=>`<a class="li" href="${esc(x.l)}" target="_blank" rel="noopener">${ic('link',0,22)}<div class="gr" style="word-break:break-all">${esc(x.l)}<small>${dayLbl(x.ts)}</small></div></a>`).join(''):'<div class="empty">No links shared yet</div>';
 else body=files.length?files.map(x=>`<a class="li" href="${x.src}" download="${esc(x.name||'file')}">${ic('dl',0,22)}<div class="gr">${esc(x.name||'file')}<small>${fmtSz(x.size||0)} · ${dayLbl(x.ts)}</small></div></a>`).join(''):'<div class="empty">No files shared yet</div>';
 b.innerHTML=`<div class="ipt">${tabs.map(([k,l,n])=>`<button class="${IPT===k?'on':''}" data-a="iptab" data-k="${k}" data-u="${o}">${l} ${n}</button>`).join('')}</div>${body}`}
function infoPage(o){const u0=U(o);if(!u0)return;IPT='media';
 page(()=>{const c=conv(o,true),u=dpU(u0,c);return `${hdr(u0.grp?'Group info':'Contact info')}<div class="pgb"><div style="text-align:center;padding:18px 16px 8px">${av(u,96)}<h2 style="margin:10px 0 2px">${esc(c.nick||u0.name||u0.username)}</h2><div class="mutd">${u0.grp?((GRP()[o]||{mem:[]}).mem.length+' members'):'@'+esc(u0.username)}</div></div>${u0.grp?'':`<div style="display:flex;justify-content:center;gap:12px;padding:8px 16px 14px"><button class="btn sm sec" style="display:inline-flex;gap:6px;align-items:center" data-a="vcall" data-u="${o}">${ic('phone',0,18)} Audio</button><button class="btn sm sec" style="display:inline-flex;gap:6px;align-items:center" data-a="vcall" data-v="1" data-u="${o}">${ic('video',0,18)} Video</button></div>`}${u0.grp?grpMembersHTML(o):''}${u0.grp?'':infoSetHTML(o)}<div id="ipb" data-k="media"></div></div>`});infoBody(o)}
ACT.cinfo=el=>infoPage(el.dataset.u);
ACT.cprof=el=>{const o=el.dataset.u;if(isG(o)||(U(o)&&U(o).grp))infoPage(o);else ACT.prof({dataset:{u:o}})};
ACT.imore=el=>openInfo(el.dataset.u);
ACT.iptab=el=>{IPT=el.dataset.k;infoBody(el.dataset.u)};
/* pull-up animation for vanish messages */
let VPH=null;
function vphShow(p){if(!VPH){VPH=document.createElement('div');VPH.className='vph';VPH.innerHTML='<svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" fill="none" stroke="#fff3" stroke-width="3"/><circle class="vpc" cx="22" cy="22" r="18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="113" stroke-dashoffset="113" transform="rotate(-90 22 22)"/></svg><span>Swipe up for vanish messages</span>';document.body.append(VPH)}
 VPH.querySelector('.vpc').style.strokeDashoffset=113*(1-Math.min(1,p));VPH.classList.toggle('rdy',p>=1)}
const vphHide=()=>{if(VPH){VPH.remove();VPH=null}};
document.addEventListener('touchmove',e=>{if(!VT||!VT.b||!chatOpen)return;const dy=VT.y-e.touches[0].clientY;if(dy>40)vphShow(dy/260);else vphHide()},{passive:true});
function vanimGo(){vphHide();const d=document.createElement('div');d.className='vph vgo';d.innerHTML='<svg width="64" height="64" viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" fill="none" stroke="#fff" stroke-width="3"/></svg><span>Vanish messages</span>';document.body.append(d);setTimeout(()=>{d.remove();if(chatOpen)vsheet(chatOpen)},750)}
/* Message lock v2: PIN + separate hidden-chats password */
const lkMsg=()=>lkCfg().bio?'Use your fingerprint or face, or enter your PIN.':'Enter your PIN.';
async function acctPw(){const m=me();const r=await ask('Confirm it is you',[{ph:'Your Muhu account password',type:'password'}],'Continue','This resets the lock on this phone.');if(!r)return false;try{await sbLogin(m.ae,r[0]);return true}catch(e){toast(e.message==='bad'?'Incorrect account password':"Couldn't check. Try again");return false}}
function unlockUI(){return new Promise(res=>{const c=lkCfg();const el=document.createElement('div');el.className='pinfs';
 const keys=['1','2','3','4','5','6','7','8','9','','0','del'];
 el.innerHTML=`<button class="pinx" data-k="x" aria-label="Close">${ic('x',0,26)}</button><div class="pint">${ic('lock',0,30)}<h2>Enter PIN</h2><p>${esc(lkMsg())}</p></div>${c.pin?`<div class="pind" id="pind"></div><div class="pinp">${keys.map(k=>k===''?(c.bio?`<button class="pk f" data-k="bio" aria-label="Fingerprint or face">${ic('eye',0,26)}</button>`:'<span></span>'):k==='del'?`<button class="pk f" data-k="del" aria-label="Delete">⌫</button>`:`<button class="pk" data-k="${k}">${k}</button>`).join('')}</div><button class="lnk pinf" data-k="forgot">Forgot PIN?</button>`:`<button class="btn" data-k="bio" style="margin:30px auto 0;display:block;min-width:220px">Use fingerprint / face</button>`}`;
 $('#layer').append(el);let v='',fin=0;const need=c.pl||0;
 const dots=()=>{const d=$('#pind',el);if(!d)return;const n=need||6;d.innerHTML=Array.from({length:n},(_,i)=>`<i class="${i<v.length?'on':''}"></i>`).join('')};
 const done=ok=>{if(fin)return;fin=1;el.remove();if(ok){LK.locked=false;LK.fok=Date.now()}res(ok)};
 const bad=()=>{el.classList.add('shake');setTimeout(()=>{el.classList.remove('shake');v='';dots()},350);toast('Wrong PIN')};
 const chk=async()=>{const h=await hash('lk:'+v);if(fin)return;if(h===c.pin)return done(true);if(need?v.length>=need:v.length>=6)bad()};
 const tryBio=async()=>{if(!fin&&await bioCheck())done(true)};
 el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;if(k==='x')return done(false);if(k==='bio')return tryBio();if(k==='forgot'){done(false);ACT.lkforgot();return}if(k==='del'){v=v.slice(0,-1);dots();return}if(!c.pin||v.length>=6)return;v+=k;dots();if(need?v.length>=need:v.length>=4)chk()});
 dots();if(c.bio)setTimeout(tryBio,300)})}
const askNew=async(t,ph,rx,msg)=>{const r=await ask(t,[{ph,type:'password'},{ph:'Confirm',type:'password'}],'Save');if(!r)return null;if(!rx.test(r[0])){toast(msg);return null}if(r[0]!==r[1]){toast('They do not match');return null}return r[0]};
ACT.lkpin=async()=>{const c=lkCfg();if(c.pin){const o=await ask('Change PIN',[{ph:'Current PIN',type:'password'}],'Next','Enter your current PIN first.');if(!o)return;if(await hash('lk:'+o[0])!==c.pin){toast('Wrong PIN');return ACT.lkpin()}}
 const v=await askNew('New PIN','New PIN (4 to 6 digits)',/^\d{4,6}$/,'PIN must be 4 to 6 digits');if(!v)return;c.pin=await hash('lk:'+v);c.pl=v.length;save();refreshTop();toast('PIN saved')};
ACT.lkforgot=async()=>{if(!await acctPw())return;const v=await askNew('New PIN','New PIN (4 to 6 digits)',/^\d{4,6}$/,'PIN must be 4 to 6 digits');if(!v)return;{const c0=lkCfg();c0.pin=await hash('lk:'+v);c0.pl=v.length}LK.locked=false;LK.fok=Date.now();save();refreshTop();toast('PIN reset')};
ACT.lkhpw=async()=>{const c=lkCfg();if(c.hpw){const o=await ask('Change hidden-chats password',[{ph:'Current password',type:'password'}],'Next');if(!o)return;if(await hash('hp:'+o[0])!==c.hpw){toast('Wrong password');return}}
 const v=await askNew('Hidden-chats password','New password (4+ characters)',/^.{4,40}$/,'Use at least 4 characters');if(!v)return;c.hpw=await hash('hp:'+v);save();refreshTop();toast('Hidden-chats password saved')};
ACT.lkhforgot=async()=>{if(!await acctPw())return;const v=await askNew('Hidden-chats password','New password (4+ characters)',/^.{4,40}$/,'Use at least 4 characters');if(!v)return;lkCfg().hpw=await hash('hp:'+v);save();refreshTop();toast('Password reset')};
ACT.lkhide=()=>{const c=lkCfg();if(!c.hpw)return toast('First set a hidden-chats password');c.hideF=!c.hideF;save();refreshTop()};
SP.mlock=()=>{const c=lkCfg();const opt=(k,l)=>`<button class="li" data-a="lkmode" data-k="${k}"><div class="gr"><b>${l}</b></div><span class="rad ${c.mode===k?'on':''}"></span></button>`;
 return `<div class="sec-s" style="padding-top:12px">Lock the Messages screen with your fingerprint, face or a PIN. This lock is on this phone only.</div><button class="sr" data-a="lkpin">${ic('key',0,24)}<div class="gr">${c.pin?'Change PIN':'Set PIN'}<small>4 to 6 digits</small></div>${ic('chev',0,16)}</button>${c.pin?`<button class="sr" data-a="lkforgot">${ic('key',0,24)}<div class="gr">Forgot PIN?<small>Reset it with your account password</small></div>${ic('chev',0,16)}</button>`:''}<button class="sr" data-a="lkbio">${ic('shield',0,24)}<div class="gr">Fingerprint / face unlock<small>${c.bio?'On · tap to turn off':'Off · tap to turn on'}</small></div>${ic('chev',0,16)}</button>${sSec('When to lock')}${opt('off','Never (lock off)')}${opt('exit','Right after I leave Messages')}${opt('1m','1 minute after I leave Messages')}${opt('app','When I leave the app')}${sSec('Locked chats','Chat info → Lock chat. Open the Locked chats folder, then use ⋮ to hide it.')}`};
ACT.lkmode=el=>{const c=lkCfg(),k=el.dataset.k;if(k!=='off'&&!c.pin&&!c.bio)return toast('First set a PIN or fingerprint');c.mode=k;if(k==='off')LK.locked=false;save();refreshTop()};

/* ===== YouTube Shorts (single switch: set YT_FEATURE=false to remove everything) ===== */
const YT_FEATURE=false;
function ytc(){DB.yt=DB.yt||{on:false,key:'',ts:0,items:[],likes:[],saves:[],reps:[]};return DB.yt}
function ytOn(){return YT_FEATURE&&RTAB==='reels'&&ytc().on&&ytc().key&&ytc().items.length>0}
function ytReelHTML(v){const y=ytc(),lk=y.likes.includes(v.id),sv=y.saves.includes(v.id),rp=y.reps.includes(v.id);
 return `<section class="reel yt" data-yt="${v.id}"><img class="yti" loading="lazy" alt="" src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg"><div class="pausei">${ic('play',0,30)}</div><div class="rside"><button class="lk ${lk?'liked':''}" data-a="ytlike" data-id="${v.id}" aria-label="Like">${ic('heart',lk,30)}<span>Like</span></button><button class="rpb ${rp?'on':''}" data-a="ytrep" data-id="${v.id}" aria-label="Repost">${ic('repost',0,30)}<span>Repost</span></button><button data-a="ytshare" data-id="${v.id}" aria-label="Share">${ic('sendp',0,28)}<span>Share</span></button><button class="svb" data-a="ytsave" data-id="${v.id}" aria-label="Save">${ic('bookmark',sv,28)}<span>Save</span></button></div><div class="rbot"><div class="u"><span style="font-weight:600">${esc(v.c||'YouTube')}</span></div><div class="cp">${esc(v.t||'')}</div></div></section>`}
/* ranked, non-repeating reels order (Instagram-like) */
const RSES={reels:{order:[]},friends:{order:[]}};let RSIG='';
const YTQ=['#shorts funny','#shorts music','#shorts travel','#shorts food','#shorts sports','#shorts science','#shorts nature','#shorts dance','#shorts tech','#shorts art','#shorts animals','#shorts cooking'];
function rSeen(){DB.rseen=DB.rseen||{};return DB.rseen}
function rSeenT(el){clearTimeout(el._sn);clearTimeout(el._sw);const pid=el.dataset.yt?null:el.dataset.id;if(!el.classList.contains('act')){if(pid&&el._t0&&Date.now()-el._t0<1200){affBump(Pst(pid),-.8);save()}el._t0=0;return}el._t0=Date.now();if(pid)el._sw=setTimeout(()=>{if(el.classList.contains('act')){affBump(Pst(pid),2);save()}},6000);el._sn=setTimeout(()=>{if(pid)affBump(Pst(pid),.4);const k=el.dataset.yt?'y:'+el.dataset.yt:'p:'+el.dataset.id,sn=rSeen();if(sn[k])return;sn[k]=Date.now();const ks=Object.keys(sn);if(ks.length>600)ks.sort((a,b)=>sn[a]-sn[b]).slice(0,100).forEach(x=>delete sn[x]);save();if(el.dataset.yt)ytLoad()},1500)}
function affD(){const m=me();DB.aff=DB.aff||{};const A=DB.aff[m.id]=DB.aff[m.id]||{a:{},t:{},d:Math.floor(Date.now()/864e5)};const n=Math.floor(Date.now()/864e5)-A.d;if(n>0){const f=Math.pow(.93,Math.min(n,60));[A.a,A.t].forEach(o=>Object.keys(o).forEach(k=>{o[k]*=f;if(Math.abs(o[k])<.2)delete o[k]}));A.d+=n}return A}
function tagsOf(p){return ((p.caption||'').toLowerCase().match(/#[\p{L}\p{N}_]+/gu)||[]).concat((p.tags||[]).map(t=>'#'+String(t).toLowerCase().replace(/^#/,''))).slice(0,12)}
function affUser(uid,w){try{const m=me();if(!m||uid===m.id)return;const A=affD();A.a[uid]=Math.max(-8,Math.min(20,(A.a[uid]||0)+w))}catch(e){}}
function affBump(p,w){try{if(!p||!me())return;affUser(p.uid,w);const A=affD();tagsOf(p).forEach(t=>{A.t[t]=Math.max(-8,Math.min(20,(A.t[t]||0)+w*.6))});[A.a,A.t].forEach(o=>{const ks=Object.keys(o);if(ks.length>250)ks.sort((x,y)=>Math.abs(o[x])-Math.abs(o[y])).slice(0,50).forEach(k=>delete o[k])})}catch(e){}}
function affScore(p){try{const A=affD();const ts=tagsOf(p).reduce((x,t)=>x+(A.t[t]||0),0);return 3*Math.tanh((A.a[p.uid]||0)/6)+1.5*Math.tanh(ts/4)}catch(e){return 0}}
function rScore(p,m){const h=(Date.now()-p.ts)/36e5;let sc=affScore(p)+4*Math.exp(-h/48)+Math.log(1+(p.likes||[]).length+2*(p.comments||[]).length)+(m.following.includes(p.uid)?3:0)+((p.reposts||[]).some(i=>m.following.includes(i))?2:0)+(p.uid===m.id?-1.5:0);return sc+(p._j=p._j||Math.random()*1.5)}
function ytMix(rs){const m=me(),y=ytc(),sn=rSeen(),S=RSES[RTAB],byK={};
 rs.forEach(p=>byK['p:'+p.id]=['p',p]);if(ytOn())y.items.forEach(v=>byK['y:'+v.id]=['y',v]);
 const have=new Set(S.order);S.order=S.order.filter(k=>byK[k]);
 const add=Object.keys(byK).filter(k=>!have.has(k)&&!S.order.includes(k));
 if(add.length){const unseen=a=>a.filter(k=>!sn[k]);const own=add.filter(k=>k[0]==='p'),yt=add.filter(k=>k[0]==='y');
  const own1=own.sort((a,b)=>((sn[a]?1:0)-(sn[b]?1:0))||rScore(byK[b][1],m)-rScore(byK[a][1],m));
  const yt1=yt.sort((a,b)=>((sn[a]?1:0)-(sn[b]?1:0))||(sn[a]||0)-(sn[b]||0));const mixed=[];let i=0,j=0;
  while(i<own1.length||j<yt1.length){for(let n=0;n<2&&i<own1.length;n++)mixed.push(own1[i++]);if(j<yt1.length)mixed.push(yt1[j++]);if(!own1.length)while(j<yt1.length)mixed.push(yt1[j++])}
  S.order=S.order.concat(mixed)}
 return S.order.map(k=>byK[k][0]==='p'?reelHTML(byK[k][1]):ytReelHTML(byK[k][1])).join('')}
let YTBUSY=false;
async function ytLoad(force){if(!YT_FEATURE)return;const y=ytc();if(!y.on||!y.key||YTBUSY)return;const sn=rSeen();const un=y.items.filter(v=>!sn['y:'+v.id]).length;
 if(!force&&y.items.length&&(un>=6||Date.now()-(y.lt||0)<15*60e3))return;YTBUSY=true;
 try{y.qi=((y.qi||0)+1)%YTQ.length;const r=await fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoDuration=short&videoEmbeddable=true&maxResults=30&q='+encodeURIComponent(YTQ[y.qi])+'&key='+encodeURIComponent(y.key));const j=await r.json();
  if(j.error){toast('YouTube: '+(j.error.message||'error').slice(0,80));return}
  const ids=new Set(y.items.map(v=>v.id));(j.items||[]).filter(i=>i.id&&i.id.videoId&&!ids.has(i.id.videoId)).forEach(i=>y.items.push({id:i.id.videoId,t:i.snippet.title,c:i.snippet.channelTitle}));
  if(y.items.length>150){const keep=y.items.filter(v=>!sn['y:'+v.id]);y.items=keep.concat(y.items.filter(v=>sn['y:'+v.id])).slice(0,150)}
  y.ts=y.lt=Date.now();save();if(TAB==='reels'&&!PG.length&&!document.querySelector('#rs .reel'))renderReels()}
 catch(e){toast("Couldn't load YouTube Shorts")}finally{YTBUSY=false}}
function ytCmd(sec,fn,args){const f=sec.querySelector('iframe');if(f&&f.contentWindow)try{f.contentWindow.postMessage(JSON.stringify({event:'command',func:fn,args:args||''}),'*')}catch(e){}}
function ytMuteAll(){$$('.reel.yt').forEach(r=>ytCmd(r,RMUTE?'mute':'unMute'))}
function ytSync(sec,now){const on=sec.classList.contains('act');clearTimeout(sec._yt);
 if(!on){const f=sec.querySelector('iframe');if(f)f.remove();sec.classList.remove('paused');delete sec.dataset.play;return}
  sec._yt=setTimeout(()=>{if(!sec.classList.contains('act')||sec.querySelector('iframe'))return;const id=sec.dataset.yt,i=document.createElement('iframe');
  const W=sec.clientWidth||360,H=sec.clientHeight||640,k=Math.max(W/360,H/640);
  i.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&mute=1&playsinline=1&loop=1&playlist='+id+'&rel=0&controls=0&disablekb=1&fs=0&iv_load_policy=3&cc_load_policy=0&enablejsapi=1';
  i.style.cssText='position:absolute;border:0;background:#000;pointer-events:none;width:360px;height:800px;left:'+(W-360*k)/2+'px;top:'+(H-800*k)/2+'px;transform:scale('+k+');transform-origin:0 0;opacity:0;transition:opacity .35s';
  i.allow='autoplay; encrypted-media';i.title='YouTube Shorts';i.addEventListener('load',()=>{i.style.opacity=1;setTimeout(()=>{if(!RMUTE)ytCmd(sec,'unMute');ytCmd(sec,'setPlaybackQuality',['small']);ytCmd(sec,'playVideo')},700)});sec.prepend(i)},now?0:350)}
const ytTog=(k,id)=>{const a=ytc()[k],i=a.indexOf(id);i>-1?a.splice(i,1):a.push(id);save();return i===-1};
ACT.ytlike=el=>{const on=ytTog('likes',el.dataset.id);el.classList.toggle('liked',on);el.innerHTML=ic('heart',on,30)+'<span>Like</span>'};
ACT.ytrep=el=>{const on=ytTog('reps',el.dataset.id);el.classList.toggle('on',on);toast(on?'Reposted':'Repost removed')};
ACT.ytsave=el=>{const on=ytTog('saves',el.dataset.id);const y=ytc();y.smeta=y.smeta||{};if(on){const v=y.items.find(x=>x.id===el.dataset.id);if(v)y.smeta[v.id]=v}else delete y.smeta[el.dataset.id];el.innerHTML=ic('bookmark',on,28)+'<span>Save</span>';toast(on?'Saved':'Removed from saved')};
ACT.ytshare=el=>openShare('yt',el.dataset.id);
TITLES.yt=()=>'YouTube Shorts';
SP.yt=()=>{const y=ytc();return `<div class="sec-s" style="padding-top:12px">Mix YouTube Shorts into Reels. Shorts come from YouTube and open no profile. Your key stays on this phone only.</div><div class="sr" data-a="ytsw"><div class="gr">Show YouTube Shorts<small>${y.on?'On':'Off'}</small></div><span class="sw2 ${y.on?'on':''}"></span></div>${sSec('YouTube API key')}<div style="padding:4px 16px 8px"><input id="ykey" data-input="ykey" placeholder="${y.key?'Key saved ('+y.key.slice(0,4)+'…) · paste to replace':'Paste your key here'}" autocomplete="off" autocapitalize="off" spellcheck="false"></div><div style="padding:0 16px 12px;display:flex;gap:8px"><button class="btn sm" data-a="ytksave">Save key</button><button class="btn sec sm" data-a="ytref">Refresh Shorts</button></div><div class="sec-s">${y.items.length?y.items.length+' Shorts ready · refreshed '+new Date(y.ts).toLocaleString():'No Shorts loaded yet.'} New Shorts are fetched only when you've watched most of the current ones, so your free daily limit stays safe.</div>`};
let YKT='';ACT_IN.ykey=el=>YKT=el.value.trim();
ACT.ytsw=()=>{const y=ytc();if(!y.on&&!y.key)return toast('First save your YouTube key');y.on=!y.on;save();refreshTop();if(y.on)ytLoad()};
ACT.ytksave=()=>{if(YKT.length<20)return toast('That key looks too short');const y=ytc();y.key=YKT;y.on=true;y.ts=0;YKT='';save();refreshTop();toast('Key saved');ytLoad(true)};
ACT.ytref=()=>{if(!ytc().key)return toast('First save your YouTube key');ytLoad(true);toast('Refreshing…')};

/* ===== v12: home reel strips, shorts in search/saved ===== */
function reelPool(){const m=me(),sn=rSeen(),own=[],yt=[];
 DB.posts.filter(p=>p.type==='reel'&&U(p.uid)&&!U(p.uid).bot&&!m.blocked.includes(p.uid)&&!m.hidden.includes(p.id)).sort((a,b)=>(!!sn['p:'+a.id]-!!sn['p:'+b.id])||rScore(b,m)-rScore(a,m)).slice(0,6).forEach(p=>own.push({k:'p:'+p.id,img:mSrc(p.media[0]),f:fstyle(p.media[0].filter),n:U(p.uid).username}));
 const y=ytc();if(YT_FEATURE&&y.on&&y.key)y.items.filter(v=>!sn['y:'+v.id]).slice(0,6).forEach(v=>yt.push({k:'y:'+v.id,img:'https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg',f:'',n:v.c||'YouTube'}));
 const out=[];for(let i=0;i<Math.max(own.length,yt.length);i++){if(own[i])out.push(own[i]);if(yt[i])out.push(yt[i])}return out}
function stripHTML(L){if(L.length<2)return '';return `<div class="rstrip"><div class="rst"><b>${ic('reels',0,18)} Reels</b><button data-a="tab" data-t="reels">See all</button></div><div class="rsc">${L.map(c=>`<div class="rc" data-a="rgo" data-k="${c.k}"><i style="background-image:url(${c.img});${c.f?'filter:'+c.f:''}"></i><em>${ic('play',1,14)}</em><span>${esc(c.n)}</span></div>`).join('')}</div></div>`}
function mixFeed(ps,off){off=off||0;const pool=reelPool();const A=pool.filter((_,i)=>i%2===0),B=pool.filter((_,i)=>i%2===1);
 return ps.map((p,i0)=>{const i=i0+off;return postHTML(p)+(i===1?stripHTML(pool.slice(0,6)):i===6?stripHTML(pool.slice(6,12)):'')}).join('')}
let RFOC=null;
function rFocus(){if(!RFOC)return;const k=RFOC,sec=document.querySelector(k[0]==='y'?`#rs [data-yt="${k.slice(2)}"]`:`#rs [data-id="${k.slice(2)}"]`);const rs=$('#rs');if(sec&&rs){rs.scrollTop=sec.offsetTop;if(rs.clientHeight>0&&Math.abs(rs.scrollTop-sec.offsetTop)<4)RFOC=null}}
ACT.rgo=el=>{const k=el.dataset.k;RFOC=k;if(k[0]==='y'){const y=ytc(),id=k.slice(2);if(!y.items.some(v=>v.id===id)){const v=(y.smeta||{})[id]||(YSQ.items||[]).find(x=>x.id===id);if(v)y.items.push(v)}}RTAB='reels';PG.length&&closeAllPages();go('reels');[150,450,900,1600].forEach(t=>setTimeout(rFocus,t))};
const YSQ={q:'',items:[]};
function ytHits(term){const y=ytc();if(!YT_FEATURE||!y.key)return [];const t=term.toLowerCase();const a=y.items.filter(v=>((v.t||'')+' '+(v.c||'')).toLowerCase().includes(t));const b=YSQ.q===t?YSQ.items:[];const seen=new Set(),o=[];a.concat(b).forEach(v=>{if(!seen.has(v.id)){seen.add(v.id);o.push(v)}});return o.slice(0,24)}
function ytSaved(){if(!YT_FEATURE)return [];const y=ytc();return y.saves.map(id=>(y.smeta||{})[id]||y.items.find(v=>v.id===id)).filter(Boolean)}
function ytGrid(L){return L.length?`<div class="grid sq">${L.map(v=>`<div class="tile" data-a="rgo" data-k="y:${v.id}"><img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt="" loading="lazy"><span class="bd">${ic('play',0,20)}</span></div>`).join('')}</div>`:''}
async function ytSearch(q){const y=ytc(),t=q.trim().toLowerCase();if(!YT_FEATURE||!y.on||!y.key||t.length<2||YSQ.q===t)return;YSQ.q=t;YSQ.items=[];
 try{const r=await fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoDuration=short&videoEmbeddable=true&maxResults=12&q='+encodeURIComponent(t+' #shorts')+'&key='+encodeURIComponent(y.key));const j=await r.json();if(j.error)return;
  YSQ.items=(j.items||[]).filter(i=>i.id&&i.id.videoId).map(i=>({id:i.id.videoId,t:i.snippet.title,c:i.snippet.channelTitle}));if(typeof updSearch==='function'&&SEARCHQ.trim().toLowerCase()===t)updSearch()}catch(e){}}
document.addEventListener('visibilitychange',()=>{$$('.reel.yt.act').forEach(r=>ytCmd(r,document.hidden?'pauseVideo':(r.classList.contains('paused')?'pauseVideo':'playVideo')))});

/* ===== v14: group chats (each message is sent to every member, end-to-end encrypted separately) ===== */
async function grpFetch(ids){for(const id of ids){if(U(id)||id===DB.session)continue;try{const r=await sbq('/rest/v1/docs?select=data&coll=eq.profile&id=eq.'+encodeURIComponent(id));const d=r.j&&r.j[0]&&r.j[0].data;if(d&&!U(id)){DB.users.push(userFromDoc(id,d));save();inboxUpd();chatUpd(chatOpen,true)}}catch(e){}}}
let GMS=new Set(),GNAME='';
const gCand=()=>{const m=me();return [...new Set([...m.following,...m.followers])].map(U).filter(u=>u&&!u.bot&&!u.grp&&!m.blocked.includes(u.id))};
ACT.gnew=()=>{GMS.clear();GNAME='';closeSheets();setTimeout(()=>sheet(()=>`<div class="sh-t">New group</div><div style="padding:0 16px 8px"><input data-input="gname" placeholder="Group name" maxlength="40" autocomplete="off"></div><div class="srch">${ic('search',0,18)}<input data-input="filt" placeholder="Search people"></div><div id="shg" style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px 8px;padding:10px 12px">${gCand().map(u=>`<button class="sg" data-n="${esc((u.username+' '+u.name).toLowerCase())}" data-a="gsel" data-u="${u.id}" style="display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;position:relative">${av(u,64)}<i class="shck">✓</i><span>${esc(u.name.split(' ')[0]||u.username)}</span></button>`).join('')||'<div class="empty" style="grid-column:1/-1">Follow people to add them to a group.</div>'}</div><div style="padding:0 16px 12px"><button class="btn" id="ggo" data-a="ggo" disabled style="width:100%">Create group</button></div>`,'tall'),180)};
function ggoUpd(){const b=$('#ggo');if(!b)return;b.disabled=!(GNAME&&GMS.size);b.textContent=GMS.size?'Create group ('+(GMS.size+1)+' people)':'Create group'}
ACT_IN.gname=el=>{GNAME=el.value.trim();ggoUpd()};
ACT.gsel=el=>{const u=el.dataset.u;if(GMS.has(u))GMS.delete(u);else{if(GMS.size>=19)return toast('A group can have up to 20 people');GMS.add(u)}el.classList.toggle('sel',GMS.has(u));ggoUpd()};
ACT.ggo=()=>{if(!GNAME||!GMS.size)return;const m=me(),gid='g_'+rid();GRP()[gid]={id:gid,name:GNAME,mem:[m.id,...GMS],owner:m.id,ts:Date.now(),left:[]};
 closeSheets();const c=conv(gid,true);c.tab='primary';sendMsg(gid,{t:'sys',text:m.username+' created the group “'+GNAME+'”'});save();synSoon(300);setTimeout(()=>openChat(gid),200)};
function grpMembersHTML(o){const g=GRP()[o];if(!g)return '';const m=me();return `<div class="sec-t">${g.mem.length} members</div>`+g.mem.map(id=>{const u=U(id);if(!u)return '';return `<div class="row" ${id===m.id?'':`data-a="prof" data-u="${id}" style="cursor:pointer"`}>${av(u,44)}<div class="gr"><b>${esc(id===m.id?'You':u.name||u.username)}</b><small>@${esc(u.username)}${id===g.owner?' · Admin':''}</small></div></div>`}).join('')+`<div style="padding:12px 16px 4px"><button class="btn sec" style="width:100%;color:var(--red)" data-a="gleave" data-u="${o}">Leave group</button></div>`}
ACT.gleave=async el=>{const o=el.dataset.u,g=GRP()[o];if(!g)return;if(!await confirmM('Leave this group?','You will stop receiving its messages.','Leave'))return;const m=me();
 sendMsg(o,{t:'sys',text:m.username+' left',left:m.id});g.gone=true;g.mem=g.mem.filter(z=>z!==m.id);g.ts=Date.now();save();synSoon(200);closeAllPages();inboxUpd()};

/* ===== v15: video upload (compressed on the phone, stored in Supabase Storage) ===== */
function vidProg(t,pc){let o=document.getElementById('vprog');if(t===null){o&&o.remove();return}if(!o){o=document.createElement('div');o.id='vprog';o.innerHTML='<div><b></b><div class="vbar"><i></i></div><small>Keep this screen open</small></div>';document.body.append(o)}o.querySelector('b').textContent=t;o.querySelector('i').style.width=Math.round((pc||0)*100)+'%'}
function vidMeta(url){return new Promise((res,rej)=>{const v=document.createElement('video');v.preload='metadata';v.muted=true;v.playsInline=true;v.onloadedmetadata=()=>res(v);v.onerror=()=>rej(new Error('meta'));v.src=url})}
async function vidMake(file,maxSec){
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){toast("This phone can't compress videos");return null}
 if(file.size>300*1024*1024){toast('That video is too large');return null}
 const url=URL.createObjectURL(file);let v;try{v=await vidMeta(url)}catch(e){URL.revokeObjectURL(url);toast("Couldn't read that video");return null}
 const full=v.duration||0;if(!isFinite(full)||full<=0){URL.revokeObjectURL(url);toast("Couldn't read that video");return null}
 const dur=Math.min(full,maxSec);if(full>maxSec+.5)toast('Only the first '+maxSec+' seconds are used');
 const k=Math.min(1,480/Math.min(v.videoWidth,v.videoHeight)),W=Math.max(2,Math.round(v.videoWidth*k/2)*2),H=Math.max(2,Math.round(v.videoHeight*k/2)*2);
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d');
 const vbr=Math.max(250e3,Math.min(700e3,Math.floor(4e6*8/dur)-64e3));
 vidProg('Loading video… 0%',0);
 try{
  v.muted=false;v.volume=1;v.currentTime=0;await new Promise(r=>{v.onseeked=r;v.currentTime=.05});
  cx.drawImage(v,0,0,W,H);const poster=cv.toDataURL('image/jpeg',.72);
  const stream=cv.captureStream(24);let actx=null;
  try{actx=new (window.AudioContext||window.webkitAudioContext)();actx.resume&&actx.resume();const src=actx.createMediaElementSource(v),dst=actx.createMediaStreamDestination();src.connect(dst);dst.stream.getAudioTracks().forEach(t=>stream.addTrack(t))}catch(e){}
  const mt=['video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));if(!mt)throw new Error('codec');
  const rec=new MediaRecorder(stream,{mimeType:mt,videoBitsPerSecond:vbr,audioBitsPerSecond:64e3});const chunks=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  const done=new Promise(r=>rec.onstop=r);rec.start(500);
  let stop=false;const finish=()=>{if(stop)return;stop=true;try{v.pause()}catch(e){}setTimeout(()=>{try{rec.stop()}catch(e){}},300)};
  let tick=0;const draw=()=>{if(stop)return;cx.drawImage(v,0,0,W,H);const t=v.currentTime;if(t>=dur||v.ended)return finish();vidProg('Loading video… '+Math.round(t/dur*100)+'%',t/dur);if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(draw);else tick=requestAnimationFrame(draw)};
  await v.play();draw();
  const guard=setTimeout(finish,(dur+8)*1000);await done;clearTimeout(guard);cancelAnimationFrame(tick);if(actx)try{actx.close()}catch(e){}
  const blob=new Blob(chunks,{type:'video/webm'});URL.revokeObjectURL(url);vidProg(null);
  if(blob.size<2000){toast('Compression failed');return null}
  if(blob.size>8*1024*1024){toast('Video is still too big. Try a shorter clip.');return null}
  return{blob,poster,dur:Math.round(dur*10)/10}
 }catch(e){URL.revokeObjectURL(url);vidProg(null);toast("Couldn't compress this video");return null}}
async function vidUpload(blob){const m=me();vidProg('Uploading… 0%',0);
 try{const a=await sbToken();if(!a){vidProg(null);toast('Sign in online to upload videos');return null}
  const name=m.id+'/'+rid()+'.webm';
  const ok=await new Promise(res=>{const x=new XMLHttpRequest();x.open('POST',SB_URL+'/storage/v1/object/media/'+name);x.setRequestHeader('Authorization','Bearer '+a);x.setRequestHeader('apikey',SB_KEY);x.setRequestHeader('Content-Type','video/webm');x.setRequestHeader('x-upsert','false');
   x.upload.onprogress=e=>{if(e.lengthComputable)vidProg('Uploading… '+Math.round(e.loaded/e.total*100)+'%',e.loaded/e.total)};x.onload=()=>res(x.status>=200&&x.status<300?1:x.status);x.onerror=()=>res(0);x.send(blob)});
  vidProg(null);
  if(ok!==1){toast(ok===404||ok===400||ok===403?'Video storage is not set up yet':"Couldn't upload the video");return null}
  return SB_URL+'/storage/v1/object/public/media/'+name}catch(e){vidProg(null);toast("Couldn't upload the video");return null}}
async function vidPublishPrep(media){for(const x of media){if(x.vblob){const u=await vidUpload(x.vblob);if(!u)return false;x.vid=u;delete x.vblob}}return true}
ACT.cvid=()=>{const f=$('#vidIn');f.value='';f.onchange=async()=>{const file=f.files[0];if(!file||!CR)return;const v=await vidMake(file,30);if(!v||!CR)return;CR.media=[{src:v.poster,vblob:v.blob,dur:v.dur,vprev:URL.createObjectURL(v.blob)}];updCreate()};f.click()};
/* reel/post videos */
function vidReel(sec){const on=sec.classList.contains('act');let v=sec.querySelector('video.rvid');
 if(!on){if(v){v.pause();v.removeAttribute('src');v.load();v.remove()}return}
 if(!v){v=document.createElement('video');v.className='rvid';v.src=sec.dataset.vid;v.loop=true;v.playsInline=true;v.muted=RMUTE;v.preload='auto';v.setAttribute('playsinline','');sec.querySelector('.rv').after(v)}
 vidSyncAll()}
function vidSyncAll(){const live=TAB==='reels'&&!PG.length&&!document.hidden&&!ST&&!$('.sw:not(.out)')&&!$('.md');
 $$('#v-reels video.rvid').forEach(v=>{const r=v.closest('.reel');v.muted=RMUTE;const go=live&&r.classList.contains('act')&&!r.classList.contains('paused');if(go){if(v.paused)v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}else v.pause()})}
let FSND=false;
function sndApply(){document.querySelectorAll('video.pv').forEach(v=>{v.muted=!FSND});document.querySelectorAll('.pvs').forEach(b=>{b.innerHTML=ic(FSND?'vol':'mute',0,18)})}
const PVO=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(!(v instanceof HTMLVideoElement))return;const sv=me()&&me().s.dataSaver;if(e.isIntersecting&&e.intersectionRatio>.6&&!document.hidden&&!sv){v.preload='auto';v.muted=!FSND;v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})});const b=v.nextElementSibling;if(b&&b.classList.contains('pvb'))b.style.display='none'}else{v.pause()}}),{threshold:[0,.6,1]});
new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;(n.matches&&n.matches('video.pv')?[n]:[...n.querySelectorAll?n.querySelectorAll('video.pv'):[]]).forEach(v=>PVO.observe(v))}))}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const v=e.target.closest&&e.target.closest('.media');if(!v)return;const pv=v.querySelector('video.pv');if(!pv)return;
 if(e.target.closest('.pvs')){e.stopPropagation();FSND=!FSND;sndApply();toast(FSND?'Sound on':'Sound off');return}
 const post=DB.posts.find(x=>x.id===v.dataset.id);
 if(post&&post.type==='reel'&&v.closest('#v-home')){e.stopPropagation();e.preventDefault();ACT.rgo({dataset:{k:'r:'+post.id}});return}
 if(pv.paused){pv.play().catch(()=>{});const b=v.querySelector('.pvb');if(b)b.style.display='none'}else{FSND=!FSND;sndApply();toast(FSND?'Sound on':'Sound off')}},true);

/* ===== v16: push notifications when the app is closed (Web Push) ===== */
const pushSupported=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const u8=b=>{const p='='.repeat((4-b.length%4)%4),r=atob((b+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))};
async function pushKey(){const r=await fetch(SB_URL+'/functions/v1/hyper-handler',{headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY}});if(!r.ok)throw new Error('nofn');const j=await r.json();if(!j.key)throw new Error('nokey');return j.key}
const pTO=(p,ms,n)=>Promise.race([p,new Promise((_,rj)=>setTimeout(()=>rj(new Error(n+' timed out')),ms))]);
const pFail=(step,e)=>textModal('Notifications could not be turned on','<p>Step: '+esc(step)+'</p><p>'+esc((e&&(e.name?e.name+': ':'')+(e.message||''))||'unknown')+'</p><p>Please send this text to the developer.</p>');
async function pushEnable(){if(!pushSupported())return pFail('support',new Error('This browser has no push support'));if(!synOK())return toast('Sign in and go online first');toast('Turning on…');
 let perm;try{perm=await pTO(Notification.requestPermission(),20000,'permission')}catch(e){return pFail('permission',e)}if(perm!=='granted')return toast('Notifications are blocked. Allow them in the browser settings.');
 let key;try{key=await pTO(pushKey(),15000,'server key')}catch(e){return pFail('server key',e)}
 let st='service worker';try{const reg=await pTO(navigator.serviceWorker.ready,10000,'service worker');st='subscription check';let sub=await reg.pushManager.getSubscription();if(sub){const cur=sub.options&&sub.options.applicationServerKey;if(cur&&btoa(String.fromCharCode(...new Uint8Array(cur))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')!==key){await sub.unsubscribe();sub=null}}
  st='subscribe';if(!sub)sub=await pTO(reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(key)}),20000,'subscribe');st='save';
  const j=sub.toJSON?sub.toJSON():sub;const r=await sbq('/rest/v1/push_subs?on_conflict=endpoint',{m:'POST',h:{Prefer:'resolution=merge-duplicates,return=minimal'},b:[{endpoint:j.endpoint,sub:j}]});
  if(!r.ok)return pFail('save',new Error('server answered '+r.s));DB.push={on:true,ep:j.endpoint};save();toast('Notifications are on')}catch(e){pFail(st,e)}}
async function pushDisable(){try{const reg=await navigator.serviceWorker.ready;const sub=await reg.pushManager.getSubscription();if(sub){const ep=sub.endpoint;await sub.unsubscribe();try{await sbq('/rest/v1/push_subs?endpoint=eq.'+encodeURIComponent(ep),{m:'DELETE'})}catch(e){}}}catch(e){}DB.push={on:false};save();toast('Notifications are off')}
TITLES.notif=()=>'Notifications';
TITLES.bkp=()=>'Chat backup';
TITLES.dev=()=>'Devices';
/* ===== QR device linking ===== */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(o*r,n*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)};
const QRBASE='https://souravdey13521-sm.github.io/gramly/';
const b64u=t=>btoa(unescape(encodeURIComponent(t))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function qrParse(h){const m=/[#&]qr=([A-Za-z0-9_-]+)/.exec(h||'');if(!m)return null;try{const o=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')))));return o&&o.t&&o.d&&o.x&&o.y?o:null}catch(e){return null}}
async function qrMake(){const m=me(),k=DB.e2&&DB.e2[m.id];if(!k||!k.priv)throw new Error('Turn on end-to-end encryption first: send or open a chat once, then try again.');
 const tok=await sbToken(m.id);if(!tok)throw new Error('Please log in again.');
 const r=await fetch(SB_URL+'/functions/v1/hyper-handler',{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY,Authorization:'Bearer '+tok},body:JSON.stringify({op:'qr'})});
 let j={};try{j=await r.json()}catch(e){}if(!r.ok||!j.th)throw new Error(j.err||'The server could not make a code. Update the server function first.');
 return QRBASE+'#qr='+b64u(JSON.stringify({t:j.th,d:k.priv.d,x:k.pub.x,y:k.pub.y}))}
ACT.devqr=async()=>{if(!synOK())return toast('Go online first');let url;toast('Making code…');try{url=await qrMake()}catch(e){return textModal('Could not make the code',esc(e.message))}
 const q=qrcode(0,'L');q.addData(url);q.make();let left=120;
 const md=modal(`<h3>Link a new device</h3><p class="sub" style="margin:0 0 10px">On the new phone, open the camera app, scan this code and tap the link it shows. Don't share this screen with anyone.</p><div style="background:#fff;padding:10px;border-radius:14px;margin:auto;width:min(78vw,300px)">${q.createSvgTag({cellSize:4,margin:0,scalable:true})}</div><p class="sub" id="qrt" style="text-align:center;margin:10px 0 0">Valid for 2:00</p><div class="bt"><button data-r="1" class="p">Done</button></div>`);
 const iv=setInterval(()=>{if(!md.isConnected){clearInterval(iv);return}left--;const t=$('#qrt',md);if(t)t.textContent=left>0?'Valid for '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'Expired';if(left<=0){clearInterval(iv);md.remove()}},1000);
 md.addEventListener('click',e=>{if(e.target.closest('[data-r]')){clearInterval(iv);md.remove()}})};
async function qrLogin(pl){toast('Logging in…');
 let v=await sbRaw('/auth/v1/verify',{m:'POST',b:{type:'magiclink',token_hash:pl.t}});
 if(!v.ok||!v.j||!v.j.access_token)v=await sbRaw('/auth/v1/verify',{m:'POST',b:{type:'email',token_hash:pl.t}});
 if(!v.ok||!v.j||!v.j.access_token)return toast('This QR code is expired or was already used');
 const j=v.j,uid=j.user.id;DB.tok=DB.tok||{};DB.tok[uid]=tokOf(j);DB.e2=DB.e2||{};
 let wrap;try{const r=await sbRaw('/rest/v1/docs?select=data&coll=eq.priv&id=eq.'+uid,{h:{Authorization:'Bearer '+j.access_token}});const w=r.j&&r.j[0]&&r.j[0].data&&r.j[0].data.e2;wrap=w&&w.wrap}catch(e){}
 DB.e2[uid]={pub:{kty:'EC',crv:'P-256',x:pl.x,y:pl.y,ext:true,key_ops:[]},priv:{kty:'EC',crv:'P-256',x:pl.x,y:pl.y,d:pl.d,ext:true,key_ops:['deriveBits']},wrap};
 let u=U(uid);if(!u){let d=null;try{const r=await sbRaw('/rest/v1/docs?select=data&coll=eq.profile&id=eq.'+uid,{h:{Authorization:'Bearer '+j.access_token}});d=r.j&&r.j[0]&&r.j[0].data}catch(e){}
  const em=(j.user.email||'').toLowerCase();if(d){u=userFromDoc(uid,d);u.ae=u.ae||em;u.email=u.email||em}else{const md=j.user.user_metadata||{};u=mkUser({id:uid,name:md.name||'User',username:md.un||em.split('@')[0].replace(/[^a-z0-9._]/g,'').slice(0,30)||'user',email:em,ae:em})}
  DB.users.push(u)}
 DB.session=u.id;save();flush();enterApp();synSoon(100)}
ACT.qrscan=()=>scanQR('Scan the QR code shown on your other device','',raw=>{const p=qrParse(raw.split('#')[1]?'#'+raw.split('#')[1]:'');if(p){qrLogin(p);return true}return false});
let QRP=qrParse(location.hash);if(QRP)try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}

/* ---- devices: max 2 per account ---- */
const DEVID=(()=>{try{let d=localStorage.getItem('gramly.dev');if(!d){d='d'+Math.random().toString(36).slice(2,10)+Date.now().toString(36);localStorage.setItem('gramly.dev',d)}return d}catch(e){return 'dx'+Math.random().toString(36).slice(2,10)}})();
function devName(){const u=navigator.userAgent;const m=(u.match(/Android[^;)]*;\s*([^;)]+)/)||[])[1];return ((m&&m.trim().length>2&&m.trim()!=='K')?m:null||(/iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Windows/.test(u)?'Windows PC':/Macintosh/.test(u)?'Mac':/Android/.test(u)?'Android phone':'Phone')).trim().slice(0,30)}
async function devList(){const m=me();if(!m)return null;const r=await sbq('/rest/v1/docs?select=id,data,updated_at&coll=eq.dev&deleted=eq.false&owner=eq.'+m.id).catch(()=>null);return r&&r.ok&&Array.isArray(r.j)?r.j.filter(x=>x.data):null}
function devSince(uid){DB.devSince=DB.devSince||{};if(DB.devSince[uid]==null)DB.devSince[uid]=Date.now();return DB.devSince[uid]}
async function devPutRaw(id,data,del){const r=await sbq('/rest/v1/docs?on_conflict=coll,id',{m:'POST',h:{Prefer:'resolution=merge-duplicates,return=minimal'},b:[{coll:'dev',id,to_uid:null,data:del?null:data,deleted:!!del}]}).catch(()=>null);return !!(r&&r.ok)}
async function devPut(id,del){const m=me();return devPutRaw(id,{n:devName(),ts:Date.now(),since:m?devSince(m.id):Date.now(),r:m?ROLE(m.id):'f'},del)}
function devForceOut(msg){const u0=DB.session;resetUI();if(DB.tok)delete DB.tok[DB.session];if(DB.role&&u0)delete DB.role[u0];DB.session=null;flush();showAuth('login');if(msg)toast(msg)}
async function devCheck(){const m=me();if(!m||!synOK())return;try{const L=await devList();if(!L)return;DB.devReg=DB.devReg||{};DB.devSince=DB.devSince||{};DB.mirror=DB.mirror||{};DB.role=DB.role||{};DB.cut=DB.cut||{};
 const fresh=x=>Date.now()-(x.data.ts||0)<30*864e5;const mine=L.find(x=>x.id===DEVID);
 if(mine){DB.devReg[m.id]=1;DB.devSince[m.id]=mine.data.since!=null?mine.data.since:0;
  if(ROLE(m.id)==='l'&&mine.data.r==='f'&&mine.data.ap){DB.role[m.id]='f';DB.cut[m.id]=0;delete SYS.cur[m.id];sysSave();toast('Linked! Your chats are syncing.');synSoon(200);if(typeof refreshTop==='function')refreshTop()}
  const cnt=L.filter(x=>fresh(x)&&(x.id===DEVID?ROLE(m.id)!=='l':x.data.r!=='l')).length;
  const on=ROLE(m.id)==='f'&&cnt>=2;if(!!DB.mirror[m.id]!==on){DB.mirror[m.id]=on;synSoon(300)}
  if(Date.now()-(mine.data.ts||0)>36e5||mine.data.r!==ROLE(m.id)||mine.data.since==null)await devPut(DEVID);
  save();return}
 if(DB.devReg[m.id]){const q=await sbq('/rest/v1/docs?select=deleted&coll=eq.dev&id=eq.'+DEVID).catch(()=>null);if(!q||!q.ok||!Array.isArray(q.j))return;if(q.j[0]&&q.j[0].deleted){delete DB.devReg[m.id];delete DB.role[m.id];save();return devForceOut('You were logged out from another device')}}
 const act=L.filter(fresh);
 if(act.length<2){if(await devPut(DEVID)){DB.devReg[m.id]=1;save()}return}
 const md=modal(`<h3>Device limit reached</h3><p>Your account is already logged in on 2 devices. Log out one of them to use Muhu here.</p><div class="fl">${act.map(x=>`<div class="row" style="padding:8px 0"><div class="gr"><b>${esc(x.data.n||'Device')}</b><small>Last active ${ago(x.data.ts||0,1)}</small></div><button class="btn sm sec" data-did="${esc(x.id)}">Log out</button></div>`).join('')}</div><div class="bt"><button data-did="">Log out here</button></div>`);
 md.addEventListener('click',async e=>{const b=e.target.closest('[data-did]');if(!b)return;const id=b.dataset.did;if(!id){md.remove();return devForceOut()}b.disabled=true;await devPut(id,true);if(await devPut(DEVID)){DB.devReg[m.id]=1;save()}md.remove();toast('Logged out the other device')})}catch(e){}}
SP.dev=()=>`<div class="sec-s" style="padding-top:12px">These are the phones logged in to your account (up to 2). To link a phone for chats, open Messages, tap the gear, then Devices.</div><div id="devl"><div class="sec-s">Loading…</div></div>`;
TITLES.dmdev=()=>'Devices';
SP.dmdev=()=>{const full=!lim();return `<div class="sec-s" style="padding-top:12px">${full?'To use chats on another phone, log in there with your password, open Messages, tap the gear, then Devices. Then scan its code here.':'This phone is not linked yet. Show the code below to your main phone.'}</div>${full?`<button class="sr" data-a="lnkscan">${ic('cam',0,24)}<div class="gr">Scan QR code<small>Scan the code shown on your other phone</small></div></button>`:`<button class="sr" data-a="openlnk">${ic('lock',0,24)}<div class="gr">Link this device<small>Show a QR code for your main phone to scan</small></div></button>`}`};
async function devPage(){const el=$('#devl');if(!el)return;const L=await devList();if(!$('#devl'))return;if(!L){$('#devl').innerHTML='<div class="sec-s">Could not load devices. Check your connection.</div>';return}
 $('#devl').innerHTML=L.map(x=>`<div class="row" style="padding:10px 16px"><div class="gr"><b>${esc(x.data.n||'Device')}${x.id===DEVID?' · This device':''}${x.data.r==='l'?' · Not linked':''}</b><small>Last active ${ago(x.data.ts||0,1)}</small></div>${x.id===DEVID?'':`<button class="btn sm sec" data-a="devout" data-id="${esc(x.id)}">Log out</button>`}</div>`).join('')||'<div class="sec-s">No devices yet.</div>'}

TITLES.lnk=()=>'Link this device';
SP.lnk=()=>`<div style="padding:16px;text-align:center"><div class="sub" style="margin:0 0 12px">On your main phone open <b>Settings → Devices → Scan QR code</b> and scan this code.</div><div id="lnkq" style="background:#fff;padding:12px;border-radius:16px;margin:auto;width:min(80vw,300px);min-height:200px"></div><p class="sub" id="lnkt" style="margin:12px 0 0">Valid for 5:00</p><button class="btn sec" data-a="lnknew" style="margin-top:12px">New code</button></div><div class="sec-s" style="padding-top:4px">After your main phone scans the code, your chats are copied here and both phones work together.</div><button class="sr" data-a="lnkotp">${ic('at',0,24)}<div class="gr">Verify with an email code<small>Use messages here without old chats</small></div></button>`;
let LNK={iv:0,n:'',e:0};
function lnkParse(h){const m=/[#&]lnk=([A-Za-z0-9_-]+)/.exec(h||'');if(!m)return null;try{const t=m[1].replace(/-/g,'+').replace(/_/g,'/');const o=JSON.parse(decodeURIComponent(escape(atob(t+'='.repeat((4-t.length%4)%4)))));return o&&o.u&&o.d&&o.n&&o.e?o:null}catch(e){return null}}
function lnkStart(){const el=$('#lnkq');if(!el)return;const m=me();LNK.n=Math.random().toString(36).slice(2,10);LNK.e=Date.now()+300000;el.style.opacity='';
 const url=location.origin+location.pathname+'#lnk='+b64u(JSON.stringify({u:m.id,d:DEVID,n:LNK.n,e:LNK.e}));
 const q=qrcode(0,'L');q.addData(url);q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true});
 clearInterval(LNK.iv);let tk=0;LNK.iv=setInterval(()=>{const t=$('#lnkt');if(!t||!el.isConnected){clearInterval(LNK.iv);return}const left=Math.max(0,Math.round((LNK.e-Date.now())/1000));
  t.textContent=left?'Valid for '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'Expired. Tap New code.';if(!left)el.style.opacity='.25';
  if(++tk%3===0&&left)devCheck().then(()=>{if(!lim()){clearInterval(LNK.iv);popPage()}})},1000)}
ACT.lnknew=()=>lnkStart();
ACT.openlnk=()=>openSP('lnk');
async function lnkApprove(p){const m=me();if(!m)return;if(lim())return toast(LIMMSG);if(p.u!==m.id)return toast('This code belongs to a different account');if(Date.now()>p.e)return toast('This code has expired. Make a new one.');if(p.d===DEVID)return toast('This is the same phone');
 const L=await devList();if(!L)return toast("Can't reach the server. Check your internet.");const row=L.find(x=>x.id===p.d);if(!row)return toast('That phone is not logged in to your account');
 if(!await devPutRaw(p.d,Object.assign({},row.data,{r:'f',ap:p.n,ts:row.data.ts})))return toast('Could not link. Try again.');
 DB.mirror=DB.mirror||{};DB.mirror[m.id]=true;save();synSoon(200);toast('Linked! Your chats are copying to '+(row.data.n||'the other phone'))}
ACT.lnkotp=async()=>{const m=me();const em=((m.ae&&!isSynAe(m.ae)?m.ae:m.email)||'').toLowerCase();if(!mailRe.test(em))return toast('No email found for this account');
 try{await sbOtp(em)}catch(e){return toast(e.message)}
 for(let i=0;i<4;i++){const r=await ask('Verify with an email code',[{ph:'6-digit code',max:8}],'Verify','Code sent to '+em+'. Old chats will not appear on this phone.');if(!r)return;
  let s2;try{s2=await sbVerifyAny(em,r[0].trim())}catch(e){toast(e.message);continue}
  if(!s2.user||s2.user.id!==m.id)return toast('This code is for a different account');
  DB.tok[m.id]=tokOf(s2);DB.role[m.id]='f';DB.cut[m.id]=Date.now();delete SYS.cur[m.id];sysSave();await devPut(DEVID);save();synSoon(200);toast('Verified. Messages are on. Old chats will not appear here.');popPage();return}};
async function scanQR(hint,sub,onCode){if(!('BarcodeDetector' in window)||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return toast('Scanner not supported here. Scan the code with your phone camera app and tap the link.');
 let st;try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}})}catch(e){return toast('Camera is blocked. Allow the camera for this site in Chrome, or scan with your phone camera app.')}
 const md=document.createElement('div');md.className='qrfs';md.innerHTML=`<video id="qrv" playsinline muted></video><div class="qrfr"></div><button class="qrx" data-r="1" aria-label="Close">${ic('x',0,26)}</button><div class="qrh">${esc(hint)}<small>${esc(sub)}</small></div>`;$('#layer').append(md);
 const v=$('#qrv',md);v.srcObject=st;v.play().catch(()=>{});let stop=0;const end=()=>{stop=1;st.getTracks().forEach(t=>t.stop());md.remove()};
 md.addEventListener('click',e=>{if(e.target.closest('[data-r]'))end()});
 const det=new BarcodeDetector({formats:['qr_code']});
 const loop=async()=>{if(stop||!md.isConnected)return end();try{const r=await det.detect(v);for(const x of r){if(onCode(x.rawValue||'')){end();return}}}catch(e){}setTimeout(loop,250)};loop()}
ACT.lnkscan=()=>scanQR('Scan the code shown on your other phone','Other phone: Settings → Link this device',raw=>{const p=lnkParse(raw.includes('#')?'#'+raw.split('#')[1]:'');if(p){lnkApprove(p);return true}return false});
let LNKP=lnkParse(location.hash);if(LNKP)try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
ACT.devout=async el=>{if(!await confirmM('Log out this device?','It will be logged out the next time it is online.','Log out',true))return;await devPut(el.dataset.id,true);toast('Device logged out');devPage()};
SP.bkp=()=>`<div class="sec-s" style="padding-top:12px">Save your chats to a file, protected by a password you choose. After resetting your password or switching phones, restore them from the file. Keep the file and the password safe: nobody can recover them for you.</div><button class="sr" data-a="bkpout">${ic('archive',0,24)}<div class="gr">Save backup file</div></button><button class="sr" data-a="bkpin">${ic('plus',0,24)}<div class="gr">Restore from backup file</div></button><input type="file" id="bkpF" accept=".gbk,.json,application/json" hidden>`;
ACT.bkpout=async()=>{const m=me();const p=await askNew('Backup password','Choose a backup password (6+ characters)',/^.{6,60}$/,'Use at least 6 characters');if(!p)return;
 const chats={};Object.entries(DB.dms).forEach(([k,c])=>{if(k.startsWith(m.id+'|'))chats[k]=c});const grp=(DB.groups||{});
 const pl={v:1,uid:m.id,chats,groups:grp,ts:Date.now()};const w=await e2Wrap(pl,p);
 const bl=new Blob([JSON.stringify({gramly:1,w})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='muhu-backup-'+new Date().toISOString().slice(0,10)+'.gbk';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Backup saved to Downloads')};
ACT.bkpin=()=>{const f=$('#bkpF');f.value='';f.onchange=async()=>{const fl=f.files[0];if(!fl)return;let j;try{j=JSON.parse(await fl.text());if(!j.w)throw 0}catch(e){return toast('This is not a Muhu backup file')}
 const r=await ask('Backup password',[{ph:'Password',type:'password'}],'Restore');if(!r)return;let pl;try{pl=await e2Unwrap(j.w,r[0])}catch(e){return toast('Wrong password')}
 const m=me();if(pl.uid!==m.id)return toast('This backup belongs to another account');let n=0;
 Object.entries(pl.chats||{}).forEach(([k,c])=>{const cur=DB.dms[k];if(!cur){DB.dms[k]=c;n+=c.msgs.length;return}const have=new Set(cur.msgs.map(x=>x.id));c.msgs.forEach(x=>{if(!have.has(x.id)){cur.msgs.push(Object.assign({},x,{nosrv:true}));n++}});cur.msgs.sort((a,b)=>a.ts-b.ts)});
 DB.groups=Object.assign({},pl.groups||{},DB.groups||{});save();toast('Restored '+n+' messages');if(typeof refreshTop==='function')refreshTop()};f.click()};
SP.notif=()=>{const on=!!(DB.push&&DB.push.on)&&(!pushSupported()||Notification.permission==='granted');const sup=pushSupported();
 return `<div class="sec-s" style="padding-top:12px">Get a notification for new messages and incoming calls even when Muhu is closed. Notifications only say who wrote, never what. Your messages stay end-to-end encrypted.</div>${sup?`<div class="sr" data-a="pushsw"><div class="gr">Notifications on this phone<small>${on?'On':Notification.permission==='denied'?'Blocked in browser settings':'Off'}</small></div><span class="sw2 ${on?'on':''}"></span></div>${on?`<div style="padding:8px 16px"><button class="btn sec sm" data-a="pushtest">Send a test notification</button></div>`:''}`:`<div class="sec-s">This browser does not support notifications. Install Muhu from Chrome to the home screen.</div>`}`};
ACT.pushsw=async()=>{if(DB.push&&DB.push.on)await pushDisable();else await pushEnable();refreshTop()};
ACT.pushtest=async()=>{try{const reg=await navigator.serviceWorker.ready;await reg.showNotification('Muhu',{body:'Notifications are working 🎉',icon:'./icon-192.png',tag:'test'})}catch(e){toast("Couldn't show a notification")}};

['svreply','svqa','svemo','svshare','cpost','creply','shgo','vcall','gnew','newmsg','csend','cimg','ccam','cfile','crec','mreply'].forEach(k=>{const f=ACT[k];if(f)ACT[k]=(el,e)=>lim()?toast(LIMMSG):f(el,e)});
window.__gramly=1;

/* pull to refresh */
(()=>{let P=null,I=null;const ind=()=>{if(!I){I=document.createElement('div');I.className='ptr';I.innerHTML='<svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="10" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="40 24" stroke-linecap="round"/></svg>';document.body.append(I)}return I};
 const kind=t=>{const e=t.closest&&t.closest('#hs,#rs,.pgb');if(!e||!e.parentElement)return null;if(e.id==='hs')return {e,k:'h'};if(e.id==='rs')return {e,k:'r'};if(e.querySelector('#cvl'))return {e,k:'m'};return null};
 document.addEventListener('touchstart',e=>{P=null;if(!DB||!DB.session||e.touches.length!==1||$('.md')||$('.sw:not(.out)'))return;const k=kind(e.target);if(k&&k.e.scrollTop<=0)P={k:k.k,y:e.touches[0].clientY,x:e.touches[0].clientX,d:0}},{passive:true});
 document.addEventListener('touchmove',e=>{if(!P)return;const d=e.touches[0].clientY-P.y;if(Math.abs(e.touches[0].clientX-P.x)>Math.abs(d)||d<=0){P.d=0;if(I)I.style.opacity=0;return}P.d=d;const i=ind();i.style.opacity=Math.min(1,d/90);i.style.transform=`translate(-50%,${Math.min(d,110)*.6}px) rotate(${d*3}deg)`},{passive:true});
 document.addEventListener('touchend',()=>{const p=P;P=null;if(!p)return;const i=I;if(i){i.style.opacity=0}if(p.d>90)ptrGo(p.k)},{passive:true});
 let BUSY=0;const spin=on=>{const i=ind();i.style.transition='opacity .2s';i.style.opacity=on?1:0;i.style.transform='translate(-50%,56px)';i.firstElementChild.style.animation=on?'spin .8s linear infinite':''};
 async function ptrGo(k){if(BUSY)return;BUSY=1;spin(true);let ok=true;try{ok=await Promise.race([synNow(),new Promise(r=>setTimeout(()=>r(false),12000))])}catch(e){ok=false}
  try{DB.posts.forEach(p=>{delete p._j});if(k==='h')renderHome(false,true);else if(k==='r'){RSES[RTAB].order=[];RSIG='';renderReels()}else inboxUpd();updBadges()}catch(e){}
  spin(false);BUSY=0;toast(ok?'Up to date':(synOK()?"Couldn't refresh. Try again":'You are offline'))}})();
async function synNow(){if(!synOK())return false;let t=0;while(SYN.busy&&t++<40)await new Promise(r=>setTimeout(r,250));await synRun();return SYN.fail===0}

ACT.scimg=el=>{const S=SCR.S,x=SCR.pendImg;closeSheets();if(!x)return;S.stk.push({k:'img',src:x,shape:el.dataset.sh,x:50,y:45,z:1});SCR.pendImg=null;scd()};
ACT.scemo=el=>{const S=SCR.S;closeSheets();S.stk.push({k:'emo',e:el.dataset.e,x:50,y:42+rnd(16),z:1.4});scd()};

/* long-press chat menu (WhatsApp style) */
(()=>{let tm=0,sx=0,sy=0,lp=0,CTX='list';const cl=()=>{clearTimeout(tm);tm=0};
 const refresh=()=>{closeSheets();if(CTX==='list'){inboxUpd();return}const f={lock:lkOpen,arch:archOpen,hid:hidOpen}[CTX];if(f&&PG.length){popPage();f()}inboxUpd()};
 const menu=(o,ctx)=>{const c=conv(o,true),u=U(o);if(!u)return;CTX=ctx;lp=Date.now();const li=(a,i,t,red)=>`<button class="li ${red?'red':''}" data-a="${a}" data-u="${o}">${ic(i,0,22)}<div class="gr">${t}</div></button>`;
  sheet(()=>`<div class="sh-t">${esc(c.nick||u.name||u.username)}</div>${ctx==='list'?li('lppin','pin',c.pin?'Unpin chat':'Pin chat'):''}${li('lpmute','bell',c.muted?'Unmute':'Mute notifications')}${li('lpunr','msg','Mark as read')}${ctx==='hid'?'':li('lparc','dl',c.arch?'Unarchive chat':'Archive chat')}${ctx==='hid'?'':li('lplock','lock',c.lock?'Unlock chat':'Lock chat')}${li('lphide','eyeoff',c.hid?'Unhide chat':'Hide chat')}${li('lpdel','trash','Delete chat',1)}`)};
 const sel='.cv[data-lp]';
 document.addEventListener('touchstart',e=>{cl();const b=e.target.closest&&e.target.closest(sel);if(!b||e.touches.length!==1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;tm=setTimeout(()=>{tm=0;if(navigator.vibrate)try{navigator.vibrate(15)}catch(_){}menu(b.dataset.u,b.dataset.lp)},500)},{passive:true});
 document.addEventListener('touchmove',e=>{if(tm&&(Math.abs(e.touches[0].clientX-sx)>10||Math.abs(e.touches[0].clientY-sy)>10))cl()},{passive:true});
 document.addEventListener('touchend',cl,{passive:true});document.addEventListener('touchcancel',cl,{passive:true});
 document.addEventListener('contextmenu',e=>{const b=e.target.closest&&e.target.closest(sel);if(b){e.preventDefault();menu(b.dataset.u,b.dataset.lp)}});
 document.addEventListener('click',e=>{if(Date.now()-lp<700&&e.target.closest&&e.target.closest(sel))e.stopPropagation(),e.preventDefault()},true);
 ACT.lppin=el=>{const c=conv(el.dataset.u,true);c.pin=!c.pin;save();refresh()};
 ACT.lpmute=el=>{const c=conv(el.dataset.u,true);c.muted=!c.muted;save();refresh();toast(c.muted?'Muted':'Unmuted')};
 ACT.lpunr=el=>{const c=conv(el.dataset.u,true);c.msgs.forEach(x=>{if(x.from!==me().id)x.read=true});save();refresh()};
 ACT.lparc=el=>{const c=conv(el.dataset.u,true);c.arch=!c.arch;save();refresh();toast(c.arch?'Chat archived':'Chat unarchived')};
 ACT.lplock=async el=>{const c=conv(el.dataset.u,true),k=lkCfg();if(!c.lock&&!k.pin&&!k.bio){closeSheets();toast('First set a lock PIN');await ACT.lkpin();if(!lkCfg().pin)return}c.lock=!c.lock;if(c.lock&&k.mode==='off')k.mode='exit';save();refresh();toast(c.lock?'Chat locked':'Chat unlocked')};
 ACT.lphide=el=>hideChat(el.dataset.u,0);
 ACT.lpdel=async el=>{const o=el.dataset.u;closeSheets();if(await confirmM('Delete chat?','This removes the conversation from your inbox.','Delete',true)){delete DB.dms[ckey(o)];save();refresh();toast('Chat deleted')}};
 window.hideChat=async(o,fromChat)=>{const c=conv(o,true),k=lkCfg();closeSheets();if(!c.hid&&!k.hpw){toast('First set a hidden-chats password');await ACT.lkhpw();if(!lkCfg().hpw)return}c.hid=!c.hid;save();toast(c.hid?'Chat hidden. Type your hidden-chats password in the search box, press Enter, then tap Hidden chats':'Chat unhidden');if(c.hid&&fromChat){let n=8;while(n--&&PG.length&&!PG[PG.length-1].dm)popPage()}refresh()};
 ACT.ihide=el=>hideChat(el.dataset.u,1)})();
