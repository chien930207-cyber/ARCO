/*
Music notation glyph artwork based on Noto Music.
Copyright 2018 Google Inc. All Rights Reserved.
SIL Open Font License, Version 1.1.
Only a few glyph outlines are rendered as SVG artwork; no font file is distributed.

PREAMBLE

The goals of the Open Font License (OFL) are to stimulate
worldwide development of collaborative font projects,
to support the font creation efforts
of academic and linguistic communities,
and to provide a free and open framework
in which fonts may be shared and improved
in partnership with others.

The OFL allows the licensed fonts to be used, studied,
modified and redistributed freely
as long as they are not sold by themselves.
The fonts, including any derivative works,
can be bundled, embedded,
redistributed and/or sold with any software
provided that any reserved names are not used
by derivative works.
The fonts and derivatives, however,
cannot be released under any other type of license.
The requirement for fonts to remain under this license
does not apply to any document
created using the fonts or their derivatives.

DEFINITIONS

"Font Software" refers to the set of files
released by the Copyright Holder(s) under this license
and clearly marked as such.
This may include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such
after the copyright statement(s).

"Original Version" refers to the collection
of Font Software components
as distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative
made by adding to, deleting, or substituting - -
in part or in whole - -
any of the components of the Original Version,
by changing formats
or by porting the Font Software to a new environment.

"Author" refers to any designer, engineer, programmer,
technical writer or other person
who contributed to the Font Software.

PERMISSION & CONDITIONS

Permission is hereby granted, free of charge,
to any person obtaining a copy of the Font Software,
to use, study, copy, merge, embed, modify, redistribute,
and sell modified and unmodified copies of the Font Software,
subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions,
may be sold by itself.

2) Original or Modified Versions of the Font Software
may be bundled, redistributed and/or sold with any software,
provided that each copy contains the above copyright notice
and this license.
These can be included either as stand-alone text files,
human-readable headers or in the appropriate
machine-readable metadata fields within text or binary files
as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use
the Reserved Font Name(s)
unless explicit written permission is granted
by the corresponding Copyright Holder.
This restriction only applies to the primary font name
as presented to the users.

4) The name(s) of the Copyright Holder(s)
or the Author(s) of the Font Software
shall not be used to promote,
endorse or advertise any Modified Version,
except to acknowledge the contribution(s)
of the Copyright Holder(s) and the Author(s)
or with their explicit written permission.

5) The Font Software,
modified or unmodified, in part or in whole,
must be distributed entirely under this license,
and must not be distributed under any other license.
The requirement for fonts to remain under this license
does not apply to any document
created using the Font Software.

TERMINATION

This license becomes null and void
if any of the above conditions are not met.

DISCLAIMER

THE FONT SOFTWARE IS PROVIDED "AS IS",
WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED,
INCLUDING BUT NOT LIMITED TO
ANY WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT.
IN NO EVENT SHALL THE COPYRIGHT HOLDER BE LIABLE
FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT,
INCIDENTAL, OR CONSEQUENTIAL DAMAGES,
WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
ARISING FROM, OUT OF THE USE OR INABILITY TO USE
THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.
*/
/* ARCO production runtime. */
window.ArcoLoader = (() => {
 const cache = new Map();
 function load(src) {
  if (cache.has(src)) return cache.get(src);
  const p = new Promise((resolve, reject) => {
   const s = document.createElement('script');
   s.src = src;
   s.async = true;
   s.onload = () => resolve();
   s.onerror = () => { cache.delete(src); s.remove(); reject(new Error('Failed to load ' + src)); };
   document.head.appendChild(s);
  });
  cache.set(src, p);
  return p;
 }
 return {
  duelBank: () => window.ARCO_DUEL_DATA ? Promise.resolve() : load('./data/duel-bank.js'),
  legacyQuestions: () => window.ARCO_LEGACY_QUESTIONS ? Promise.resolve() : load('./data/legacy-questions.js'),
  locale: lang => (lang !== 'en' && lang !== 'de') || window.ARCO_LOCALE_PACKS?.[lang]
   ? Promise.resolve()
   : load('./data/locale-' + lang + '.js')
 };
})();

window.ArcoAnalytics = (() => {
 const id = (document.querySelector('meta[name="arco-ga-id"]')?.content || '').trim();
 const validId = /^G-[A-Z0-9]{6,16}$/i.test(id);
 const httpOrigin = location.protocol === 'http:' || location.protocol === 'https:';
 const enabled = validId && httpOrigin;
 const reportedMatches = new Set();
 let initialized = false, lastRoute = '';

 function init() {
  if (!enabled || initialized) return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
   window.gtag = function gtag() { window.dataLayer.push(arguments); };
  }
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: false, anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  s.onerror = () => { s.remove(); };
  document.head.appendChild(s);
 }

 function track(name, params = {}) {
  if (!enabled || !name) return;
  init();
  try { window.gtag?.('event', String(name), params); } catch (_) {}
 }

 function page(route) {
  const clean = String(route || 'home').replace(/^#/, '');
  if (!enabled || clean === lastRoute) return;
  lastRoute = clean;
  track('page_view', {
   page_title: document.title,
   page_location: location.href,
   page_path: location.pathname + '#' + clean,
   screen_name: clean.split('/')[0]
  });
 }

 function duelComplete(matchId, params) {
  if (!matchId || reportedMatches.has(matchId)) return;
  reportedMatches.add(matchId);
  if (reportedMatches.size > 100) reportedMatches.delete(reportedMatches.values().next().value);
  track('duel_complete', params);
 }

 init();
 return {
  enabled: () => enabled,
  id: () => (validId ? id : ''),
  page,
  track,
  duelComplete
 };
})();

;
/* Original script block 04 . */
/* ARCO_DATA loaded via ./data/curriculum.js */

;
/* Original script block 05 . */
'use strict';
// Locally synthesized demonstrations: no recordings, autoplay, or external audio dependencies.
window.ArcoAudio=(()=>{
 let ctx=null, voices=[], timers=[], generation=0, settings=()=>({volume:.28,sfx:true}), notify=()=>{}, onStop=()=>{};
 async function context(){
  const Constructor=window.AudioContext||window.webkitAudioContext;
  if(!Constructor){notify('這個瀏覽器不支援試聽，請改用 Chrome、Edge 或 Safari。');return null;}
  if(!ctx||ctx.state==='closed')ctx=new Constructor();
  // Resume on a user gesture, including interruption after switching apps.
  if(ctx.state==='suspended'||ctx.state==='interrupted')await ctx.resume();
  if(ctx.state!=='running'){notify('聲音暫時無法播放，請再點一次琴鍵。');return null;}
  return ctx;
 }
 function note(c,midi,start,duration,volume=1,percussive=false){
  if(!Number.isFinite(midi)||midi<0||midi>127)return;
  const envelope=c.createGain();envelope.connect(c.destination);
  const gain=Math.min(.22,Math.max(0,Number(settings().volume)||0)*.24)*volume;
  if(gain<=0){envelope.disconnect();return;}
  const attack=percussive?.003:.012;
  envelope.gain.setValueAtTime(0,start);envelope.gain.linearRampToValueAtTime(gain,start+attack);
  envelope.gain.exponentialRampToValueAtTime(Math.max(.0001,gain*.38),start+Math.max(.04,duration*.45));
  envelope.gain.exponentialRampToValueAtTime(.0001,start+duration+.14);
  const oscillators=[];
  [1,2,3].forEach((harmonic,i)=>{
   const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=440*Math.pow(2,(midi-69)/12)*harmonic;g.gain.value=[1,.28,.09][i];o.connect(g);g.connect(envelope);o.start(start);o.stop(start+duration+.18);oscillators.push(o);
  });
  const voice={oscillators,envelope};voices.push(voice);
  oscillators[0].onended=()=>{envelope.disconnect();voices=voices.filter(x=>x!==voice);};
 }
 function stop(){generation++;timers.forEach(clearTimeout);timers=[];voices.forEach(v=>{try{v.envelope.gain.cancelScheduledValues(0);v.envelope.gain.value=0;v.oscillators.forEach(o=>{try{o.stop();}catch(e){}});}catch(e){}});voices=[];onStop();document.dispatchEvent(new Event('arco:audio-stop'));}
 async function play(demo,{onNote=null,onEnd=null}={}){
  stop();const token=generation;let c;try{c=await context();}catch(e){notify('無法啟用聲音，請再點一次播放。');return;}
  if(!c||token!==generation)return;
  const events=Array.isArray(demo?.events)?demo.events:[];
  if(events.length)document.dispatchEvent(new Event('arco:audio-start'));
  let end=0;
  events.forEach(e=>{
   if(!Array.isArray(e.notes))return;
   e.notes.forEach(n=>note(c,n,c.currentTime+.06+e.at,e.dur,(e.vel??.8)/Math.sqrt(e.notes.length),e.dur<.12));
   end=Math.max(end,e.at+e.dur+.2);
   if(onNote)timers.push(setTimeout(()=>{if(token===generation)onNote(e.notes);},60+e.at*1000));
  });
  timers.push(setTimeout(()=>{if(token===generation){onStop();document.dispatchEvent(new Event('arco:audio-stop'));if(onEnd)onEnd();}},(end+.1)*1000));
 }
 async function key(midi){document.dispatchEvent(new Event('arco:audio-key'));const token=generation;try{const c=await context();if(c&&token===generation)note(c,Number(midi),c.currentTime+.008,.7,.85);}catch(e){notify('聲音尚未啟用，請再點琴鍵。');}}
 async function effect(correct){if(!settings().sfx)return;const token=generation;try{const c=await context();if(!c||token!==generation)return;[correct?76:60,correct?79:58].forEach((n,i)=>note(c,n,c.currentTime+i*.07,.12,.3));}catch(e){}}
 return {getContext:context,configure(options){settings=options.settings||settings;notify=options.notify||notify;onStop=options.onStop||onStop;},play,key,effect,stop};
})();

;
/* Original script block 06 . */
"use strict";
/** ARCO's 24-unit outline icons: optical padding, rounded joins, one weight.
 *  Icons are decorative; their parent controls always carry text/aria-labels. */
window.ArcoIcons = (() => {
  const paths = {
    ai: 'M8 3v3m8-3v3M5 7h14v12H5Zm3 4h1m6 0h1M9 15h6M2 10v5m20-5v5M8 19v3m8-3v3',
    spark: 'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2 2m8 8 2 2M18 6l-2 2M8 16l-2 2M12 8l1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2Z',
    wave: 'M3 10v4m4-7v10m5-14v18m5-14v10m4-7v4',
    trophy: 'M7 3h10v6a5 5 0 0 1-10 0ZM7 6H3v3a4 4 0 0 0 4 4m10-7h4v3a4 4 0 0 1-4 4m-5 1v5m-4 2h8',

    arrow: 'M4.5 12h14.75M14 6.75 19.25 12 14 17.25',
    back: 'M19.5 12H4.75M10 6.75 4.75 12 10 17.25',
    play: 'M8 5.5 18.5 12 8 18.5Z',
    stop: 'M6.75 6.75h10.5v10.5H6.75Z',
    check: 'm5 12 4.5 4.5L19 7',
    close: 'm6.5 6.5 11 11m-11 0 11-11',
    book: 'M12 5.5C9.5 3.75 6 3.75 3 4.5v15c3-.75 6.5-.75 9 1 2.5-1.75 6-1.75 9-1v-15c-3-.75-6.5-.75-9 1Zm0 0v15M6 8.5h3m-3 4h3m6-4h3m-3 4h3',
    music: 'M9 17V5.25L20 3.5v11.75M9 8.75 20 7M9 17c0 1.4-1.6 2.5-3.5 2.5S2 18.9 2 17.5 3.6 15 5.5 15 9 15.6 9 17Zm11-1.75c0 1.4-1.6 2.5-3.5 2.5s-3.5-.6-3.5-2 1.6-2.5 3.5-2.5 3.5.6 3.5 2Z',
    headphones: 'M4 14v-2a8 8 0 0 1 16 0v2M4 12H3a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h3v-7Zm16 0h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-3v-7Z',
    lock: 'M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5Zm7 5v2',
    unlock: 'M7 10V7a5 5 0 0 1 9.2-2.7M5 10h14v11H5Zm7 5v2',
    external: 'M14 4h6v6m0-6L10 14M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5',
    search: 'M16.25 16.25 21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
    users: 'M15 20v-2a6 6 0 0 0-12 0v2m10-13.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM17 3a4 4 0 0 1 0 8m1 3a5 5 0 0 1 3 4.5V20',
    clock: 'M12 6.5V12l3.5 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
    download: 'M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4',
    upload: 'M12 15V3m-4 4 4-4 4 4M4 16v4h16v-4',
    flag: 'M5 21V3h14l-3 4 3 4H5',
    home: 'M3 10.5 12 3l9 7.5M5 9v11h5v-6h4v6h5V9',
    review: 'M5 3.5h14v17l-7-3-7 3Zm3.5 5h7m-7 3.5h5',
    settings: 'M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M11 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm6 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-4 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
    shuffle: 'M3 6h3c4 0 8 12 12 12h3m-4-4 4 4-4 4M3 18h3c1.5 0 3-1.7 4.5-4M13.5 10C15 7.7 16.5 6 18 6h3m-4-4 4 4-4 4',
    refresh: 'M19.5 8A8 8 0 1 0 20 14M15 8h5V3',
    placement: 'M4 20V14h4v6m0 0V9h4v11m0 0V4h4v16m0 0h4M3 20h18',
    metronome: 'M5 21 9 3h6l4 18ZM8 15h8M11 18l7-12',
    piano: 'M3 4h18v16H3ZM7.5 12v8m4.5-8v8m4.5-8v8M6 4v8h3V4m6 0v8h3V4',
    layers: 'm12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5'
  };
  function render(name, cls='') {
    return `<svg class="arco-icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${paths[name] || paths.music}"/></svg>`;
  }
  function mark(cls='') {
    return `<svg xmlns="http://www.w3.org/2000/svg" class="brand-mark calligraphic ${cls}" viewBox="0 0 174 168" aria-hidden="true" focusable="false"><image href="./icons/arco-gold-192-r3.png" x="3" y="0" width="168" height="168" preserveAspectRatio="xMidYMid meet"/></svg>`;
  }
  return {render,mark,paths};
})();


;
/* Original script block 07 . */
'use strict';
/** Production presentation layer. Never touches scoring or question selection. */
window.ArcoVisual=(()=>{
 const art={"piano":"./assets/art/piano.webp","score":"./assets/art/score.webp","city":"./assets/art/city.webp","duel":"./assets/art/duel.webp"};
 const KEY='arco.visual.preferences.v1', root=document.documentElement;
 let preferences={motion:true};
 try{const raw=JSON.parse(window.ArcoStorage.getItem(KEY)||'null');if(raw&&typeof raw.motion==='boolean')preferences.motion=raw.motion;}catch(_){}
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 let sectionObserver=null;
 function effectiveMotion(){return preferences.motion&&!media.matches;}
 function syncMotion(){
  root.dataset.motion=effectiveMotion()?'on':'off';
  document.querySelectorAll('[data-visual-action="motion"]').forEach(b=>{b.setAttribute('aria-pressed',String(effectiveMotion()));b.textContent=media.matches?'已依系統減少動態':preferences.motion?'動態效果開啟':'動態效果關閉';});
  const box=document.querySelector('#visual-motion');if(box){box.checked=preferences.motion;box.disabled=media.matches;}
 }
 function setMotion(value){preferences.motion=!!value;try{window.ArcoStorage.setItem(KEY,JSON.stringify(preferences));}catch(_){}syncMotion();}
 function staff(){return `<svg class="hero-staff" viewBox="0 0 650 170" aria-hidden="true" focusable="false">${[0,10,20,30,40].map(n=>`<path d="M5 ${98+n} C120 ${145+n} 180 ${12+n} 340 ${48+n} S530 ${150+n} 647 ${28+n}"/>`).join('')}<g><ellipse cx="171" cy="82" rx="7" ry="4" transform="rotate(-24 171 82)"/><path class="note-stem" d="M177 79V46"/><ellipse cx="363" cy="80" rx="7" ry="4" transform="rotate(-24 363 80)"/><path class="note-stem" d="M369 77V44"/><ellipse cx="557" cy="94" rx="7" ry="4" transform="rotate(-24 557 94)"/><path class="note-stem" d="M563 91V58"/></g></svg>`;}
 function observeSections(){
  sectionObserver?.disconnect();
  const sections=[...document.querySelectorAll('.lesson-page #lesson-read,.lesson-page #lesson-practice,.lesson-page #lesson-mission,.lesson-page #lesson-challenge')];
  if(!sections.length)return;
  const buttons=[...document.querySelectorAll('.lesson-roadmap [data-target]')];
  function update(){
   const header=document.querySelector('.header')?.getBoundingClientRect().bottom||88;
   let current=sections[0];
   for(const section of sections){if(section.id==='lesson-challenge'&&innerWidth>900&&document.activeElement.id!=='lesson-challenge')continue;const rect=section.getBoundingClientRect();if(rect.top<=header+160&&rect.bottom>header+20)current=section;}
   buttons.forEach(b=>{const active=b.dataset.target===current.id;b.classList.toggle('is-active',active);if(active)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
  }
  sectionObserver=new IntersectionObserver(update,{rootMargin:'-120px 0px -45% 0px',threshold:[0,.1,.5,1]});sections.forEach(s=>sectionObserver.observe(s));
  update();
 }
 function refresh(){
  syncMotion();
  // A section highlight indicates reading position, never a completion claim.
  observeSections();
 }
 function enhanceSettings(){
  const d=document.getElementById('settings');
  if(!d?.open||!d.querySelector('#setting-volume')||d.querySelector('.visual-settings'))return;
  const section=document.createElement('div');section.className='setting-row visual-settings';
  section.innerHTML=`<div><h3>${window.ArcoDialogs.t('motion')}</h3></div><label class="switch"><input id="visual-motion" type="checkbox" aria-label="${window.ArcoDialogs.t('motion')}"><span></span></label>`;
  d.querySelector('[data-dialog-backup]')?.before(section);syncMotion();
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-visual-action]');if(!b)return;
  if(b.dataset.visualAction==='motion'){
   if(media.matches){window.ARCO?.notify('目前依系統設定減少動態。');return;}
   setMotion(!preferences.motion);
  }
 });
 document.addEventListener('change',e=>{if(e.target.id==='visual-motion')setMotion(e.target.checked);});
 function audioState(playing){
  document.body.dataset.sound=playing?'playing':'stopped';
  document.querySelectorAll('[data-action="home-demo"]').forEach(b=>{b.textContent=playing?'停止示範':'播放 C 大調';b.setAttribute('aria-pressed',String(playing));});
 }
 document.addEventListener('arco:audio-start',()=>audioState(true));
 document.addEventListener('arco:audio-stop',()=>audioState(false));
 document.addEventListener('visibilitychange',()=>{
  // Do not keep sound or visual pulse running in a hidden tab; game clocks remain untouched.
  if(document.hidden)window.ARCO?.stopAudio();
 });
 const settingsObserver=new MutationObserver(enhanceSettings);
 settingsObserver.observe(document.getElementById('settings'),{childList:true,attributes:true,attributeFilter:['open']});
 media.addEventListener('change',()=>{syncMotion();const row=document.querySelector('.visual-settings');if(row)row.remove();enhanceSettings();});
 syncMotion();
 function resetPreferences(){preferences={motion:true};syncMotion();}
 return {art,staff,refresh,setMotion,effectiveMotion,resetPreferences};
})();


;
/* Original script block 08 . */
/* ARCO_DUEL_DATA and ARCO_LEGACY_QUESTIONS moved to ./data/duel-bank.js and ./data/legacy-questions.js */

;
/* Original script block 09 . */
'use strict';
/** ARCO notation plates: geometrically drawn notes; outlined clefs/rests, no font dependency. */
window.ArcoNotation=(()=>{
 const GLYPHS={"treble": {"d": "M314 801Q300 854 291.0 906.0Q282 958 282 1012Q282 1059 288.5 1100.5Q295 1142 307 1177Q320 1217 341.0 1252.5Q362 1288 385.5 1311.0Q409 1334 427 1334Q451 1334 493 1249Q514 1206 524.0 1156.0Q534 1106 534 1049Q534 978 515.0 907.5Q496 837 459.5 775.0Q423 713 372 666L407 498Q422 500 432.0 501.0Q442 502 447 502Q508 502 556.0 467.5Q604 433 632.5 377.0Q661 321 661 254Q661 177 621.5 115.5Q582 54 503 25Q508 8 532 -117Q538 -147 541.0 -164.5Q544 -182 545.0 -195.0Q546 -208 546 -225Q546 -275 521.5 -314.5Q497 -354 455.5 -376.0Q414 -398 363 -398Q311 -398 271.0 -378.5Q231 -359 208.0 -324.5Q185 -290 185 -245Q185 -197 211.5 -165.0Q238 -133 287 -133Q329 -133 355.5 -163.5Q382 -194 382 -236Q382 -272 357.0 -299.0Q332 -326 292 -326H282Q308 -365 364 -365Q433 -365 472.0 -320.0Q511 -275 511 -205Q511 -188 507.0 -159.5Q503 -131 493 -91Q483 -51 477.5 -25.0Q472 1 470 12Q436 2 390 2Q304 2 222 52Q142 102 96.0 184.0Q50 266 50 361Q50 451 91 530Q132 609 192.5 675.0Q253 741 314 801ZM341 826Q364 838 390.0 870.5Q416 903 440.0 945.0Q464 987 479.0 1029.5Q494 1072 494 1106Q494 1142 483.0 1163.0Q472 1184 445 1184Q421 1184 398.5 1162.0Q376 1140 358.5 1103.5Q341 1067 331.0 1022.0Q321 977 321 930Q321 898 327.5 872.0Q334 846 341 826ZM398 379Q371 373 347.0 353.5Q323 334 308.5 306.5Q294 279 294 248Q294 223 307.0 196.5Q320 170 339 154Q352 142 365 136Q380 129 380 123Q380 120 370 117Q332 126 301.5 151.0Q271 176 253.5 211.5Q236 247 236 287Q236 330 253.5 370.0Q271 410 302.5 442.0Q334 474 374 490L345 641Q229 547 174.5 456.5Q120 366 120 277Q120 212 154.0 156.0Q188 100 247.0 65.5Q306 31 380 31Q400 31 420.5 35.0Q441 39 464 45ZM495 55Q593 97 593 227Q593 270 571.0 305.5Q549 341 512.0 362.0Q475 383 429 383Z", "bounds": [50, -398, 661, 1334]}, "bass": {"d": "M50 123Q216 231 288 301Q336 348 373.0 408.5Q410 469 431.5 536.0Q453 603 453 669Q453 728 435.0 773.5Q417 819 383.0 845.0Q349 871 302 871Q284 871 264.5 867.0Q245 863 224 855Q181 839 158.0 813.5Q135 788 135 765Q135 756 143.0 752.0Q151 748 158 748Q168 748 183 752Q190 754 196.5 755.0Q203 756 210 756Q248 756 272.0 733.5Q296 711 296 674Q296 638 266.0 612.0Q236 586 195 586Q146 586 111.0 617.0Q76 648 76 697Q76 756 109.0 802.0Q142 848 198.5 874.0Q255 900 324 900Q400 900 460.0 867.0Q520 834 555.5 776.5Q591 719 591 646Q591 551 538 464Q511 419 476.5 379.0Q442 339 389.0 297.5Q336 256 256.0 208.0Q176 160 57 101ZM687 809Q710 809 726.0 793.0Q742 777 742 754Q742 731 726.0 715.5Q710 700 687 700Q664 700 648.0 715.5Q632 731 632 754Q632 777 648.0 793.0Q664 809 687 809ZM687 589Q710 589 726.0 573.0Q742 557 742 534Q742 511 726.0 495.5Q710 480 687 480Q664 480 648.0 495.5Q632 511 632 534Q632 557 648.0 573.0Q664 589 687 589Z", "bounds": [50, 101, 742, 900]}, "rest4": {"d": "M147 878 307 683Q257 624 230.0 581.0Q203 538 203 494Q203 457 227.0 416.5Q251 376 303 314L287 292Q243 320 205 320Q177 320 163.0 301.5Q149 283 149 257Q149 225 162.5 196.5Q176 168 199 142L186 123Q117 173 84.0 214.0Q51 255 51 303Q51 346 78.0 366.0Q105 386 143 386Q173 386 221 363V365L67 570Q168 659 168 736Q168 797 104 878Z", "bounds": [51, 123, 307, 878]}, "rest8": {"d": "M155 269 251 609Q230 590 203.5 582.0Q177 574 151 574Q108 574 79.0 597.0Q50 620 50 663Q50 691 70.0 710.5Q90 730 121 730Q150 730 168.5 711.5Q187 693 187 662Q187 640 177 623Q177 617 189 617Q244 617 294 703H312L191 269Z", "bounds": [50, 269, 312, 730]}, "rest16": {"d": "M155 147 251 487Q230 468 203.5 460.0Q177 452 151 452Q108 452 79.0 475.0Q50 498 50 541Q50 569 69.5 588.5Q89 608 121 608Q150 608 168.5 589.5Q187 571 187 540Q187 518 177 501Q177 495 189 495Q230 495 267 541L319 731Q298 712 271.5 704.0Q245 696 219 696Q176 696 147.0 719.0Q118 742 118 785Q118 813 138.0 832.5Q158 852 189 852Q219 852 237.0 833.0Q255 814 255 784Q255 774 252.0 763.5Q249 753 245 745Q245 739 257 739Q312 739 362 825H380L191 147Z", "bounds": [50, 147, 380, 852]}};
 const L=(z,e,d)=>{const c=window.ArcoI18n?.locale;return c==='en'?e:c==='de'?d:z;};
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const titleText=t=>window.ArcoI18n?.t(t)||t;
 const names={1:()=>L('全音符','Whole note','Ganze Note'),2:()=>L('二分音符','Half note','Halbe Note'),4:()=>L('四分音符','Quarter note','Viertelnote'),8:()=>L('八分音符','Eighth note','Achtelnote'),16:()=>L('十六分音符','Sixteenth note','Sechzehntelnote')};
 const rests={1:()=>L('全休止符','Whole rest','Ganze Pause'),2:()=>L('二分休止符','Half rest','Halbe Pause'),4:()=>L('四分休止符','Quarter rest','Viertelpause'),8:()=>L('八分休止符','Eighth rest','Achtelpause'),16:()=>L('十六分休止符','Sixteenth rest','Sechzehntelpause')};
 const tag=(s,x,y,cls='',anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${esc(s)}</text>`;
 const line=(x,y,x2,y2,cls='')=>`<path d="M${x} ${y}L${x2} ${y2}" class="${cls}"/>`;
 const svg=(inside,w=640,h=210,label)=>`<svg xmlns="http://www.w3.org/2000/svg" class="notation-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label||L('樂譜示意圖','Music notation example','Notenbeispiel'))}"><title>${esc(label||L('依音符與標籤觀察本課觀念','Observe the notes and labels','Beobachte Noten und Beschriftungen'))}</title>${inside}</svg>`;
 function pitch(v){if(typeof v==='number'){const a=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];v=a[(v%12+12)%12]+(Math.floor(v/12)-1);}const m=String(v).match(/^([A-G])([♯♭#b𝄪𝄫]*)(-?\d+)$/u);if(!m)return null;const ac=m[2].replace(/#/g,'♯').replace(/b/g,'♭'),oct=+m[3];let alter=0;for(const c of ac)alter+=c==='♯'?1:c==='♭'?-1:c==='𝄪'?2:-2;return {name:String(v),letter:m[1],acc:ac,oct,step:oct*7+'CDEFGAB'.indexOf(m[1]),midi:(oct+1)*12+({C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]])+alter};}
 function clef(kind,x,bottom){const g=GLYPHS[kind==='bass'?'bass':'treble'];return `<path d="${g.d}" class="glyph" transform="translate(${x} ${bottom+(kind==='bass'?7:3.5)}) scale(.074375 -.074375)"/>`;}
 function note(x,y,value=4,{dot=false,up=true,flag=true,accent=false}={}){let h=value<=2,whole=value===1;let s=`<ellipse cx="${x}" cy="${y}" rx="${whole?10:8}" ry="${whole?6:5.4}" transform="rotate(-18 ${x} ${y})" class="note-head ${h?'hollow':''} ${accent?'accent':''}"/>`;if(!whole){let sx=x+(up?7:-7),end=y+(up?-34:34);s+=line(sx,y,sx,end,'stem');if(value>=8&&flag){const dir=up?1:-1;for(let k=0;k<Math.log2(value/4);k++){const yy=end+dir*k*9;s+=`<path d="M${sx} ${yy}C${sx+dir*17} ${yy+dir*8},${sx+dir*17} ${yy+dir*17},${sx+dir*5} ${yy+dir*23}C${sx+dir*11} ${yy+dir*13},${sx+dir*6} ${yy+dir*10},${sx} ${yy+dir*8}Z" class="flag"/>`;}}}if(dot)s+=`<circle cx="${x+17}" cy="${y-3}" r="2.6" class="note-dot"/>`;return s;}
 function rest(x,y,value){if(value===1)return `<rect x="${x-10}" y="${y-14}" width="20" height="7" class="glyph"/>`+line(x-18,y-14,x+18,y-14);if(value===2)return `<rect x="${x-10}" y="${y-7}" width="20" height="7" class="glyph"/>`+line(x-18,y,x+18,y);const g=GLYPHS['rest'+value]||GLYPHS.rest4;return `<path d="${g.d}" class="glyph" transform="translate(${x-12} ${y+26}) scale(.066 -.066)"/>`;}
 function staff(notes,options={}){
  const cs=options.clef||'treble',base=cs==='bass'?18:30,seq=notes.map(n=>Array.isArray(n)?n:[n]).map(a=>a.map(pitch).filter(Boolean));
  const steps=seq.flat().map(p=>p.step-base),max=Math.max(8,...steps),min=Math.min(0,...steps),bottom=Math.max(120,52+max*7),height=bottom+Math.max(50,-min*7+48)+(options.labels===false?0:10),w=640;
  let s=[0,2,4,6,8].map(i=>line(22,bottom-i*7,w-20,bottom-i*7,'staff-line')).join('')+clef(cs,31,bottom);
  if(options.lineNumbers)s+=[0,2,4,6,8].map((i,j)=>tag(j+1,w-9,bottom-i*7+4,'line-number')).join('');
  const positions=seq.map((_,i)=>100+(i+.5)*(w-135)/seq.length),accState=new Map();
  seq.forEach((arr,i)=>{const x=positions[i];arr.forEach((p,j)=>{const step=p.step-base,y=bottom-step*7;for(let k=-2;k>=step;k-=2)s+=line(x-14,bottom-k*7,x+14,bottom-k*7,'ledger');for(let k=10;k<=step;k+=2)s+=line(x-14,bottom-k*7,x+14,bottom-k*7,'ledger');
    let dx=arr.length>1&&j>0&&Math.abs(p.step-arr[j-1].step)===1?12:0;
    const prev=accState.get(p.letter+p.oct)||'',printed=p.acc||(prev?'♮':'');accState.set(p.letter+p.oct,p.acc);if(printed)s+=tag(printed.replace(/𝄫/g,'♭♭').replace(/𝄪/g,'×'),x-20-(j%2?4:0),y+6,'accidental');
    s+=note(x+dx,y,options.values?.[i]||4,{up:arr.length>1?true:step<4,accent:(options.accent||[]).includes(i)});
  });if(options.labels!==false)s+=tag(options.labels?.[i]||arr.map(p=>p.name).join(' · '),x,height-18,'note-label');});
  if(options.connect&&seq.every(a=>a.length===1))for(let i=1;i<seq.length;i++)s+=line(positions[i-1]+9,bottom-(seq[i-1][0].step-base)*7,positions[i]-9,bottom-(seq[i][0].step-base)*7,'voice-line');
  if(options.arc&&seq.length>1){const yy=Math.min(...seq.flat().map(p=>bottom-(p.step-base)*7))-48;s+=`<path d="M${positions[0]} ${yy+10}Q${(positions[0]+positions.at(-1))/2} ${yy-16} ${positions.at(-1)} ${yy+10}" class="slur"/>`;}
  return svg(s,w,height,options.alt);
 }
 function staffQuestion(a){const base=a.clef==='bass'?18:30,step=base+a.step,oct=Math.floor(step/7),letter='CDEFGAB'[((step%7)+7)%7];return wrap({kind:'staff',notes:[letter+oct],clef:a.clef||'treble',labels:false});}
 function meter(top,bottom){return svg([0,1,2,3,4].map(i=>line(28,48+i*14,200,48+i*14,'staff-line')).join('')+clef('treble',26,104)+tag(top,106,72,'time-num')+tag(bottom,106,101,'time-num')+tag(L('每小節的拍數','Beats per bar','Schläge pro Takt'),250,69,'diagram-copy','start')+tag(L('一拍的音符單位','Note value per beat','Notenwert je Schlag'),250,103,'diagram-copy','start')+line(131,62,233,62,'annotation')+line(131,97,233,97,'annotation'),640,142,L('單拍子的拍號','Simple time signature','Einfache Taktart'));}
 function rhythm(values,{top=null,bottom=4,rests:rs=[],dots=[],groups=[],triplet=false,tie=false,labels=false}={}){
  const count=values.length,w=640,left=top?142:72,span=w-left-30,durs=values.map((v,i)=>4/v*(dots.includes(i)?1.5:1)),total=durs.reduce((a,b)=>a+b,0),yy=94;let s=[0,1,2,3,4].map(i=>line(24,66+i*14,w-25,66+i*14,'staff-line')).join('');
  s+=clef('treble',28,122);if(top)s+=tag(top,110,91,'time-num')+tag(bottom,110,119,'time-num');
  let at=0;const xs=durs.map(d=>{const x=left+(at+d/2)*span/total;at+=d;return x;});
  values.forEach((v,i)=>{const grouped=groups.some(a=>a.includes(i));s+=rs.includes(i)?rest(xs[i],94,v):note(xs[i],yy,v,{dot:dots.includes(i),up:true,flag:!grouped});if(labels)s+=tag(rs.includes(i)?L('休','rest','Pause'):(i+1),xs[i],158,'note-label');});
  for(const ids of groups){if(ids.length<2)continue;const valid=ids.filter(i=>xs[i]!==undefined);if(valid.length<2)continue;s+=`<path d="M${xs[valid[0]]+7} 60H${xs[valid.at(-1)]+7}" class="beam"/>`;if(values[valid[0]]>=16)s+=`<path d="M${xs[valid[0]]+7} 69H${xs[valid.at(-1)]+7}" class="beam"/>`;}
  if(triplet){s+=`<path d="M${xs[0]-10} 40v-6H${xs.at(-1)+10}v6" class="bracket"/>`+tag('3', (xs[0]+xs.at(-1))/2,25,'note-label');}
  if(tie&&count===2)s+=`<path d="M${xs[0]+8} 107Q${(xs[0]+xs[1])/2} 143 ${xs[1]-8} 107" class="slur"/>`;
  if(top)s+=line(w-25,66,w-25,122,'barline');return svg(s,w,182);
 }
 function keyboard({selected=[],labels=true}={}){const ws=[60,62,64,65,67,69,71,72],bl=[{n:61,p:1},{n:63,p:2},{n:66,p:4},{n:68,p:5},{n:70,p:6}],ww=68,x0=48;let s='';ws.forEach((n,i)=>{s+=`<rect x="${x0+i*ww}" y="20" width="${ww-2}" height="135" rx="5" class="keyboard-white ${selected.includes(n)?'key-highlight':''}"/>`;if(labels)s+=tag(pitch(n).letter,x0+i*ww+ww/2,142,'piano-letter');});bl.forEach(o=>s+=`<rect x="${x0+o.p*ww-21}" y="20" width="40" height="83" rx="4" class="keyboard-black ${selected.includes(o.n)?'key-highlight':''}"/>`);return svg(s,640,176);}
 function timeline(rows,divisions=8){let h=45+rows.length*70,s='';rows.forEach((r,i)=>{const y=48+i*70;s+=tag(r.label,12,y+5,'diagram-copy','start');const left=130,width=480;for(let j=0;j<=divisions;j++)s+=line(left+j*width/divisions,y-18,left+j*width/divisions,y+19,'time-grid');s+=line(left,y,left+width,y,'staff-line');r.hits.forEach(t=>s+=`<circle cx="${left+t*width/divisions}" cy="${y}" r="7" class="note-dot"/>`);});return svg(s,640,h);}
function keySignature(flat=false,count=1){const names=flat?['B4','E5','A4','D5','G4','C5','F4']:['F5','C5','G5','D5','A4','E5','B4'];let s=[0,2,4,6,8].map(i=>line(24,142-i*7,615,142-i*7,'staff-line')).join('')+clef('treble',31,142);names.slice(0,count).forEach((name,i)=>{s+=tag(flat?'♭':'♯',118+i*34,142-(pitch(name).step-30)*7+6,'accidental');});return svg(s,640,192,L('寫在譜號後面的調號','Key signature after the clef','Vorzeichnung nach dem Schlüssel'));}
 function circleFifths(){const a=['C','G','D','A','E','B','F♯ / G♭','D♭','A♭','E♭','B♭','F'];let s=`<circle cx="240" cy="180" r="123" class="circle-guide"/>`;a.forEach((n,i)=>{const ang=i*Math.PI/6-Math.PI/2,x=240+147*Math.cos(ang),y=180+147*Math.sin(ang);s+=tag(n,x,y+6,'circle-note');});s+=tag(L('每一步','Each step','Jeder Schritt'),240,170,'diagram-copy')+tag(L('上行完全五度','Up a perfect fifth','Reine Quinte aufwärts'),240,200,'diagram-copy');return svg(s,480,360);}
 const playButton=(notes,seconds=.45)=>`<button type="button" class="diagram-play" data-notation-audio="${esc(JSON.stringify({notes,seconds}))}" aria-label="${esc(L('播放這個譜例','Play this example','Dieses Beispiel abspielen'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 11 7-11 7z"/></svg>${L('聽這個例子','Listen','Anhören')}</button>`;
 const figure=(heading,drawing,caption='',audio)=>`<figure class="notation-plate"><figcaption><strong>${esc(heading)}</strong>${audio?playButton(audio):''}</figcaption>${drawing}${caption?`<p class="diagram-caption">${esc(caption)}</p>`:''}</figure>`;
 function durationCards(restMode=false){return `<div class="duration-cards">${[1,2,4,8,16].map(v=>{const cap=(restMode?rests:names)[v](),beats=4/v;let drawing=[0,1,2,3,4].map(i=>line(10,42+i*14,110,42+i*14,'staff-line')).join('');drawing+=restMode?rest(60,70,v):note(58,76,v,{up:true});return `<figure class="duration-card">${svg(drawing,120,125,cap)}<figcaption><strong>${esc(cap)}</strong><span>${beats} ${L('拍','beats','Schläge')}</span></figcaption>${!restMode?playButton(['C4'],beats*.5):''}</figure>`;}).join('')}</div><p class="diagram-caption">${L('此表以四分音符 = 1 拍；符號大小不是音量大小。','Here a quarter note = 1 beat. Symbol size is not loudness.','Hier gilt Viertel = 1 Schlag. Die Zeichengröße bezeichnet nicht die Lautstärke.')}</p>`;}
 const SCALE={31:['C4','D4','E4','F4','G4','A4','B4','C5'],35:['A3','B3','C4','D4','E4','F4','G4','A4'],38:['A3','B3','C4','D4','E4','F4','G♯4','A4'],39:['A3','B3','C4','D4','E4','F♯4','G♯4','A4'],71:['C4','D4','E4','F4','G4','A4','B4','C5'],72:['D4','E4','F4','G4','A4','B4','C5','D5'],73:['E4','F4','G4','A4','B4','C5','D5','E5'],74:['C4','D4','E4','F♯4','G4','A4','B4','C5'],75:['G3','A3','B3','C4','D4','E4','F4','G4'],76:['A3','B3','C4','D4','E4','F4','G4','A4'],77:['B3','C4','D4','E4','F4','G4','A4','B4'],78:['C4','D4','E4','G4','A4','C5'],79:['A3','C4','D4','E4','G4','A4'],80:['A3','C4','D4','E♭4','E4','G4','A4'],98:['C4','D4','E4','F♯4','G♯4','A♯4','C5'],99:['C4','D♭4','E♭4','E4','F♯4','G4','A4','B♭4','C5']};
 const CHORDS={41:[['C4','E4','G4']],42:[['C4','E4','G4'],['C4','E♭4','G4']],43:[['C4','E♭4','G4'],['C4','E♭4','G♭4']],44:[['C4','E4','G4'],['C4','E4','G♯4']],45:[['C4','D4','G4'],['C4','F4','G4'],['C4','E4','G4']],46:[['C4','G4'],['C4','G4','C5']],47:[['C4','E4','G4'],['C4','E4','G4','D5']],48:[['C4','E4','G4'],['E4','G4','C5']],49:[['C4','E4','G4'],['E4','G4','C5'],['G3','C4','E4']],50:[['C4','E4','G4'],['B3','C4','E4','G4']],51:[['C4','E4','G4'],['D4','F4','A4'],['E4','G4','B4'],['F4','A4','C5'],['G4','B4','D5'],['A4','C5','E5'],['B4','D5','F5']],52:[['C4','E4','G4'],['D4','F4','A4'],['G3','B3','D4'],['C4','E4','G4']],53:[['C4','E4','G4'],['D4','F4','A4'],['G3','B3','D4'],['C4','E4','G4']],54:[['G3','D4','B4'],['C4','E4','C5']],55:[['C4','E4','G4'],['G3','B3','D4']],56:[['F3','A3','C4'],['C4','E4','G4']],57:[['G3','B3','D4'],['A3','C4','E4']],58:[['C4','E4','G4'],['G3','B3','D4'],['A3','C4','E4'],['F3','A3','C4']],59:[['D4','F4','A4'],['G3','B3','D4'],['C4','E4','G4']],61:[['C4','E4','G4'],['C4','E4','G4','B4']],62:[['C4','E4','G4','B4'],['C4','E4','G4','B♭4']],63:[['C4','E4','G4','B♭4'],['C4','E♭4','G4','B♭4']],64:[['C4','E♭4','G4','B♭4'],['C4','E♭4','G♭4','B♭4']],65:[['C4','E♭4','G♭4','B♭4'],['C4','E♭4','G♭4','B𝄫4']],66:[['C4','E♭4','G4','B♭4'],['C4','E♭4','G4','B4']],67:[['G3','B3','D4','F4'],['B3','D4','F4','G4'],['D4','F4','G4','B4'],['F3','G3','B3','D4']],68:[['C4','E4','G4','B♭4','D5','F5','A5']],70:[['D4','F♯4','A4','C5'],['G3','B3','D4'],['C4','E4','G4']],90:[['C4','E4','G4'],['A3','C4','E4'],['D4','F♯4','A4','C5'],['G3','B3','D4']],91:[['C4','E4','G4'],['F3','A3','C4'],['F3','A♭3','C4'],['C4','E4','G4']],92:[['D4','F4','A4','C5'],['D♭4','F4','A♭4','C♭5'],['C4','E4','G4','B4']],93:[['G3','B3','D4','F4','A♭4'],['C4','E4','G4']],94:[['F3','A♭3','D♭4'],['G3','B3','D4'],['C4','E♭4','G4']],95:[['A♭3','C4','F♯4'],['G3','B3','G4']],96:[['C4','E4','G4'],['E4','G♯4','B4'],['A♭3','C4','E♭4']]};
 const chordLabels={41:['C'],42:['C','Cm'],43:['Cm','Cdim'],44:['C','Caug'],45:['Csus2','Csus4','C'],46:['C5','C5'],47:['C','Cadd9'],48:['C','C/E'],49:['C','C/E','C/G'],50:['C','C/B'],51:['I','ii','iii','IV','V','vi','vii°'],52:['I','ii','V','I'],53:['T','PD','D','T'],54:['V','I'],55:['I','V'],56:['IV','I'],57:['V','vi'],58:['I','V','vi','IV'],59:['ii','V','I'],61:['C','Cmaj7'],62:['Cmaj7','C7'],63:['C7','Cm7'],64:['Cm7','Cm7♭5'],65:['Cm7♭5','Cdim7'],66:['Cm7','Cm(maj7)'],67:['G7','G7/B','G7/D','G7/F'],68:['C13'],70:['V/V','V','I'],90:['C','Am','D7','G'],91:['C','F','Fm','C'],92:['Dm7','D♭7','Cmaj7'],93:['G7(♭9)','C'],94:['N6','V','i'],95:['It+6','V'],96:['C','E','A♭']};
 function drawLesson(l){const n=l.id,heading=titleText(l.title),out=[];const add=(t,s,c='',audio)=>out.push(figure(t,s,c,audio));
  if(n===1){add(L('兩個黑鍵左邊，找到 C','Find C beside two black keys','Finde C links vor zwei schwarzen Tasten'),keyboard({selected:[60,72]}),L('每到下一個 C，音域數字加一。白鍵音名依序循環。','The octave number rises at each next C. White-key names repeat in order.','Beim nächsten C steigt die Oktavzahl. Die Namen der weißen Tasten wiederholen sich.'),['C4','D4','E4','F4','G4','A4','B4','C5']);}
  else if(n===2){add(L('E → F → F♯：每次半音','E → F → F♯: one semitone at a time','E → F → Fis: jeweils ein Halbton'),keyboard({selected:[64,65,66]}),L('E–F 中間沒有黑鍵。此圖先看相鄰位置，黑鍵命名在下一課。','There is no black key between E and F. Focus on adjacent positions; accidental names come next.','Zwischen E und F liegt keine schwarze Taste. Beachte die Nachbarschaft; Versetzungszeichen folgen später.'),['E4','F4',66]);}
  else if(n===3){add(L('字母相同，記號改變音高','Same letter, altered pitch','Gleicher Buchstabe, veränderte Tonhöhe'),staff(['F4','F♯4','F4','E4','E♭4','E4']),L('右移半音是升高，左移半音是降低；還原回到原字母音。','Right by a semitone raises; left lowers. A natural restores the original letter pitch.','Ein Halbton nach rechts erhöht, nach links erniedrigt. Das Auflösungszeichen stellt den ursprünglichen Buchstabenton wieder her.'),['F4','F♯4','F4','E4','E♭4','E4']);}
  else if(n===4||n===5){const bass=n===5,cs=bass?'bass':'treble',lines=bass?['G2','B2','D3','F3','A3']:['E4','G4','B4','D5','F5'],spaces=bass?['A2','C3','E3','G3']:['F4','A4','C5','E5'];
   add(L('五條線：由下往上','The five lines, bottom to top','Die fünf Linien, von unten nach oben'),staff(lines,{clef:cs,lineNumbers:true}),L('符頭中心壓在線上；留意譜號指向的基準線。','The center of each notehead lies on a line. Notice the clef’s reference line.','Die Mitte jedes Notenkopfes liegt auf einer Linie. Beachte die Bezugslinie des Schlüssels.'),lines);
   add(L('四個間：夾在兩線之間','The four spaces between lines','Die vier Zwischenräume'),staff(spaces,{clef:cs}),L('線和間交替走，音名字母也依序往上。','Alternate line and space positions as note letters rise.','Linien und Zwischenräume wechseln sich ab, ebenso steigen die Buchstabentöne weiter.'),spaces);
   add(L('中央 C 與加線','Middle C and ledger lines','Mittleres C und Hilfslinien'),staff(bass?['A3','B3','C4']:['C4','D4','E4'],{clef:cs}),L('中央 C 在兩種譜表都代表 C4，只是記譜位置不同。','Middle C is C4 in both clefs; only its written position differs.','Das mittlere C ist in beiden Schlüsseln C4; nur seine Position unterscheidet sich.'),bass?['A3','B3','C4']:['C4','D4','E4']);
   if(bass)add(L('同一個 C4，兩種寫法','One C4, two written positions','Ein C4, zwei Schreibweisen'),staff(['C4'],{clef:'treble'})+staff(['C4'],{clef:'bass'}));
  }
  else if(n===6||n===7){out.push(durationCards(n===7));add(n===6?L('同樣兩拍，不同分法','Two beats, different divisions','Zwei Schläge, verschiedene Unterteilungen'):L('安靜也佔時間','Silence takes time too','Auch Stille dauert'),rhythm(n===6?[4,8,8]:[4,4,4],{rests:n===7?[1]:[],groups:n===6?[[1,2]]:[]}),n===6?L('一個四分 + 兩個八分 = 2 拍；一條符槓代表八分音符。','One quarter + two eighths = 2 beats. One beam identifies eighths.','Eine Viertel + zwei Achtel = 2 Schläge. Ein Balken kennzeichnet Achtel.'):L('第 2 拍休止，仍在心裡数到 2，下一音在第 3 拍進入。','Rest on beat 2, keep counting, and enter on beat 3.','Pausiere auf Schlag 2, zähle weiter und setze auf Schlag 3 ein.'));}
  else if(n===8){add('3/4',meter(3,4));add('4/4',meter(4,4));add(L('3/4：二分 + 四分','3/4: half + quarter','3/4: Halbe + Viertel'),rhythm([2,4],{top:3,bottom:4}),L('2 + 1 = 3 拍，恰好一小節。','2 + 1 = 3 beats: one complete bar.','2 + 1 = 3 Schläge: genau ein Takt.'));add(L('4/4：四分 + 二分 + 四分','4/4: quarter + half + quarter','4/4: Viertel + Halbe + Viertel'),rhythm([4,2,4],{top:4,bottom:4}),L('1 + 2 + 1 = 4 拍；符號數量不等於拍數。','1 + 2 + 1 = 4 beats. Symbol count is not beat count.','1 + 2 + 1 = 4 Schläge. Die Anzahl der Zeichen ist nicht die Anzahl der Schläge.'));}
  else if(n===9){add(L('附點 = 原長度 + 一半','Dot = original length + half','Punkt = ursprüngliche Dauer + Hälfte'),rhythm([4,8],{dots:[0]}),L('附點四分 1.5 拍，加八分 0.5 拍，共 2 拍。','Dotted quarter 1.5 + eighth 0.5 = 2 beats.','Punktierte Viertel 1,5 + Achtel 0,5 = 2 Schläge.'));}
  else if(n===10){add(L('連結線：同音只起音一次','Tie: same pitch, one onset','Haltebogen: gleicher Ton, ein Anschlag'),rhythm([2,2],{tie:true}),L('兩個二分音符連起來，總長 4 拍；第二個符頭不重新彈。','Two tied half notes last 4 beats; do not rearticulate the second.','Zwei gebundene Halbe dauern 4 Schläge; die zweite wird nicht neu angeschlagen.'));add(L('圓滑線：不同音連貫演奏','Slur: connect different pitches','Bindebogen: verschiedene Töne verbinden'),staff(['C4','D4','E4'],{arc:true}),'',['C4','D4','E4']);}
  else if(n===11){add(L('相同 4 秒，不同拍速','The same 4 seconds, different tempos','Dieselben 4 Sekunden, verschiedene Tempi'),timeline([{label:'60 BPM',hits:[0,2,4,6,8]},{label:'120 BPM',hits:[0,1,2,3,4,5,6,7,8]}],8),L('每兩格是一秒。120 BPM 每秒兩拍，不表示每個音都變成八分音符。','Every two grid spaces represent one second. 120 BPM has two beats per second; it does not change every note into an eighth.','Zwei Rasterabstände sind eine Sekunde. 120 BPM bedeutet zwei Schläge je Sekunde, nicht automatisch Achtelnoten.'));}
  else if(n===12||n===13){let per=n===12?2:4,val=per*4;add(L('一拍內的等分','Equal divisions within a beat','Gleiche Teile innerhalb eines Schlags'),rhythm(Array(per).fill(val),{groups:[Array.from({length:per},(_,i)=>i)],labels:false}),n===12?'1 &':'1 e & a');add(L('兩拍的位置對照','Two-beat position map','Positionen in zwei Schlägen'),timeline([{label:L('大拍','Beat','Puls'),hits:[0,per,per*2]},{label:L('細分','Subdivision','Unterteilung'),hits:Array.from({length:per*2},(_,i)=>i)}],per*2));}
  else if(n===14){add(L('三連音：三個佔原本兩個的位置','Triplet: three in the time of two','Triole: drei in der Zeit von zwei'),rhythm([8,8,8],{groups:[[0,1,2]],triplet:true,labels:false}),L('此組八分三連音合計一個四分拍，不是 1.5 拍。','These three triplet eighths together last one quarter-note beat, not 1.5.','Diese drei Triolenachtel dauern zusammen einen Viertelschlag, nicht 1,5.'));}
  else if(n===15){add('6/8 = 3 + 3',rhythm([8,8,8,8,8,8],{top:6,bottom:8,groups:[[0,1,2],[3,4,5]]}),L('上方 6 表示六個八分單位；常以兩個附點四分大拍感受。不是六個四分拍。','The 6 counts eighth-note units. The usual feel is two dotted-quarter beats, not six quarter beats.','Die 6 zählt Achtel-Einheiten. Üblich sind zwei punktierte Viertelschläge, nicht sechs Viertelschläge.'));add(L('兩個大拍','Two main beats','Zwei Hauptschläge'),timeline([{label:L('大拍','Beat','Puls'),hits:[0,3]},{label:L('八分','Eighths','Achtel'),hits:[0,1,2,3,4,5]}],6));}
  else if(n===16){add(L('弱起先進，下一小節回到 1','Pickup first, then the next bar’s 1','Auftakt zuerst, danach die nächste Eins'),timeline([{label:L('數拍','Count','Zählen'),hits:[0,1,2,3,4,5,6,7]},{label:L('起音','Onsets','Einsätze'),hits:[3,4,5]}],8),L('前四格是準備拍；第 4 格先進，下一組第 1 格接續。','The first four cells are a count-in. Enter in cell 4, then continue on the next group’s first beat.','Die ersten vier Felder zählen ein. Setze im vierten ein und gehe zur nächsten Eins weiter.'));}
  else if(n===17){add(L('起音離開正拍','Onsets away from the beat','Anschläge abseits des Schlags'),timeline([{label:L('大拍','Beat','Puls'),hits:[0,2,4,6]},{label:L('起音','Onsets','Einsätze'),hits:[0,3,6]}],8),L('第 2 拍的 & 提前起音，跨過第 3 拍；大拍仍照常前進。','An onset on the & of beat 2 is held across beat 3 while the pulse continues.','Ein Einsatz auf dem & von 2 wird über Schlag 3 gehalten; der Puls läuft weiter.'));}
  else if(n===18){add(L('等長與長短：相同兩拍','Even and swung: the same two beats','Gerade und geswingt: dieselben zwei Schläge'),timeline([{label:'Straight',hits:[0,1.5,3,4.5]},{label:'Swing 2:1',hits:[0,2,3,5]}],6),L('2:1 是入門示意；實際 swing 比例會隨速度與風格變化。','2:1 is a teaching approximation; real swing ratios vary with tempo and style.','2:1 ist eine Lernhilfe; reale Swing-Verhältnisse variieren mit Tempo und Stil.'));}
  else if(n===19){add('7/8 = 2 + 2 + 3',rhythm([8,8,8,8,8,8,8],{top:7,bottom:8,groups:[[0,1],[2,3],[4,5,6]]}),L('每格八分音符一樣長；分組長度是 2、2、3，不是最後一組加速。','Each eighth stays equally long. Groups contain 2, 2 and 3 notes; do not rush the last group.','Jede Achtel bleibt gleich lang. Die Gruppen haben 2, 2 und 3 Töne; die letzte wird nicht schneller.'));}
  else if(n===20){add('3 : 2',timeline([{label:'3',hits:[0,2,4,6]},{label:'2',hits:[0,3,6]}],6),L('起點與終點一起到達，中間的起音不同步；可以用六格找到共同時間線。','Both rows share start and finish, but their middle onsets differ. Six cells provide a common grid.','Beide Reihen beginnen und enden gemeinsam; dazwischen liegen unterschiedliche Einsätze. Sechs Felder bilden ein gemeinsames Raster.'));}
  else if(n>=21&&n<=30){const pairs={21:[['C4','E4'],['D4','G4']],22:[['C4','D♭4'],['C4','D4']],23:[['C4','E♭4'],['C4','E4']],24:[['C4','F4'],['C4','G4']],25:[['C4','A♭4'],['C4','A4'],['C4','B♭4'],['C4','B4']],26:[['C4','D5'],['C3','E4']],27:[['C4','F♯4'],['C4','G♭4']],28:[['C4','E4'],['E4','C5']],29:[['D♯4','E♭4'],['F♯4','F𝄪4']],30:[['C4','E4'],['F4','A4']]};pairs[n].forEach(ns=>add(ns.join(' → '),staff(ns),'',ns));}
  else if(SCALE[n]){const ns=SCALE[n];add(heading,staff(ns),'',ns);const dif=ns.slice(1).map((p,i)=>pitch(p).midi-pitch(ns[i]).midi);out.push(`<div class="step-chain">${dif.map(x=>`<span>${x} ${L('半音','semitones','Halbtöne')}</span>`).join('')}</div>`);if(n===39){const down=['A4','G4','F4','E4','D4','C4','B3','A3'];add(L('古典式下行：回到自然小調','Classical descent: natural minor','Klassisch abwärts: Natürlich-Moll'),staff(down),'',down);}}
  else if(n===32)add(L('五度圈','Circle of fifths','Quintenzirkel'),circleFifths());
else if(n===33||n===34){const flat=n===34;add(flat?L('F 大調：一個降號','F major: one flat','F-Dur: ein b-Vorzeichen'):L('G 大調：一個升號','G major: one sharp','G-Dur: ein Kreuz'),keySignature(flat,1),flat?L('B 的位置寫降號，表示各八度的 B 都要降半音。','A flat at B applies to B in every octave.','Das b bei B gilt für B in jeder Oktave (deutsch: B statt H).'):L('F 的位置寫升號，表示各八度的 F 都要升半音。','A sharp at F applies to F in every octave.','Das Kreuz bei F gilt für F in jeder Oktave.'));add(flat?L('B♭ 大調：依序 B♭、E♭','B♭ major: B♭ then E♭','B-Dur: B♭, dann E♭'):L('D 大調：依序 F♯、C♯','D major: F♯ then C♯','D-Dur: F♯, dann C♯'),keySignature(flat,2));add(L('完整加入順序','Full order of addition','Vollständige Reihenfolge'),keySignature(flat,7),flat?'B–E–A–D–G–C–F':'F–C–G–D–A–E–B');}
  else if(n===36){add('C → C',staff(SCALE[31]),'',SCALE[31]);add('A → A',staff(SCALE[35]),'',SCALE[35]);}
  else if(n===37){add(L('C 大調','C major','C-Dur'),staff(SCALE[31]),'',SCALE[31]);const ns=['C4','D4','E♭4','F4','G4','A♭4','B♭4','C5'];add(L('C 自然小調','C natural minor','c-Natürlich-Moll'),staff(ns),'',ns);}
  else if(n===40){add('do · re · mi · fa · sol · la · ti · do',staff(SCALE[31],{labels:['1 / do','2 / re','3 / mi','4 / fa','5 / sol','6 / la','7 / ti','1 / do']}),'',SCALE[31]);}
  else if(CHORDS[n]){const ns=CHORDS[n];let labs=chordLabels[n];if(n===48)labs=[L('根音位置','Root position','Grundstellung'),L('第一轉位','First inversion','Erste Umkehrung')];if(n===49)labs=[L('根音位置','Root position','Grundstellung'),L('第一轉位','First inversion','Erste Umkehrung'),L('第二轉位','Second inversion','Zweite Umkehrung')];if(n===51)labs=['C','Dm','Em','F','G','Am','Bdim'];add(heading,staff(ns,{labels:labs}),L('同一欄的音一起發聲；不同欄依左到右比較。','Notes in a column sound together. Compare columns from left to right.','Töne derselben Spalte erklingen gleichzeitig. Vergleiche die Spalten von links nach rechts.'),ns);}
  else if(n===60){add(L('共同音保留，只移動需要變化的聲部','Keep common tones; move only what changes','Gemeinsame Töne halten, nur nötige Stimmen bewegen'),staff([['C4','E4','G4'],['C4','E4','A4']],{labels:['C','Am']}),'',[['C4','E4','G4'],['C4','E4','A4']]);}
  else if(n===69){add('Dm7 → G7 → Cmaj7',staff([['F4','C5'],['F4','B4'],['E4','B4']],{labels:['3 · 7','7 · 3','3 · 7']}),L('只看三音與七音：F 保留到 G7，C 降到 B；接著 F 降到 E，B 保留。','Thirds and sevenths only: hold F, move C to B; then move F to E and hold B.','Nur Terz und Septime: F bleibt, C geht nach H; danach F nach E, H bleibt.'),[['F4','C5'],['F4','B4'],['E4','B4']]);}
  else if(n===81){add(L('短動機與重複','A short motif and its repetition','Kurzes Motiv und Wiederholung'),staff(['C4','D4','G4','C4','D4','G4'],{labels:['C4','D4','G4','C4','D4','G4']}),'',['C4','D4','G4','C4','D4','G4']);}
  else if(n===82||n===83){const ns=n===82?['C4','D4','E4']:['E4','F4','E4'];add(heading,staff(ns,{accent:[1],connect:true}),n===82?L('在 C 和弦上，D 把 C 與 E 連起來。','Over C major, D connects C and E.','Über C-Dur verbindet D die Töne C und E.'):L('離開 E 再回 E，中間 F 是上鄰音。','Leave E and return to E: F is the upper neighbor.','E verlassen und zu E zurückkehren: F ist der obere Wechselton.'),ns);}
  else if(n===84){add(L('預備 → 掛留 → 解決','Preparation → suspension → resolution','Vorbereitung → Vorhalt → Auflösung'),staff(['F4','F4','E4'],{labels:['F','C','C'],connect:true}),L('下方標籤是和弦：F 在 F 和弦先預備，延留到 C 和弦，再下行至 E。','Labels below name the chords: prepare F over F major, hold it over C major, then descend to E.','Unten stehen die Akkorde: F über F-Dur vorbereiten, über C-Dur halten und dann nach E abwärts führen.'),['F4','F4','E4']);}
  else if(n===85){add(L('下一和弦的音提早出現','A tone of the next chord arrives early','Ein Ton des nächsten Akkords erscheint vorzeitig'),staff(['B4','C5','C5'],{labels:['G','G','C'],connect:true}),L('和弦仍是 G 時，C 先在弱位置出現；之後 C 和弦到來。','C arrives at a weak position while G is still sounding, before the C chord arrives.','C erscheint auf schwacher Zählzeit, während G noch klingt; erst danach folgt C-Dur.'),['B4','C5','C5']);}
  else if(n===86){add(L('低音 C 持續，上方和聲改變','Bass C stays while harmony changes','Basston C bleibt, die Harmonie wechselt'),staff([['C3','E3','G3'],['C3','F3','A3'],['C3','G3','B3'],['C3','E3','G3']],{clef:'bass',labels:['C','F/C','G/C','C']}),'',[['C3','E3','G3'],['C3','F3','A3'],['C3','G3','B3'],['C3','E3','G3']]);}
  else if(n===87){add(L('真實模進：全部升全音','Real sequence: every pitch up a whole tone','Reale Sequenz: jeden Ton einen Ganzton höher'),staff(['C4','D4','E4','D4','E4','F♯4']),'',['C4','D4','E4','D4','E4','F♯4']);}
  else if(n===88){out.push(`<div class="form-map"><div><b>A</b><span>${L('主題','Theme','Thema')}</span></div><div><b>B</b><span>${L('對比','Contrast','Kontrast')}</span></div><div><b>A′</b><span>${L('主題回歸','Theme returns','Thema kehrt zurück')}</span></div></div>`);add(L('A 的形狀要能被認出','Keep A recognizable','A erkennbar behalten'),staff(['C4','E4','G4','G4','E4','C4']),L('示意主題，不是特定樂曲。A′ 可以改裝飾，但仍保留可辨認的核心。','An illustrative theme, not a quoted composition. A′ may change decoration while keeping its recognizable core.','Ein Beispielthema, kein zitiertes Werk. A′ darf Verzierungen ändern, behält aber seinen erkennbaren Kern.'));}
  else if(n===89){add(L('原句','Original','Original'),staff(['C4','D4','E4']),'',['C4','D4','E4']);add(L('每音升全音','Each pitch up a whole tone','Jeder Ton einen Ganzton höher'),staff(['D4','E4','F♯4']),'',['D4','E4','F♯4']);}
  else if(n===97){add(L('舊附點四分 = 新四分','Old dotted quarter = new quarter','Alte punktierte Viertel = neue Viertel'),svg(note(175,83,4,{dot:true})+tag('=',320,91,'time-num')+note(465,83,4)+tag(L('舊拍','Old beat','Alter Schlag'),175,145,'note-label')+tag(L('新拍','New beat','Neuer Schlag'),465,145,'note-label'),640,175),L('舊四分 120 BPM：舊一拍 0.5 秒，新一拍 0.75 秒，所以新速度是 80 BPM。圖中兩符號以等值重新定義，不按原拍同時讀。','Old quarter = 120 BPM: 0.5 seconds per old beat, 0.75 per new beat, so the new tempo is 80 BPM. The symbols are equated under different beat definitions.','Alte Viertel = 120 BPM: 0,5 Sekunden pro altem, 0,75 pro neuem Schlag; daher 80 BPM. Die Zeichen werden mit unterschiedlichen Zähleinheiten gleichgesetzt.'));}
  else if(n===100){const row=[0,2,7,4,9,1,6,11,3,8,5,10],inv=row.map(n=>(12-n)%12),rev=[...row].reverse();out.push(`<div class="tone-row"><h4>P₀</h4><div>${row.map(x=>`<span>${x}</span>`).join('')}</div><h4>I₀</h4><div>${inv.map(x=>`<span>${x}</span>`).join('')}</div><h4>R₀</h4><div>${rev.map(x=>`<span>${x}</span>`).join('')}</div><p>${L('自編示例。每列包含 0–11 各一次；倒影用 −x mod12，逆行只反轉順序。','Original example: each row contains 0–11 once. Inversion uses −x mod12; retrograde reverses order only.','Eigenes Beispiel: Jede Reihe enthält 0–11 genau einmal. Umkehrung nutzt −x mod12, Krebs kehrt nur die Reihenfolge um.')}</p></div>`);}
  return out.join('');
 }
 function draw(d){if(d.kind==='lesson')return drawLesson(window.ARCO_DATA.levels[d.id-1]);if(d.kind==='staff')return staff(d.notes,d);if(d.kind==='symbol'){let s=[0,1,2,3,4].map(i=>line(30,52+i*14,290,52+i*14,'staff-line')).join('');s+=d.rest?rest(160,80,d.value):note(160,88,d.value,{up:true});return svg(s,320,160,L('觀察符號形狀','Observe the symbol’s shape','Beobachte die Zeichenform'));}if(d.kind==='meter')return meter(d.top,d.bottom);if(d.kind==='rhythm')return rhythm(d.values,d);return '';}
 function wrap(d){return `<div class="notation-block" data-no-translate data-kind="${d.kind}" data-notation="${esc(JSON.stringify(d))}" data-notation-locale="${window.ArcoI18n?.locale||'zh-TW'}">${draw(d)}</div>`;}
 function refresh(){const locale=window.ArcoI18n?.locale||'zh-TW';document.querySelectorAll('[data-notation]').forEach(el=>{if(el.dataset.notationLocale===locale)return;try{el.innerHTML=draw(JSON.parse(el.dataset.notation));el.dataset.notationLocale=locale;}catch(err){console.warn('ARCO notation',err);}});}
 document.addEventListener('arco:localized',refresh);
 document.addEventListener('click',e=>{const b=e.target.closest('[data-notation-audio]');if(!b)return;try{const d=JSON.parse(b.dataset.notationAudio);window.ArcoAudio.play({label:'',events:d.notes.map((n,i)=>({at:i*d.seconds,dur:d.seconds*.88,notes:(Array.isArray(n)?n:[n]).map(v=>pitch(v).midi),vel:.62}))});}catch(err){console.warn('ARCO notation audio',err);}});
 return {wrap,lesson:l=>wrap({kind:'lesson',id:l.id}),question:q=>q.diagram?wrap(q.diagram):q.staff?staffQuestion(q.staff):'',staffQuestion,staff:(ns,o={})=>wrap({kind:'staff',notes:ns,...o}),refresh,pitch};
})();

;
/* Original script block 10 arco-dialogs-js. */
'use strict';
window.ArcoDialogs=(()=>{
 const COPY={"settings": ["\u8a2d\u5b9a", "Settings", "Einstellungen"], "close": ["\u95dc\u9589", "Close", "Schlie\u00dfen"], "volume": ["\u8a66\u807d\u97f3\u91cf", "Listening volume", "H\u00f6rlautst\u00e4rke"], "sfx": ["\u7b54\u984c\u97f3\u6548", "Answer sounds", "Antwortkl\u00e4nge"], "motion": ["\u52d5\u614b\u6548\u679c", "Animations", "Animationen"], "backup": ["\u9032\u5ea6\u5099\u4efd", "Progress backup", "Fortschritt sichern"], "backupCopy": ["\u9032\u5ea6\u5132\u5b58\u5728\u6b64\u700f\u89bd\u5668\u3002\u63db\u88dd\u7f6e\u524d\uff0c\u8acb\u5148\u532f\u51fa\u5099\u4efd\u3002", "Progress is saved in this browser. Export a backup before switching devices.", "Der Fortschritt bleibt in diesem Browser. Vor einem Ger\u00e4tewechsel bitte exportieren."], "export": ["\u532f\u51fa\u9032\u5ea6", "Export progress", "Fortschritt exportieren"], "import": ["\u532f\u5165\u9032\u5ea6", "Import progress", "Fortschritt importieren"], "reset": ["\u521d\u59cb\u5316", "Reset", "Zur\u00fccksetzen"], "resetInfo": ["\u6e05\u9664\u672c\u6a5f\u5b78\u7fd2\u7d00\u9304\u8207\u8a2d\u5b9a\u3002", "Clear local progress and settings.", "Lokalen Fortschritt und Einstellungen l\u00f6schen."], "about": ["\u95dc\u65bc ARCO", "About ARCO", "\u00dcber ARCO"], "aboutIntro": ["\u6a02\u7406\u6559\u5b78\u7db2\u7ad9", "A music theory learning website", "Eine Lernwebsite f\u00fcr Musiktheorie"], "aboutBody": ["100 \u7d1a\u8ab2\u7a0b\uff0c\u5f9e\u8a8d\u8b58\u97f3\u7b26\u958b\u59cb\u3002", "100 levels, starting with the basics of notation.", "100 Stufen, beginnend mit den Grundlagen der Notenschrift."], "materials": ["\u6559\u6750\u8207\u6388\u6b0a", "Learning resources and licenses", "Lernmaterialien und Lizenzen"], "privacy": ["\u9032\u5ea6\u8207\u96b1\u79c1", "Progress and privacy", "Fortschritt und Datenschutz"], "where": ["\u5f9e\u54ea\u88e1\u958b\u59cb\uff1f", "Where will you start?", "Wo m\u00f6chtest du beginnen?"], "whereCopy": ["\u505a 15 \u984c\u6e2c\u9a57\uff0c\u627e\u5230\u9069\u5408\u7684\u8d77\u9ede\u3002", "Find your starting point with 15 questions.", "Finde mit 15 Fragen deinen Einstieg."], "placement": ["\u958b\u59cb\u7a0b\u5ea6\u6e2c\u9a57", "Take the placement test", "Einstufungstest starten"], "first": ["\u5f9e\u7b2c1\u7d1a\u958b\u59cb", "Start at level 1", "Bei Stufe 1 starten"], "oldImport": ["\u532f\u5165\u820a\u9032\u5ea6", "Import saved progress", "Gespeicherten Fortschritt laden"], "leaveQuiz": ["\u96e2\u958b\u9019\u6b21\u6311\u6230\uff1f", "Leave this challenge?", "Diese Herausforderung verlassen?"], "leaveQuizCopy": ["\u9019\u6b21\u4f5c\u7b54\u5c07\u4e0d\u8a08\u6210\u7e3e\u3002", "This attempt will not count toward your score.", "Dieser Versuch wird nicht gewertet."], "leavePlacement": ["\u96e2\u958b\u7a0b\u5ea6\u6e2c\u9a57\uff1f", "Leave the placement test?", "Einstufungstest verlassen?"], "leavePlacementCopy": ["\u9019\u6b21\u672a\u5b8c\u6210\u7684\u6e2c\u9a57\u5c07\u4e0d\u8a08\u5206\u3002", "This unfinished test will not be scored.", "Dieser unvollst\u00e4ndige Test wird nicht gewertet."], "leaveBattle": ["\u96e2\u958b\u9019\u5834\u5c0d\u6230\uff1f", "Leave this duel?", "Dieses Duell verlassen?"], "leaveBattleCopy": ["\u96e2\u958b\u5c07\u7d50\u675f\u672c\u5c40\u3002\n\u5c0d\u6230\u5012\u6578\u4ecd\u5728\u7e7c\u7e8c\u3002", "Leaving ends this match.\nThe countdown is still running.", "Beim Verlassen endet diese Runde.\nDer Countdown l\u00e4uft weiter."], "leaveBattleButton": ["\u96e2\u958b\u5c0d\u6230", "Leave duel", "Duell verlassen"], "importTitle": ["\u532f\u5165\u9019\u4efd\u9032\u5ea6\uff1f", "Import this progress?", "Diesen Fortschritt importieren?"], "importCopy": ["\u5c07\u53d6\u4ee3\u76ee\u524d\u7684\u5b78\u7fd2\u7d00\u9304\u3002", "This replaces your current learning records.", "Dies ersetzt deinen bisherigen Lernfortschritt."], "resetTitle": ["\u521d\u59cb\u5316 ARCO\uff1f", "Reset ARCO?", "ARCO zur\u00fccksetzen?"], "resetCopy": ["\u672c\u6a5f\u7d00\u9304\u3001\u8a2d\u5b9a\u8207\u81ea\u52d5\u5099\u4efd\u5c07\u6e05\u9664\u3002\n\u7121\u6cd5\u5fa9\u539f\uff0c\u8acb\u5148\u532f\u51fa\u5099\u4efd\u3002", "Local records, settings and automatic backups will be erased.\nThis cannot be undone. Export a backup first.", "Lokale Daten, Einstellungen und automatische Sicherungen werden gel\u00f6scht.\nDies l\u00e4sst sich nicht r\u00fcckg\u00e4ngig machen. Bitte zuerst exportieren."], "cancel": ["\u53d6\u6d88", "Cancel", "Abbrechen"], "continue": ["\u7e7c\u7e8c\u5b78\u7fd2", "Keep learning", "Weiterlernen"], "copyTitle": ["\u4f60\u7684\u5206\u4eab\uff0c\u5c0d ARCO \u5718\u968a\u5f88\u91cd\u8981\u3002", "Your support means a lot to the ARCO team.", "Deine Empfehlung bedeutet dem ARCO-Team viel."], "copyLine1": ["\u8b1d\u8b1d\u4f60\u5e6b\u52a9\u66f4\u591a\u4eba\u627e\u5230\u9019\u88e1\uff0c", "Thank you for helping others find ARCO", "Danke, dass du anderen ARCO zeigst"], "copyLine2": ["\u4e5f\u7d66\u6211\u5011\u6301\u7e8c\u6539\u9032\u7684\u52d5\u529b\u3002", "and encouraging us to keep improving.", "und uns zum Weitermachen motivierst."], "congrats": ["\u606d\u559c\u5b8c\u6210\u901910\u7d1a\uff01", "Ten levels. Well played!", "Zehn Stufen. Gut gemacht!"], "install": ["\u65b0\u589e APP", "Add app", "App hinzuf\u00fcgen"], "new": ["\u65b0\u529f\u80fd", "New feature", "Neue Funktion"], "installHint": ["\u52a0\u5230\u4e3b\u756b\u9762\uff0c\u96a8\u6642\u7e7c\u7e8c\u5b78\u7fd2\u3002", "Add ARCO to your home screen and pick up where you left off.", "F\u00fcge ARCO zum Startbildschirm hinzu und lerne jederzeit weiter."]};
 const t=k=>COPY[k]?.[window.ArcoI18n?.locale==='en'?1:window.ArcoI18n?.locale==='de'?2:0]||k;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function lines(text){
  if((window.ArcoI18n?.locale||'zh-TW')!=='zh-TW')return text.split('\n').map(s=>`<span class="dialog-sentence">${esc(s)}</span>`).join('');
  return text.split('\n').map(s=>`<span class="dialog-sentence">${(s.match(/[^\u3001\uff0c\u3002\uff1f\uff01]+[\u3001\uff0c\u3002\uff1f\uff01]?/g)||[s]).map(p=>`<span class="dialog-clause">${esc(p)}</span>`).join('')}</span>`).join('');
 }
 const mark=type=>`<div class="compact-medal" aria-hidden="true">${window.ARCO.icon(type)}</div>`;
 const close=(action='close-dialog')=>`<button class="icon-button compact-close" data-action="${action}" aria-label="${esc(t('close'))}">${window.ARCO.icon('close')}</button>`;
 function settings(s){return `<div class="dialog-head"><h2 id="settings-title">${t('settings')}</h2>${close()}</div>
 <div class="compact-row listen-row"><label for="setting-volume">${t('volume')}</label><div class="compact-volume"><input id="setting-volume" type="range" min="0" max="75" value="${Math.round(s.volume*100)}"><output id="dialog-listen-value" for="setting-volume">${Math.round(s.volume*100)}%</output></div></div>
 <div class="compact-row answer-row"><label for="setting-sfx">${t('sfx')}</label><label class="switch"><input id="setting-sfx" type="checkbox" ${s.sfx?'checked':''} aria-label="${t('sfx')}"><span></span></label></div>
 ${window.ArcoMusic?.settingsMarkup()||''}

 <details class="compact-details backup-details" data-dialog-backup><summary>${t('backup')}</summary><p>${t('backupCopy')}</p><div class="settings-buttons"><button class="btn secondary" data-action="export">${t('export')}</button><button class="btn secondary" data-action="import">${t('import')}</button></div></details>
 <details class="compact-details reset-details"><summary>${t('reset')}</summary><p>${t('resetInfo')}</p><button class="btn danger" data-action="factory-reset">${t('reset')}</button></details>`;}
 function about(){const A=window.ARCO,old=t=>window.ArcoI18n?.t(t)||t;
 return `<div class="dialog-head"><h2 id="settings-title">${t('about')}</h2>${close()}</div><div class="about-body"><p>${t('aboutIntro')}</p><p>${t('aboutBody')}</p>
 <details class="compact-details"><summary>${t('materials')}</summary>${['mt','omt','ableton'].map(k=>A.sourceLink(A.D.sources[k].url,A.D.sources[k].title)).join('')}
 <p>${old('\u8ab2\u7a0b\u70ba\u81ea\u7de8\u5b78\u7fd2\u8def\u7dda\uff0c\u4e0d\u5c0d\u61c9\u5b98\u65b9\u6aa2\u5b9a\u3002\u5be6\u4f5c\u6838\u5c0d\u8f38\u5165\u5167\u5bb9\uff0c\u4e0d\u9304\u97f3\u6216\u81ea\u52d5\u8a55\u5206\u6f14\u594f\u3002')}</p></details>
 <details class="compact-details"><summary>${t('privacy')}</summary><p>${t('backupCopy')}</p><p>${old('\u7db2\u8def\u5c0d\u6230\u4f7f\u7528 PeerJS / WebRTC \u8207\u7b2c\u4e09\u65b9\u8a0a\u865f\u670d\u52d9\uff0c\u5c0d\u624b\u6703\u6536\u5230\u66b1\u7a31\u8207\u7b54\u984c\u8cc7\u6599\uff0c\u4e5f\u53ef\u80fd\u5f97\u77e5\u7db2\u8def\u4f4d\u5740\u3002\u623f\u865f\u4e0d\u662f\u5bc6\u78bc\uff0c\u8acb\u52ff\u4f7f\u7528\u654f\u611f\u8cc7\u6599\u3002\u672c\u7ad9\u672a\u63d0\u4f9b\u79c1\u4eba TURN \u4e2d\u7e7c\u6216\u7af6\u8cfd\u7d1a\u9632\u4f5c\u5f0a\u3002')}</p></details></div>`;}
 // Restore the original pre-compact welcome layout only. Translation uses the existing catalogue.
 function welcome(){
  const A=window.ARCO;
  const text=value=>esc(window.ArcoI18n?.t(value)||value);
  return `<div class="welcome-art" aria-hidden="true"><span>ARCO</span><div class="welcome-art-caption">${text("\u628a\u6a02\u7406\uff0c\u5e36\u9032\u6f14\u594f\u3002")}</div></div><div class="welcome-copy"><h1 id="welcome-title">${text("\u5f9e\u9069\u5408\u4f60\u7684\u8d77\u9ede\u958b\u59cb\u3002")}</h1><p>${text("15 \u984c\u627e\u5230\u7a0b\u5ea6\uff0c\u4e5f\u53ef\u76f4\u63a5\u5f9e\u7b2c 1 \u7d1a\u5b78\u8d77\u3002")}</p><div class="welcome-facts"><span>${A.icon('clock')}${text("\u6e2c\u9a57\u4e0d\u9650\u6642")}</span><span>${A.icon('check')}${text("\u6bcf\u95dc\u7b54\u5c0d 8 \u984c\u6649\u7d1a")}</span></div><button class="btn" data-action="placement-start" autofocus>${text("\u958b\u59cb 15 \u984c\u7a0b\u5ea6\u6e2c\u9a57")} ${A.icon('arrow')}</button><button class="btn secondary" data-action="start-from-first">${text("\u4e0d\u6e2c\u9a57\uff0c\u5f9e\u7b2c 1 \u7d1a\u958b\u59cb")}</button><button class="text-button welcome-import" data-action="import">${text("\u532f\u5165\u820a\u9032\u5ea6")}</button></div>`;
 }
 function confirm(data){let {title,message,confirmText,cancelText}=data;let danger=false;
  if(title==='\u96e2\u958b\u9019\u6b21\u6311\u6230\uff1f'||title==='\u96e2\u958b\u9019\u6b21\u8907\u7fd2\uff1f'){title=t('leaveQuiz');message=t('leaveQuizCopy');}
  else if(title==='\u96e2\u958b\u7a0b\u5ea6\u6e2c\u9a57\uff1f'){title=t('leavePlacement');message=t('leavePlacementCopy');}
  else if(title==='\u96e2\u958b\u9019\u5834\u5c0d\u6230\uff1f'){title=t('leaveBattle');message=t('leaveBattleCopy');confirmText=t('leaveBattleButton');}
  else if(title==='\u532f\u5165\u9019\u4efd\u9032\u5ea6\uff1f'){title=t('importTitle');message=t('importCopy');cancelText=t('cancel');}
  else if(title==='\u6062\u5fa9\u539f\u5ee0\u8a2d\u5b9a\uff1f'){title=t('resetTitle');message=t('resetCopy');confirmText=t('reset');cancelText=t('cancel');danger=true;}
  const tr=s=>window.ArcoI18n?.t(s)||s;
  return `${close('exit-stay')}<div class="dialog-head"><h2 id="leave-title">${esc(tr(title))}</h2></div><p id="leave-description">${lines(tr(message))}</p><div class="exit-dialog-actions"><button type="button" class="btn secondary" data-action="exit-stay" autofocus>${esc(tr(cancelText))}</button><button type="button" class="btn ${danger?'danger':''}" data-action="exit-confirm">${esc(tr(confirmText))}</button></div>`;
 }
 document.addEventListener('input',e=>{if(e.target.id==='setting-volume'){const o=document.getElementById('dialog-listen-value');if(o)o.value=e.target.value+'%';}});
 document.addEventListener('click',e=>{if(e.target.closest('[data-action="welcome-dismiss"]'))document.getElementById('welcome')?.close();});
 return {t,lines,mark,settings,about,welcome,confirm};
})();


;
/* Original script block 11 . */
'use strict';
(()=>{
 const D=window.ARCO_DATA, storageKey='arco.learning.visual.v1', $=s=>document.querySelector(s), main=$('#main');
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const icon=(name,cls='')=>window.ArcoIcons.render(name,cls);
 const brandMark=(cls='')=>window.ArcoIcons.mark(cls);
 const Q=new Map();D.levels.forEach(l=>l.questions.forEach(q=>Q.set(q.id,{...q,level:l.id})));
 const BattleQ=new Map();
 function hydrateBattleQ(){if(!BattleQ.size&&window.ARCO_DUEL_DATA?.questions)window.ARCO_DUEL_DATA.questions.forEach(q=>BattleQ.set(q.id,q));return BattleQ;}
 async function ensureBattleQ(){await window.ArcoLoader.duelBank();return hydrateBattleQ();}
 const fresh=()=>({version:3,onboardingSeen:false,learningPath:null,placement:null,placementRecord:null,placementSeen:[],practices:{},testMode:false,best:{},testBest:{},wrong:{},duelWrong:{},attempts:[],lastLevel:1,volume:.28,sfx:true,name:'',visited:{}});
 function sanitize(raw){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('invalid');
  const out=fresh();out.learningPath=raw.learningPath==='from-first'?'from-first':raw.learningPath==='placement'?'placement':null;out.testMode=false; // Legacy test results stay archived; never unlock courses.
  for(const key of ['best','testBest']){for(let i=1;i<=100;i++){let v=raw[key]?.[i];if(Number.isInteger(v)&&v>=0&&v<=10)out[key][i]=v;}}
  if(raw.wrong&&typeof raw.wrong==='object')for(const id of Object.keys(raw.wrong)){if(!Q.has(id))continue;const entry=raw.wrong[id];out.wrong[id]={misses:Math.min(999,Math.max(1,Number(entry?.misses)||1)),last:Math.max(0,Number(entry?.last)||0)};}
  hydrateBattleQ();
  if(raw.duelWrong&&typeof raw.duelWrong==='object')for(const id of Object.keys(raw.duelWrong)){if(typeof id!=='string'||!id||id.length>64)continue;if(BattleQ.size&&!BattleQ.has(id))continue;const e=raw.duelWrong[id];out.duelWrong[id]={misses:Math.min(999,Math.max(1,Math.trunc(Number(e?.misses)||1))),last:Math.max(0,Number(e?.last)||0),choice:Number.isInteger(e?.choice)&&e.choice>=0&&e.choice<4?e.choice:null,token:typeof e?.token==='string'?e.token.slice(0,160):''};}
  out.volume=Number.isFinite(raw.volume)?Math.min(.75,Math.max(0,raw.volume)):.28;out.sfx=raw.sfx!==false;
  out.lastLevel=Number.isInteger(raw.lastLevel)&&raw.lastLevel>=1&&raw.lastLevel<=100?raw.lastLevel:1;
  out.name=typeof raw.name==='string'?raw.name.trim().slice(0,12):'';
  if(Array.isArray(raw.attempts))out.attempts=raw.attempts.slice(-300).filter(a=>a&&Number.isInteger(a.level)&&a.level>=1&&a.level<=100&&Number.isInteger(a.score)&&a.score>=0&&a.score<=10).map(a=>({level:a.level,score:a.score,test:a.test===true,at:Number(a.at)||0}));
  for(let i=1;i<=100;i++)if(raw.visited?.[i]===true)out.visited[i]=true;
  out.onboardingSeen=raw.onboardingSeen===true;
  const p=raw.placement;
  if(p&&Number.isInteger(p.start)&&p.start>=1&&p.start<=100){
   const total=Math.min(20,Math.max(0,Math.trunc(Number(p.total)||0)));
   out.placement={start:p.start,suggested:Number.isInteger(p.suggested)&&p.suggested>=1&&p.suggested<=100?p.suggested:p.start,at:Math.max(0,Number(p.at)||0),total,correct:Math.min(total,Math.max(0,Math.trunc(Number(p.correct)||0))),weak:Array.isArray(p.weak)?[...new Set(p.weak.filter(n=>Number.isInteger(n)&&n>=1&&n<=100))].slice(0,20):[],method:p.method==='stratified-15-v1'?p.method:'legacy',bandScores:Array.isArray(p.bandScores)?p.bandScores.slice(0,5).map(n=>Math.min(3,Math.max(0,Math.trunc(Number(n)||0)))):[]};
  }
  const record=raw.placementRecord;
  if(record && typeof record==='object' && Array.isArray(record.responses) && record.responses.length===15){
   const responses=record.responses.filter(r=>r&&Q.has(r.qid)&&Number.isInteger(r.choice)&&r.choice>=-1&&r.choice<=3&&Array.isArray(r.order)&&[...r.order].sort().join('')==='0123');
   if(responses.length===15 && new Set(responses.map(r=>r.qid)).size===15 && [0,1,2,3,4].every(t=>responses.filter(r=>Math.floor((Q.get(r.qid).level-1)/20)===t).length===3)){
    out.placementRecord={questionVersion:record.questionVersion==='arco-course-270'?'arco-course-270':'legacy',id:String(record.id||'saved-result').slice(0,100),at:Math.max(0,Number(record.at)||0),responses:responses.map(r=>({qid:r.qid,choice:r.choice,order:[...r.order]}))};
   }
  }
  if(Array.isArray(raw.placementSeen))out.placementSeen=[...new Set(raw.placementSeen.filter(id=>typeof id==='string'&&Q.has(id)))].slice(-1000);
  for(let i=1;i<=100;i++){const r=raw.practices?.[i];if(r&&typeof r==='object')out.practices[i]={verified:r.verified===true,at:Math.max(0,Number(r.at)||0),steps:[0,1,2].map(j=>r.steps?.[j]===true)};}
  return out;
 }
 const backupKey='arco.backup.before.2.9.0',resetKey='arco.reset.epoch.v1';
 let resetEpoch='';try{resetEpoch=window.ArcoStorage.getItem(resetKey)||'';}catch(_){}
 let S=fresh(),saveWarning=false,loadedProgress=false;
 try {
  const candidates=[storageKey,'arco.learning.v1'];
  const snapshot={format:'arco-upgrade-backup-v1',at:new Date().toISOString(),records:{}};
  for(const key of [...candidates,'arco.duel.preferences.v230','arco.visual.preferences.v1']){
   const raw=window.ArcoStorage.getItem(key);if(raw!==null)snapshot.records[key]=raw;
  }
  if(Object.keys(snapshot.records).length&&!window.ArcoStorage.getItem(backupKey)){
   try{window.ArcoStorage.setItem(backupKey,JSON.stringify(snapshot));}catch(e){saveWarning=true;}
  }
  for(const key of candidates){
   const raw=snapshot.records[key];if(!raw)continue;
   try{S=sanitize(JSON.parse(raw));loadedProgress=true;break;}catch(e){saveWarning=true;}
  }
 }catch(e){saveWarning=true;}

 let quiz=null,homeChapter=0,toastTimer,catalogFilter='all',catalogSearch='',catalogStatus='all',currentRoute='',lastAudioButton=null,pendingConfirmation=null;
 function notify(message){const w=$('#welcome');if(w?.open){let msg=w.querySelector('[data-welcome-status]');if(!msg){msg=document.createElement('p');msg.dataset.welcomeStatus='';msg.setAttribute('role','status');w.querySelector('.welcome-copy')?.append(msg);}msg.textContent=message;}const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),4300);}
 function save(){try{const epoch=window.ArcoStorage.getItem(resetKey)||'';if(epoch!==resetEpoch){resetEpoch=epoch;resetInMemory();return;}window.ArcoStorage.setItem(storageKey,JSON.stringify(S));}catch(e){if(!saveWarning){notify('瀏覽器未允許儲存，請匯出進度備份。');saveWarning=true;}}updateHeader();}
 const scoreMap=()=>S.best;
 const hasStart=()=>Boolean(S.placement)||S.learningPath==='from-first';
 const placementStart=()=>S.placement?.start||1;
 const unlock=()=>{if(!hasStart())return 0;for(let n=placementStart();n<=100;n++)if((S.best[n]||0)<8)return n;return 100;};
 const accessible=id=>Number.isInteger(id)&&id>=1&&id<=100&&hasStart()&&id<=unlock();
 const placementOpen=id=>Boolean(S.placement)&&id<=placementStart();
 const recommended=()=>{if(!hasStart())return 1;for(let n=placementStart();n<=100;n++)if((scoreMap()[n]||0)<8)return n;return 100;};
 const lesson=id=>D.levels[Number(id)-1];
 const shuffle=values=>{const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 function updateHeader(){
  const n=Object.keys(S.wrong).length+Object.keys(S.duelWrong).length;$('#wrong-count').textContent=n?String(n):'';
 }
 function placementGate(){
  setContent(`<section class="placement-intro release-gate"><div class="feature-mark">${icon('placement')}</div><h1>先找到起點，再一關一關往前。</h1><p>可透過 15 題程度測驗找起點，也能不測驗，從第 1 級學起。之後每關答對至少 8 / 10 題，才能解鎖下一關。</p><div class="studio-actions"><button class="btn" data-action="placement-start">開始 15 題測驗 ${icon('arrow')}</button><button class="btn secondary" data-action="start-from-first">不測驗，從第 1 級開始</button><button class="text-button" data-action="import">匯入舊進度</button><a class="text-button" href="#courses">查看課程路線</a></div><p class="hint">已有完整測驗紀錄的舊使用者，可接續進度，不用重測。</p></section>`);
 }

 function startFromFirst(){
  const proceed=()=>{window.ArcoPlacement?.leaveRoute(true);stopAudio();for(const id of ['welcome','settings']){const d=$('#'+id);if(d?.open)d.close();}S.learningPath=S.placement?'placement':'from-first';S.onboardingSeen=true;S.testMode=false;S.lastLevel=1;save();window.ArcoAnalytics?.track('onboarding_start',{method:'from_first'});go('lesson/1');notify('已從第 1 級開始，每關答對 8 題解鎖下一關。');};
  if(window.ArcoPlacement?.active()){confirmAction({title:'從第 1 級開始？',message:'這次未完成的程度測驗不會計分。舊有成績與錯題仍會保留。',confirmText:'從第 1 級開始',onConfirm:proceed});}else proceed();
 }

 ArcoAudio.configure({settings:()=>S,notify,onStop:()=>{if(lastAudioButton&&lastAudioButton.isConnected){lastAudioButton.innerHTML=icon('play');lastAudioButton.setAttribute('aria-label','播放示範');}lastAudioButton=null;document.querySelectorAll('.piano .active').forEach(e=>e.classList.remove('active'));}});
 function stopAudio(){ArcoAudio.stop();}
 function setContent(html){main.innerHTML=html;main.dataset.screen=(location.hash.slice(1)||'home').split('/')[0];updateHeader();window.ArcoVisual?.refresh();}
 // Page-owned confirmation stays visible when the browser suppresses native confirm().
 function confirmAction({title,message,confirmText='確定離開',cancelText='繼續作答',onConfirm}){
  if(pendingConfirmation)return;
  const dialog=$('#leave-confirm'),returnFocus=document.activeElement;
  pendingConfirmation={onConfirm,returnFocus};
  stopAudio();
  dialog.dataset.compact='confirm';dialog.dataset.noTranslate='';
  dialog.innerHTML=window.ArcoDialogs.confirm({title,message,confirmText,cancelText});
  dialog.showModal();
  dialog.querySelector('[data-action="exit-stay"]').focus({preventScroll:true});
 }
 function settleConfirmation(accepted){
  if(!pendingConfirmation)return;
  const pending=pendingConfirmation;pendingConfirmation=null;
  $('#leave-confirm').close();
  if(accepted)pending.onConfirm();
  else if(pending.returnFocus?.isConnected)pending.returnFocus.focus({preventScroll:true});
 }
 function routeLabel(route){
  if(route.startsWith('lesson/'))return '返回課程';
  if(route==='courses')return '返回課程列表';
  if(route==='review')return '返回錯題本';
  if(route==='home')return '返回練習室';
  return '離開測驗';
 }
 function guardNavigation(route){
  if(pendingConfirmation)return false;
  if(quiz&&!quiz.finished&&route!=='quiz'){
   const activeQuiz=quiz;
   confirmAction({title:activeQuiz.review?'離開這次複習？':'離開這次挑戰？',
    message:`已作答 ${activeQuiz.answers.length} / ${activeQuiz.questions.length} 題。離開後，這次未完成的挑戰不計成績；原有成績與已記錄的錯題都會保留。`,
    confirmText:routeLabel(route),onConfirm:()=>{if(quiz===activeQuiz)quiz=null;go(route);}});
   return false;
  }
  if(currentRoute==='placement'&&route!=='placement'&&window.ArcoPlacement?.active()){
   const run=ArcoPlacement.getRun();
   confirmAction({title:'離開程度測驗？',
    message:`已作答 ${run.responses.length} / ${run.questions.length} 題。未完成的測驗不會更改起點或已開放的課程；已看過的題目會保留，供下次抽題避重。`,
    confirmText:routeLabel(route),onConfirm:()=>{ArcoPlacement.leaveRoute(true);go(route);}});
   return false;
  }
if(currentRoute==='duel'&&route!=='duel'&&window.ArcoDuel?.active()){
   const r=ArcoDuel.getRoom();
   if(['syncing','preview','playing','reveal'].includes(r.status)){
    confirmAction({title:'離開這場對戰？',message:'離開會結束本局，不會改變課程進度。確認視窗開啟時，倒數仍會繼續。',confirmText:routeLabel(route),cancelText:'繼續對戰',onConfirm:()=>{ArcoDuel.leave(false);go(route);}});
    return false;
   }
  }  return true;
 }
 function restoreRouteHash(){
  const hash='#'+(currentRoute||'home');
  if(location.hash===hash)return;
  // A rejected hash/back navigation must not redraw or discard the current answer.
  try{history.replaceState(history.state,'',hash);}catch(e){location.hash=hash;}
 }
 function go(hash){
  const route=String(hash).replace(/^#/,'');
  if(route==='main'){main.focus();return;}
  if(!guardNavigation(route))return;
  const next='#'+route;if(location.hash===next)renderRoute();else location.hash=route;
 }
 function renderRoute(){
  const route=location.hash.slice(1)||'home';if(route==='main'){main.focus();return;}
  if(!guardNavigation(route)){restoreRouteHash();return;}
  if(currentRoute==='placement'&&route!=='placement'&&window.ArcoPlacement)ArcoPlacement.leaveRoute();
  if(currentRoute.startsWith('duel')&&!route.startsWith('duel')&&window.ArcoDuel)window.ArcoDuel.leave(false);
  stopAudio();currentRoute=route;
  document.querySelectorAll('[data-nav]').forEach(el=>{const active=el.dataset.nav===(route.startsWith('lesson')||route==='quiz'||route==='result'?'courses':route.split('/')[0]);el.classList.toggle('active',active);if(active)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
  if(route==='home')renderHome();
  else if(route==='courses')renderCatalog();
  else if(/^lesson\/\d+$/.test(route))renderLesson(Number(route.split('/')[1]));
  else if(route==='quiz'&&quiz&&!quiz.finished)renderQuiz();
  else if(route==='result'&&quiz?.finished)renderResult();
  else if(route==='review'){if(hasStart())renderReview();else placementGate();}
  else if(route==='placement'){if(window.ArcoPlacement)ArcoPlacement.render();else setTimeout(()=>window.ArcoPlacement?.render(),0);}
  else if(route==='duel'){if(window.ARCO_DUEL_DATA){if(window.ArcoDuel)ArcoDuel.render();else setTimeout(()=>window.ArcoDuel?.render(),0);}else{setContent('<div class="empty-state"><p>正在載入對戰題庫…</p></div>');window.ArcoLoader.duelBank().then(()=>{if(currentRoute==='duel')window.ArcoDuel?.render();}).catch(()=>notify('無法載入對戰題庫，請檢查網路後重試。'));}}
  else{location.replace('#home');return;}
  window.ArcoAnalytics?.page(route);
  window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});
 }
 function piano(){
  const naturals=[['C',60],['D',62],['E',64],['F',65],['G',67],['A',69],['B',71],['C',72]];
  return `<div class="instrument" aria-label="可試彈的鋼琴"><div class="instrument-top"><div class="instrument-title">${icon('music')}<span>先聽聽看</span></div><button class="text-button" data-action="home-demo">播放 C 大調</button></div><div class="instrument-note"><span class="note-name" id="piano-note">C</span><span class="note-detail" id="piano-detail">中央 C · C4</span></div><div class="piano">${naturals.map(([name,m])=>`<button class="white-key" data-action="piano" data-midi="${m}" aria-label="彈奏 ${name}${m===72?'5':'4'}">${name}</button>`).join('')}${[[12.5,61,'C♯'],[25,63,'D♯'],[50,66,'F♯'],[62.5,68,'G♯'],[75,70,'A♯']].map(([left,m,n])=>`<button class="black-key" style="left:${left}%" data-action="piano" data-midi="${m}" aria-label="彈奏 ${n}4"></button>`).join('')}</div><div class="instrument-bottom"><span>點選琴鍵，聽見音與音的距離。</span><span class="key-tag">C major</span></div></div>`;
 }
 function markKey(notes){document.querySelectorAll('.piano .active').forEach(e=>e.classList.remove('active'));notes.forEach(m=>{const k=$(`[data-midi="${m}"]`);if(k)k.classList.add('active');});const m=notes[0];if($('#piano-note')){$('#piano-note').textContent=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'][m%12];$('#piano-detail').textContent=`${m===60?'中央 C · ':''}${$('#piano-note').textContent}${Math.floor(m/12)-1}`;}}
 function chapterArt(chapter){return [0,8].includes(chapter)?'score':chapter>=6?'city':'piano';}
 function chapterIcon(chapter){return ['book','metronome','headphones','piano','layers','music','layers','piano','music','placement'][chapter]||'music';}
 function chapterFeature(index){const c=D.chapters[index],levels=D.levels.filter(l=>l.chapter===index),open=levels.filter(l=>accessible(l.id)).length;return `<div class="chapter-feature" id="chapter-feature"><img src="${ArcoVisual.art.piano}" alt="" loading="lazy" width="2172" height="724"><div class="chapter-feature-copy"><span class="chapter-range">${String(index*10+1).padStart(2,'0')}–${(index+1)*10} 級</span><h3>${escape(c.title)}</h3><p>${escape(c.description)}</p></div><span class="chapter-access">${open} / 10 課可直接進入</span></div>`;}
 function courseCard(l){
  const val=scoreMap()[l.id],passed=val>=8,locked=!accessible(l.id),isNext=hasStart()&&l.id===recommended();
  const status=locked?'未解鎖':passed?'已通過':isNext?'目前關卡':placementOpen(l.id)?'可複習':'可開始';
  return `<button class="course ${passed?'passed':''} ${locked?'locked':''} ${isNext?'current':''}" data-action="lesson" data-id="${l.id}" aria-label="第 ${l.id} 級 ${escape(l.title)}，${status}"><div class="course-top"><span class="level-number">${String(l.id).padStart(2,'0')}</span><span class="course-status">${locked?icon('lock'):passed?icon('check'):''}${status}</span></div><h3>${escape(l.title)}</h3><p class="course-english">${escape(l.english)}</p><div class="course-bottom"><span>${val!==undefined?`最佳 ${val} / 10`:placementOpen(l.id)?'可直接進入':'10 題練習'}</span><span class="course-go">${icon(locked?'lock':passed?'check':'arrow')}</span></div>${val!==undefined?`<div class="course-meter" aria-hidden="true"><span style="transform:scaleX(${val/10})"></span></div>`:''}</button>`;
 }
 function renderHome(){
  const ready=hasStart(),id=recommended(),l=lesson(id),passed=Object.values(scoreMap()).filter(v=>v>=8).length;
  const attempts=S.attempts.filter(a=>!a.test),total=attempts.length*10,correct=attempts.reduce((s,a)=>s+a.score,0),practices=Object.values(S.practices||{}).filter(p=>p.verified).length;
  homeChapter=Math.floor((id-1)/10);
  setContent(`<section class="hero visual-hero"><div class="hero-copy"><div class="hero-signature">${brandMark()}<span>ARCO <small>樂理練習室</small></span></div><h1>從樂理，<br>走向真正的音樂。</h1><p class="intro">先聽、再練，把樂理帶進演奏。</p><div class="hero-actions"><button class="btn" data-action="${ready?'lesson':'placement-start'}" data-id="${id}">${ready?'繼續第 '+id+' 級':'開始 15 題程度測驗'} ${icon('arrow')}</button>${!ready?'<button class="btn secondary" data-action="start-from-first">從第 1 級開始</button>':'<a class="text-button" href="#courses">查看學習路線</a>'}</div><div class="hero-rules"><span>100 級系統課程</span><i></i><span>每關 10 題</span><i></i><span>8 題答對晉級</span></div></div><div class="hero-scene brandkit-scene"><div class="scene-frame"><img class="scene-image" src="${ArcoVisual.art.piano}" alt="BRANDKIT 音樂琴房主視覺：平台鋼琴、樂譜與弦樂樂器" width="2172" height="724" fetchpriority="high"></div><div class="scene-details"><figure><img src="${ArcoVisual.art.score}" alt="鋼琴譜架上的樂譜與琴鍵" width="440" height="440"><figcaption><span class="caption-line">讓觀念，</span><span class="caption-line">成為聽得懂的音樂。</span></figcaption></figure><figure><img src="${ArcoVisual.art.city}" alt="琴房裡的大提琴" width="600" height="600"><figcaption><span class="caption-line">學完一點，</span><span class="caption-line">就試著演奏。</span></figcaption></figure></div>${ArcoVisual.staff()}<div class="scene-label"><span class="scene-rule"></span>把樂理，帶進演奏。</div></div></section>
  <section class="release-journey" aria-label="正式學習流程"><div><span>01</span><strong>${S.placement?'15 題找起點':ready?'從第 1 級起步':'選擇你的起點'}</strong><small>${S.placement?'已完成程度測驗':ready?'基礎路線，逐關解鎖':'先測驗，或直接從第 1 級開始'}</small></div><div><span>02</span><strong>${ready?'目前第 '+id+' 級':'依結果安排起點'}</strong><small>${ready?escape(l.title):'先理解，再動手練習'}</small></div><div><span>03</span><strong>8 / 10 解鎖下一關</strong><small>已開放的課程可隨時複習</small></div></section>
  <section class="home-actions"><div class="placement-banner"><div class="action-symbol">${icon('book')}</div><div><span class="subtle-label">${ready?'接著上次的進度':'第一步'}</span><h2>${ready?'第 '+id+' 級：'+escape(l.title):'找起點，或從基礎開始。'}</h2><p>${ready?'通過這關後，繼續解鎖下一個觀念。':'不限時。不熟悉的觀念可選「還不熟悉」，不必猜答案。'}</p><button class="text-button" data-action="${ready?'lesson':'placement-start'}" data-id="${id}">${ready?'繼續學習':'開始測驗'} ${icon('arrow')}</button></div></div><a class="home-game-entry" href="#duel"><div class="action-symbol">${icon('users')}</div><div><span class="subtle-label">附加練習</span><h2>雙人對戰與 AI 陪練</h2><p>和朋友比一場，或自己挑選題庫練習。</p><span class="entry-link">進入對戰大廳 ${icon('arrow')}</span></div></a></section>
  <section class="progress-strip" aria-label="學習進度"><div class="stat"><span class="stat-label">實際通過關卡</span><div class="stat-value">${passed}<span>/ 100 級</span></div><div class="tiny-progress" aria-hidden="true"><div style="width:${passed}%"></div></div></div><div class="stat"><span class="stat-label">近期完成作答</span><div class="stat-value">${total}<span>題</span></div></div><div class="stat"><span class="stat-label">${total?'近期答對率':'學習步調'}</span><div class="stat-value">${total?Math.round(correct/total*100)+'%':'不限時'}<span>${total?'依已完成練習':'先理解，再作答'}</span></div></div><div class="stat"><span class="stat-label">已核對互動實作</span><div class="stat-value">${practices}<span>/ 100 個</span></div></div></section>
  <section class="home-path"><div class="section-heading"><div><h2>你的學習路線</h2><p>已開放的課程可隨時複習。</p></div><a class="text-button" href="#courses">全部課程 ${icon('arrow')}</a></div><div class="chapter-tabs" role="group" aria-label="檢視課程階段">${D.chapters.map(c=>`<button class="chapter-tab ${homeChapter===c.id?'active':''}" data-action="chapter" data-id="${c.id}" aria-pressed="${homeChapter===c.id}"><span>${String(c.id+1).padStart(2,'0')}</span>${escape(c.title)}</button>`).join('')}</div>${chapterFeature(homeChapter)}<div class="course-grid" id="home-courses">${D.levels.slice(homeChapter*10,homeChapter*10+10).map(courseCard).join('')}</div></section>
  <section class="home-instrument"><div class="instrument-copy"><span class="action-symbol">${icon('piano')}</span><h2>先彈幾個音，<br>聽聽它們的距離。</h2><p>點選琴鍵，或播放示範。</p><span class="small-note">點擊後才會發聲，音量可在設定調整。</span></div>${piano()}</section>`);
 }

 function renderCatalog(){setContent(`<div class="page-head catalog-head"><div><h1>100 級，慢慢練成你的。</h1><p>每級一個樂理觀念，10 題練習，答對 8 題晉級。</p></div><span class="badge ">${hasStart()?'目前關卡：第 '+unlock()+' 級':'測驗找起點，或從第 1 級開始'}</span></div>${!hasStart()?`<div class="release-notice"><p>可先測驗找到起點，也能不測驗，直接從第 1 級學起。之後每關答對 8 題晉級。</p><button class="btn" data-action="placement-start">開始 15 題測驗 ${icon('arrow')}</button><button class="btn secondary" data-action="start-from-first">從第 1 級開始</button></div>`:''}<div class="toolbar"><div class="search-box">${icon('search')}<input id="course-search" type="search" value="${escape(catalogSearch)}" placeholder="搜尋主題或級數，例如：和弦、72" aria-label="搜尋課程"></div><select id="chapter-filter" aria-label="篩選課程階段"><option value="all">全部階段</option>${D.chapters.map(c=>`<option value="${c.id}" ${String(c.id)===catalogFilter?'selected':''}>${String(c.id+1).padStart(2,'0')} ${escape(c.title)}</option>`).join('')}</select><select id="status-filter" aria-label="篩選學習狀態"><option value="all">全部狀態</option><option value="passed" ${catalogStatus==='passed'?'selected':''}>已通過</option><option value="unpassed" ${catalogStatus==='unpassed'?'selected':''}>尚未通過</option><option value="open" ${catalogStatus==='open'?'selected':''}>可直接進入</option><option value="placement" ${catalogStatus==='placement'?'selected':''}>測驗開放</option></select><span class="result-count" id="catalog-count"></span></div><div id="catalog-results"></div>`);updateCatalog();}
 function updateCatalog(){const term=catalogSearch.trim().toLowerCase();let count=0;let html='';for(const c of D.chapters){if(catalogFilter!=='all'&&String(c.id)!==catalogFilter)continue;const levels=D.levels.filter(l=>l.chapter===c.id&&(!term||(String(l.id)===term||`${l.title} ${l.english} ${window.ArcoI18n?.t(l.title)||''}`.toLowerCase().includes(term)))&&(catalogStatus==='all'||(catalogStatus==='open'?accessible(l.id):catalogStatus==='placement'?placementOpen(l.id):catalogStatus==='passed'?(scoreMap()[l.id]||0)>=8:(scoreMap()[l.id]||0)<8)));if(!levels.length)continue;count+=levels.length;html+=`<section class="catalog-section"><div class="catalog-section-head"><span class="chapter-num">${String(c.id+1).padStart(2,'0')}</span><div><h2>${escape(c.title)}</h2><p>${escape(c.description)}</p></div></div><div class="course-grid">${levels.map(courseCard).join('')}</div></section>`;}$('#catalog-count').textContent=`${count} 個課程`;$('#catalog-results').innerHTML=html||`<div class="empty-state">${icon('search')}<h2>還沒有符合的課程</h2><p>試著縮短關鍵字，或將階段與狀態改成全部。</p><button class="btn secondary" data-action="clear-search">清除篩選</button></div>`;}
 function staffView(s){if(!s)return '';const y=110-s.step*7,ledger=[];for(let i=-2;i>=s.step;i-=2)ledger.push(i);for(let i=10;i<=s.step;i+=2)ledger.push(i);const up=s.step<4;return `<svg viewBox="0 0 280 155" class="staff" role="img" aria-label="${s.clef==='bass'?'低':'高'}音譜表，音符位於自最下方線起算第 ${s.step} 個半線距"><title>請依音符在五線譜的位置讀出音名</title>${[0,2,4,6,8].map(i=>`<path d="M22 ${110-i*7}H258"/>`).join('')}<text x="33" y="${s.clef==='bass'?100:110}" font-size="${s.clef==='bass'?68:82}">${s.clef==='bass'?'𝄢':'𝄞'}</text>${ledger.map(i=>`<path d="M132 ${110-i*7}h36"/>`).join('')}<ellipse cx="150" cy="${y}" rx="9" ry="6" transform="rotate(-18 150 ${y})"/><path d="M${up?158:142} ${y}v${up?-36:36}" stroke-width="1.8"/></svg>`;}
 const sourceLink=(url,label)=>`<a class="source-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ${icon('external')}</a>`;
 function audioCard(demo,kind='lesson',id=''){return `<div class="audio-card"><div class="audio-head"><button class="play-button" data-action="play-audio" data-kind="${kind}" data-id="${escape(id)}" aria-label="播放示範">${icon('play')}</button><strong>聽聽這個例子</strong></div><p>${escape(demo.label)}</p><p class="audio-note">合成示範</p></div>`;}
function lessonExplanation(text){return `<p>${escape(text)}</p>`;}
 function lessonStep(number,title,id){return `<div class="lesson-section-heading"><span class="lesson-step" aria-hidden="true">${number}</span><h2${id?` id="${id}"`:''}>${title}</h2></div>`;}
function renderLesson(id){
  const l=lesson(id);if(!l){go('courses');return;}if(!hasStart()){placementGate();return;}
  if(!accessible(id)){setContent(`<div class="empty-state">${icon('lock')}<h1>這一級還沒解鎖</h1><p>請先完成目前的第 ${unlock()} 級，答對至少 8 題後解鎖下一關。</p><button class="btn" data-action="lesson" data-id="${unlock()}">前往第 ${unlock()} 級</button><a class="text-button" href="#courses">返回課程路線</a></div>`);return;}
  S.lastLevel=id;S.visited[id]=true;save();
  window.ArcoAnalytics?.track('lesson_view',{level:id,chapter:l.chapter+1});
  const c=D.chapters[l.chapter],m=l.mission,p=S.practices?.[id],skipped=placementOpen(id)&&(S.best[id]||0)<8;
  const sections=[['理解觀念','lesson-read'],...(l.showWorkshop?[['動手練習','lesson-practice']]:[]),['冷知識','lesson-trivia'],['開始挑戰','lesson-challenge']];
  const number=target=>String(sections.findIndex(x=>x[1]===target)+1).padStart(2,'0');
  setContent(`<div class="lesson-page lesson-v270">
   <div class="breadcrumb"><a href="#courses">${icon('back')}所有課程</a><span>/</span><span>${escape(c.title)}</span><span>/</span><span>第 ${id} 級</span></div>
   <header class="lesson-heading chapter-${l.chapter}" data-art="${chapterArt(l.chapter)}"><div class="lesson-title-row"><div><h1><span class="lesson-title-number">${String(id).padStart(2,'0')}</span>${escape(l.title)}</h1><p class="english">${escape(l.english)}</p></div><span class="badge">${id===recommended()?'目前關卡':skipped?'測驗開放 · 可複習':'正式闖關'}</span></div></header>
   <nav class="lesson-tabs lesson-roadmap" aria-label="本課閱讀順序" style="--section-count:${sections.length}">${sections.map(([t,d],i)=>`<button type="button" data-action="lesson-anchor" data-target="${d}"><span>${String(i+1).padStart(2,'0')}</span><strong>${t}</strong>${icon('arrow')}</button>`).join('')}</nav>
   <div class="lesson-layout"><article class="lesson-body" aria-label="第 ${id} 級教材">
    <section id="lesson-read" class="lesson-section" tabindex="-1" aria-labelledby="lesson-read-title">
     ${lessonStep('01','理解觀念','lesson-read-title')}
     <div class="foundation-intro"><h3>先把這件事弄清楚</h3><p>${escape(l.foundation||l.summary)}</p></div>
     ${l.teaching?.length?`<div class="concept-stack teaching-sequence">${l.teaching.map((t,i)=>`<section class="concept-explanation"><h3><span class="teaching-index">${i+1}</span>${escape(t.heading)}</h3><p>${escape(t.text)}</p></section>`).join('')}</div>`:`<div class="lesson-keypoint"><h3>本課重點</h3><p>${escape(l.summary)}</p></div><div class="concept-stack">${l.understand.map(t=>`<div class="concept-explanation">${lessonExplanation(t)}</div>`).join('')}</div>`}
     <div class="lesson-visuals" aria-label="本課圖解">${window.ArcoNotation.lesson(l)}</div>
     <div class="worked-example"><h3>看一個實際例子</h3><p>${escape(l.worked)}</p></div>
     <div class="pitfall"><h3>容易混淆的地方</h3><p>${escape(l.trap)}</p></div>
     ${audioCard(l.demo,'lesson',id)}
     <details class="foundation-example"><summary>基礎例題與解析<span class="details-indicator" aria-hidden="true">+</span></summary><div class="foundation-content">${window.ArcoNotation.question(l.questions[0])}<p class="foundation-question">${escape(l.example.prompt)}</p><div class="foundation-answer"><span>答案</span><strong>${escape(l.example.answer)}</strong></div><p>${escape(l.example.explanation)}</p></div></details>
    </section>
    ${l.showWorkshop?`<section id="lesson-practice" class="lesson-section practice-stage" tabindex="-1" aria-labelledby="lesson-practice-title">${lessonStep(number('lesson-practice'),'動手練習','lesson-practice-title')}<p class="section-intro">先自己判斷，聽聽結果，再核對。</p><div id="practice-studio" class="practice-studio" aria-label="互動實作"></div></section>`:''}
    <section id="lesson-trivia" class="lesson-section trivia-feature" tabindex="-1" aria-labelledby="lesson-trivia-title"><div class="trivia-feature-heading"><span class="trivia-symbol">${icon('music')}</span><div><span class="trivia-eyebrow">換個角度看音樂</span><h2 id="lesson-trivia-title">冷知識</h2></div></div><p>${escape(l.trivia)}</p></section>
    ${l.showMission&&m?`<details id="lesson-mission" class="lesson-section optional-mission" tabindex="-1"><summary><span>${icon('piano')}帶進演奏</span><span class="mission-optional">選做</span><span class="details-indicator" aria-hidden="true">+</span></summary><div class="optional-mission-body"><h3>${escape(m.scene)}</h3><p>${escape(m.goal)}</p><ol class="mission-steps">${m.steps.map((t,i)=>`<li><label><input type="checkbox" data-practice-step="${i}" data-lesson-id="${id}" ${p?.steps?.[i]?'checked':''}><span><small>步驟 ${i+1}</small>${escape(t)}</span></label></li>`).join('')}</ol><div class="success-standard"><strong>做到這樣，就有掌握</strong><p>${escape(m.check)}</p></div><p class="studio-limit">勾選記錄自我練習，不錄音或自動評分。</p></div></details>`:''}
    <section class="lesson-extras" aria-label="延伸閱讀"><details class="lesson-extra"><summary>${icon('book')}延伸教材與影音<span class="details-indicator" aria-hidden="true">+</span></summary><div class="extra-content"><div class="source-links">${l.sources.map(k=>sourceLink(D.sources[k].url,D.sources[k].title+'（'+D.sources[k].kind+'）')).join('')}${sourceLink('https://www.youtube.com/results?search_query='+encodeURIComponent(l.videoQuery),'搜尋這一課的教學影片')}</div><p class="sources-note">外部教材需連網；影片為主題搜尋結果。</p></div></details></section>
   </article><div class="lesson-sidebar"><div class="lesson-cover" aria-hidden="true"><img src="${ArcoVisual.art[chapterArt(l.chapter)]}" alt="" width="2172" height="724"><div class="lesson-cover-caption"><span>${String(id).padStart(2,'0')}<small>${escape(c.english)}</small></span></div></div>
    <aside id="lesson-challenge" class="lesson-aside" tabindex="-1" aria-labelledby="lesson-challenge-title">${lessonStep(number('lesson-challenge'),'開始挑戰','lesson-challenge-title')}<p class="challenge-intro">理解後，用 10 題確認自己。</p><div class="challenge-metrics"><div><strong>10<span> 題</span></strong><span>每級題數</span></div><div><strong>8<span> 題</span></strong><span>答對即可過關</span></div></div><div class="aside-stat"><span>作答時間</span><strong>不限時</strong></div><div class="aside-stat"><span>最佳成績</span><strong>${scoreMap()[id]!==undefined?scoreMap()[id]+' / 10':'尚未挑戰'}</strong></div><button class="btn light" data-action="start-quiz" data-id="${id}">開始 10 題挑戰 ${icon('arrow')}</button><p class="challenge-note">${skipped?'測驗已開放本課，可隨時複習。':'答錯可以回教材找原因，再重新挑戰。'}</p>${l.showWorkshop?'<button class="text-button aside-practice" data-action="lesson-anchor" data-target="lesson-practice">先做互動實作</button>':''}</aside>
    ${id<100?`<div class="aside-next"><span>下一級</span><button data-action="lesson" data-id="${id+1}">${String(id+1).padStart(2,'0')} ${escape(lesson(id+1).title)} ${icon(accessible(id+1)?'arrow':'lock')}<span class="sr-only">${accessible(id+1)?'可直接進入':'未解鎖'}</span></button></div>`:''}<a class="text-button all-courses-link" href="#courses">${icon('back')}返回所有課程</a>
   </div></div></div>`);
  if(l.showWorkshop){if(window.ArcoPractice)ArcoPractice.mount(l);else setTimeout(()=>window.ArcoPractice?.mount(l),0);}
 } function startQuiz(id,review=false,battleReview=false){if(!hasStart()&&!battleReview){go('placement');return;}stopAudio();let items;if(review){if(battleReview&&!hydrateBattleQ().size){ensureBattleQ().then(()=>startQuiz(id,review,battleReview)).catch(()=>notify('無法載入對戰題庫，請重試。'));return;}const bucket=battleReview?S.duelWrong:S.wrong,map=battleReview?BattleQ:Q;items=shuffle(Object.keys(bucket)).slice(0,10).map(k=>map.get(k)).filter(Boolean);if(!items.length){notify('目前沒有待複習的錯題。');return;}}else{if(!accessible(id)){notify('請先通過目前關卡，再解鎖下一級。');return;}items=lesson(id).questions.map(q=>Q.get(q.id));}
  quiz={token:'course:'+Date.now()+':'+Math.random().toString(36).slice(2),level:id,review,battleReview,test:false,index:0,questions:items.map(q=>({...q,order:shuffle([0,1,2,3])})),answers:[],finished:false,committed:false};window.ArcoAnalytics?.track('quiz_start',{level:id,mode:review?(battleReview?'battle_review':'course_review'):'course'});go('quiz');
 }
 function questionMarkup(q,answered=null){const answeredFlag=answered!==null;return `<h1 id="question-heading">${escape(q.prompt)}</h1>${window.ArcoNotation.question(q)}${q.audio?audioCard(q.audio,'question',q.id):''}<div class="options" role="group" aria-label="答案選項">${q.order.map((original,j)=>`<button class="option ${answeredFlag?(original===q.correct?'correct':original===answered?'wrong':'dim'):''}" data-action="answer" data-choice="${original}" ${answeredFlag?'disabled':''}><span class="letter">${'ABCD'[j]}</span><span class="option-copy">${escape(q.options[original])}</span>${answeredFlag&&original===q.correct?icon('check'):answeredFlag&&original===answered?icon('close'):''}</button>`).join('')}</div>`;}
 function renderQuiz(){if(!quiz)return;const q=quiz.questions[quiz.index],a=quiz.answers[quiz.index],done=a!==undefined;const correct=quiz.answers.filter(x=>x.correct).length;
  setContent(`<div class="quiz-wrap"><div class="quiz-top"><button class="text-button" data-action="leave-quiz">${icon('back')}${quiz.review?'返回錯題本':'返回課程'}</button><div class="quiz-meta"><b>${quiz.review?(quiz.battleReview?'對戰錯題複習':'課程錯題複習'):'第 '+quiz.level+' 級 · '+escape(lesson(quiz.level).title)}</b><br>${quiz.review?'複習不影響過關':'正式闖關'} · 不限時</div></div><div class="question-progress" aria-label="已作答 ${quiz.answers.length} 題，共 ${quiz.questions.length} 題" style="grid-template-columns:repeat(${quiz.questions.length},1fr)">${quiz.questions.map((_,i)=>`<i class="${quiz.answers[i]?(quiz.answers[i].correct?'right':'wrong'):i===quiz.index?'current':''}"></i>`).join('')}</div><article class="quiz-card"><div class="question-label"><span>第 ${quiz.index+1} 題 / ${quiz.questions.length}</span><span>已答對 ${correct} 題</span></div><div class="question-phase">${escape(q.phase||'觀念練習')}</div>${questionMarkup(q,done?a.choice:null)}${done?`<div class="answer-feedback ${a.correct?'':'bad'}" tabindex="-1" role="status"><strong>${a.correct?'答對了。':'這題先記下來。'}</strong><p>${!a.correct?'正確答案：'+escape(q.options[q.correct])+'。 ':''}${escape(q.explanation)}</p></div>`:''}<div class="quiz-bottom"><p class="hint">${done?'':'鍵盤 1–4 作答'}</p>${done?`<button class="btn" data-action="next-question">${quiz.index===quiz.questions.length-1?'查看結果':'下一題'} ${icon('arrow')}</button>`:''}</div></article></div>`);
  if(done)$('[data-action="next-question"]')?.focus({preventScroll:true});
 }
 function answer(choice){if(!quiz||quiz.finished||quiz.answers[quiz.index]!==undefined||!Number.isInteger(choice)||choice<0||choice>3)return;const q=quiz.questions[quiz.index],correct=choice===q.correct;quiz.answers.push({choice,correct});const bucket=quiz.battleReview?S.duelWrong:S.wrong;if(!correct){const prev=bucket[q.id];bucket[q.id]={...prev,misses:Math.min(999,(prev?.misses||0)+1),last:Date.now(),...(quiz.battleReview?{choice}:{} )};}else if(quiz.review)delete bucket[q.id];save();stopAudio();ArcoAudio.effect(correct);renderQuiz();}
 function nextQuestion(){if(!quiz||!quiz.answers[quiz.index])return;stopAudio();if(quiz.index<quiz.questions.length-1){quiz.index++;renderQuiz();$('#question-heading')?.scrollIntoView({block:'nearest'});}else{finishQuiz();go('result');}}
 function finishQuiz(){if(!quiz||quiz.committed||quiz.answers.length!==quiz.questions.length)return;quiz.finished=true;quiz.committed=true;const score=quiz.answers.filter(a=>a.correct).length;quiz.score=score;if(!quiz.review){const bucket='best';S[bucket][quiz.level]=Math.max(score,S[bucket][quiz.level]||0);S.attempts.push({level:quiz.level,score,test:quiz.test,at:Date.now()});S.attempts=S.attempts.slice(-300);}save();window.ArcoAnalytics?.track('quiz_complete',{level:quiz.level,score,total:quiz.questions.length,passed:score>=8,mode:quiz.review?(quiz.battleReview?'battle_review':'course_review'):'course'});}
 function answerReview(q,a,i){return `<details class="answer-item ${a.correct?'':'bad'}" ${a.correct?'':'open'}><summary><span class="answer-status">${a.correct?'答對':'再練'}</span><span>${i+1}. ${escape(q.prompt)}</span></summary><div class="answer-detail">${window.ArcoNotation.question(q)}<p>正確答案：${escape(q.options[q.correct])}</p>${!a.correct?`<p class="muted">你的答案：${escape(q.options[a.choice]??'未作答')}</p>`:''}<p class="muted">${escape(q.explanation)}</p></div></details>`;}
 function renderResult(){if(!quiz)return;const passed=quiz.score>=8,title=quiz.review?'再練一次，就更清楚。':passed?'這一級，通過了。':'再練一次，就會更熟。';
  let description=quiz.review?`已複習 ${quiz.questions.length} 題，答對的題目已從錯題本移除。`:passed?(quiz.level===100?'你已完成這一級的全部練習。':'第 '+(quiz.level+1)+' 級已解鎖。準備好再繼續。'):`答對 ${quiz.score} 題，還差 ${8-quiz.score} 題到達過關門檻。看一下原因，再挑戰一次。`;
  setContent(`<div class="quiz-wrap"><a class="text-button" href="${quiz.review?'#review':'#lesson/'+quiz.level}">${icon('back')}${quiz.review?'返回錯題本':'返回課程'}</a><section class="result-hero"><div class="score-circle"><strong>${quiz.score}</strong><span>/ ${quiz.questions.length} 題答對</span></div><div><h1>${title}</h1><p>${description}</p><div class="result-actions">${!quiz.review&&passed&&quiz.level<100?`<button class="btn light" data-action="lesson" data-id="${quiz.level+1}">前往第 ${quiz.level+1} 級 ${icon('arrow')}</button>`:''}<button class="btn light" data-action="${quiz.review?(quiz.battleReview?'battle-review-quiz':'review-quiz'):'start-quiz'}" data-id="${quiz.level}">${quiz.review?'繼續複習':'再練這一級'}</button><a class="btn light" href="#courses">查看課程路線</a></div></div></section><div class="section-heading"><div><h2>作答回顧</h2><p>展開查看解析。</p></div><a class="text-button" href="#review">錯題本 ${icon('arrow')}</a></div><div class="answer-list">${quiz.questions.map((q,i)=>answerReview(q,quiz.answers[i],i)).join('')}</div></div>`);
  if(!quiz.review&&!quiz.resultNotified){quiz.resultNotified=true;const celebrating=window.ArcoEngagement?.onCourseResult({level:quiz.level,score:quiz.score,token:quiz.token});if(!celebrating)document.dispatchEvent(new CustomEvent('arco:result',{detail:{kind:passed?'course-pass':'course-fail',token:quiz.token}}));}
 }
function recordBattleMistake(q,answer,token){
  hydrateBattleQ();
  if(!q||!BattleQ.has(q.id)||!answer||answer.correct===true)return;
  const previous=S.duelWrong[q.id];if(previous?.token===token)return;
  S.duelWrong[q.id]={misses:Math.min(999,(previous?.misses||0)+1),last:Date.now(),choice:Number.isInteger(answer.choice)&&answer.choice>=0&&answer.choice<4?answer.choice:null,token:String(token).slice(0,160)};save();
 }
 function renderReview(){
  hydrateBattleQ();
  if(Object.keys(S.duelWrong).length&&!BattleQ.size){
   ensureBattleQ().then(()=>{if(currentRoute==='review')renderReview();}).catch(()=>{});
  }
  const list=(bucket,map,battle)=>{if(battle&&Object.keys(bucket).length&&!map.size)return `<section class="notebook-section battle-notebook" id="battle-mistakes"><div class="section-heading"><div><h2>對戰錯題</h2><p>正在載入題庫…</p></div></div></section>`;const ids=Object.keys(bucket).filter(id=>map.has(id)).sort((a,b)=>bucket[b].last-bucket[a].last);return `<section class="notebook-section ${battle?'battle-notebook':'course-notebook'}" id="${battle?'battle-mistakes':'course-mistakes'}"><div class="section-heading"><div><h2>${battle?'對戰錯題':'課程錯題'}</h2><p>${ids.length} 題待複習</p></div>${ids.length?`<button class="btn secondary small" data-action="${battle?'battle-review-quiz':'review-quiz'}">複習 ${Math.min(10,ids.length)} 題 ${icon('arrow')}</button>`:''}</div>${ids.length?`<div class="answer-list">${ids.map(id=>{const q=map.get(id),l=lesson(q.level),entry=bucket[id];return `<article class="answer-item review-row" data-notebook-qid="${escape(id)}"><div class="review-row-head"><span>第 ${q.level} 級 · ${escape(l.title)}</span><span>／答錯 ${entry.misses} 次</span></div><h3>${escape(q.prompt)}</h3>${window.ArcoNotation.question(q)}${battle?`<p class="review-your-answer">你的答案：${escape(Number.isInteger(entry.choice)?q.options[entry.choice]:'未作答（逾時）')}</p>`:''}<p class="correct-answer">正確答案：${escape(q.options[q.correct])}</p><p>${escape(q.explanation)}</p><div class="review-actions"><button class="text-button" data-action="lesson" data-id="${q.level}">${accessible(q.level)?'回到這一課':'查看課程（尚未解鎖）'} ${icon('arrow')}</button>${q.audio?`<button class="text-button" data-action="play-audio" data-kind="${battle?'duel':'review'}" data-id="${escape(id)}">${icon('play')}重聽音程</button>`:''}<button class="text-button" data-action="${battle?'battle-mastered':'mastered'}" data-id="${escape(id)}">${icon('check')}已經弄懂，移出錯題本</button></div></article>`;}).join('')}</div>`:`<div class="empty-state compact-empty">${icon('check')}<p>${battle?'對戰答錯或逾時的題目會留在這裡。':'目前沒有待複習的課程錯題。'}</p></div>`}</section>`;};
  setContent(`<div class="page-head"><div><h1>錯題本</h1><p>分開複習，不影響課程晉級。</p></div></div>${list(S.wrong,Q,false)}${list(S.duelWrong,BattleQ,true)}`);
 } function openSettings(){
  const dialog=$('#settings');dialog.dataset.compact='settings';dialog.dataset.noTranslate='';
  dialog.innerHTML=window.ArcoDialogs.settings(S);if(!dialog.open)dialog.showModal();
 }

 function resetInMemory(){
  window.ArcoMusic?.reset();
  window.ArcoI18n?.reset();window.ArcoDuel?.resetPreferences();window.ArcoPlacement?.leaveRoute(true);window.ArcoPractice?.reset();stopAudio();
  S=fresh();quiz=null;loadedProgress=false;homeChapter=0;catalogFilter='all';catalogSearch='';catalogStatus='all';currentRoute='';
  clearTimeout(toastTimer);$('#toast').classList.remove('show');$('#import-file').value='';pendingConfirmation=null;
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());window.ArcoVisual?.resetPreferences();
  try{history.replaceState(history.state,'','#home');}catch(_){location.hash='home';}
  renderRoute();document.dispatchEvent(new Event('arco:feature-reset'));setTimeout(()=>window.ArcoPlacement?.welcome(),0);
 }
 function factoryReset(){
  try{
   const epoch=String(Date.now())+'-'+crypto.getRandomValues(new Uint32Array(1))[0];
   window.ArcoStorage.setItem(resetKey,epoch);resetEpoch=epoch;
   const keys=[];for(let i=0;i<window.ArcoStorage.length;i++){const key=window.ArcoStorage.key(i);if(/^arco\.(?:learning\.|backup\.before\.|duel\.preferences\.|visual\.preferences\.|locale\.|tutorial\.|music\.|engagement\.)/.test(key||''))keys.push(key);}
   keys.forEach(key=>window.ArcoStorage.removeItem(key));
   window.ArcoStorage.setItem(storageKey,JSON.stringify(fresh()));resetInMemory();
  }catch(_){notify('初始化未完成；瀏覽器未允許更改儲存資料。請先匯出備份再試。');}
 }
 window.ArcoStorage.addEventListener('storage',e=>{
  if(e.key!==resetKey||!e.newValue||e.newValue===resetEpoch)return;
  resetEpoch=e.newValue;resetInMemory();
 });

 function closeDialog(){$('#settings').close();}
 function about(){const d=$('#settings');d.dataset.compact='about';d.dataset.noTranslate='';d.innerHTML=window.ArcoDialogs.about();if(!d.open)d.showModal();}
 function exportProgress(){const blob=new Blob([JSON.stringify({format:'arco-progress-v3',exportedAt:new Date().toISOString(),state:S},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ARCO-progress-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);window.ArcoAnalytics?.track('progress_export');notify('進度已匯出。');}
 document.addEventListener('click',async e=>{
  const internal=e.target.closest('a[href^="#"]');
  if(internal&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0&&!internal.target){e.preventDefault();go(internal.getAttribute('href').slice(1));return;}
  const el=e.target.closest('[data-action]');if(!el||el.disabled)return;const a=el.dataset.action;
  if(a==='exit-stay'||a==='exit-confirm'){settleConfirmation(a==='exit-confirm');return;}
  if(pendingConfirmation)return;
  if(a.startsWith('practice-')){window.ArcoPractice?.action(a,el);return;}
  if(a==='start-from-first'){startFromFirst();return;}
  if(a.startsWith('placement-')){if(e.detail>1)return;if(a==='placement-start'&&quiz&&!quiz.finished){notify('先完成或離開目前這次練習，再開始程度測驗。');return;}window.ArcoPlacement?.action(a,el);return;}
  if(a==='lesson-anchor'){
   const target=document.getElementById(el.dataset.target);
   if(target){if(target.tagName==='DETAILS')target.open=true;const top=Math.max(0,scrollY+target.getBoundingClientRect().top-$('.header').getBoundingClientRect().bottom-18);target.focus({preventScroll:true});window.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}return;
  }
  if(a.startsWith('duel-')){window.ArcoDuel?.action(a,el);return;}
  if(a==='lesson'){go('lesson/'+Number(el.dataset.id));}
  else if(a==='chapter'){homeChapter=Number(el.dataset.id);document.querySelectorAll('.chapter-tab').forEach(b=>{b.classList.toggle('active',Number(b.dataset.id)===homeChapter);b.setAttribute('aria-pressed',String(Number(b.dataset.id)===homeChapter));});$('#home-courses').innerHTML=D.levels.slice(homeChapter*10,homeChapter*10+10).map(courseCard).join('');$('#chapter-feature').outerHTML=chapterFeature(homeChapter);window.ArcoVisual?.refresh();}
  else if(a==='settings')openSettings();else if(a==='about')about();else if(a==='close-dialog')closeDialog();
  else if(a==='piano'){const m=Number(el.dataset.midi);stopAudio();markKey([m]);ArcoAudio.key(m);setTimeout(()=>el.classList.remove('active'),450);}
  else if(a==='home-demo'){if(document.body.dataset.sound==='playing')stopAudio();else ArcoAudio.play(lesson(31).demo,{onNote:markKey});}
  else if(a==='play-audio'){
   if(el===lastAudioButton){stopAudio();return;}
   let demo;if(el.dataset.kind==='lesson')demo=lesson(el.dataset.id)?.demo;else if(el.dataset.kind==='example')demo=lesson(el.dataset.id)?.questions[0]?.audio;else demo=(el.dataset.kind==='duel'?window.ArcoDuel?.question(el.dataset.id):Q.get(el.dataset.id))?.audio;
   if(demo){const promise=ArcoAudio.play(demo);lastAudioButton=el;el.innerHTML=icon('stop');el.setAttribute('aria-label','停止示範');await promise;}
  }
  else if(a==='start-quiz')startQuiz(Number(el.dataset.id));else if(a==='review-quiz')startQuiz(0,true);else if(a==='battle-review-quiz')startQuiz(0,true,true);
  else if(a==='answer')answer(Number(el.dataset.choice));else if(a==='next-question')nextQuestion();
  else if(a==='leave-quiz')go(quiz?.review?'review':'lesson/'+quiz?.level);
  else if(a==='clear-search'){catalogSearch='';catalogFilter='all';catalogStatus='all';renderCatalog();}
  else if(a==='battle-mastered'){delete S.duelWrong[el.dataset.id];save();renderReview();notify('已移出錯題本。');}
  else if(a==='mastered'){delete S.wrong[el.dataset.id];save();renderReview();notify('已移出錯題本。');}
  else if(a==='export')exportProgress();else if(a==='import')$('#import-file').click();
  else if(a==='factory-reset'){closeDialog();confirmAction({title:'恢復原廠設定？',message:'將清除這個瀏覽器的 ARCO 測驗結果、課程進度、錯題、練習紀錄、偏好與自動備份。無法復原，請先匯出進度備份。',confirmText:'確定初始化',cancelText:'保留紀錄',onConfirm:factoryReset});}

 });
 document.addEventListener('input',e=>{if(e.target.id==='course-search'){catalogSearch=e.target.value;updateCatalog();}else if(e.target.id==='setting-volume'){S.volume=Number(e.target.value)/100;save();}});
 document.addEventListener('change',e=>{
  if(e.target.id==='chapter-filter'){catalogFilter=e.target.value;updateCatalog();}
  else if(e.target.id==='status-filter'){catalogStatus=e.target.value;updateCatalog();}
  else if(e.target.id==='setting-sfx'){S.sfx=e.target.checked;save();}

 });
 $('#import-file').addEventListener('change',async e=>{
  const file=e.target.files?.[0];e.target.value='';if(!file)return;
  if(file.size>2*1024*1024){notify('檔案太大，請選擇 ARCO 匯出的進度 JSON。');return;}
  try{
   const obj=JSON.parse(await file.text());if(!['arco-progress-v1','arco-progress-v2','arco-progress-v3'].includes(obj.format))throw Error('format');
   const candidate=sanitize(obj.state);
   confirmAction({title:'匯入這份進度？',message:'匯入會取代目前的學習紀錄。舊測試成績只封存，不會開放未解鎖關卡。',confirmText:'匯入進度',cancelText:'取消匯入',onConfirm:()=>{S=candidate;quiz=null;window.ArcoPlacement?.leaveRoute(true);$('#welcome').close();save();closeDialog();window.ArcoAnalytics?.track('progress_import');go('home');notify('進度已匯入。');}});
  }catch(err){notify('讀不到有效的 ARCO 進度，請使用本站匯出的 JSON。');}
 });
 document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;if(currentRoute==='quiz'&&quiz&&!quiz.finished){if(/^[1-4]$/.test(e.key)&&quiz.answers[quiz.index]===undefined){e.preventDefault();answer(quiz.questions[quiz.index].order[Number(e.key)-1]);}else if(e.key==='Enter'&&quiz.answers[quiz.index]!==undefined&&e.target===document.body){e.preventDefault();nextQuestion();}}});
 $('#settings').addEventListener('click',e=>{if(e.target===$('#settings')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();}});
 $('#leave-confirm').addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;
  const buttons=[...e.currentTarget.querySelectorAll('button:not([disabled])')];
  const first=buttons[0],last=buttons[buttons.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 });
 $('#leave-confirm').addEventListener('cancel',e=>{e.preventDefault();settleConfirmation(false);});
 $('#leave-confirm').addEventListener('close',()=>{if(pendingConfirmation&&!$('#leave-confirm').open)settleConfirmation(false);});
 window.addEventListener('hashchange',renderRoute);
 window.addEventListener('beforeunload',e=>{stopAudio();if((quiz&&!quiz.finished)||window.ArcoDuel?.active()||window.ArcoPlacement?.active()){e.preventDefault();e.returnValue='';}});
 window.ARCO={openSettings,about,D,Q,escape,icon,brandMark,lesson,staffView,questionMarkup,setContent,notify,go,confirmAction,shuffle,getState:()=>S,getQuiz:()=>quiz,recordBattleMistake,save,render:renderRoute,unlock,accessible,placementStart,placementOpen,hasStart,startFromFirst,setName:n=>{S.name=n.slice(0,12);save();},stopAudio,audioCard,sourceLink};
 /*RELEASE_TEST_INJECTION*/
 if(loadedProgress)save();updateHeader();renderRoute();if(saveWarning)setTimeout(()=>notify('無法讀取已儲存的進度；可在設定匯入備份。'),700);
})();

;
/* Original script block 12 . */
'use strict';
window.ArcoPractice=(()=>{
 const A=window.ARCO, E=A.escape, $=s=>document.querySelector(s);
 const names=['C','C♯ / D♭','D','D♯ / E♭','E','F','F♯ / G♭','G','G♯ / A♭','A','A♯ / B♭','B'];
 const compact=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
 let session=null;
 const label=m=>compact[m%12]+(Math.floor(m/12)-1);
 function record(){const s=A.getState();s.practices=s.practices||{};return s.practices[session.id]||(s.practices[session.id]={verified:false,steps:[false,false,false],at:0});}
 function mount(l){if(!l.showWorkshop||!l.workshop||!$('#practice-studio'))return;if(!session||session.id!==l.id)session={id:l.id,w:l.workshop,notes:[],selected:[],choice:null,octave:l.workshop.kind==='keys'?Math.floor(Math.min(...l.workshop.target)/12)-1:4,bpm:l.workshop.bpm||80,feedback:'',correct:false};draw();}
 function draw(){if(!session||!$('#practice-studio'))return;const t=session,w=t.w,r=record();
 let controls='';
 if(w.kind==='keys') controls=`<div class="studio-tools"><label>琴鍵音域 <select id="practice-octave" aria-label="琴鍵八度">${[2,3,4,5,6].map(n=>`<option value="${n}" ${n===t.octave?'selected':''}>第 ${n} 八度</option>`).join('')}</select></label><span>${w.mode==='chord'?'和弦：音級核對，不限八度':w.mode==='voicing'?'配置：順序與八度都要相符':'旋律：順序與八度都要相符'}</span></div><div class="key-pads" role="group" aria-label="十二個音高按鍵">${names.map((n,i)=>`<button class="key-pad ${[1,3,6,8,10].includes(i)?'accidental':''}" data-action="practice-key" data-midi="${(t.octave+1)*12+i}" aria-label="輸入 ${n} 第 ${t.octave} 八度">${n}<small>${t.octave}</small></button>`).join('')}</div><div class="note-tray" aria-label="目前輸入的音">${t.notes.length?t.notes.map((n,i)=>`<button class="note-chip" data-action="practice-remove" data-index="${i}" aria-label="移除第 ${i+1} 個音 ${label(n)}">${E(label(n))}<span aria-hidden="true">×</span></button>`).join(''):'<span class="muted">點選琴鍵，建立你的音型。點已輸入的音可移除。</span>'}</div>`;
 else if(w.kind==='rhythm')controls=`<p class="studio-help">每格的時值依上方題目；只標「重新起音」的位置。深色為已選，空格仍保留時間。</p><div class="rhythm-grid" style="--steps:${w.steps}" role="group" aria-label="節奏起音格">${Array.from({length:w.steps},(_,i)=>`<button class="rhythm-cell ${t.selected.includes(i)?'selected':''} ${w.group&&i%w.group===0?'group-start':''}" data-action="practice-cell" data-index="${i}" aria-pressed="${t.selected.includes(i)}"><small>格</small><strong>${i+1}</strong><span>${t.selected.includes(i)?'起音':'留空'}</span></button>`).join('')}</div><label class="studio-tempo">示範速度 <input type="range" min="40" max="160" step="5" value="${t.bpm}" id="practice-bpm" aria-label="示範速度"><output id="practice-bpm-label">${t.bpm}</output><span>${E(w.beatUnit||'四分音符／分鐘')}</span></label>`;
 else controls=`<div class="practice-choices" role="group" aria-label="實作判斷選項">${w.choices.map((s,i)=>`<button class="practice-choice ${t.choice===i?'selected':''}" data-action="practice-choice" data-index="${i}" aria-pressed="${t.choice===i}">${E(s)}</button>`).join('')}</div>`;
 $('#practice-studio').innerHTML=`<div class="studio-head"><div><h3>這次的練習</h3></div><span class="badge ${r.verified?'verified':''}">${r.verified?'已核對成功':'互動實作'}</span></div><p class="studio-prompt">${E(w.prompt)}</p>${w.notation?window.ArcoNotation.staff(w.notation,{clef:w.clef||'treble',labels:false}):''}${controls}<div class="studio-actions"><button class="btn small" data-action="practice-check">核對我的答案</button>${w.kind!=='choice'?`<button class="btn secondary small" data-action="practice-play">${A.icon('play')}聽我的版本</button><button class="text-button" data-action="practice-example">聽目標示範</button>`:''}<button class="text-button" data-action="practice-clear">重新練習</button><button class="text-button" data-action="practice-stop">停止聲音</button></div><div id="practice-feedback" class="practice-feedback ${t.feedback?(t.correct?'good':'needs-work'):''}" role="status" aria-live="polite">${E(t.feedback)}</div><p class="studio-limit">${w.kind==='keys'?'核對的是固定琴鍵音高；同音異名視為同音，不檢測指法、節奏或音準。':w.kind==='rhythm'?'核對起音格的位置；不量測真人拍點、延音與演奏力度。':'這是編配判斷練習；完成後，仍請用自己的樂器實際演奏比較。'}不會因完成實作直接解鎖下一級。</p>`;
 }
 function current(){return session;}
 function changed(){session.feedback='';session.correct=false;draw();}
 function check(){const t=session,w=t.w;let ok=false,why='';
 if(w.kind==='keys'){
  if(!t.notes.length){t.feedback='先用琴鍵輸入你的版本。';draw();return;}
  const normal=arr=>w.mode==='chord'?[...new Set(arr.map(n=>n%12))].sort((a,b)=>a-b):arr;
  ok=JSON.stringify(normal(t.notes))===JSON.stringify(normal(w.target));
  why=w.mode==='chord'?'逐一檢查根音、三音與其餘和弦音；此題不限制八度。':'請一起檢查音的順序與八度；同音異名在鍵盤上視為同音。';
 }else if(w.kind==='rhythm'){ok=JSON.stringify([...t.selected].sort((a,b)=>a-b))===JSON.stringify([...w.target].sort((a,b)=>a-b));why='先完整數出每一格，確認哪些位置要重新起音，哪些位置只延續或休止。';}
 else{if(t.choice===null){t.feedback='先選擇你的編配判斷。';draw();return;}ok=w.choices[t.choice]===w.answer;why=w.explanation;}
 t.correct=ok;t.feedback=ok?'核對成功。試著改動一個音或節奏，再聽聽差別。'+(w.kind==='choice'?' '+w.explanation:''):('這次還沒符合目標。'+why);
 if(ok){const r=record();r.verified=true;r.at=Date.now();A.save();}window.ArcoAnalytics?.track('practice_check',{level:t.id,kind:w.kind,correct:ok});ArcoAudio.effect(ok);draw();
 }
 async function play(example=false){const t=session,w=t.w;if(w.kind==='choice')return;let events=[];
 if(w.kind==='keys'){const ns=example?w.target:t.notes;if(!ns.length){A.notify('先加入幾個音，再播放你的版本。');return;}events=w.mode==='sequence'?ns.map((n,i)=>({at:i*.5,dur:.42,notes:[n],vel:.6})):[{at:0,dur:1.5,notes:ns,vel:Math.min(.65,1.7/ns.length)}];}
 else{const ns=example?w.target:t.selected,dt=60/t.bpm/(w.gridPerBeat||w.group||2);for(let i=0;i<w.steps;i++){events.push({at:i*dt,dur:.045,notes:[w.group&&i%w.group===0?88:84],vel:.06});if(ns.includes(i))events.push({at:i*dt,dur:Math.min(.18,dt*.8),notes:[60],vel:.6});}}
 await ArcoAudio.play({label:example?'目標示範':'你的版本',events});
 }
 function restoreFocus(a,el){let selector=`[data-action="${a}"]`;if(el.dataset.midi)selector+=`[data-midi="${el.dataset.midi}"]`;else if(el.dataset.index)selector+=`[data-index="${el.dataset.index}"]`;const target=$('#practice-studio '+selector)||$('#practice-studio [data-action="practice-clear"]');target?.focus({preventScroll:true});}
 function action(a,el){if(!session&&a!=='practice-step')return;
 if(a==='practice-key'){if(session.notes.length>=32){A.notify('這次最多輸入 32 個音；可先移除或清空。');return;}const n=Number(el.dataset.midi);session.notes.push(n);ArcoAudio.key(n);changed();}
 else if(a==='practice-remove'){session.notes.splice(Number(el.dataset.index),1);changed();}
 else if(a==='practice-cell'){const i=Number(el.dataset.index),j=session.selected.indexOf(i);if(j<0)session.selected.push(i);else session.selected.splice(j,1);changed();}
 else if(a==='practice-choice'){session.choice=Number(el.dataset.index);changed();}
 else if(a==='practice-check')check();else if(a==='practice-play')play(false);else if(a==='practice-example')play(true);
 else if(a==='practice-clear'){ArcoAudio.stop();session.notes=[];session.selected=[];session.choice=null;changed();}
 else if(a==='practice-stop')ArcoAudio.stop();
 if(['practice-key','practice-remove','practice-cell','practice-choice','practice-check','practice-clear'].includes(a))restoreFocus(a,el);
 }
 document.addEventListener('change',e=>{if(e.target.id==='practice-octave'&&session){session.octave=Number(e.target.value);draw();$('#practice-octave')?.focus({preventScroll:true});}if(e.target.matches('[data-practice-step]')){const id=Number(e.target.dataset.lessonId),step=Number(e.target.dataset.practiceStep),s=A.getState();if(id>=1&&id<=100&&step>=0&&step<3){const r=s.practices[id]||(s.practices[id]={verified:false,steps:[false,false,false],at:0});r.steps[step]=e.target.checked;A.save();}}});
 document.addEventListener('input',e=>{if(e.target.id==='practice-bpm'&&session){session.bpm=Number(e.target.value);$('#practice-bpm-label').textContent=session.bpm;}});
 return {mount,action,current,check,reset(){session=null;}};
})();
if(/^#lesson\//.test(location.hash))window.ArcoPractice.mount(ARCO.lesson(Number(location.hash.split('/')[1])));

;
/* Original script block 13 . */
"use strict";
/** 15-question stratified placement. All scoring is local and uncalibrated. */
window.ArcoPlacement = (() => {
  const A = window.ARCO, E = A.escape, $ = s => document.querySelector(s);
  const TOTAL = 15;
  const TIERS = [
    { title: '識譜與節奏', from: 1, to: 20 },
    { title: '音程與調性', from: 21, to: 40 },
    { title: '和弦與進行', from: 41, to: 60 },
    { title: '延伸與調式', from: 61, to: 80 },
    { title: '樂句與進階和聲', from: 81, to: 100 }
  ];
  let run = null;
  const fingerprint = q => q.prompt.normalize('NFKC').replace(/\s+/g, '').toLowerCase()+JSON.stringify(q.diagram||q.staff||null);
  const allQuestions = [...A.Q.values()];
  const token = () => crypto.getRandomValues(new Uint32Array(3)).join('-');
  function seen() { A.getState().onboardingSeen = true; A.save(); }
  function close() { for (const id of ['welcome', 'settings']) { const d = $('#' + id); if (d?.open) d.close(); } }
  let splashWelcomePending=false;
  function welcome() {
    
    if(window.ArcoSplash?.active){if(!splashWelcomePending){splashWelcomePending=true;window.ArcoSplash.ready.then(()=>{splashWelcomePending=false;welcome();});}return;}
    if(new URLSearchParams(location.search).get('sharecheck')==='1')return;
    const d = $('#welcome');
    if (!A.getState().placement && A.getState().placementRecord && location.hash!=='#duel') { start(); return; }
    if (A.hasStart() || ['#placement', '#duel'].includes(location.hash) || !d) return;
    delete d.dataset.compact;d.dataset.welcomeLayout='original';d.dataset.noTranslate='';d.innerHTML=window.ArcoDialogs.welcome();
    d.showModal();
  }

  /** Prefer never-exposed questions. Only reuse least-recently seen items when
   *  this tier/type pool has no unseen item, with prompt-level deduplication. */
  function sample() {
    const history = A.getState().placementSeen || [];
    const seenRank = new Map();
    history.forEach((id, i) => { const q = A.Q.get(id); if (q) seenRank.set(fingerprint(q), i); });
    const usedIds = new Set(), usedPrompts = new Set(), questions = [];
    TIERS.forEach((tier, tierIndex) => {
      const usedLevels = new Set(), usedChapters = new Set();
      const pool = allQuestions.filter(q => q.level >= tier.from && q.level <= tier.to);
      const types = [q => q.difficulty === 1, q => q.difficulty === 2, q => q.difficulty >= 3];
      types.forEach(matchesType => {
        let candidates = pool.filter(q => matchesType(q) && !usedIds.has(q.id) && !usedPrompts.has(fingerprint(q)));
        if (!candidates.length) throw Error('程度測驗題池不足，請重新載入完整網站檔案。');
        const fresh = candidates.filter(q => !seenRank.has(fingerprint(q)));
        if (fresh.length) candidates = fresh;
        else { const oldest = Math.min(...candidates.map(q => seenRank.get(fingerprint(q)))); candidates = candidates.filter(q => seenRank.get(fingerprint(q)) === oldest); }
        const novelLevel = candidates.filter(q => !usedLevels.has(q.level));
        if (novelLevel.length) candidates = novelLevel;
        const novelChapter = candidates.filter(q => !usedChapters.has(Math.floor((q.level - 1) / 10)));
        if (novelChapter.length) candidates = novelChapter;
        const q = A.shuffle(candidates)[0];
        questions.push({ ...q, tier: tierIndex, band: Math.floor((q.level - 1) / 10), order: A.shuffle([0, 1, 2, 3]) });
        usedIds.add(q.id); usedPrompts.add(fingerprint(q)); usedLevels.add(q.level); usedChapters.add(Math.floor((q.level - 1) / 10));
      });
    });
    return questions;
  }
  function recordExposure() {
    const q = current();
    if (!q || run.exposed.has(q.id)) return;
    run.exposed.add(q.id);
    const s = A.getState();
    s.placementSeen = [...(s.placementSeen || []).filter(id => id !== q.id), q.id].slice(-1000);
    A.save();
  }
  function restoreCompleted(){
    const record=A.getState().placementRecord;
    if(!record||!Array.isArray(record.responses)||record.responses.length!==TOTAL)return false;
    if(record.questionVersion!=='arco-course-270'&&!window.ARCO_LEGACY_QUESTIONS){
      window.ArcoLoader.legacyQuestions().then(()=>{if(!run&&location.hash==='#placement')render();}).catch(()=>{});
      return false;
    }
    const questions=record.responses.map(r=>{const q=record.questionVersion==='arco-course-270'?A.Q.get(r.qid):(window.ARCO_LEGACY_QUESTIONS?.[r.qid]||A.Q.get(r.qid));return q?{...q,tier:Math.floor((q.level-1)/20),band:Math.floor((q.level-1)/10),order:[...r.order]}:null;});
    if(questions.some(q=>!q))return false;
    run={id:record.id,phase:'result',questions,index:TOTAL,selection:null,responses:record.responses.map((r,i)=>({...r,level:questions[i].level,tier:questions[i].tier,band:questions[i].band,correct:r.choice===questions[i].correct})),committed:new Set(questions.map(q=>q.id)),exposed:new Set(questions.map(q=>q.id)),accepted:false,busy:false,reviewFilter:'wrong'};
    finish(false);return true;
  }
  function start() {
    if (run?.phase==='result' || A.getState().placement || restoreCompleted()) { close(); A.go('placement'); return; }
    if (active()) {
      A.confirmAction({title:'重新開始程度測驗？',message:'目前未完成的作答將不計入結果。已看過的題目仍保留，下次優先抽取新題目。',confirmText:'重新抽題',onConfirm:()=>{run=null;start();}});
      return;
    }
    try {
      const questions = sample();
      seen(); close(); A.stopAudio();
      run = { id: token(), phase: 'test', questions, index: 0, selection: null, responses: [],
        committed: new Set(), exposed: new Set(), accepted: false, busy: false, reviewFilter: 'wrong' };
      window.ArcoAnalytics?.track('placement_start');
      A.go('placement');
    } catch (err) { A.notify(err.message || '無法開始測驗，請重新載入網站。'); }
  }
  function current() { return run?.questions[run.index]; }
  function questionToken() { return run && current() ? run.id + ':' + current().id : ''; }
  function answer(choice, expectedToken = questionToken()) {
    if (!active() || run.busy || expectedToken !== questionToken() || run.committed.has(current().id) || !Number.isInteger(choice) || choice < -1 || choice > 3) return;
    run.selection = choice; render(); $('#placement-next')?.focus({ preventScroll: true });
  }
  function next(expectedToken = questionToken()) {
    if (!active() || run.busy || expectedToken !== questionToken() || run.selection === null) return;
    const q = current();
    if (!q || run.committed.has(q.id)) return;
    run.busy = true; run.committed.add(q.id);
    run.responses.push({ qid: q.id, level: q.level, band: q.band, tier: q.tier, choice: run.selection, order: [...q.order], correct: run.selection === q.correct });
    run.index++; run.selection = null; A.stopAudio();
    if (run.responses.length === TOTAL) finish();
    run.busy = false; render(); $('#placement-title')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function finish(persist = true) {
    run.phase = 'result';
    run.bandScores = TIERS.map((tier, i) => ({ ...tier, correct: run.responses.filter(r => r.tier === i && r.correct).length, total: 3 }));
    let consecutive = 0;
    for (const tier of run.bandScores) { if (tier.correct < 2) break; consecutive++; }
    // A later correct answer does not erase an earlier prerequisite gap.
    run.start = consecutive === 0 ? 1 : consecutive * 20;
    run.correct = run.responses.filter(r => r.correct).length;
    run.cautious = run.bandScores.slice(consecutive + 1).some(t => t.correct >= 2);
    if(persist){A.getState().placementRecord={questionVersion:'arco-course-270',id:run.id,at:Date.now(),responses:run.responses.map(r=>({qid:r.qid,choice:r.choice,order:[...r.order]}))};A.save();window.ArcoAnalytics?.track('placement_complete',{recommended_level:run.start,correct_count:run.correct,total:TOTAL});}
  }
  function render() {
    if(!run)restoreCompleted();
    if(!run && A.getState().placement){
      const start=A.getState().placement.start;
      A.setContent(`<section class="placement-intro"><div class="feature-mark">${A.icon('check')}</div><h1>已完成程度測驗</h1><p>測驗起點：第 ${start} 級。</p><div class="studio-actions"><button class="btn" data-action="lesson" data-id="${A.unlock()}">繼續學習 ${A.icon('arrow')}</button><a class="text-button" href="#courses">查看課程</a></div></section>`);return;
    }
    if (!run) {
      A.setContent(`<div class="placement-intro"><div class="feature-mark">${A.icon('placement')}</div><h1>15 題，找到你的起點。</h1><p>題目涵蓋五個難度。不限時，不會的題目可選「還不熟悉」。</p><div class="studio-actions"><button class="btn" data-action="placement-start">開始測驗 ${A.icon('arrow')}</button>${!A.hasStart()?'<button class="btn secondary" data-action="start-from-first">從第 1 級開始</button>':''}<a class="text-button" href="#home">返回練習室</a></div></div>`);
      return;
    }
    if (run.phase === 'result') { result(); return; }
    recordExposure();
    const q = current(), t = questionToken(), selected = run.selection !== null, tier = TIERS[q.tier];
    A.setContent(`<div class="quiz-wrap placement-wrap"><div class="quiz-top"><button class="text-button" data-action="placement-cancel">${A.icon('back')}返回課程</button><span class="badge">${A.icon('shuffle')}不限時</span></div><div class="placement-progress"><span>第 ${run.index + 1} / ${TOTAL} 題</span><span>${E(tier.title)} · 範圍 ${tier.from}–${tier.to} 級</span></div><div class="placement-meter" role="progressbar" aria-label="程度測驗進度" aria-valuemin="0" aria-valuemax="15" aria-valuenow="${run.responses.length}">${Array.from({length: TOTAL}, (_, i) => `<i class="${i < run.index ? 'done' : i === run.index ? 'current' : ''}"></i>`).join('')}</div><article class="quiz-card"><div class="question-label"><span>${E(A.D.chapters[q.band].title)}</span><span>${E(q.phase || '觀念應用')}</span></div><h1 id="placement-title" tabindex="-1">${E(q.prompt)}</h1>${window.ArcoNotation.question(q)}${q.audio ? A.audioCard(q.audio, 'question', q.id) : ''}<div class="options" role="group" aria-label="程度測驗選項">${q.order.map((c, i) => `<button class="option ${run.selection === c ? 'current' : ''}" data-action="placement-answer" data-choice="${c}" data-token="${E(t)}" aria-pressed="${run.selection === c}"><span class="letter">${'ABCD'[i]}</span><span class="option-copy">${E(q.options[c])}</span></button>`).join('')}</div><div class="quiz-bottom"><button class="text-button ${run.selection === -1 ? 'selected-unknown' : ''}" data-action="placement-unknown" data-token="${E(t)}">${run.selection === -1 ? '已選：還不熟悉' : '還不熟悉這個觀念'}</button><button id="placement-next" class="btn" data-action="placement-next" data-token="${E(t)}" ${selected ? '' : 'disabled'}>${run.index === TOTAL - 1 ? '查看建議起點' : '確認，下一題'} ${A.icon('arrow')}</button></div></article></div>`);
  }
  function reviewAnswers() {
    const wrong = run.responses.filter(r => !r.correct).length;
    const filter = run.reviewFilter === 'all' ? 'all' : 'wrong';
    const rows = run.responses.map((r, index) => ({r, index})).filter(({r}) => filter === 'all' || !r.correct);
    return `<section class="placement-review"><div class="placement-review-heading"><h2>作答回顧</h2><div class="review-filter" role="group" aria-label="篩選作答紀錄"><button class="btn ${filter === 'wrong' ? '' : 'secondary'} small" data-action="placement-review-filter" data-filter="wrong" aria-pressed="${filter === 'wrong'}">錯題 ${wrong}</button><button class="btn ${filter === 'all' ? '' : 'secondary'} small" data-action="placement-review-filter" data-filter="all" aria-pressed="${filter === 'all'}">全部 ${TOTAL} 題</button></div></div>${rows.length ? rows.map(({r,index}) => {
      // choice is the original option index; never interpret it as the shuffled A/B/C/D position.
      const q = run.questions.find(item => item.id === r.qid);
      const choice = Number.isInteger(r.choice) && r.choice >= 0 && r.choice < q.options.length ? q.options[r.choice] : '還不熟悉';
      return `<article class="placement-answer" data-review-index="${index}" data-qid="${E(q.id)}"><div class="placement-answer-head"><span class="badge">${A.icon(r.correct ? 'check' : 'review')}${r.correct ? '答對' : '待複習'}</span><span class="hint">第 ${q.level} 級</span></div><h3>${index + 1}. ${E(q.prompt)}</h3>${window.ArcoNotation.question(q)}<div class="answer-comparison">${!r.correct ? `<p class="review-your-answer"><span>你的答案</span><strong>${E(choice)}</strong></p>` : ''}<p class="review-correct-answer"><span>正確答案</span><strong>${E(q.options[q.correct])}</strong></p></div><p class="review-explanation">${E(q.explanation)}</p>${q.audio ? A.audioCard(q.audio, 'question', q.id) : ''}</article>`;
    }).join('') : '<p class="review-empty">這次全部答對。</p>'}</section>`;
  }
  function result() {
    const previous = A.getState().placement?.start || 1, effective = Math.max(previous, run.start);
    A.setContent(`<div class="quiz-wrap placement-result"><section class="result-hero"><div class="score-circle"><strong>${run.start}</strong><span>建議起始級數</span></div><div><h1>測驗完成</h1><p>答對 ${run.correct} / ${TOTAL} 題${run.cautious ? '，建議先補穩前段觀念。' : '。'}</p>${A.getState().placement ? `<button class="btn light" data-action="lesson" data-id="${A.unlock()}">繼續學習 ${A.icon('arrow')}</button>` : `<button class="btn light" data-action="placement-accept" data-run="${E(run.id)}">從第 ${run.start} 級開始 ${A.icon('arrow')}</button>`}</div></section><section class="placement-access"><div class="feature-mark">${A.icon('unlock')}</div><div><h2>第 1–${effective} 級開放複習</h2><p>${effective < 100 ? '從第 ' + effective + ' 級起，每關答對 8 題即可解鎖下一關。' : '已開放全部課程，可繼續完成挑戰。'}${previous > run.start ? '你原有的開放範圍不變。' : ''}</p></div></section><div class="placement-explainer"><h2>各階段表現</h2><div class="placement-tier-results">${run.bandScores.map(b => `<div><span>${b.from}–${b.to} 級</span><strong>${b.correct}<small> / 3</small></strong><span>${E(b.title)}</span><span class="tier-verdict">${A.icon(b.correct >= 2 ? 'check' : 'book')}${b.correct >= 2 ? '達標' : '待加強'}</span></div>`).join('')}</div><details class="placement-method"><summary>起點如何決定？</summary><p>每階段至少答對 2 / 3 題才往後推進；前段有缺口時先補強。15 題僅供學習分流，不是正式能力檢定。</p></details></div>${reviewAnswers()}<div class="studio-actions"><a class="text-button" href="#courses">查看課程 ${A.icon('arrow')}</a></div></div>`);
  }

  function accept(expectedRun = run?.id) {
    if (!run || run.phase !== 'result' || run.accepted || expectedRun !== run.id) return;
    run.accepted = true;
    const s = A.getState(), target = run.start;
    s.placement = { start: Math.max(s.placement?.start || 1, target), suggested: target, method: 'stratified-15-v1', at: Date.now(), total: TOTAL, correct: run.correct, weak: [...new Set(run.responses.filter(r => !r.correct).map(r => r.level))], bandScores: run.bandScores.map(t => t.correct) };
    s.testMode = false; s.learningPath = 'placement'; s.lastLevel = target; s.onboardingSeen = true;
    const openThrough = s.placement.start;
    run = null; A.save(); window.ArcoAnalytics?.track('placement_accept',{start_level:target}); A.go('lesson/' + target);
    A.notify(`已儲存測驗起點。`);
  }
  function active() { return !!run && run.phase === 'test'; }
  function leaveRoute(force = false) {
    // ARCO's shared route guard owns the visible confirmation.
    if (active() && !force) return false;
    run = null; return true;
  }
  function action(a, el) {
    if (a === 'placement-review-filter' && run?.phase === 'result') { run.reviewFilter = el.dataset.filter === 'all' ? 'all' : 'wrong'; result(); }
    else if (a === 'placement-start') start();
    else if (a === 'placement-answer') answer(Number(el.dataset.choice), el.dataset.token);
    else if (a === 'placement-unknown') answer(-1, el.dataset.token);
    else if (a === 'placement-next') next(el.dataset.token);
    else if (a === 'placement-accept') accept(el.dataset.run);
    else if (a === 'placement-cancel') A.go('courses');
    else if (a === 'placement-discard') { run = null; A.go('home'); }
  }

  document.addEventListener('keydown', e => {
    if (location.hash !== '#placement' || !active() || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (/^[1-4]$/.test(e.key)) { e.preventDefault(); answer(current().order[Number(e.key) - 1]); }
  });
  $('#welcome')?.addEventListener('cancel', e => { if(!A.hasStart())e.preventDefault(); });
  setTimeout(() => { if (location.hash === '#placement') render(); else welcome(); }, 0);
  return { welcome, start, render, action, active, leaveRoute, current, getRun: () => run, answer, next, accept, sample, questionToken, tiers: TIERS };
})();


;
/* Original script block 14 . */
/* Duel bank is initialized before the application. */

;
/* Original script block 15 . */
'use strict';
/** Shared deterministic scoring/selection for people and local AI. No UI side effects. */
window.ArcoDuelEngine=(()=>{
 const Q=new Map();
 function ensure(){const b=window.ARCO_DUEL_DATA;if(b&&!Q.size&&Array.isArray(b.questions))b.questions.forEach(q=>Q.set(q.id,q));return b;}
 ensure();
 const config=Object.freeze({rounds:10,previewMs:5000,answerMs:30000,base:[100,150,200,250,300],tierNames:['入門','基礎','進階','挑戰','高階'],version:'arco-battle-230'});
 const normalizeLevels=values=>[...new Set((Array.isArray(values)?values:[]).map(Number).filter(n=>Number.isInteger(n)&&n>=1&&n<=100))].sort((a,b)=>a-b);
 function score({correct,tier,elapsedMs,streak,boss=false}){
  const elapsed=Number(elapsedMs),valid=correct===true&&Number.isFinite(elapsed)&&elapsed>=0&&elapsed<config.answerMs;
  const t=Math.max(1,Math.min(5,Math.trunc(Number(tier)||1))),base=config.base[t-1];
  const nextStreak=valid?Math.max(0,Math.floor(Number(streak)||0))+1:0;
  const speed=elapsed<3000?2:elapsed<6000?1.75:elapsed<9000?1.5:elapsed<12000?1.25:1;
  const combo=nextStreak>=6?1.6:nextStreak>=4?1.4:nextStreak>=2?1.2:1;
  const bossMultiplier=boss?2:1;
  return {points:valid?Math.round(base*speed*combo*bossMultiplier):0,base,tier:t,speed:valid?speed:0,combo:valid?combo:1,boss:bossMultiplier,streak:nextStreak,elapsedMs:Math.max(0,Math.min(config.answerMs,Number.isFinite(elapsed)?elapsed:config.answerMs)),correct:valid};
 }
 function randomIndex(n,random){return Math.min(n-1,Math.floor(random()*n));}
 function sample(levels,history=[],random=Math.random){
  const BANK=ensure();
  if(!BANK)throw Error('對戰題庫尚未載入，請稍候重試。');
  const allowed=new Set(normalizeLevels(levels)),pool=BANK.questions.filter(q=>allowed.has(q.level));
  if(pool.length<10)throw Error('請至少選擇一個課程範圍。');
  const availableTiers=[...new Set(pool.map(q=>q.tier))].sort(),picked=[],used=new Set(),usedLevels=new Set();
  const last=new Map(history.map((id,i)=>[id,i]));
  function pick(candidates){
   candidates=candidates.filter(q=>!used.has(q.id));
   let fresh=candidates.filter(q=>!last.has(q.id));
   if(!fresh.length){const oldest=Math.min(...candidates.map(q=>last.get(q.id)??-1));fresh=candidates.filter(q=>(last.get(q.id)??-1)===oldest);}
   const distinctTopic=fresh.filter(q=>!usedLevels.has(q.level));if(distinctTopic.length)fresh=distinctTopic;
   const chosen=fresh[randomIndex(fresh.length,random)];if(!chosen)throw Error('題庫抽樣失敗，請重新選擇範圍。');used.add(chosen.id);usedLevels.add(chosen.level);return chosen;
  }
  // Two questions per tier across full scope. Narrow AI scope uses its available tiers only.
  for(let i=0;i<10;i++){
   const tier=availableTiers[Math.min(availableTiers.length-1,Math.floor(i*availableTiers.length/10))];
   let candidates=pool.filter(q=>q.tier===tier);
   if(i===9){const hard=candidates.filter(q=>q.difficulty>=3);if(hard.length>=1)candidates=hard;}
   picked.push({...pick(candidates),boss:i===9});
  }
  // Ascending within each tier; preserve final high-complexity boss and all unique IDs.
  const boss=picked.pop();picked.sort((a,b)=>a.tier-b.tier||a.difficulty-b.difficulty||a.level-b.level);picked.push(boss);
  return picked;
 }
 function describe(levels){
  const ns=normalizeLevels(levels);if(ns.length===100)return '全範圍 1–100 級';if(!ns.length)return '尚未選擇範圍';
  const ranges=[];let start=ns[0],end=start;for(let i=1;i<=ns.length;i++){if(ns[i]===end+1){end=ns[i];continue;}ranges.push(start===end?String(start):start+'–'+end);start=end=ns[i];}
  return '第 '+ranges.join('、')+' 級';
 }
 return {get Q(){ensure();return Q;},get BANK(){return ensure();},config,normalizeLevels,score,sample,describe};
})();

;
/* Original script block 16 . */
'use strict';
/** Battle v2.3: one rules engine for humans and AI; course progression is read-only; battle mistakes have their own notebook. */
window.ArcoDuel=(()=>{
 const A=window.ARCO,E=window.ArcoDuelEngine,C=E.config,{escape:esc,icon}=A,$=s=>document.querySelector(s);
 const TOKEN=C.version,KEY='arco.duel.preferences.v230',ALL=Array.from({length:100},(_,i)=>i+1);
 const ROUND_MS=C.answerMs,PREVIEW_MS=C.previewMs,REVEAL_MS=3000,FLOW='auto-reveal-5s-30s-boss2-v3';
 let room=null,peerLoad=null,preferredMode='internet',joinCode='',lastError='',selection=new Set(ALL),seen=[];
 const aiProfiles={easy:{name:'入門陪練',accuracy:.55,min:8500,max:14500},normal:{name:'標準對手',accuracy:.75,min:5000,max:11000},hard:{name:'進階樂手',accuracy:.92,min:2400,max:6500}};
 try{const p=JSON.parse(window.ArcoStorage.getItem(KEY)||'null');if(p){selection=new Set(E.normalizeLevels(p.levels));if(p.mode==='local')preferredMode='local';seen=Array.isArray(p.seen)?p.seen.filter(id=>typeof id==='string'&&id.length<=64&&(!E.Q.size||E.Q.has(id))).slice(-1200):[];}}catch(_){}
 const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');
 const randomCode=()=>String(1000+crypto.getRandomValues(new Uint32Array(1))[0]%9000);
 const currentLevel=()=>Math.max(1,Math.min(100,A.getState().lastLevel||1));
 function savePrefs(){try{window.ArcoStorage.setItem(KEY,JSON.stringify({levels:[...selection],mode:preferredMode,seen:seen.slice(-1200)}));}catch(_){}}
 function markSeen(ids){seen=seen.filter(x=>!ids.includes(x));seen.push(...ids);seen=seen.slice(-1200);savePrefs();}
 function ruleMarkup(){return `<div class="rule"><h3>每局 10 題</h3><p>讀題 ${PREVIEW_MS/1000} 秒，作答 ${ROUND_MS/1000} 秒，公布答案後自動接題。</p></div><div class="rule"><h3>連對與速度加分</h3><p>難度越高、答得越快，得分越多。</p></div><div class="rule"><h3>第 10 題魔王 ×2</h3><p>錯題解析在整局結束後查看。</p></div><details class="battle-rules"><summary>計分規則</summary><div><p>難度基分：1–20 級 100；21–40 級 150；41–60 級 200；61–80 級 250；81–100 級 300。</p><p>作答未滿 3 / 6 / 9 / 12 秒，速度倍率依序為 2 / 1.75 / 1.5 / 1.25；12–30 秒為 1 倍。</p><p>連對 1 / 2–3 / 4–5 / 6 題以上，倍率為 1 / 1.2 / 1.4 / 1.6。錯誤或逾時中斷連對。</p><p>得分 = 基分 × 速度 × 連對；魔王題再乘 2。</p></div></details>`;}

 function scopeMarkup(){const current=currentLevel(),chapter=Math.floor((current-1)/10);return `<fieldset class="battle-scope"><legend>題庫範圍（可多選）</legend><p class="scope-help">所有課程皆可選，不影響闖關進度。</p><div class="scope-shortcuts"><button type="button" class="btn secondary small" data-action="duel-scope-all">全範圍</button><button type="button" class="btn secondary small" data-action="duel-scope-current">目前課程：第 ${current} 級</button><button type="button" class="btn secondary small" data-action="duel-scope-chapter">目前章節：${chapter*10+1}–${chapter*10+10} 級</button><button type="button" class="text-button" data-action="duel-scope-clear">清除選取</button></div><div class="scope-chapters">${A.D.chapters.map((c,i)=>`<label class="scope-chip"><input type="checkbox" data-scope-chapter="${i}" aria-label="選取 ${i*10+1} 到 ${i*10+10} 級"><span><strong>${i*10+1}–${i*10+10} 級</strong><small>${esc(c.title)}</small></span></label>`).join('')}</div><details class="scope-custom"><summary>自訂範圍或個別課程</summary><div class="scope-range"><label>起始級數<input id="scope-from" type="number" min="1" max="100" value="${current}"></label><span aria-hidden="true">至</span><label>結束級數<input id="scope-to" type="number" min="1" max="100" value="${Math.min(current+9,100)}"></label><button type="button" class="btn secondary small" data-action="duel-scope-add">加入此範圍</button></div><label class="scope-search" for="scope-search">找課程<input id="scope-search" type="search" placeholder="輸入級數或課程名稱"></label><div class="scope-levels">${A.D.levels.map(l=>`<label class="scope-level" data-scope-label="${l.id}"><input type="checkbox" data-scope-level="${l.id}"><span><b>${l.id}</b> ${esc(l.title)}</span></label>`).join('')}</div></details><div class="scope-summary" id="scope-summary" aria-live="polite"></div></fieldset>`;}
 function aiLobby(){return `<section class="ai-panel"><div class="ai-panel-heading"><div><span class="subtle-label">一個人也能開局</span><h2 class="icon-heading">${icon('ai')}和 AI 陪練比一場。</h2><p>選好題庫，再選一位對手。</p></div><span class="badge">3,000 題對戰題庫</span></div>${scopeMarkup()}<div class="ai-profiles">${Object.entries(aiProfiles).map(([key,p])=>`<div class="ai-profile"><div class="ai-emblem" aria-hidden="true">${icon(key==='easy'?'music':key==='normal'?'metronome':'layers')}</div><h3>${p.name}</h3><p>${key==='easy'?'留較多思考時間，也會答錯。':key==='normal'?'反應速度與答對傾向居中。':'反應更快，答對傾向較高。'}</p><button class="btn ${key==='normal'?'':'secondary'} small" data-action="duel-ai" data-profile="${key}">挑戰${p.name} ${icon('arrow')}</button></div>`).join('')}</div><p class="connection-note">AI 為離線電腦對手，不使用生成式模型。</p></section>`;}
 function syncScope(){
  document.querySelectorAll('[data-scope-chapter]').forEach(el=>{const start=Number(el.dataset.scopeChapter)*10+1,count=ALL.filter(n=>n>=start&&n<start+10&&selection.has(n)).length;el.checked=count===10;el.indeterminate=count>0&&count<10;el.closest('label').classList.toggle('is-selected',count>0);});
  document.querySelectorAll('[data-scope-level]').forEach(el=>{el.checked=selection.has(Number(el.dataset.scopeLevel));});
  const el=$('#scope-summary');if(el){el.textContent=selection.size?`${E.describe([...selection])} · ${selection.size*30} 題可抽選`:'請至少選一個範圍，再選擇 AI 對手。';el.classList.toggle('is-empty',!selection.size);}
  document.querySelectorAll('[data-action="duel-ai"]').forEach(el=>el.disabled=!selection.size);
 }
 function lobby(){A.setContent(`<div class="page-head"><div><h1>對戰大廳</h1><p>與朋友對戰，或找 AI 陪練。</p></div><span class="badge">3,000 題 · 10 題一局</span></div><div class="duel-intro"><section class="duel-panel"><div class="feature-mark">${icon('users')}</div><h2>約一場樂理對戰</h2><p>一人開房，另一人輸入四位數代碼。</p><div class="battle-full-range">${icon('layers')}<div><strong>全範圍 1–100 級</strong><span>每局由淺入深，五個難度各抽 2 題</span></div></div><div class="form-field"><label for="duel-name">你的暱稱</label><input id="duel-name" maxlength="12" value="${esc(A.getState().name)}" placeholder="例如：今天練琴了嗎" autocomplete="nickname"></div><div class="form-field"><label for="duel-mode">連線方式</label><select id="duel-mode"><option value="internet" ${preferredMode==='internet'?'selected':''}>網際網路連線（PeerJS，需連網）</option><option value="local" ${preferredMode==='local'?'selected':''}>同瀏覽器雙分頁測試（不跨裝置）</option></select></div><button class="btn" data-action="duel-create">建立四位數房間 ${icon('arrow')}</button><hr><div class="form-field"><label for="duel-code">朋友的房間代碼</label><input class="room-code-input" id="duel-code" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" value="${esc(joinCode)}" placeholder="0000" autocomplete="off"></div><button class="btn secondary" data-action="duel-join">加入朋友的房間</button>${lastError?`<div class="connection-state" role="alert">${esc(lastError)}</div>`:''}<details class="connection-help"><summary>連線說明</summary><p class="connection-note">雙方需更新至 v2.3.3。防火牆可能阻擋 PeerJS / WebRTC；本站未提供私人 TURN 中繼或競賽級防作弊。房號不是密碼，請勿使用敏感暱稱。</p></details></section><aside class="duel-side"><div class="duel-side-heading"><img class="duel-side-art" src="${ArcoVisual.art.duel}" alt="木質弦樂樂器與金色譜線" width="450" height="600"><h2><span class="caption-line">觀念要懂，</span><span class="caption-line">答得快也有獎勵。</span></h2></div>${ruleMarkup()}</aside></div>${aiLobby()}`);syncScope();}
 function render(){if(!window.ARCO_DUEL_DATA){window.ArcoLoader.duelBank().then(()=>{if(location.hash==='#duel')render();}).catch(()=>{A.notify('無法載入對戰題庫，請重試。');});return;}if(!room){lobby();return;}if(['syncing','preview','playing','reveal'].includes(room.status)){gameView();return;}if(room.status==='result'){resultView();return;}roomView();}
 function createState(host,mode,code,name,levels=ALL){return {id:uid(),host,mode,code,name,levels,otherName:'',otherId:'',status:'connecting',notice:'正在連線，請保持此分頁開啟。',guestReady:false,peer:null,conn:null,channel:null,round:null,index:0,scores:{host:0,guest:0},streaks:{host:0,guest:0},answers:{},answerStatus:{},nextReady:{host:false,guest:false},wins:{host:0,guest:0},matches:0,log:[],lastSeen:Date.now(),matchId:'',rtt:0};}
 function roomView(){const r=room,joined=!!r.otherId,error=r.status==='error';A.setContent(`<div class="quiz-wrap"><div class="quiz-top"><button class="text-button" data-action="duel-leave">${icon('back')}返回對戰大廳</button><span class="badge">${r.mode==='local'?'同瀏覽器雙分頁':'網際網路連線'}</span></div><section class="duel-panel"><h1 style="font-size:28px">${error?'連線已停止':r.status==='connecting'?'正在建立連線':joined?'兩位都到齊了。':'房間已開，等一位朋友。'}</h1><div class="room-code" aria-label="房號 ${r.code.split('').join(' ')}">${esc(r.code)}</div><button class="text-button" data-action="duel-copy">複製房間代碼</button><p>全範圍 1–100 級 · 3,000 題隨機抽選 · 最後魔王題 ×2</p><div class="players"><div class="player"><strong>${esc(r.host?r.name:r.otherName||'房主')}</strong><span>房主${r.host?' · 你':''}</span></div><div class="player"><strong>${esc(r.host?r.otherName||'等待加入':r.name)}</strong><span>${joined?(r.guestReady?'已準備':'尚未準備'):'尚未連線'}${!r.host?' · 你':''}</span></div></div>${error?'<button class="btn secondary" data-action="duel-leave">回大廳重試</button>':r.host?`<button class="btn" data-action="duel-start" ${!joined||!r.guestReady?'disabled':''}>兩人開始挑戰 ${icon('arrow')}</button>`:`<button class="btn" data-action="duel-ready" ${!joined||r.guestReady?'disabled':''}>${r.guestReady?'已準備，等房主開始':'我準備好了'}</button>`}<div class="connection-state" role="status">${esc(r.notice)}</div><p class="connection-note">${r.mode==='local'?'相同瀏覽器另開相同網址的分頁，選擇分頁測試，再輸入房號。這不是跨裝置連線。':'請朋友開啟相同 v2.3.3 或相容新版網站，選網際網路連線並輸入房號。兩人都在線時，房間才會保留。'}</p></section></div>`);}
 function packet(type,data={},target){if(!room)return null;return {app:TOKEN,hash:E.BANK.hash,flow:FLOW,sender:room.id,target:target||room.otherId||'',type,data};}
 function send(type,data={},target){const r=room;if(!r||r.mode==='ai')return;try{const msg=packet(type,data,target);if(r.channel)r.channel.postMessage(msg);else if(r.conn?.open)r.conn.send(msg);}catch(_){fail('訊息無法送達，請回大廳重新連線。');}}
 function cleanupTimers(r){['timer','connectTimer','aiTimer','prepareTimer','autoTimer','autoGuard'].forEach(k=>clearTimeout(r[k]));['tick','heartbeat','autoTick'].forEach(k=>clearInterval(r[k]));}
 function fail(message){const r=room;if(!r)return;cleanupTimers(r);r.status='error';r.notice=message;try{r.channel?.close();r.conn?.close();r.peer?.destroy();}catch(_){}A.stopAudio();render();}
 function heartbeat(){const r=room;if(!r)return;clearInterval(r.heartbeat);r.lastSeen=Date.now();r.heartbeat=setInterval(()=>{if(room!==r)return;if(r.otherId){if(Date.now()-r.lastSeen>16000){fail('超過 16 秒未收到對方回應，本局已停止，請重新開房。');return;}send('ping',{at:Date.now()});}},3000);}
 function readForm(){preferredMode=$('#duel-mode')?.value||preferredMode;joinCode=($('#duel-code')?.value||'').trim();const name=($('#duel-name')?.value||A.getState().name||'練習中的樂手').trim().slice(0,12)||'練習中的樂手';A.setName(name);savePrefs();return {name,mode:preferredMode};}
 async function start(host){const cfg=readForm();lastError='';if(!host&&!/^\d{4}$/.test(joinCode)){lastError='房間代碼需要 4 個數字。';lobby();$('#duel-code').focus();return;}if(cfg.mode==='local'&&!window.BroadcastChannel){lastError='瀏覽器不支援分頁同步，請使用新版瀏覽器。';lobby();return;}leave(false);room=createState(host,cfg.mode,host?randomCode():joinCode,cfg.name);render();if(cfg.mode==='local')startLocal();else await startInternet();}
 function startLocal(){const r=room;try{r.channel=new BroadcastChannel('arco-music-v230-room-'+r.code);r.channel.onmessage=e=>receive(e.data);}catch(_){fail('無法開啟分頁通道；請讓兩頁使用完全相同的 http/https 網址。');return;}if(r.host){send('probe',{},'*');r.connectTimer=setTimeout(()=>{if(room!==r||r.status==='error')return;r.status='waiting';r.notice='房間開啟中，等待另一個分頁加入。';heartbeat();render();},350);}else{send('hello',{name:r.name},'*');r.connectTimer=setTimeout(()=>{if(room===r&&!r.otherId)fail('找不到房間，請確認相同網址、瀏覽器、版本與分頁測試模式。');},6500);heartbeat();}}
 async function loadPeer(){if(window.Peer)return window.Peer;if(peerLoad)return peerLoad;peerLoad=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';s.integrity='sha384-nlUQ8ZqCbvStErob+biJNzSgltf6urV3VGqhfIfzhmg9RXmpeRm76ELw0pYnKlTR';s.crossOrigin='anonymous';s.async=true;const timer=setTimeout(()=>{s.remove();peerLoad=null;reject(Error('timeout'));},10000);s.onload=()=>{clearTimeout(timer);if(window.Peer)resolve(window.Peer);else{peerLoad=null;reject(Error('peer unavailable'));}};s.onerror=()=>{clearTimeout(timer);peerLoad=null;s.remove();reject(Error('load'));};document.head.appendChild(s);});return peerLoad;}
 async function startInternet(attempt=0){const r=room;try{const Peer=await loadPeer();if(room!==r)return;const p=new Peer(r.host?'arco-music-v230-'+r.code:undefined,{debug:0});r.peer=p;r.connectTimer=setTimeout(()=>{if(room===r&&r.status==='connecting')fail('連線逾時，請檢查房號與網路。');},15000);p.on('open',()=>{if(room!==r)return;if(r.host){clearTimeout(r.connectTimer);r.status='waiting';r.notice='已連上訊號服務，請分享四位數房號。';render();}else wire(p.connect('arco-music-v230-'+r.code,{reliable:true,serialization:'json'}),false);heartbeat();});p.on('connection',c=>{if(room!==r){c.close();return;}if(r.conn){c.on('open',()=>{c.send(packet('busy',{},'*'));setTimeout(()=>c.close(),250);});return;}wire(c,true);});p.on('error',err=>{if(room!==r)return;if(err.type==='unavailable-id'&&r.host&&attempt<3){clearTimeout(r.connectTimer);r.peer=null;p.destroy();r.code=randomCode();startInternet(attempt+1);return;}fail(err.type==='peer-unavailable'?'找不到房間，請確認相同版本與房號，且房主仍在線。':'無法完成網路連線，請重試或使用同瀏覽器分頁測試。');});p.on('disconnected',()=>{if(room===r&&r.peer===p&&r.status!=='error')fail('訊號服務連線已中斷，請重新開房。');});}catch(_){if(room===r)fail('無法載入網路連線元件。單人功能正常，可使用 AI 或分頁測試。');}}
 function wire(conn,incoming){const r=room;if(!r)return;r.conn=conn;conn.on('open',()=>{if(room===r&&!incoming)send('hello',{name:r.name},'*');});conn.on('data',receive);conn.on('close',()=>{if(room===r&&r.status!=='error')fail('對方已離開或連線中斷，本局已停止。');});conn.on('error',()=>{if(room===r)fail('資料連線發生錯誤，請重新加入房間。');});}
 const validOrder=order=>Array.isArray(order)&&order.length===4&&order.every(Number.isInteger)&&[...order].sort().join('')==='0123';
 const validScores=s=>({host:Math.max(0,Math.min(999999,Number(s?.host)||0)),guest:Math.max(0,Math.min(999999,Number(s?.guest)||0))});
 function sameRound(d){return room&&d.matchId===room.matchId&&d.roundId===room.round?.roundId&&d.index===room.index;}
 function receive(msg){
  const r=room;if(!r||r.status==='error'||!msg||typeof msg!=='object'||msg.app!==TOKEN||msg.sender===r.id||typeof msg.sender!=='string'||msg.sender.length>100)return;
  if(msg.target&&msg.target!=='*'&&msg.target!==r.id)return;const d=msg.data&&typeof msg.data==='object'?msg.data:{};
  if(msg.type==='probe'&&r.host&&r.status!=='connecting'){send('occupied',{},msg.sender);return;}
  if(msg.type==='occupied'&&r.host&&r.status==='connecting'){fail('此房號已使用，請重新建立。');return;}
  if(msg.type==='busy'){fail('房間已有兩位玩家，請另開房間。');return;}
  if(msg.type==='mismatch'){fail('對戰版本不同，請兩人重新載入 v2.3.3 或相容新版，再開房。');return;}
  if(msg.type==='hello'&&r.host){if(r.otherId&&r.otherId!==msg.sender){send('busy',{},msg.sender);return;}if(msg.hash!==E.BANK.hash||msg.flow!==FLOW){send('mismatch',{},msg.sender);fail('對方的對戰流程版本不同，請兩人更新網頁後重新開房。');return;}if(!['waiting','connecting'].includes(r.status))return;r.otherId=msg.sender;r.otherName=String(d.name||'另一位樂手').slice(0,12);r.lastSeen=Date.now();r.status='waiting';r.notice='朋友已加入，等對方按準備。';send('welcome',{name:r.name});render();return;}
  if(msg.type==='welcome'&&!r.host&&!r.otherId){if(msg.hash!==E.BANK.hash||msg.flow!==FLOW){fail('對戰版本不同，請兩人更新網頁後重新開房。');return;}r.otherId=msg.sender;r.otherName=String(d.name||'房主').slice(0,12);r.status='waiting';r.notice='已加入。準備好後按「我準備好了」。';clearTimeout(r.connectTimer);r.lastSeen=Date.now();render();return;}
  if(msg.sender!==r.otherId)return;if(msg.hash!==E.BANK.hash){fail('對方題庫版本已改變，請重新連線。');return;}r.lastSeen=Date.now();
  if(msg.type==='ping'){send('pong',{at:d.at});return;}
  if(msg.type==='pong'){const sample=Date.now()-Number(d.at);if(sample>=0&&sample<5000)r.rtt=sample;return;}
  if(msg.type==='leave'){fail('對方已離開房間，本局已停止。');return;}
  if(msg.type==='ready'&&r.host&&r.status==='waiting'){r.guestReady=true;r.notice='兩人已準備，可開始。';send('ready-confirm');render();return;}
  if(msg.type==='ready-confirm'&&!r.host&&r.status==='waiting'){r.guestReady=true;r.notice='已準備，等房主開始。';render();return;}
  if(msg.type==='prepare'&&!r.host){
   const q=E.Q.get(d.qid);if(!q||!Number.isInteger(d.index)||d.index<0||d.index>9||!validOrder(d.order)||typeof d.matchId!=='string'||typeof d.roundId!=='string')return;
   if(d.index===0){if(r.status!=='waiting')return;r.reviewFilter='wrong';window.ArcoAnalytics?.track('duel_start',{mode:'internet_guest',ai_profile:'none',level_count:100});}else if(r.status!=='reveal'||d.matchId!==r.matchId||d.index!==r.index+1)return;
   clearAuto(r);clearInterval(r.tick);r.matchId=d.matchId;r.index=d.index;r.round={...d,boss:d.index===9};r.scores=validScores(d.scores);r.streaks=validScores(d.streaks);r.answers={};r.answerStatus={};r.nextReady={host:false,guest:false};r.status='syncing';r.readySentAt=Date.now();r.scheduled=false;r.sentTimeout=false;markSeen([q.id]);A.stopAudio();render();send('round-ready',{index:r.index,matchId:r.matchId,roundId:d.roundId,sentAt:r.readySentAt});r.prepareTimer=setTimeout(()=>{if(room===r&&r.status==='syncing'&&!r.scheduled)fail('題目同步逾時，請重新開房。');},10000);return;
  }
  if(msg.type==='round-ready'&&r.host&&r.status==='syncing'&&sameRound(d)&&!r.scheduled){clearTimeout(r.prepareTimer);r.rtt=Math.max(0,Date.now()-r.preparedAt);scheduleRound(d.sentAt);return;}
  if(msg.type==='schedule'&&!r.host&&r.status==='syncing'&&sameRound(d)&&!r.scheduled){
   if(!Number.isFinite(d.hostSent)||!Number.isFinite(d.previewAt)||d.previewAt<d.hostSent||d.previewAt-d.hostSent>3000)return;
   if(d.echo!==r.readySentAt||d.answerAt-d.previewAt!==PREVIEW_MS||d.endAt-d.answerAt!==ROUND_MS)return;
   const received=Date.now(),trip=Math.max(0,received-r.readySentAt);r.clockOffset=d.hostSent-(r.readySentAt+received)/2;r.rtt=trip;installSchedule(d,r.clockOffset);return;
  }
  if(msg.type==='answer'&&r.host&&sameRound(d)&&['playing','preview'].includes(r.status)){takeAnswer('guest',d.choice,{reported:d.elapsedMs});return;}
  if(msg.type==='answer-status'&&!r.host&&sameRound(d)&&['playing','preview'].includes(r.status)){r.answerStatus={host:!!d.host,guest:!!d.guest};const node=$('#duel-wait-status');if(node)node.textContent=waitText();return;}
  if(msg.type==='reveal'&&!r.host&&sameRound(d)&&['playing','preview'].includes(r.status)){clearTimeout(r.timer);clearInterval(r.tick);r.status='reveal';r.answers=cleanAnswers(d.answers);r.scores=validScores(d.scores);r.streaks=validScores(d.streaks);r.nextReady={host:false,guest:false};r.log.push({qid:r.round.qid,boss:r.index===9,answers:structuredClone(r.answers)});recordMine();A.stopAudio();startAutoReveal();render();ArcoAudio.effect(r.answers.guest?.correct);return;}
  if(msg.type==='next'&&r.host&&r.status==='reveal'&&sameRound(d)){r.nextReady.guest=true;maybeAdvance();return;}
  if(msg.type==='result'&&!r.host&&r.status==='reveal'&&r.index===9&&d.matchId===r.matchId){clearAuto(r);r.status='result';r.scores=validScores(d.scores);r.wins=validScores(d.wins);r.matches=Math.max(1,Math.min(999,Number(d.matches)||1));render();return;}
  if(msg.type==='rematch'&&!r.host&&r.status==='result'){r.status='waiting';r.guestReady=false;r.notice='房主邀請再來一局，請按準備。';r.round=null;r.log=[];render();}
 }function startAi(profile){if(!selection.size){A.notify('至少選一個題庫範圍。');return;}const cfg=readForm();leave(false);room=createState(true,'ai','AI',cfg.name,E.normalizeLevels([...selection]));Object.assign(room,{status:'waiting',otherId:'local-ai',otherName:(aiProfiles[profile]||aiProfiles.normal).name,guestReady:true,aiProfile:profile,aiConfig:aiProfiles[profile]||aiProfiles.normal});hostStart();}
 function hostStart(){const r=room;if(!r?.host||!r.otherId||!r.guestReady||r.status!=='waiting')return;
  try{r.prepared=E.sample(r.mode==='ai'?r.levels:ALL,seen).map(q=>q.id);}catch(e){A.notify(e.message);return;}
  r.matchId=uid();r.reviewFilter='wrong';r.index=0;r.scores={host:0,guest:0};r.streaks={host:0,guest:0};r.log=[];markSeen(r.prepared);window.ArcoAnalytics?.track('duel_start',{mode:r.mode,ai_profile:r.aiProfile||'none',level_count:r.mode==='ai'?r.levels.length:100});beginRound();
 }
 function beginRound(){const r=room;if(!r?.host)return;clearAuto(r);clearTimeout(r.aiTimer);clearTimeout(r.timer);clearInterval(r.tick);
  const q=E.Q.get(r.prepared[r.index]);r.round={qid:q.id,index:r.index,order:A.shuffle([0,1,2,3]),roundId:uid(),matchId:r.matchId,boss:r.index===9,scores:{...r.scores},streaks:{...r.streaks}};
  r.status='syncing';r.answers={};r.answerStatus={};r.nextReady={host:false,guest:false};r.scheduled=false;r.sentTimeout=false;r.aiPlanned=null;r.preparedAt=Date.now();A.stopAudio();render();
  if(r.mode==='ai'){scheduleRound();return;}send('prepare',r.round);r.prepareTimer=setTimeout(()=>{if(room===r&&r.status==='syncing'&&!r.scheduled)fail('對方尚未載入題目，同步逾時，請重新開房。');},10000);
 }
 function roundRef(){const r=room;return {matchId:r.matchId,roundId:r.round.roundId,index:r.index};}
 function scheduleRound(echo){const r=room;if(!r?.host||r.scheduled)return;const hostSent=Date.now(),lead=r.mode==='ai'?200:Math.min(1800,Math.max(600,r.rtt*3));
  const d={...roundRef(),hostSent,echo,previewAt:hostSent+lead,answerAt:hostSent+lead+PREVIEW_MS,endAt:hostSent+lead+PREVIEW_MS+ROUND_MS};send('schedule',d);installSchedule(d,0);
 }
 function installSchedule(d,offset){const r=room;clearTimeout(r.prepareTimer);r.scheduled=true;const now=performance.now(),hostNow=Date.now()+offset;
  r.previewMono=now+(d.previewAt-hostNow);r.answerMono=now+(d.answerAt-hostNow);r.deadlineMono=r.answerMono+ROUND_MS;
  r.localDeadline=Date.now()+(r.deadlineMono-now);r.startedAt=Date.now()+(r.answerMono-now);
  clearInterval(r.tick);r.tick=setInterval(pulse,40);pulse();
 }
 function openAnswers(){const r=room;if(!r||r.status==='playing')return;r.status='playing';render();if(r.mode==='ai')scheduleAi();}
 function pulse(){const r=room;if(!r||!r.scheduled||!['syncing','preview','playing'].includes(r.status))return;const now=performance.now();
  if(r.status==='syncing'&&now>=r.previewMono){r.status='preview';render();}
  if(r.status==='preview'&&now>=r.answerMono)openAnswers();
  const seconds=$('#duel-seconds'),label=$('#duel-clock-label'),meter=$('#duel-timer-fill');
  if(seconds){const remaining=r.status==='playing'?r.deadlineMono-now:r.status==='preview'?r.answerMono-now:0;seconds.textContent=r.status==='syncing'?'—':String(Math.max(0,Math.ceil(remaining/1000)));if(label)label.textContent=r.status==='preview'?'讀題':r.status==='syncing'?'同步':'作答';if(meter){const fraction=r.status==='playing'?(r.deadlineMono-now)/ROUND_MS:r.status==='preview'?(r.answerMono-now)/PREVIEW_MS:0;meter.style.transform=`scaleX(${Math.max(0,Math.min(1,fraction))})`;meter.classList.toggle('urgent',r.status==='playing'&&remaining<=3000);}}
  if(r.status==='playing'&&now>=r.deadlineMono){
   if(r.host){if(!r.answers.host)takeAnswer('host',null,{timed:true});if(room!==r||r.status!=='playing')return;
    if(r.mode==='ai'){if(!r.answers.guest)takeAnswer('guest',null,{timed:true});}
    else if(!r.graceScheduled){r.graceScheduled=true;r.timer=setTimeout(()=>{if(room===r&&r.status==='playing'&&!r.answers.guest)takeAnswer('guest',null,{timed:true});},250);}
   }else if(!r.answers.guest&&!r.sentTimeout){r.sentTimeout=true;r.answers.guest={choice:null};send('answer',{...roundRef(),choice:null,elapsedMs:ROUND_MS});render();}
  }
 }
 function scheduleAi(){const r=room;if(!r||r.mode!=='ai')return;clearTimeout(r.aiTimer);const cfg=r.aiConfig,q=E.Q.get(r.round.qid);const choice=Math.random()<cfg.accuracy?q.correct:A.shuffle([0,1,2,3].filter(i=>i!==q.correct))[0];const delay=cfg.min+Math.random()*(cfg.max-cfg.min),roundId=r.round.roundId;r.aiPlanned={choice,delay};r.aiTimer=setTimeout(()=>{if(room===r&&r.round.roundId===roundId&&r.status==='playing')takeAnswer('guest',choice);},Math.max(0,r.answerMono+delay-performance.now()));}
 function takeAnswer(who,choice,{timed=false,reported}={}){
  const r=room;if(!r?.host||!['host','guest'].includes(who)||r.answers[who])return;
  const observed=performance.now()-r.answerMono;if(observed<0)return;if(r.status==='preview')openAnswers();if(r.status!=='playing')return;
  if(!timed&&choice!==null&&(!Number.isInteger(choice)||choice<0||choice>3))return;
  let elapsed=observed;
  if(who==='guest'&&r.mode!=='ai'&&!timed){
   if(!Number.isFinite(reported)||reported<0||reported>ROUND_MS)return;
   // Client reports elapsed time, never points. Bound the report by host receipt time.
   const allowance=Math.min(250,Math.max(0,r.rtt/2));elapsed=Math.max(reported,observed-allowance);
   if(observed>ROUND_MS+250)elapsed=ROUND_MS;
  }
  if(timed||elapsed>=ROUND_MS){choice=null;elapsed=ROUND_MS;}
  const q=E.Q.get(r.round.qid),result=E.score({correct:choice!==null&&choice===q.correct,tier:q.tier,elapsedMs:elapsed,streak:r.streaks[who],boss:r.index===9});
  r.streaks[who]=result.streak;r.answers[who]={choice,...result};r.scores[who]+=result.points;r.answerStatus={host:!!r.answers.host,guest:!!r.answers.guest};send('answer-status',{...roundRef(),...r.answerStatus});
  if(r.answers.host&&r.answers.guest)reveal();else if(who==='host')render();else{const node=$('#duel-wait-status');if(node)node.textContent=waitText();}
 }
 function cleanAnswers(input){const q=E.Q.get(room.round.qid),out={};for(const who of ['host','guest']){const a=input?.[who];const choice=Number.isInteger(a?.choice)&&a.choice>=0&&a.choice<4?a.choice:null;const result=E.score({correct:choice!==null&&choice===q.correct,tier:q.tier,elapsedMs:Number(a?.elapsedMs),streak:room.round.streaks?.[who]||0,boss:room.index===9});out[who]={choice,...result};}return out;}
 function clearAuto(r){for(const k of ['autoTimer','autoGuard']){clearTimeout(r[k]);r[k]=null;}clearInterval(r.autoTick);r.autoTick=null;}
 function updateAutoReveal(){const r=room;if(!r||r.status!=='reveal')return;const el=$('#duel-auto-status');if(!el)return;const sec=Math.max(0,Math.ceil((r.autoAt-performance.now())/1000));el.textContent=sec?`${sec} 秒後自動${r.index===9?'查看結果':'開始下一題'}`:'正在同步下一題';}
 function startAutoReveal(){
  const r=room;if(!r||r.status!=='reveal')return;clearAuto(r);const roundId=r.round.roundId;
  r.nextReady={host:false,guest:r.mode==='ai'};r.autoAt=performance.now()+REVEAL_MS;
  r.autoTick=setInterval(updateAutoReveal,100);
  r.autoTimer=setTimeout(()=>{if(room!==r||r.status!=='reveal'||r.round.roundId!==roundId)return;const me=r.host?'host':'guest';r.nextReady[me]=true;updateAutoReveal();if(r.host)maybeAdvance();else send('next',roundRef());},REVEAL_MS);
  r.autoGuard=setTimeout(()=>{if(room===r&&r.status==='reveal'&&r.round.roundId===roundId)fail('自動接題同步逾時，請確認雙方網頁仍開啟並使用相同新版。');},15000);
 }
 function recordMine(){const r=room;if(!r?.round)return;const me=r.host?'host':'guest';A.recordBattleMistake(E.Q.get(r.round.qid),r.answers[me],r.matchId+':'+r.round.roundId+':'+me);}
 function reveal(){const r=room;if(!r||r.status!=='playing')return;clearTimeout(r.timer);clearTimeout(r.aiTimer);clearInterval(r.tick);r.graceScheduled=false;r.status='reveal';r.log.push({qid:r.round.qid,boss:r.index===9,answers:structuredClone(r.answers)});recordMine();send('reveal',{...roundRef(),answers:r.answers,scores:r.scores,streaks:r.streaks});A.stopAudio();startAutoReveal();render();ArcoAudio.effect(r.answers[r.host?'host':'guest']?.correct);}
 function maybeAdvance(){const r=room;if(!r?.host||r.status!=='reveal'||!r.nextReady.host||!r.nextReady.guest)return;clearAuto(r);if(r.index===9){r.status='result';r.matches++;if(r.scores.host>r.scores.guest)r.wins.host++;else if(r.scores.guest>r.scores.host)r.wins.guest++;send('result',{matchId:r.matchId,scores:r.scores,wins:r.wins,matches:r.matches});render();}else{r.index++;beginRound();}}
 function waitText(){const r=room,me=r.host?'host':'guest',other=r.host?'guest':'host';if(r.answers[me]||r.answerStatus[me])return '已作答，等待對方。';if(r.answers[other]||r.answerStatus[other])return '對方已作答';return '選擇答案，或按鍵盤 1–4。';}
 function breakdown(a){if(!a?.correct)return '0 分 · 連對歸零';return `${a.base} 基分 × ${a.speed} 速度 × ${a.combo} 連對${a.boss===2?' × 2 魔王':''} ＝ ${a.points} 分`;}
 function scoreBoard(){const r=room,before=['syncing','preview','playing'].includes(r.status),scores=before?r.round.scores:r.scores,streaks=before?r.round.streaks:r.streaks;return `<div class="duel-scoreboard">${['host','guest'].map(who=>{const mine=who===(r.host?'host':'guest'),name=who==='host'?(r.host?r.name:r.otherName):(r.host?r.otherName:r.name);return `<div><div class="player-name">${esc(name)}${mine?' · 你':''}</div><div class="points">${scores?.[who]||0}<small> 分</small></div><span class="streak-tag">連對 ${streaks?.[who]||0} 題</span></div>`;}).join('')}</div>`;}
 function gameView(){const r=room,q=E.Q.get(r.round.qid),me=r.host?'host':'guest',other=r.host?'guest':'host',mine=r.answers[me],revealed=r.status==='reveal',visible=['playing','reveal'].includes(r.status),syncing=r.status==='syncing';
  const demo=q.audio?A.audioCard({...q.audio,label:'試聽不暫停計時'},'duel',q.id):'';
  A.setContent(`<div class="quiz-wrap battle-game"><div class="quiz-top"><button class="text-button" data-action="duel-leave">${icon('back')}${r.mode==='ai'?'離開對戰':'離開房間'}</button><div class="quiz-meta">${r.mode==='ai'?'AI 陪練 · '+esc(r.otherName):r.mode==='local'?'分頁測試 · 房號 '+r.code:'雙人對戰 · 房號 '+r.code}<br>${r.mode==='ai'?esc(E.describe(r.levels)):'全範圍 1–100 級'}</div>${window.ArcoMusic?.battleControlMarkup()||''}</div>${scoreBoard()}<article class="quiz-card ${r.index===9?'boss-card':''}"><div class="question-label"><span>第 ${r.index+1} 題 / 10</span>${r.index===9?`<span class="boss-badge">${icon('trophy')}魔王題 ×2</span>`:''}<span class="duel-clock"><span id="duel-clock-label">${revealed?'完成':syncing?'同步':r.status==='preview'?'讀題':'作答'}</span>${icon('clock')}<b id="duel-seconds" data-no-translate>${revealed?'—':r.status==='preview'?String(PREVIEW_MS/1000):syncing?'—':String(ROUND_MS/1000)}</b>${revealed?'':'秒'}</span></div><div class="battle-time-track" aria-hidden="true" data-no-translate><span id="duel-timer-fill" style="transform:scaleX(${revealed?0:1})"></span></div><div class="battle-question-meta"><span>${esc(C.tierNames[q.tier-1])}</span><span>第 ${q.level} 級 · ${esc(A.lesson(q.level).title)}</span></div>${syncing?'<div class="battle-sync" role="status">正在同步題目，兩邊到齊再開始。</div>':`<h1 tabindex="-1" id="battle-question">${esc(q.prompt)}</h1>${window.ArcoNotation.question(q)}${demo}`}${visible?`<div class="options" role="group" aria-label="答案選項">${r.round.order.map((choice,i)=>`<button class="option ${revealed?(choice===q.correct?'correct':mine?.choice===choice?'wrong':'dim'):mine?.choice===choice?'current':''}" type="button" aria-pressed="${mine?.choice===choice}" data-action="duel-answer" data-choice="${choice}" data-round="${r.round.roundId}" ${mine||revealed?'disabled':''}><span class="letter">${'ABCD'[i]}</span><span class="option-copy">${esc(q.options[choice])}</span>${revealed&&choice===q.correct?icon('check'):revealed&&mine?.choice===choice?icon('close'):''}</button>`).join('')}</div>`:!syncing?'<div class="battle-preview" role="status">選項即將出現</div>':''}${revealed?`<div class="answer-feedback round-reveal ${mine?.correct?'':'bad'}" role="status"><div class="round-result-line"><strong>${mine?.correct?'答對了':mine?.choice===null?'這題未作答':'這題未答對'}</strong></div><p>正確答案：<strong>${esc(q.options[q.correct])}</strong></p></div><div class="auto-round-footer"><div class="auto-round-progress" aria-hidden="true"><span></span></div><strong id="duel-auto-status">3 秒後自動${r.index===9?'查看結果':'開始下一題'}</strong></div>`:visible?`<div class="connection-state" id="duel-wait-status" role="status">${waitText()}</div>`:''}</article></div>`);
 }
 function reviewMarkup(){const r=room,me=r.host?'host':'guest';const errors=r.log.filter(entry=>!entry.answers[me]?.correct).length;const filter=r.reviewFilter||'wrong';const entries=r.log.map((entry,i)=>({...entry,index:i})).filter(entry=>filter==='all'||!entry.answers[me]?.correct);
  return `<section class="battle-review"><div class="battle-review-heading"><div><h2>本局回顧</h2><p>錯題已存入下方的對戰錯題本。</p></div><div class="review-filter" role="group" aria-label="篩選作答紀錄"><button class="btn ${filter==='wrong'?'':'secondary'} small" data-action="duel-review-filter" data-filter="wrong" aria-pressed="${filter==='wrong'}">錯題 ${errors}</button><button class="btn ${filter==='all'?'':'secondary'} small" data-action="duel-review-filter" data-filter="all" aria-pressed="${filter==='all'}">全部 10 題</button></div></div>${!entries.length?`<div class="battle-review-empty">${icon('check')}<h3>這一局全部答對。</h3><p>可切換「全部 10 題」回看。</p></div>`:entries.map(entry=>{const q=E.Q.get(entry.qid),mine=entry.answers[me],choice=Number.isInteger(mine?.choice)?q.options[mine.choice]:'未作答（逾時）';return `<details class="battle-review-row" ${filter==='wrong'?'open':''}><summary><span>${String(entry.index+1).padStart(2,'0')}${entry.boss?' · 魔王':''}</span><strong>${esc(q.prompt)}</strong><b>${mine?.correct?'答對':'待複習'}</b></summary><div>${window.ArcoNotation.question(q)}<p class="review-your-answer">你的答案：${esc(choice)}</p><p class="review-correct-answer">正確答案：<strong>${esc(q.options[q.correct])}</strong></p><h3>觀念解析</h3><p>${esc(q.explanation)}</p>${q.audio?A.audioCard({...q.audio,label:'重聽示範，對照正確答案。'},'duel',q.id):''}<p class="hint">課程：第 ${q.level} 級 ${esc(A.lesson(q.level).title)}</p></div></details>`;}).join('')}</section>`;
 }
 function resultView(){const r=room,me=r.host?'host':'guest',other=r.host?'guest':'host',tied=r.scores[me]===r.scores[other];A.setContent(`<div class="quiz-wrap"><button class="text-button" data-action="duel-leave">${icon('back')}返回對戰大廳</button><section class="result-hero"><div class="score-circle"><strong style="font-size:35px">${r.scores[me]}</strong><span>你的總分</span></div><div><h1>${tied?'這局平手，下次再分高下。':r.scores[me]>r.scores[other]?'這一局，你勝出了。':'好一場練習，再來一次。'}</h1><p>已完成第 ${r.matches} 局，對戰不影響課程晉級。</p><div class="result-actions">${r.host?'<button class="btn light" data-action="duel-rematch">再來一局</button>':'<span class="hint">等待房主邀請再來一局。</span>'}<button class="btn light" data-action="duel-leave">${r.mode==='ai'?'更換題庫或對手':'離開房間'}</button></div></div></section>${scoreBoard()}<div class="quiet-banner"><div><h3>本房間累計勝場</h3><p>${esc(r.host?r.name:r.otherName)} ${r.wins.host} 勝 / ${esc(r.host?r.otherName:r.name)} ${r.wins.guest} 勝。平手不計勝場。</p></div></div>${reviewMarkup()}</div>`);window.ArcoAnalytics?.duelComplete(r.matchId,{mode:r.mode,outcome:tied?'draw':r.scores[me]>r.scores[other]?'win':'loss'});document.dispatchEvent(new CustomEvent('arco:result',{detail:{kind:tied?'battle-draw':r.scores[me]>r.scores[other]?'battle-win':'battle-loss',token:'battle:'+r.matchId+':'+me}}));}
 function requestLeave(){const r=room;if(r&&['syncing','preview','playing','reveal'].includes(r.status)){A.confirmAction({title:'離開這場對戰？',message:'離開會結束本局，不計入課程成績。確認視窗開啟時，對戰時間仍會繼續。',confirmText:'返回對戰大廳',cancelText:'繼續對戰',onConfirm:()=>leave()});}else leave();}
 async function action(name,el){
  if(name.startsWith('duel-scope-')){
   const current=currentLevel();if(name==='duel-scope-all')selection=new Set(ALL);
   else if(name==='duel-scope-clear')selection.clear();
   else if(name==='duel-scope-current')selection=new Set([current]);
   else if(name==='duel-scope-chapter'){const start=Math.floor((current-1)/10)*10+1;selection=new Set(ALL.filter(n=>n>=start&&n<start+10));}
   else if(name==='duel-scope-add'){const from=Number($('#scope-from')?.value),to=Number($('#scope-to')?.value);if(!Number.isInteger(from)||!Number.isInteger(to)||from<1||to>100||from>to){A.notify('請輸入 1–100 的級數，結束級數不能小於起始級數。');return;}for(let n=from;n<=to;n++)selection.add(n);}
   savePrefs();syncScope();return;
  }
  if(name==='duel-ai'){startAi(el.dataset.profile);return;}if(name==='duel-create'){await start(true);return;}if(name==='duel-join'){await start(false);return;}if(name==='duel-leave'){requestLeave();return;}
  const r=room;if(!r)return;
  if(name==='duel-ready'&&!r.host&&r.otherId&&r.status==='waiting'&&!r.guestReady){r.guestReady=true;send('ready');r.notice='已準備，等待房主開始。';render();}
  else if(name==='duel-start')hostStart();
  else if(name==='duel-answer'&&r.status==='playing'&&el.dataset.round===r.round.roundId){const me=r.host?'host':'guest';if(r.answers[me])return;const elapsedMs=performance.now()-r.answerMono;if(elapsedMs<0||elapsedMs>=ROUND_MS){pulse();return;}const choice=Number(el.dataset.choice);if(!Number.isInteger(choice)||choice<0||choice>3)return;A.stopAudio();if(r.host)takeAnswer('host',choice);else{r.answers.guest={choice};send('answer',{...roundRef(),choice,elapsedMs});render();}}
  else if(name==='duel-review-filter'&&r.status==='result'){r.reviewFilter=el.dataset.filter==='all'?'all':'wrong';resultView();}
  else if(name==='duel-rematch'&&r.host&&r.status==='result'){r.status='waiting';r.guestReady=r.mode==='ai';r.notice='等待朋友準備下一局。';r.round=null;if(r.mode==='ai')hostStart();else{send('rematch');render();}}
  else if(name==='duel-copy'){try{await navigator.clipboard.writeText(r.code);A.notify('已複製房號 '+r.code+'。');}catch(_){A.notify('房號是 '+r.code+'，請選取後複製。');}}
 }
 document.addEventListener('change',e=>{const el=e.target;if(el.matches('[data-scope-chapter]')){const start=Number(el.dataset.scopeChapter)*10+1;for(let n=start;n<start+10;n++){if(el.checked)selection.add(n);else selection.delete(n);}savePrefs();syncScope();}else if(el.matches('[data-scope-level]')){if(el.checked)selection.add(Number(el.dataset.scopeLevel));else selection.delete(Number(el.dataset.scopeLevel));savePrefs();syncScope();}});
 document.addEventListener('input',e=>{if(e.target.id!=='scope-search')return;const term=e.target.value.trim().toLowerCase();document.querySelectorAll('[data-scope-label]').forEach(el=>{const l=A.lesson(el.dataset.scopeLabel);el.hidden=!!term&&!`${l.id} ${l.title} ${l.english} ${window.ArcoI18n?.t(l.title)||''}`.toLowerCase().includes(term);});});
 document.addEventListener('keydown',e=>{if(!room||room.status!=='playing'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!(/^[1-4]$/).test(e.key))return;const choice=room.round.order[Number(e.key)-1],el=$(`[data-action="duel-answer"][data-choice="${choice}"]`);if(el&&!el.disabled){e.preventDefault();action('duel-answer',el);}});
 function leave(show=true){const r=room;if(r){send('leave');room=null;cleanupTimers(r);try{r.channel?.close();r.conn?.close();r.peer?.destroy();}catch(_){}A.stopAudio();}if(show){lastError='';lobby();}}
 function resetPreferences(){leave(false);preferredMode='internet';joinCode='';lastError='';selection=new Set(ALL);seen=[];}
 function prepareAiRange(levels){if(room&&!['result','error'].includes(room.status))return false;const next=E.normalizeLevels(levels);if(!next.length)return false;if(room)leave(false);selection=new Set(next);savePrefs();A.go('duel');return true;}
 return {prepareAiRange,render,action,leave,requestLeave,resetPreferences,active:()=>!!room&&room.status!=='error',getRoom:()=>room,question:id=>E.Q.get(id),selection:()=>[...selection],pulse};
})();
 if(location.hash==='#duel')window.ArcoLoader.duelBank().then(()=>window.ArcoDuel.render()).catch(()=>{});

;
/* Original script block 17 . */
/* ARCO_LOCALE_DATA split into ./data/locale-en.js and ./data/locale-de.js */

;
/* Original script block 18 . */
'use strict';
/** Display-only localization. Never changes question IDs, answer indices or game state. */
window.ArcoI18n = (()=>{
 const KEY='arco.locale.v1';
 const PACKS = window.ARCO_LOCALE_PACKS = window.ARCO_LOCALE_PACKS || {};
 const supported=['zh-TW','en','de'], sourceText=new WeakMap(), sourceAttrs=new WeakMap(), missing=new Set();
 let locale='zh-TW', observer=null, scheduled=false, applying=false, controlId=0;
 try{const saved=window.ArcoStorage.getItem(KEY);if(supported.includes(saved))locale=saved;}catch(_){}
 const labels={
  'zh-TW':{settings:'\u8a2d\u5b9a',language:'\u8a9e\u8a00',new:'\u65b0\u529f\u80fd',preview:'',source:'\u539f\u6587'},
  en:{settings:'Settings',language:'Language',new:'New feature',preview:'',source:'Original: Traditional Chinese'},
  de:{settings:'Einstellungen',language:'Sprache',new:'Neue Funktion',preview:'',source:'Original: Traditionelles Chinesisch'}
 };
 const CJK=/[\u3400-\u9fff]/;
 function norm(text){const vals=[];return {key:text.replace(/[A-Za-z0-9][A-Za-z0-9\s\u00b0\u00b7\u2013\u2014\u2192\u266d\u266f\u00d7/.,+#=\-:;()\[\]<>%]*/g,m=>'{'+(vals.push(m.trim())-1)+'}'),vals};}
 function exact(text){if(locale==='zh-TW')return text;const pack=PACKS[locale];if(!pack)return null;let value=pack.direct[text];if(value!==undefined)return value;const {key,vals}=norm(text);value=pack.patterns[key];return value===undefined?null:value.replace(/\{(\d+)\}/g,(_,n)=>vals[Number(n)]??'');}
 function t(text,depth=0){
  text=String(text??'');if(locale==='zh-TW')return text;
  if(!CJK.test(text)){const plain=PACKS[locale]?.direct?.[text.trim()];return plain===undefined?text:plain;}
  const trim=text.trim(),hit=exact(trim);if(hit!==null)return text.slice(0,text.indexOf(trim))+hit+text.slice(text.indexOf(trim)+trim.length);
  // Compose only known UI templates; canonical question data stays unchanged.
  if(depth<5){
   let m;
   const de=locale==='de';
   const join=(prefix,tail)=>{const v=t(tail,depth+1);return CJK.test(v)?null:prefix+v;};
   if((m=trim.match(/^\u5f48\u594f\s+(.+)$/)))return (de?'Spielen: ':'Play ')+m[1];
   if((m=trim.match(/^\u8f38\u5165 (.+) \u7b2c (\d+) \u516b\u5ea6$/)))return de?`${m[1]} in Oktave ${m[2]} eingeben`:`Enter ${m[1]} in octave ${m[2]}`;
   if((m=trim.match(/^\u79fb\u9664\u7b2c (\d+) \u500b\u97f3 (.+)$/)))return de?`Ton ${m[1]} (${m[2]}) entfernen`:`Remove note ${m[1]} (${m[2]})`;
   if((m=trim.match(/^(\u9ad8|\u4f4e)\u97f3\u8b5c\u8868\uff0c\u97f3\u7b26\u4f4d\u65bc\u81ea\u6700\u4e0b\u65b9\u7dda\u8d77\u7b97\u7b2c (-?\d+) \u500b\u534a\u7dda\u8ddd$/)))return de?`${m[1]==='\u9ad8'?'Violinschl\u00fcssel':'Bassschl\u00fcssel'}: Notenposition ${m[2]} in halben Linienabst\u00e4nden ab der untersten Linie.`:`${m[1]==='\u9ad8'?'Treble':'Bass'} staff: note position ${m[2]}, measured in half-line spaces from the bottom line.`;
   if((m=trim.match(/^(\d+\s+)(.+)$/s))){const v=join(m[1],m[2]);if(v!==null)return v;}

   if((m=trim.match(/^\u7b2c 1[\u2013-](\d+) \u7d1a\u958b\u653e\u8907\u7fd2$/)))return de?`Stufen 1\u2013${m[1]} zum Wiederholen freigeschaltet`:`Levels 1\u2013${m[1]} open for review`;
   if((m=trim.match(/^\u5f9e\u7b2c (\d+) \u7d1a\u8d77\uff0c\u6bcf\u95dc\u7b54\u5c0d 8 \u984c\u5373\u53ef\u89e3\u9396\u4e0b\u4e00\u95dc\u3002$/)))return de?`Ab Stufe ${m[1]} schaltest du mit jeweils 8 richtigen Antworten die n\u00e4chste Stufe frei.`:`From level ${m[1]}, answer 8 questions correctly to unlock each next level.`;
   if((m=trim.match(/^\u5df2\u4f5c\u7b54 (\d+) \u984c\uff0c\u5171 (\d+) \u984c$/)))return de?`${m[1]} von ${m[2]} Fragen beantwortet`:`Answered ${m[1]} of ${m[2]} questions`;
   if((m=trim.match(/^\/ (\d+) \u984c\u7b54\u5c0d$/)))return de?`/ ${m[1]} richtig`:`/ ${m[1]} correct`;
   if((m=trim.match(/^\u7b54\u5c0d (\d+) \u984c\uff0c\u9084\u5dee (\d+) \u984c\u5230\u9054\u904e\u95dc\u9580\u6abb\u3002\u770b\u4e00\u4e0b\u539f\u56e0\uff0c\u518d\u6311\u6230\u4e00\u6b21\u3002$/)))return de?`${m[1]} richtige Antworten; zum Bestehen fehlen noch ${m[2]}. Lies die Erkl\u00e4rungen und versuche es erneut.`:`${m[1]} correct; ${m[2]} more needed to pass. Review the explanations and try again.`;
   if((m=trim.match(/^\uff0f\u7b54\u932f (\d+) \u6b21$/)))return de?`/ ${m[1]} Fehlversuche`:`/ ${m[1]} incorrect attempts`;
   if((m=trim.match(/^\u5df2\u5b8c\u6210\u7b2c (\d+) \u5c40\uff0c\u5c0d\u6230\u4e0d\u5f71\u97ff\u8ab2\u7a0b\u6649\u7d1a\u3002$/)))return de?`Runde ${m[1]} abgeschlossen. Duelle ver\u00e4ndern deinen Kursfortschritt nicht.`:`Match ${m[1]} complete. Duels do not affect course progression.`;
   if((m=trim.match(/^(.*?) (\d+) \u52dd \/ (.*?) (\d+) \u52dd\u3002\u5e73\u624b\u4e0d\u8a08\u52dd\u5834\u3002$/)))return de?`${t(m[1],depth+1)}: ${m[2]} Siege / ${t(m[3],depth+1)}: ${m[4]} Siege. Unentschieden z\u00e4hlen nicht als Sieg.`:`${t(m[1],depth+1)}: ${m[2]} wins / ${t(m[3],depth+1)}: ${m[4]} wins. Draws do not count as wins.`;

   if((m=trim.match(/^\u7b2c (\d+) \u7d1a\u5df2\u89e3\u9396\u3002\u6e96\u5099\u597d\u518d\u7e7c\u7e8c\u3002$/)))return de?`Stufe ${m[1]} ist freigeschaltet. Mache weiter, sobald du bereit bist.`:`Level ${m[1]} unlocked. Continue when you are ready.`;
   if((m=trim.match(/^\u5df2\u8907\u7fd2 (\d+) \u984c\uff0c\u7b54\u5c0d\u7684\u984c\u76ee\u5df2\u5f9e\u932f\u984c\u672c\u79fb\u9664\u3002$/)))return de?`${m[1]} Fragen wiederholt. Richtig beantwortete Fragen wurden aus dem Fehlerheft entfernt.`:`Reviewed ${m[1]} questions. Correct answers have been removed from the mistake notebook.`;
   if((m=trim.match(/^\u7b2c ([0-9\u2013\u3001 -]+) \u7d1a$/)))return (de?'Stufen ':'Levels ')+m[1].replace(/\u3001/g,', ');

   if((m=trim.match(/^(\u5206\u9801\u6e2c\u8a66|\u96d9\u4eba\u5c0d\u6230) \u00b7 \u623f\u865f (\d+)$/)))return de?`${m[1]==='\u5206\u9801\u6e2c\u8a66'?'Tab-Test':'Zweispielerduell'} - Raum ${m[2]}`:`${m[1]==='\u5206\u9801\u6e2c\u8a66'?'Two-tab test':'Two-player duel'} - room ${m[2]}`;
   const prefixes=[
    ['\u9019\u6b21\u9084\u6c92\u7b26\u5408\u76ee\u6a19\u3002',de?'Noch nicht richtig. ':'Not quite yet. '],
    ['\u6838\u5c0d\u6210\u529f\u3002\u63a5\u8457\u7528\u81ea\u5df1\u7684\u6a02\u5668\u5b8c\u6210\u4e0b\u65b9\u4efb\u52d9\uff0c\u518d\u4ee5\u6210\u529f\u6a19\u6e96\u6aa2\u67e5\u3002',de?'Richtig. Probiere die Aufgabe nun am Instrument und pr\u00fcfe die Erfolgskriterien. ':'Correct. Now try the task on your instrument and check it against the success criteria. ']
   ];
   for(const [src,dst] of prefixes){if(trim.startsWith(src)){const v=join(dst,trim.slice(src.length).trim());if(v!==null)return v;}}
   if((m=trim.match(/^\u6e2c\u9a57\u8d77\u9ede\uff1a\u7b2c (\d+) \u7d1a\u3002\u76ee\u524d\u7e7c\u7e8c\u7b2c (\d+) \u7d1a\u3002\u6bcf\u95dc\u7b54\u5c0d 8 \/ 10 \u984c\uff0c\u4f9d\u5e8f\u89e3\u9396\u4e0b\u4e00\u95dc\u3002$/)))return de?`Einstufung: Stufe ${m[1]}. Weiter bei Stufe ${m[2]}. Mit 8 von 10 richtigen Antworten schaltest du jeweils die n\u00e4chste Stufe frei.`:`Placement: level ${m[1]}. Continue at level ${m[2]}. Answer 8 out of 10 correctly to unlock each next level.`;
   if((m=trim.match(/^\u5f9e\u7b2c 1 \u7d1a\u8d77\u6b65\uff0c\u76ee\u524d\u7e7c\u7e8c\u7b2c (\d+) \u7d1a\u3002\u6bcf\u95dc\u7b54\u5c0d 8 \/ 10 \u984c\uff0c\u4f9d\u5e8f\u89e3\u9396\u4e0b\u4e00\u95dc\u3002$/)))return de?`Beginn bei Stufe 1. Weiter bei Stufe ${m[1]}. Mit 8 von 10 richtigen Antworten schaltest du jeweils die n\u00e4chste Stufe frei.`:`Started at level 1. Continue at level ${m[1]}. Answer 8 out of 10 correctly to unlock each next level.`;
  }

  if(depth<3){
   const parts=trim.split(/([\u3002\uff1a\uff1b\u00b7\u30fb\n]|\s[|]\s)/);let changed=false,untranslated=false;
   if(parts.length>1){const v=parts.map(s=>{if(!CJK.test(s))return s.replace(/\u3002/g,'. ').replace(/\uff1a/g,': ').replace(/\uff1b/g,'; ');const r=t(s,depth+1);if(r===s&&CJK.test(r))untranslated=true;else changed=true;return r;});if(changed&&!untranslated)return v.join('');}
   const lead=trim.match(/^([0-9]+[.\u3001]\s*)(.+)$/s);if(lead){const r=t(lead[2],depth+1);if(r!==lead[2])return lead[1]+r;}
   const level=trim.match(/^\u7b2c\s*(\d+)\s*\u7d1a(\s*[\u00b7:\uff1a]\s*)(.*)$/s);
   if(level){const r=t(level[3],depth+1);if(!CJK.test(r))return (locale==='de'?'Stufe ':'Level ')+level[1]+' - '+r;}
  }
  missing.add(trim);return text;
 }
 function localizeNode(node){
  if(!node.parentElement||node.parentElement.closest('script,style,textarea,[data-no-translate]'))return;
  const now=node.nodeValue;let rec=sourceText.get(node);
  if(!rec||now!==rec.rendered)rec={source:now,rendered:now};
  const player=node.parentElement.closest('.player strong,.score-name,.player-name');
  let playerText=null;
  if(player){const m=rec.source.trim().match(/^(.*?)( · 你)?$/);const builtIn=['房主','等待加入','練習中的樂手','入門陪練','標準對手','進階樂手'];if(!builtIn.includes(m[1])&&!m[2])return;playerText=(builtIn.includes(m[1])?t(m[1]):m[1])+(m[2]?(locale==='de'?' · Du':locale==='en'?' · You':m[2]):'');}
  const rendered=playerText===null?t(rec.source):playerText;if(rendered!==now)node.nodeValue=rendered;rec.rendered=rendered;sourceText.set(node,rec);if(locale!=='zh-TW'&&CJK.test(rendered)&&!node.parentElement.hasAttribute('lang')){node.parentElement.dataset.arcoSourceLang='';node.parentElement.lang='zh-Hant';}
 }
 const choices=[['zh-TW','TW','\u7e41\u9ad4\u4e2d\u6587'],['en','EN','English'],['de','DE','Deutsch']];
 function controls(){
  const l=labels[locale],choice=choices.find(c=>c[0]===locale);
  document.querySelectorAll('.language-option[data-locale]').forEach(n=>{
   const active=n.dataset.locale===locale;
   n.classList.toggle('is-active',active);n.setAttribute('aria-checked',String(active));
  });
  document.querySelectorAll('.language-switch').forEach(n=>{
   const trigger=n.querySelector('[data-language-toggle]');
   trigger.setAttribute('aria-label',l.language+': '+choice[2]);
   trigger.setAttribute('title',l.language+': '+choice[2]);
   n.querySelector('[data-current-locale]').textContent=choice[1];
   n.querySelector('[role="menu"]').setAttribute('aria-label',l.language);
  });
  const note=document.getElementById('locale-note');if(note){note.hidden=true;note.textContent='';}
 }
 function apply(){
  scheduled=false;if(applying)return;applying=true;observer?.disconnect();
  document.querySelectorAll('[data-arco-source-lang]').forEach(el=>{el.removeAttribute('lang');el.removeAttribute('data-arco-source-lang');});
  const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode()))localizeNode(n);
  document.querySelectorAll('[aria-label],[title],[placeholder],[alt]').forEach(el=>{
   if(el.closest('[data-no-translate]'))return;
   let records=sourceAttrs.get(el)||{};
   for(const name of ['aria-label','title','placeholder','alt']){if(!el.hasAttribute(name))continue;const current=el.getAttribute(name);let r=records[name];if(!r||r.rendered!==current)r={source:current,rendered:current};const val=t(r.source);if(val!==current)el.setAttribute(name,val);r.rendered=val;records[name]=r;}
   sourceAttrs.set(el,records);
  });
  document.documentElement.lang=locale==='zh-TW'?'zh-Hant':locale;document.documentElement.dataset.locale=locale;
  document.title=locale==='zh-TW'?"ARCO\uff5c\u6a02\u7406\u5b78\u7fd2\u5e73\u53f0":locale==='de'?'ARCO | Lernplattform für Musiktheorie':'ARCO | Music Theory Learning Platform';
  const meta=document.querySelector('meta[name=description]');if(meta){meta.content=locale==='zh-TW'?"100 \u7d1a\u6a02\u7406\u7df4\u7fd2\u3002\u6bcf\u8ab2\u4e00\u500b\u89c0\u5ff5\uff0c\u5148\u807d\u518d\u8a66\uff0c\u628a\u77e5\u8b58\u5e36\u9032\u6f14\u594f\u3002":locale==='de'?'100 Lektionen Musiktheorie mit Hörbeispielen, praktischen Übungen und Duellen.':'100 music theory lessons with listening examples, practical exercises and duels.';}
  controls();applying=false;observer?.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','placeholder','alt']});
  document.dispatchEvent(new CustomEvent('arco:localized',{detail:{locale}}));
 }
 function schedule(){if(scheduled||applying)return;scheduled=true;requestAnimationFrame(apply);}
 function closeMenu(root,restoreFocus=false){
  const trigger=root.querySelector('[data-language-toggle]'),menu=root.querySelector('[role="menu"]');
  if(!trigger||!menu)return;
  // Move focus before hiding its old ancestor, including inside the welcome dialog.
  if(restoreFocus&&root.isConnected)trigger.focus({preventScroll:true});
  trigger.setAttribute('aria-expanded','false');menu.hidden=true;root.classList.remove('is-open');
 }
 function closeAll(restoreFocus=false){
  document.querySelectorAll('.language-switch.is-open').forEach(root=>closeMenu(root,restoreFocus));
 }
 function openMenu(root,edge=null){
  closeAll();
  const trigger=root.querySelector('[data-language-toggle]'),menu=root.querySelector('[role="menu"]');
  trigger.setAttribute('aria-expanded','true');menu.hidden=false;root.classList.add('is-open');
  const options=[...menu.querySelectorAll('.language-option')];
  (edge==='first'?options[0]:edge==='last'?options.at(-1):options.find(n=>n.dataset.locale===locale))?.focus({preventScroll:true});
 }
 async function select(value){
  if(!supported.includes(value))return;
  closeAll(true);
  if(value===locale)return;
  if(value!=='zh-TW'){
   try{await window.ArcoLoader.locale(value);}catch(_){window.ARCO?.notify('無法載入語言檔，請檢查網路後重試。');return;}
  }
  locale=value;missing.clear();try{window.ArcoStorage.setItem(KEY,locale);}catch(_){}apply();window.ArcoAnalytics?.track('language_change',{locale:value});
 }
 function markup(){
  const id='arco-language-'+(++controlId),choice=choices.find(c=>c[0]===locale);
  return `<div class="language-switch" data-no-translate>
   <button type="button" class="language-trigger" id="${id}-trigger" data-language-toggle aria-haspopup="menu" aria-controls="${id}-menu" aria-expanded="false" aria-label="Language: ${choice[2]}">
    <svg class="language-globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/></svg><span data-current-locale>${choice[1]}</span>
    <svg class="language-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
   </button>
   <div class="language-menu" id="${id}-menu" role="menu" aria-label="Language" hidden>${choices.map(([value,short,name])=>`
    <button type="button" class="language-option" role="menuitemradio" tabindex="-1" data-locale="${value}" aria-checked="${value===locale}">
     <span class="language-code">${short}</span><span class="language-name" lang="${value==='zh-TW'?'zh-Hant':value}">${name}</span>${value!=='zh-TW'?'<span class="new-tag" aria-hidden="true">NEW</span>':'<span class="language-new-space" aria-hidden="true"></span>'}
     <svg class="language-check" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg>
    </button>`).join('')}</div>
  </div>`;
 }
 function mount(){
  const tools=document.querySelector('.header-tools');
  if(tools&&!tools.querySelector('.language-switch'))tools.insertAdjacentHTML('beforeend',markup());
  const welcome=document.querySelector('#welcome .welcome-copy');
  if(welcome&&!welcome.querySelector('.welcome-tools')){
   const row=document.createElement('div');row.className='welcome-tools';row.dataset.noTranslate='';row.innerHTML=markup();welcome.prepend(row);
  }
 }
 function reset(){closeAll();locale='zh-TW';missing.clear();apply();}
 document.addEventListener('click',e=>{
  const toggle=e.target.closest('[data-language-toggle]');
  if(toggle){e.preventDefault();const root=toggle.closest('.language-switch');root.classList.contains('is-open')?closeMenu(root,true):openMenu(root);return;}
  const option=e.target.closest('.language-option[data-locale]');
  if(option){e.preventDefault();select(option.dataset.locale);return;}
  if(!e.target.closest('.language-switch'))closeAll();
 });
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.language-switch'))closeAll();});
 document.addEventListener('focusin',e=>{
  document.querySelectorAll('.language-switch.is-open').forEach(root=>{if(!root.contains(e.target))closeMenu(root);});
 });
 document.addEventListener('keydown',e=>{
  const root=e.target.closest('.language-switch');if(!root)return;
  const opened=root.classList.contains('is-open');
  // Do not let answer shortcuts fire while focus is in the language control.
  if(/^[1-4]$/.test(e.key)){e.preventDefault();e.stopImmediatePropagation();return;}
  if(e.key==='Escape'&&opened){e.preventDefault();e.stopImmediatePropagation();closeMenu(root,true);return;}
  if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
   e.preventDefault();e.stopImmediatePropagation();
   if(!opened){openMenu(root,e.key==='End'||e.key==='ArrowUp'?'last':'first');return;}
   const options=[...root.querySelectorAll('.language-option')],i=options.indexOf(document.activeElement);
   const next=e.key==='Home'?0:e.key==='End'?options.length-1:(i+(e.key==='ArrowDown'?1:-1)+options.length)%options.length;
   options[next].focus({preventScroll:true});
  }
 },true);
 // A new route or native dialog must not leave an old popover open underneath it.
 window.addEventListener('hashchange',()=>closeAll());
 document.addEventListener('close',()=>closeAll(),true);
 function shouldTranslateMutations(records){
  if(locale==='zh-TW')return false;
  for(const m of records){
   const el=m.target.nodeType===1?m.target:m.target.parentElement;
   if(!el||el.closest('script,style,textarea,[data-no-translate]'))continue;
   if(m.type==='characterData'){
    const val=m.target.nodeValue?.trim()||'';
    if(!val||/^[0-9—]+$/.test(val))continue;
   }
   return true;
  }
  return false;
 }
 observer=new MutationObserver(records=>{mount();if(shouldTranslateMutations(records))schedule();});mount();
 if(locale!=='zh-TW'&&!PACKS[locale]){window.ArcoLoader.locale(locale).then(()=>apply()).catch(()=>{});}
 apply();
 return {t,select,apply,schedule,markup,reset,get locale(){return locale;},get missing(){return [...missing];},labels};
})();


;
/* Original script block 19 . */
'use strict';
/** Independent, streamed recording playlists. No synthesized music or timer-driven scoring. */
window.ArcoMusic=(()=>{
 const KEY='arco.music.preferences.v1', STUDY=[{"id":"bach-prelude-bwv846","file":"https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b6/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_01_Prelude_No._1_in_C_major%2C_BWV_846.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_01_Prelude_No._1_in_C_major%2C_BWV_846.ogg.mp3","fallback":"https://upload.wikimedia.org/wikipedia/commons/b/b6/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_01_Prelude_No._1_in_C_major%2C_BWV_846.ogg","duration":163,"performer":"Kimiko Ishizaka","composer":"Johann Sebastian Bach","work":"Prelude in C major, BWV 846","source":"https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_01_Prelude_No._1_in_C_major%2C_BWV_846.ogg","project":"Open Well-Tempered Clavier","projectUrl":"https://welltemperedclavier.org/kimiko-ishizaka-releases-open-well-tempered-clavier.html","license":"CC0 1.0"},{"id":"bach-goldberg-aria","file":"https://upload.wikimedia.org/wikipedia/commons/5/59/Kimiko_Ishizaka_-_J.S._Bach-_-Open-_Goldberg_Variations%2C_BWV_988_%28Piano%29_-_01_Aria.mp3","fallback":"https://upload.wikimedia.org/wikipedia/commons/transcoded/5/59/Kimiko_Ishizaka_-_J.S._Bach-_-Open-_Goldberg_Variations%2C_BWV_988_%28Piano%29_-_01_Aria.mp3/Kimiko_Ishizaka_-_J.S._Bach-_-Open-_Goldberg_Variations%2C_BWV_988_%28Piano%29_-_01_Aria.mp3.ogg","duration":300,"performer":"Kimiko Ishizaka","composer":"Johann Sebastian Bach","work":"Goldberg Variations, BWV 988: Aria","source":"https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_J.S._Bach-_-Open-_Goldberg_Variations%2C_BWV_988_%28Piano%29_-_01_Aria.mp3","project":"Open Goldberg Variations","projectUrl":"https://opengoldbergvariations.org/","license":"CC0 1.0"},{"id":"chopin-nocturne-op37-2","file":"https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e8/Chopin_Nocturne_Op_37_no_2_in_G_major_Olga_Gurevich.ogg/Chopin_Nocturne_Op_37_no_2_in_G_major_Olga_Gurevich.ogg.mp3","fallback":"https://upload.wikimedia.org/wikipedia/commons/e/e8/Chopin_Nocturne_Op_37_no_2_in_G_major_Olga_Gurevich.ogg","duration":371.4884126984127,"performer":"Olga Gurevich","composer":"Frederic Chopin","work":"Nocturne in G major, Op. 37 No. 2","source":"https://commons.wikimedia.org/wiki/File:Chopin_Nocturne_Op_37_no_2_in_G_major_Olga_Gurevich.ogg","project":"Musopen / Wikimedia Commons","projectUrl":"https://musopen.org/music/download/12225/","license":"CC0 1.0"}], BATTLE=[{"id":"bach-prelude-bwv850","file":"https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a0/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_09_Prelude_No._5_in_D_major%2C_BWV_850.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_09_Prelude_No._5_in_D_major%2C_BWV_850.ogg.mp3","fallback":"https://upload.wikimedia.org/wikipedia/commons/a/a0/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_09_Prelude_No._5_in_D_major%2C_BWV_850.ogg","bwv":850,"name":"Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier,_Book_1_-_09_Prelude_No._5_in_D_major,_BWV_850.ogg","source":"https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_09_Prelude_No._5_in_D_major%2C_BWV_850.ogg","performer":"Kimiko Ishizaka","composer":"Johann Sebastian Bach","license":"CC0 1.0","work":"Prelude No. 5 in D major, BWV 850","duration":93},{"id":"bach-prelude-bwv847","file":"https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4d/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_03_Prelude_No._2_in_C_minor%2C_BWV_847.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_03_Prelude_No._2_in_C_minor%2C_BWV_847.ogg.mp3","fallback":"https://upload.wikimedia.org/wikipedia/commons/4/4d/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_03_Prelude_No._2_in_C_minor%2C_BWV_847.ogg","bwv":847,"name":"Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier,_Book_1_-_03_Prelude_No._2_in_C_minor,_BWV_847.ogg","source":"https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_03_Prelude_No._2_in_C_minor%2C_BWV_847.ogg","performer":"Kimiko Ishizaka","composer":"Johann Sebastian Bach","license":"CC0 1.0","work":"Prelude No. 2 in C minor, BWV 847","duration":107},{"id":"bach-prelude-bwv851","file":"https://upload.wikimedia.org/wikipedia/commons/transcoded/7/71/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_11_Prelude_No._6_in_D_minor%2C_BWV_851.ogg/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_11_Prelude_No._6_in_D_minor%2C_BWV_851.ogg.mp3","fallback":"https://upload.wikimedia.org/wikipedia/commons/7/71/Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_11_Prelude_No._6_in_D_minor%2C_BWV_851.ogg","bwv":851,"name":"Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier,_Book_1_-_11_Prelude_No._6_in_D_minor,_BWV_851.ogg","source":"https://commons.wikimedia.org/wiki/File:Kimiko_Ishizaka_-_Bach_-_Well-Tempered_Clavier%2C_Book_1_-_11_Prelude_No._6_in_D_minor%2C_BWV_851.ogg","performer":"Kimiko Ishizaka","composer":"Johann Sebastian Bach","license":"CC0 1.0","work":"Prelude No. 6 in D minor, BWV 851","duration":98}], TRACKS=[...STUDY,...BATTLE];
 const UI={
 'zh-TW':{heading:'背景音樂',toggle:'開啟背景音樂',track:'目前曲目',volume:'音樂音量',names:['巴赫｜C 大調前奏曲','巴赫｜郭德堡詠嘆調','蕭邦｜G 大調夜曲'],battle:'對戰音樂',battleToggle:'開啟對戰音樂',muteBattle:'關閉對戰音樂',unmuteBattle:'開啟對戰音樂',battleVolume:'對戰音量',battleNames:['巴赫｜D 大調前奏曲 BWV 850','巴赫｜C 小調前奏曲 BWV 847','巴赫｜D 小調前奏曲 BWV 851'],hint:'三首依序輪播。課程答題也播放；聽辨、示範與彈琴時暫停。',off:'已關閉',playing:'正在播放',loading:'正在載入錄音…',gesture:'點一下播放',assessment:'程度測驗中暫停',lesson:'聽辨／試聽中暫停',hidden:'分頁離開，音樂暫停',silent:'音量為 0',cue:'結果音效',opening:'開場音效',error:'錄音未能載入，請檢查網路',retry:'重試',credits:'演奏與來源',performer:'鋼琴演奏',sourceLabel:'錄音來源',licenseLabel:'CC0 宣告',sourceNote:'採用真實鋼琴錄音。結果音效使用同系列錄音短段；有淡入淡出處理。',privacy:'配樂與結果音效需連網載入；不傳送學習紀錄。',newLabel:'新功能',loop:'三首循環',cueError:'結果音效未能載入；成績已正常保存。'},
 en:{heading:'Background music',toggle:'Enable background music',track:'Current track',volume:'Music volume',names:['Bach | Prelude in C major','Bach | Goldberg Aria','Chopin | Nocturne in G major'],battle:'Battle music',battleToggle:'Enable battle music',muteBattle:'Mute battle music',unmuteBattle:'Enable battle music',battleVolume:'Battle volume',battleNames:['Bach | Prelude in D major BWV 850','Bach | Prelude in C minor BWV 847','Bach | Prelude in D minor BWV 851'],hint:'Three-track rotation. Plays in course quizzes; pauses for ear training, examples and piano.',off:'Off',playing:'Playing',loading:'Loading recording…',gesture:'Tap to play',assessment:'Paused during placement',lesson:'Paused for listening',hidden:'Paused in the background',silent:'Volume is 0',cue:'Result sound',opening:'Opening sound',error:'Recording unavailable. Check your connection.',retry:'Try again',credits:'Performances and sources',performer:'Piano',sourceLabel:'Recording source',licenseLabel:'CC0 dedication',sourceNote:'Real piano recordings. Result cues are short excerpts from the same series with fades.',privacy:'Music and result sounds load online. Learning records are not sent.',newLabel:'New feature',loop:'Three-track loop',cueError:'Result audio could not load. Your score was saved.'},
 de:{heading:'Hintergrundmusik',toggle:'Hintergrundmusik einschalten',track:'Aktuelles Stück',volume:'Musiklautstärke',names:['Bach | Präludium C-Dur','Bach | Goldberg-Aria','Chopin | Nocturne G-Dur'],battle:'Duellmusik',battleToggle:'Duellmusik einschalten',muteBattle:'Duellmusik ausschalten',unmuteBattle:'Duellmusik einschalten',battleVolume:'Duelllautstärke',battleNames:['Bach | Präludium D-Dur BWV 850','Bach | Präludium c-Moll BWV 847','Bach | Präludium d-Moll BWV 851'],hint:'Drei Stücke im Wechsel. Auch in Kursfragen; Pause bei Hörfragen, Beispielen und Klavier.',off:'Aus',playing:'Wiedergabe',loading:'Aufnahme wird geladen…',gesture:'Zum Abspielen antippen',assessment:'Im Einstufungstest pausiert',lesson:'Für Hörübungen pausiert',hidden:'Im Hintergrund pausiert',silent:'Lautstärke ist 0',cue:'Ergebnisklang',opening:'Startklang',error:'Aufnahme nicht verfügbar. Verbindung prüfen.',retry:'Erneut versuchen',credits:'Interpretation und Quellen',performer:'Klavier',sourceLabel:'Quelle der Aufnahme',licenseLabel:'CC0-Erklärung',sourceNote:'Echte Klavieraufnahmen. Ergebnisklänge sind kurze Ausschnitte derselben Reihe mit Ein- und Ausblendung.',privacy:'Musik und Ergebnisklänge werden online geladen. Lernfortschritte werden nicht gesendet.',newLabel:'Neue Funktion',loop:'Drei Stücke im Wechsel',cueError:'Ergebnisklang nicht verfügbar. Das Ergebnis wurde gespeichert.'}
 };
 const defaults=()=>({enabled:true,track:STUDY[0].id,volume:20,battleEnabled:true,battleTrack:BATTLE[0].id,battleVolume:16});
 function valid(v){const p=defaults();if(!v||typeof v!=='object'||Array.isArray(v))return p;for(const k of ['enabled','battleEnabled'])if(typeof v[k]==='boolean')p[k]=v[k];for(const k of ['volume','battleVolume'])if(Number.isFinite(v[k]))p[k]=Math.round(Math.min(100,Math.max(0,v[k])));const aliases={'morning-prelude':STUDY[0].id,'quiet-pages':STUDY[1].id,'moonlit-pages':STUDY[2].id};const t=aliases[v.track]||v.track;if(STUDY.some(x=>x.id===t))p.track=t;if(BATTLE.some(x=>x.id===v.battleTrack))p.battleTrack=v.battleTrack;return p;}
 let prefs=defaults();try{prefs=valid(JSON.parse(window.ArcoStorage.getItem(KEY)));}catch(_){}
 let unlocked=false,ctx=null,current=null,cue=null,cueRequest=null,epoch=0,channel='study',status='gesture',errorTrack=null,hidden=false,demo=false,keyUntil=0,keyTimer=0,demoTimer=0,queued=false,uiStamp='',lastRoute='',cueStatus='idle';
 const voices=new Map(),offsets=new Map(),playedCues=new Set(),failed=new Set();
 const lang=()=>UI[window.ArcoI18n?.locale]||UI['zh-TW'];
 const html=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const save=()=>{try{window.ArcoStorage.setItem(KEY,JSON.stringify(prefs));}catch(_){}};
 const room=()=>window.ArcoDuel?.getRoom();
 const inBattle=()=>['syncing','preview','playing','reveal'].includes(room()?.status);
 const selected=c=>c==='battle'?prefs.battleTrack:prefs.track;
 const enabled=c=>c==='battle'?prefs.battleEnabled:prefs.enabled;
 const volume=c=>c==='battle'?prefs.battleVolume:prefs.volume;
 const playlist=c=>c==='battle'?BATTLE:STUDY;
 const nextId=(c,id)=>{const p=playlist(c),i=p.findIndex(t=>t.id===id);return p[(i+1)%p.length].id;};
 function listeningQuestion(){const q=window.ARCO?.getQuiz?.();if(document.getElementById('main')?.dataset.screen==='quiz'&&q&&!q.finished){const item=q.questions[q.index];if(item?.audio)return true;}const r=room();if(r&&['preview','playing','reveal'].includes(r.status)&&window.ArcoDuelEngine?.Q.get(r.round?.qid)?.audio)return true;return false;}
 function reason(c=channel){if(hidden||document.hidden)return 'hidden';if(!enabled(c))return 'off';if(window.ArcoPlacement?.active())return 'assessment';if(demo||performance.now()<keyUntil||listeningQuestion())return 'lesson';if(cue||cueRequest)return 'cue';if(!volume(c))return 'silent';if(!unlocked)return 'gesture';return null;}
 function setStatus(s){if(status!==s){status=s;updateUI();}}
 function ramp(g,v,t=.22){if(!ctx||ctx.state==='closed')return;try{const p=g.gain,n=ctx.currentTime;if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(n);else{p.cancelScheduledValues(n);p.setValueAtTime(p.value,n);}p.linearRampToValueAtTime(v,n+t);}catch(_){} }
 function stop(v,remember=true,fade=.08){if(!v)return;clearTimeout(v.fadeTimer);clearTimeout(v.loadTimer);v.token++;if(remember&&Number.isFinite(v.audio.currentTime))offsets.set(v.track.id,v.audio.currentTime);if(current===v)current=null;v.playing=false;if(ctx?.state==='running'&&fade>0){ramp(v.gain,0,fade);v.fadeTimer=setTimeout(()=>{if(!v.playing)v.audio.pause();},fade*1000+20);}else{v.audio.pause();try{v.gain.gain.value=0;}catch(_){}}}
 function release(v){if(!v)return;clearTimeout(v.fadeTimer);clearTimeout(v.loadTimer);v.audio.pause();v.audio.removeAttribute('src');v.audio.load();try{v.node.disconnect();v.gain.disconnect();}catch(_){}voices.delete(v.track.id);}
 async function context(){const c=await window.ArcoAudio.getContext();if(!c)throw Error('Audio unavailable');if(ctx!==c){for(const v of [...voices.values()])release(v);ctx=c;c.addEventListener('statechange',()=>{if(ctx!==c)return;if(c.state==='closed'||c.state==='interrupted'||c.state==='suspended'){if(current)stop(current,true,0);cancelCue();unlocked=false;queue();}});}return c;}
 function queue(){if(queued)return;queued=true;queueMicrotask(()=>{queued=false;reconcile();});}
 function getVoice(track){let v=voices.get(track.id);if(v&&v.audio.error){release(v);v=null;}if(v)return v;
  const a=new Audio();a.crossOrigin='anonymous';a.preload='metadata';a.loop=false;a.setAttribute('playsinline','');
  const gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination);const node=ctx.createMediaElementSource(a);node.connect(gain);
  v={track,audio:a,gain,node,token:0,playing:false,fallback:false,fadeTimer:0,loadTimer:0};voices.set(track.id,v);
  a.addEventListener('ended',()=>{if(current!==v||!v.playing)return;const c=channel;current=null;v.playing=false;offsets.set(track.id,0);setSelected(c,nextId(c,track.id));failed.clear();queue();});
  a.addEventListener('playing',()=>{clearTimeout(v.loadTimer);if(current===v&&v.playing){failed.clear();setStatus('playing');}});
  a.addEventListener('waiting',()=>{if(current===v&&v.playing)setStatus('loading');});
  a.addEventListener('error',()=>onError(v));a.addEventListener('canplay',()=>{if(current===v&&v.playing&&status==='loading')setStatus('playing');});
  a.addEventListener('loadedmetadata',()=>{const at=offsets.get(track.id);if(at>0&&Number.isFinite(a.duration)&&at<a.duration-.3){try{a.currentTime=at;}catch(_){}}});
  a.src=track.file;
  // Keep at most three streamed elements. Never retain a six-track decoded PCM cache.
  for(const old of [...voices.values()])if(voices.size>3&&old!==v&&old!==current&&!old.playing)release(old);
  return v;
 }
 function setSelected(c,id){if(c==='battle')prefs.battleTrack=id;else prefs.track=id;save();uiStamp='';}
 function onError(v){if(current!==v||!v.playing)return;clearTimeout(v.loadTimer);if(!v.fallback&&v.track.fallback){v.fallback=true;v.audio.src=v.track.fallback;attemptPlay(v);return;}failed.add(v.track.id);const c=channel;stop(v,false,0);if(playlist(c).every(t=>failed.has(t.id))){errorTrack=selected(c);setStatus('error');return;}let id=nextId(c,v.track.id);while(failed.has(id))id=nextId(c,id);setSelected(c,id);queue();}
 async function attemptPlay(v){const t=++v.token;try{const p=v.audio.play();if(p)await p;if(t!==v.token||current!==v||reason()){if(current!==v)v.audio.pause();return;}v.playing=true;ramp(v.gain,volume(channel)/100,.7);setStatus('playing');}catch(err){if(t!==v.token||current!==v)return;if(err.name==='NotAllowedError'){stop(v,true,0);unlocked=false;setStatus('gesture');}else if(err.name!=='AbortError')onError(v);}}
 async function start(c,id){const ticket=++epoch;setStatus('loading');try{await context();if(ticket!==epoch||c!==channel||id!==selected(c)||reason())return;const track=TRACKS.find(t=>t.id===id),v=getVoice(track);if(current&&current!==v)stop(current,true,.08);clearTimeout(v.fadeTimer);current=v;v.playing=true;v.gain.gain.value=0;clearTimeout(v.loadTimer);v.loadTimer=setTimeout(()=>{if(current===v&&status==='loading')onError(v);},30000);attemptPlay(v);}catch(err){if(ticket!==epoch)return;errorTrack=id;setStatus('error');}}
 function reconcile(){const nowChannel=inBattle()?'battle':'study';if(nowChannel!==channel){epoch++;if(current)stop(current,true,.12);channel=nowChannel;errorTrack=null;failed.clear();uiStamp='';}const why=reason();if(why){epoch++;if(current)stop(current,true,why==='hidden'?0:.1);setStatus(why);updateUI();return;}if(errorTrack===selected(channel)){setStatus('error');return;}if(current?.track.id===selected(channel)&&current.playing){ramp(current.gain,volume(channel)/100,.18);updateUI();return;}start(channel,selected(channel));updateUI();}
 function gesture(){if(hidden||document.hidden||(!prefs.enabled&&!prefs.battleEnabled&&!window.ARCO?.getState()?.sfx))return;unlocked=true;context().then(()=>{if(ctx?.state==='running')queue();else{unlocked=false;setStatus('gesture');}}).catch(()=>{unlocked=false;setStatus('gesture');});}
 function enable(c,v){if(c==='battle')prefs.battleEnabled=!!v;else prefs.enabled=!!v;save();errorTrack=null;failed.clear();if(v)gesture();reconcile();updateUI();}
 function changeTrack(c,id){if(!playlist(c).some(t=>t.id===id))return;offsets.set(id,0);setSelected(c,id);epoch++;errorTrack=null;failed.clear();if(current&&channel===c)stop(current,false,.08);gesture();queue();}
 function setVolume(c,v){v=Number(v);if(!Number.isFinite(v))return;v=Math.max(0,Math.min(100,Math.round(v)));if(c==='battle')prefs.battleVolume=v;else prefs.volume=v;save();if(enabled(c))gesture();queue();updateUI();}
 function muteIcon(){return prefs.battleEnabled?'<path d="M4 9h4l5-4v14l-5-4H4zM17 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>':'<path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/>';}
 function battleControlMarkup(){const l=lang(),text=prefs.battleEnabled?l.muteBattle:l.unmuteBattle;return `<button type="button" class="icon-button battle-music-toggle" data-battle-music data-no-translate aria-label="${html(text)}" title="${html(text)}" aria-pressed="${prefs.battleEnabled}" data-state="${window.ArcoI18n?.locale||'zh-TW'}:${prefs.battleEnabled}"><svg viewBox="0 0 26 24" aria-hidden="true">${muteIcon()}</svg></button>`;}
 function updateBattle(){const l=lang(),st=(window.ArcoI18n?.locale||'zh-TW')+':'+prefs.battleEnabled;document.querySelectorAll('[data-battle-music]').forEach(b=>{if(b.dataset.state===st)return;b.dataset.state=st;b.setAttribute('aria-pressed',String(prefs.battleEnabled));const text=prefs.battleEnabled?l.muteBattle:l.unmuteBattle;b.setAttribute('title',text);b.setAttribute('aria-label',text);b.innerHTML=`<svg viewBox="0 0 26 24" aria-hidden="true">${muteIcon()}</svg>`;});}
 function credits(){const l=lang();return `<summary>${html(l.credits)}</summary><div class="music-credits-content"><p>${html(l.sourceNote)}</p>${TRACKS.map((t,i)=>`<article><strong>${html(i<3?l.names[i]:l.battleNames[i-3])}</strong><span>${html(l.performer)}: ${html(t.performer)}</span><a href="${html(t.source)}" target="_blank" rel="noopener noreferrer">${html(l.sourceLabel)} ↗</a><a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">${html(l.licenseLabel)} ↗</a></article>`).join('')}<p>${html(l.privacy)}</p></div>`;}
 function settingsMarkup(){const l=lang();uiStamp='';return `<section class="music-settings" id="arco-music-settings" data-no-translate aria-labelledby="music-heading"><div class="music-heading-row"><h3 id="music-heading">${html(l.heading)} <span class="new-tag">NEW</span></h3><label class="switch"><input id="music-enabled" type="checkbox" ${prefs.enabled?'checked':''} aria-label="${html(l.toggle)}"><span></span></label></div><div class="music-controls"><label for="music-track">${html(l.track)} · ${html(l.loop)}</label><select id="music-track">${STUDY.map((t,i)=>`<option value="${t.id}" ${t.id===prefs.track?'selected':''}>${html(l.names[i])}</option>`).join('')}</select><div class="music-volume"><label for="music-volume">${html(window.ArcoI18n?.locale==='zh-TW'?'音量':window.ArcoI18n?.locale==='de'?'Lautstärke':'Volume')}</label><input id="music-volume" type="range" min="0" max="100" value="${prefs.volume}"><output id="music-volume-value">${prefs.volume}%</output></div></div><div class="music-heading-row battle-music-setting"><h4>${html(l.battle)}</h4><label class="switch"><input id="music-battle-enabled" type="checkbox" ${prefs.battleEnabled?'checked':''} aria-label="${html(l.battleToggle)}"><span></span></label></div><select id="music-battle-track" aria-label="${html(l.battle)}">${BATTLE.map((t,i)=>`<option value="${t.id}" ${t.id===prefs.battleTrack?'selected':''}>${html(l.battleNames[i])}</option>`).join('')}</select><div class="music-volume"><label for="music-battle-volume">${html(window.ArcoI18n?.locale==='zh-TW'?'音量':window.ArcoI18n?.locale==='de'?'Lautstärke':'Volume')}</label><input id="music-battle-volume" type="range" min="0" max="100" value="${prefs.battleVolume}"><output id="music-battle-volume-value">${prefs.battleVolume}%</output></div><div class="music-state"><span id="music-status" role="status" aria-live="polite">${html(l[status]||l.off)}</span><button type="button" class="text-button" id="music-retry" ${['error','gesture'].includes(status)?'':'hidden'}>${html(status==='gesture'?l.gesture:l.retry)}</button></div><p id="music-hint">${html(l.hint)}</p><details class="music-credits" id="music-credits">${credits()}</details></section>`;}
 function updateUI(){updateBattle();const root=document.getElementById('arco-music-settings');if(!root)return;const locale=window.ArcoI18n?.locale||'zh-TW',stamp=JSON.stringify([locale,prefs,status]);if(stamp===uiStamp)return;uiStamp=stamp;root.dataset.playState=status;const text=(id,t)=>{const el=document.getElementById(id);if(el&&el.textContent!==t)el.textContent=t;};const l=lang();if(root.dataset.musicLocale&&root.dataset.musicLocale!==locale){const wasOpen=root.querySelector('#music-credits')?.open;root.outerHTML=settingsMarkup();const next=document.getElementById('arco-music-settings');if(next){next.dataset.musicLocale=locale;next.querySelector('#music-credits').open=!!wasOpen;}return;}root.dataset.musicLocale=locale;root.querySelector('#music-enabled').checked=prefs.enabled;root.querySelector('#music-battle-enabled').checked=prefs.battleEnabled;root.querySelector('#music-track').value=prefs.track;root.querySelector('#music-battle-track').value=prefs.battleTrack;root.querySelector('#music-volume').value=prefs.volume;root.querySelector('#music-battle-volume').value=prefs.battleVolume;text('music-volume-value',prefs.volume+'%');text('music-battle-volume-value',prefs.battleVolume+'%');text('music-status',l[status]||l.off);const retry=root.querySelector('#music-retry');retry.hidden=!['error','gesture'].includes(status);const retryLabel=status==='gesture'?l.gesture:l.retry;if(retry.textContent!==retryLabel)retry.textContent=retryLabel;}
 // Result cues are brief excerpts of real CC0 performances, not generated tones.
 const CUES={ 'chapter-clear':{track:STUDY[0].id,fromEnd:8.5,length:4.8,gain:.7},'course-pass':{track:STUDY[0].id,fromEnd:8.5,length:4.8,gain:.7},'course-fail':{track:BATTLE[2].id,start:1,length:2.8,gain:.43},'battle-win':{track:BATTLE[0].id,fromEnd:8,length:4.5,gain:.72},'battle-loss':{track:BATTLE[1].id,start:1,length:2.8,gain:.43},'battle-draw':{track:STUDY[0].id,fromEnd:6,length:2.8,gain:.5} };
 function cancelCue(){if(cueRequest){clearTimeout(cueRequest.timeout);cueRequest.cancelled=true;cueRequest=null;}if(cue){const c=cue;cue=null;clearTimeout(c.timer);c.audio.pause();c.audio.removeAttribute('src');c.audio.load();try{c.node.disconnect();c.gain.disconnect();}catch(_){} }cueStatus='idle';}
 async function resultSound(detail){const spec=CUES[detail?.kind],token=String(detail?.token||'');if(!spec||!token||playedCues.has(token))return;playedCues.add(token);if(playedCues.size>200)playedCues.delete(playedCues.values().next().value);if(window.ARCO?.getState()?.sfx===false||!window.ARCO?.getState()?.volume||document.hidden)return;cancelCue();const req={cancelled:false,route:null,timeout:0,kind:detail.kind};cueRequest=req;cueStatus='loading';if(current)stop(current,true,.1);req.timeout=setTimeout(()=>{if(cueRequest===req){cancelCue();cueStatus='error';window.ARCO?.notify(lang().cueError);queue();}},7000);
  try{await context();if(req.cancelled)return;const track=TRACKS.find(t=>t.id===spec.track),a=new Audio();a.crossOrigin='anonymous';a.preload='auto';a.setAttribute('playsinline','');const gain=ctx.createGain(),node=ctx.createMediaElementSource(a);gain.gain.value=0;node.connect(gain);gain.connect(ctx.destination);const c={audio:a,node,gain,timer:0,token,kind:detail.kind};cue=c;a.src=track.file;
   const begin=()=>{if(req.cancelled||cue!==c)return;let off=spec.start??Math.max(0,(Number.isFinite(a.duration)?a.duration:track.duration)-spec.fromEnd);try{a.currentTime=off;}catch(_){}const finish=()=>{if(cue!==c)return;cancelCue();cueStatus='played';queue();};a.play().then(()=>{if(req.cancelled||cue!==c){a.pause();return;}clearTimeout(req.timeout);cueRequest=null;cueStatus='playing';const target=(window.ARCO.getState().volume||0)*spec.gain;ramp(gain,target,.12);c.timer=setTimeout(()=>{if(cue===c){ramp(gain,0,.5);c.timer=setTimeout(finish,550);}},Math.max(500,spec.length*1000-500));}).catch(()=>{finish();cueStatus='blocked';});};
   a.addEventListener('loadedmetadata',begin,{once:true});a.addEventListener('ended',()=>{if(cue===c){cancelCue();cueStatus='played';queue();}});a.addEventListener('error',()=>{if(cue!==c)return;if(!c.fallback&&track.fallback){c.fallback=true;a.src=track.fallback;a.addEventListener('loadedmetadata',begin,{once:true});a.load();}else{cancelCue();cueStatus='error';window.ARCO?.notify(lang().cueError);queue();}});a.load();
  }catch(err){if(!req.cancelled){cancelCue();cueStatus='error';queue();}}
 }
 function reset(){epoch++;if(current)stop(current,false,0);for(const v of [...voices.values()])release(v);cancelCue();offsets.clear();failed.clear();prefs=defaults();unlocked=false;demo=false;keyUntil=0;errorTrack=null;playedCues.clear();clearTimeout(keyTimer);clearTimeout(demoTimer);uiStamp='';queue();}
 document.addEventListener('arco:result',e=>resultSound(e.detail));
 document.addEventListener('arco:audio-start',()=>{demo=true;clearTimeout(demoTimer);queue();});
 document.addEventListener('arco:audio-stop',()=>{clearTimeout(demoTimer);demoTimer=setTimeout(()=>{demo=false;queue();},500);});
 document.addEventListener('arco:audio-key',()=>{keyUntil=performance.now()+1400;clearTimeout(keyTimer);keyTimer=setTimeout(queue,1450);queue();});
 document.addEventListener('arco:localized',()=>{uiStamp='';updateUI();});
 document.addEventListener('change',e=>{if(e.target.id==='music-enabled')enable('study',e.target.checked);if(e.target.id==='music-battle-enabled')enable('battle',e.target.checked);if(e.target.id==='music-track')changeTrack('study',e.target.value);if(e.target.id==='music-battle-track')changeTrack('battle',e.target.value);if(e.target.id==='setting-sfx'&&!e.target.checked){cancelCue();queue();}});
 document.addEventListener('input',e=>{if(e.target.id==='music-volume')setVolume('study',e.target.value);if(e.target.id==='music-battle-volume')setVolume('battle',e.target.value);});
 document.addEventListener('click',e=>{if(e.target.closest('[data-battle-music]')){enable('battle',!prefs.battleEnabled);return;}if(e.target.closest('#music-retry')){for(const v of [...voices.values()])if(!v.playing)release(v);failed.clear();errorTrack=null;gesture();queue();return;}if(e.isTrusted&&!e.target.closest('#arco-music-settings'))gesture();});
 document.addEventListener('keydown',e=>{if(e.isTrusted&&!e.repeat&&['Enter',' '].includes(e.key))gesture();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(current)stop(current,true,0);cancelCue();}queue();});
 window.addEventListener('pagehide',()=>{hidden=true;epoch++;if(current)stop(current,true,0);cancelCue();});window.addEventListener('pageshow',()=>{hidden=false;queue();});
 window.ArcoStorage.addEventListener('storage',e=>{if(e.key!==KEY)return;try{prefs=valid(JSON.parse(e.newValue));}catch(_){prefs=defaults();}failed.clear();errorTrack=null;queue();});
 window.addEventListener('hashchange',()=>{if((cue||cueRequest)&&!['#result','#duel'].includes(location.hash)){cancelCue();queue();}});
 const main=document.getElementById('main');if(main)new MutationObserver(()=>{const r=(main.dataset.screen||'')+':'+(room()?.status||'')+':'+(room()?.round?.qid||'')+':'+(window.ARCO?.getQuiz?.()?.index??'');if(lastRoute!==r){lastRoute=r;if((cue||cueRequest)&&!(main.dataset.screen==='result'||(main.dataset.screen==='duel'&&room()?.status==='result'))){cancelCue();}queue();}else updateBattle();}).observe(main,{childList:true,attributes:true,attributeFilter:['data-screen']});
 const settings=document.getElementById('settings');if(settings)new MutationObserver(()=>{uiStamp='';updateUI();}).observe(settings,{childList:true});
 queue();return {stopMilestone(){if(cue?.kind==='chapter-clear'||cueRequest?.kind==='chapter-clear'){cancelCue();queue();}},settingsMarkup,battleControlMarkup,reset,tracks:TRACKS.map(t=>({...t})),snapshot:()=>({preferences:{...prefs},status,channel,reason:reason(),unlocked,contextState:ctx?.state||'uncreated',activeSources:[...voices.values()].filter(v=>v.playing&&!v.audio.paused).length,track:current?.track.id||null,position:current?.audio.currentTime||0,resultSound:cueStatus,resultEvents:playedCues.size})};
})();

;
/* Original script block 20 arco-engagement-js. */
'use strict';
/** Production: ten-level milestones; daily app at 5 min and share at 10 min.
 * Dates follow the device's local calendar. Only reminder bookkeeping changes.
 */
window.ArcoEngagement=(()=>{
 const A=window.ARCO,STORE=window.ArcoStorage,KEY='arco.engagement.v1';
 const DAILY='arco.engagement.daily.v1',LOCK=DAILY+'.lock';
 const INSTALL_AT=5*60*1000,SHARE_AT=10*60*1000,LIMIT=Math.max(INSTALL_AT,SHARE_AT),ID='eg-feature-dialog';
 const COOLDOWN=60000;
 const TEXT={
  "zh-TW": {
    "range": "\u7b2c {from}\u2013{to} \u7d1a",
    "challenge": "\u6311\u6230\u901910\u7d1a",
    "continue": "\u7e7c\u7e8c\u5b78\u7fd2",
    "close": "\u95dc\u9589",
    "shareTitle": "\u97f3\u6a02\uff0c\u4e00\u8d77\u5b78\u66f4\u6709\u8da3\u3002",
    "share": "\u5206\u4eab\u7d66\u670b\u53cb",
    "copy": "\u8907\u88fd\u5206\u4eab\u6587\u5b57",
    "later": "\u5148\u7e7c\u7e8c\u5b78\u7fd2",
    "shareText": "\ud83d\udce2\u63a8\u85a6\u4f60\u4e00\u500b\u6a02\u7406\u6559\u5b78\u7db2\u7ad9\uff1aARCO\n\n100 \u7d1a\u5faa\u5e8f\u6f38\u9032\u7684\u8ab2\u7a0b\uff0c\u642d\u914d\u5716\u89e3\u8207\u95d6\u95dc\u7df4\u7fd2\uff0c\u5e36\u4f60\u4e00\u6b65\u6b65\u4eab\u53d7\u6a02\u7406\u7684\u4e16\u754c\u3002\n\u96f6\u57fa\u790e\u4e5f\u80fd\u958b\u59cb\uff0c\u4e00\u8d77\u4f86\u8a66\u8a66\ud83c\udfb5\ud83c\udfb6",
    "url": "ARCO \u6b63\u5f0f\u7db2\u5740",
    "invalidUrl": "\u8acb\u8f38\u5165\u6709\u6548\u7684 http \u6216 https \u7db2\u5740\u3002",
    "copied": "\u5df2\u8907\u88fd\u5206\u4eab\u6587\u8207\u7db2\u5740\u3002",
    "shared": "\u5df2\u4ea4\u7d66\u7cfb\u7d71\u5206\u4eab\u3002",
    "cancelled": "\u5df2\u53d6\u6d88\u5206\u4eab\u3002",
    "manual": "\u8acb\u624b\u52d5\u8907\u88fd\u4e0b\u65b9\u5df2\u9078\u53d6\u7684\u5206\u4eab\u6587\u5b57\u3002",
    "busy": "\u8acb\u5148\u5b8c\u6210\u6216\u96e2\u958b\u76ee\u524d\u7684\u6e2c\u9a57\u3001\u5c0d\u6230\u6216\u8996\u7a97\u3002",
    "aiReady": "AI \u984c\u5eab\u5df2\u8a2d\u70ba\u7b2c {from}\u2013{to} \u7d1a\uff0c\u9078\u4e00\u4f4d\u5c0d\u624b\u5373\u53ef\u3002",
    "sharePreview": "\u9810\u89bd\u5206\u4eab\u6587\u5b57",
    "shareLinkLabel": "ARCO\uff5c\u6a02\u7406\u5b78\u7fd2\u5e73\u53f0",
    "copiedRich": "\u5df2\u8907\u88fd\u5206\u4eab\u6587\u8207\u6587\u5b57\u8d85\u9023\u7d50\u3002",
    "plainOnly": "\u5df2\u8907\u88fd\u6587\u6848\u8207\u7db2\u5740\uff1b\u6b64\u700f\u89bd\u5668\u672a\u4fdd\u7559\u6587\u5b57\u8d85\u9023\u7d50\u683c\u5f0f\u3002",
    "manualRich": "\u8acb\u8907\u88fd\u4e0b\u65b9\u5167\u5bb9\uff0c\u4e26\u4f7f\u7528\u4fdd\u7559\u683c\u5f0f\u7684\u8cbc\u4e0a\u3002",
    "checkTitle": "\u5206\u4eab\u6aa2\u67e5",
    "checkLoading": "\u6b63\u5728\u8b80\u53d6\u65e2\u6709 Logo\u2026",
    "checkOk": "\u65e2\u6709 Logo \u5df2\u6210\u529f\u8b80\u53d6",
    "checkFail": "Logo \u7121\u6cd5\u8b80\u53d6\uff1b\u8acb\u6aa2\u67e5\u4e0b\u65b9\u8def\u5f91\u8207\u4e0a\u50b3\u72c0\u614b",
    "checkHint": "直接從網址列複製 ARCO 網址貼到 Teams。這裡只檢查圖片檔案，不代表 Teams 預覽已成功。",
    "checkScope": "\u6b64\u8655\u6aa2\u67e5\u700f\u89bd\u5668\u80fd\u5426\u8b80\u53d6\u5716\u7247\uff1b\u4e0d\u4ee3\u8868 Teams\uff0fLINE \u7684\u9810\u89bd\u5df2\u66f4\u65b0\u3002"
  },
  "en": {
    "range": "Levels {from}\u2013{to}",
    "challenge": "Challenge these 10 levels",
    "continue": "Keep learning",
    "close": "Close",
    "shareTitle": "Music is better together.",
    "share": "Share with a friend",
    "copy": "Copy share message",
    "later": "Keep learning for now",
    "shareText": "\ud83d\udce2Here is a music theory learning website to try: ARCO\n\n100 step-by-step levels with diagrams and quiz challenges help you explore the world of music theory at your own pace.\nNo experience needed. Come give it a try\ud83c\udfb5\ud83c\udfb6",
    "url": "Public ARCO website",
    "invalidUrl": "Enter a valid http or https website URL.",
    "copied": "Share message and URL copied.",
    "shared": "Handed over to system sharing.",
    "cancelled": "Sharing cancelled.",
    "manual": "Copy the selected share message below.",
    "busy": "Finish or leave the current quiz, duel or dialog first.",
    "aiReady": "AI questions are set to levels {from}\u2013{to}. Choose an opponent.",
    "sharePreview": "Preview share message",
    "shareLinkLabel": "ARCO | Music Theory Learning Platform",
    "copiedRich": "Share message and text hyperlink copied.",
    "plainOnly": "Message and URL copied; this browser did not retain the named-link format.",
    "manualRich": "Copy the content below and paste with formatting.",
    "checkTitle": "Share check",
    "checkLoading": "Loading the existing logo...",
    "checkOk": "Existing logo loaded",
    "checkFail": "Logo could not load. Check the path below and your deployment.",
    "checkHint": "Copy the ARCO address from the address bar and paste it into Teams. This check verifies the image file only, not the Teams preview.",
    "checkScope": "This checks image loading in this browser, not whether Teams or LINE has refreshed its preview."
  },
  "de": {
    "range": "Stufen {from}\u2013{to}",
    "challenge": "Diese 10 Stufen spielen",
    "continue": "Weiterlernen",
    "close": "Schlie\u00dfen",
    "shareTitle": "Musik macht gemeinsam mehr Freude.",
    "share": "Mit Freunden teilen",
    "copy": "Nachricht kopieren",
    "later": "Erst einmal weiterlernen",
    "shareText": "\ud83d\udce2Entdecke ARCO, eine Website zum Lernen von Musiktheorie\n\n100 aufeinander aufbauende Stufen mit Schaubildern und Quizaufgaben begleiten dich Schritt f\u00fcr Schritt durch die Welt der Musiktheorie.\nAuch ohne Vorkenntnisse kannst du loslegen. Probier es aus\ud83c\udfb5\ud83c\udfb6",
    "url": "\u00d6ffentliche ARCO-Website",
    "invalidUrl": "Eine g\u00fcltige http- oder https-URL eingeben.",
    "copied": "Nachricht und URL kopiert.",
    "shared": "An die Teilen-Funktion des Systems \u00fcbergeben.",
    "cancelled": "Teilen abgebrochen.",
    "manual": "Kopiere die unten markierte Nachricht.",
    "busy": "Zuerst das aktuelle Quiz, Duell oder Dialogfenster beenden.",
    "aiReady": "Die KI-Fragen sind auf Stufen {from}\u2013{to} begrenzt. W\u00e4hle einen Gegner.",
    "sharePreview": "Nachricht vor dem Teilen ansehen",
    "shareLinkLabel": "ARCO | Lernplattform f\u00fcr Musiktheorie",
    "copiedRich": "Nachricht und Textlink kopiert.",
    "plainOnly": "Nachricht und URL kopiert; das Textlink-Format wurde nicht beibehalten.",
    "manualRich": "Den folgenden Inhalt kopieren und mit Formatierung einfuegen.",
    "checkTitle": "Teilen pruefen",
    "checkLoading": "Vorhandenes Logo wird geladen...",
    "checkOk": "Vorhandenes Logo geladen",
    "checkFail": "Logo konnte nicht geladen werden. Pfad und Bereitstellung pruefen.",
    "checkHint": "Die ARCO-Adresse aus der Adressleiste kopieren und in Teams einfuegen. Hier wird nur die Bilddatei geprueft, nicht die Teams-Vorschau.",
    "checkScope": "Dies prueft das Bild in diesem Browser, nicht die aktualisierte Vorschau in Teams oder LINE."
  }
};
 const CHECK_SHARE=new URLSearchParams(location.search).get('sharecheck')==='1';
 const locale=()=>window.ArcoI18n?.locale||'zh-TW';
 const tr=(key,vars={})=>{let s=(TEXT[locale()]||TEXT['zh-TW'])[key]||key;for(const [k,v] of Object.entries(vars))s=s.replaceAll('{'+k+'}',String(v));return s;};
 const esc=A.escape,icon=A.icon,range=end=>({from:end-9,to:end});
 const validEnd=n=>Number.isInteger(n)&&n>=10&&n<=100&&n%10===0;
 const complete=end=>validEnd(end)&&Array.from({length:10},(_,i)=>end-9+i).every(n=>(A.getState().best[n]||0)>=8);
 const allCompleted=()=>Array.from({length:10},(_,i)=>(i+1)*10).filter(complete);
 let record=null;try{record=JSON.parse(STORE.getItem(KEY));}catch(_){}
 let state={version:1,seen:Array.isArray(record?.seen)?record.seen.filter(validEnd):allCompleted(),pending:Array.isArray(record?.pending)?record.pending.filter(p=>validEnd(p.end)&&typeof p.token==='string'&&complete(p.end)).slice(0,10):[],shareUrl:typeof record?.shareUrl==='string'?record.shareUrl:''};
 // Keep daily reminders separate from curriculum progress and milestone history.
 // The old per-tab timer has no calendar date, so it is deliberately not imported.
 const localDay=(time=Date.now())=>{const d=new Date(time);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
 const dayStart=time=>{const d=new Date(time);return new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();};
 const freshDaily=time=>({version:1,date:localDay(time),elapsed:0,shareShown:false,installShown:false,installSkipped:false,countedUntil:0,notBefore:0,activeOwner:'',activeUntil:0});
 const OWNER=typeof crypto.randomUUID==='function'?crypto.randomUUID():Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
 let dailyCache=freshDaily(Date.now()),lastStored='',generation=0,storageFailed=false;
 let lastLocale=locale();
 let last=performance.now(),lastWall=Date.now(),wasVisible=!document.hidden,disposed=false,cooldown=0,modal=null,returnFocus=null,shareBusy=false,justOpenedAt=0;
 function save(){try{STORE.setItem(KEY,JSON.stringify(state));}catch(_){} }
 function readDaily(now=Date.now()){
  let value=null;
  try{const raw=STORE.getItem(DAILY);lastStored=raw||'';value=storageFailed?dailyCache:(raw?JSON.parse(raw):null);}catch(_){value=dailyCache;}
  const result=freshDaily(now);
  if(value?.version===1&&value.date===result.date){
   result.elapsed=Number.isFinite(value.elapsed)?Math.max(0,Math.min(LIMIT,value.elapsed)):0;
   result.shareShown=value.shareShown===true;
   result.installShown=value.installShown===true;
   result.installSkipped=value.installSkipped===true;
   result.countedUntil=Number.isFinite(value.countedUntil)?Math.max(0,Math.min(now,value.countedUntil)):0;
   // Discard corrupt/far-future locks; changing the device clock cannot stall reminders.
   result.notBefore=Number.isFinite(value.notBefore)&&value.notBefore<=now+COOLDOWN?Math.max(0,value.notBefore):0;
   if(typeof value.activeOwner==='string'&&value.activeUntil>now&&value.activeUntil<=now+10000){
    result.activeOwner=value.activeOwner.slice(0,100);result.activeUntil=value.activeUntil;
   }
  }
  dailyCache=result;return result;
 }
 function writeDaily(value){
  dailyCache=value;const raw=JSON.stringify(value);
  if(raw===lastStored)return;
  try{STORE.setItem(DAILY,raw);lastStored=raw;storageFailed=false;}catch(_){storageFailed=true;/* Keep this visit functional when storage is blocked. */}
 }
 // Serialize read/modify/write across tabs. All callbacks are synchronous and short.
 // Older browsers use a brief verified storage lease instead of holding a UI lock.
 function withDailyLock(job){
  const epoch=generation;
  const run=()=>{if(epoch===generation)job();};
  const fallback=()=>{
   const now=Date.now();let persistent=true;
   try{
    const held=JSON.parse(STORE.getItem(LOCK));
    if(held?.owner!==OWNER&&held?.until>now&&held.until<=now+3000)return;
    STORE.setItem(LOCK,JSON.stringify({owner:OWNER,until:now+2500}));
   }catch(_){persistent=false;}
   if(!persistent){run();return;}
   setTimeout(()=>{
    let owns=false;
    try{owns=JSON.parse(STORE.getItem(LOCK))?.owner===OWNER;}catch(_){}
    if(!owns)return;
    try{run();}finally{try{if(JSON.parse(STORE.getItem(LOCK))?.owner===OWNER)STORE.removeItem(LOCK);}catch(_){}}
   },35);
  };
  if(navigator.locks?.request&&window.isSecureContext){
   let entered=false;
   navigator.locks.request(LOCK,()=>{entered=true;run();}).catch(()=>{if(!entered)fallback();});
  }else fallback();
 }
 function updateDaily(interval=null,runPump=false){
  withDailyLock(()=>{
   const now=Date.now(),daily=readDaily(now);
   const elsewhere=daily.activeOwner&&daily.activeOwner!==OWNER&&daily.activeUntil>now;
   if(interval?.allowed&&!elsewhere&&localDay(interval.end)===daily.date&&daily.elapsed<LIMIT){
    const end=Math.min(now,interval.end),start=Math.max(dayStart(now),interval.start,daily.countedUntil);
    // Union of foreground intervals: two visible tabs never count the same second twice.
    daily.elapsed=Math.min(LIMIT,daily.elapsed+Math.max(0,end-start));
    daily.countedUntil=Math.max(daily.countedUntil,end);
   }
   if(reminderOpen()&&!document.hidden&&!disposed){
    daily.activeOwner=OWNER;daily.activeUntil=now+8000;
   }else if(daily.activeOwner===OWNER){
    daily.activeOwner='';daily.activeUntil=0;
    daily.notBefore=Math.max(daily.notBefore,now+COOLDOWN);
   }
   if(runPump&&!disposed&&!elsewhere)pumpDaily(daily,now);
   writeDaily(daily);
  });
 }
 function saveSession(){updateDaily();}
 function validUrl(text){
  try{
   const u=new URL(text);
   if(!['http:','https:'].includes(u.protocol)||u.username||u.password||!u.hostname||/^(localhost|127\.|\[?::1\]?)/i.test(u.hostname))return '';
   // Share public documents, not placement state, room IDs or diagnostic flags.
   u.hash='';u.search='';
   if(u.origin==='https://chien930207-cyber.github.io'&&u.pathname==='/ARCO/index.html')u.pathname='/ARCO/';
   return u.href;
  }catch(_){return '';}
 }
 function defaultUrl(){if(!/^https?:$/.test(location.protocol))return '';return validUrl(new URL('./',location.href).href);}
 function publicUrl(){return validUrl(document.querySelector('link[rel=canonical]')?.href)||defaultUrl()||validUrl(state.shareUrl);}
 function busy(){const q=A.getQuiz(),r=window.ArcoDuel?.getRoom();return window.ArcoInstall?.snapshot().prompting||document.hidden||window.ArcoSplash?.active||!!document.querySelector('dialog[open]')||!!window.ArcoPlacement?.active()||!!(q&&!q.finished)||!!(r&&!['result','error'].includes(r.status))||document.body.dataset.sound==='playing';}
 function chapterName(end){const name=A.D.chapters[Math.floor((end-1)/10)]?.title||'';return window.ArcoI18n?.t(name)||name;}
 function staff(){return '<svg class="eg-staff" viewBox="0 0 520 140" aria-hidden="true">'+[0,12,24,36,48].map(n=>`<path d="M-10 ${58+n} C125 ${10+n},180 ${111+n},290 ${62+n} S445 ${25+n},540 ${67+n}"/>`).join('')+'</svg>';}
 function medal(type){return window.ArcoDialogs.mark(type==='milestone'?'trophy':'users');}
 function closeButton(){return `<button class="icon-button eg-close" data-eg="close" aria-label="${esc(tr('close'))}">${icon('close')}</button>`;}
 function renderModal(){
  const d=document.getElementById(ID);if(!modal||!d)return;
  const U=window.ArcoDialogs;
  d.className='eg-dialog '+(modal.kind==='share'?'eg-share':'eg-milestone');
  d.setAttribute('aria-labelledby','eg-title');d.setAttribute('aria-describedby',modal.kind==='milestone'?'eg-range':'eg-team-thanks eg-support');
  if(modal.kind==='milestone'){
   const r=range(modal.end);
   d.innerHTML=closeButton()+medal('milestone')+`<div class="eg-content"><h2 id="eg-title">${esc(U.t('congrats'))}</h2><p id="eg-range" class="eg-range">${esc(tr('range',r))}</p><div class="eg-actions"><button class="btn eg-primary" data-eg="challenge">${esc(tr('challenge'))}</button><button class="btn secondary" data-eg="close" autofocus>${esc(tr('continue'))}</button></div><p class="eg-status" id="eg-status" role="status"></p></div>`;
  }else{
   const url=publicUrl();
   d.innerHTML=closeButton()+medal('share')+`<div class="eg-content"><h2 id="eg-title" class="eg-initial-focus" tabindex="-1" autofocus>${U.lines(tr('shareTitle'))}</h2><p id="eg-team-thanks" class="eg-team-thanks">${U.lines(U.t('copyTitle'))}</p><p id="eg-support" class="eg-support">${U.lines(U.t('copyLine1')+'\n'+U.t('copyLine2'))}</p>
   <div class="eg-url" id="eg-url-box" ${url?'hidden':''}><label for="eg-share-url">${esc(tr('url'))}</label><input type="url" id="eg-share-url" placeholder="https://..." value="${esc(url)}" autocomplete="url" spellcheck="false"></div>
   <div class="eg-actions"><button class="btn eg-primary" data-eg="share">${esc(tr('share'))}</button></div><div class="eg-share-secondary"><button class="text-button" data-eg="copy">${esc(tr('copy'))}</button><button class="text-button" data-eg="close">${esc(U.t('continue'))}</button></div>
   <div class="eg-manual-copy" id="eg-share-preview" hidden><label class="sr-only" for="eg-share-message">${esc(tr('sharePreview'))}</label><textarea id="eg-share-message" rows="7" readonly spellcheck="false">${esc(shareMessage(url))}</textarea></div><p class="eg-status" id="eg-status" role="status"></p>${CHECK_SHARE?checkMarkup(url):''}</div>`;
    if(CHECK_SHARE)queueMicrotask(checkLogo);
  }
 }
 function checkMarkup(url){
  const image=document.querySelector('meta[property="og:image"]')?.content||'';
  return `<details class="eg-share-check" open><summary>${esc(tr('checkTitle'))}</summary><div class="eg-logo-check"><img id="eg-check-logo" src="${esc(image)}" width="64" height="64" alt="ARCO Logo"><p id="eg-check-result" role="status">${esc(tr('checkLoading'))}</p></div><code>${esc(image)}</code><p class="eg-check-hint">${esc(tr('checkHint'))}</p><div class="eg-rich-copy">${shareHtml(url)}</div><p class="eg-check-scope">${esc(tr('checkScope'))}</p><small>root-preview-r4-20261020</small></details>`;
 }
 function checkLogo(){
  const img=document.getElementById('eg-check-logo'),result=document.getElementById('eg-check-result');if(!img||!result)return;
  const update=ok=>{if(!result.isConnected)return;result.textContent=tr(ok?'checkOk':'checkFail')+(ok?' ('+img.naturalWidth+' x '+img.naturalHeight+')':'');img.hidden=!ok;};
  img.addEventListener('load',()=>update(true),{once:true});img.addEventListener('error',()=>update(false),{once:true});
  if(img.complete)update(img.naturalWidth>0);
  setTimeout(()=>{if(img.isConnected&&!img.complete)update(false);},12000);
 }
 function sound(){if(modal?.kind!=='milestone')return;document.dispatchEvent(new CustomEvent('arco:result',{detail:{kind:'chapter-clear',token:'milestone-'+Date.now()+'-'+Math.random().toString(16).slice(2)}}));}
 function open(data){if(busy())return false;modal={...data,route:location.hash};returnFocus=document.activeElement;shareBusy=false;renderModal();const d=document.getElementById(ID);d.showModal();d.querySelector('[autofocus]')?.focus({preventScroll:true});justOpenedAt=performance.now();if(data.kind==='milestone')sound();return true;}
 function close(){if(!modal)return;const was=modal;modal=null;shareBusy=false;document.getElementById(ID)?.close();if(was.kind==='milestone')window.ArcoMusic?.stopMilestone?.();cooldown=performance.now()+COOLDOWN;last=performance.now();saveSession();if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});}
 function reminderOpen(){return window.ArcoInstall?.snapshot().prompting||modal?.kind==='share'||!!document.getElementById('arco-install-dialog')?.open;}
 function pump(){updateDaily(null,true);}
 function pumpDaily(daily,now){
  if(disposed||busy())return;
  const pending=state.pending.find(p=>!state.seen.includes(p.end)&&complete(p.end));
  if(pending){
   if(open({kind:'milestone',end:pending.end})){
    state.seen.push(pending.end);state.pending=state.pending.filter(p=>p.end!==pending.end);save();
   }
   return;
  }
  if(performance.now()<cooldown||now<daily.notBefore)return;
  // Installation is the first daily invitation. Sharing is independent of whether
  // installation was accepted, dismissed or skipped on an already-installed app.
  const kind=!daily.installShown&&!daily.installSkipped&&daily.elapsed>=INSTALL_AT?'install':
   !daily.shareShown&&daily.elapsed>=SHARE_AT?'share':'';
  if(!kind)return;
  if(kind==='install'){
   const install=window.ArcoInstall;if(!install)return;
   if(!install.available()){daily.installSkipped=true;return;}
  }
  // Reserve before opening so another tab/reload cannot repeat today's invitation.
  const field=kind==='share'?'shareShown':'installShown';
  daily[field]=true;daily.notBefore=now+COOLDOWN;
  daily.activeOwner=OWNER;daily.activeUntil=now+8000;writeDaily(daily);
  let shown=false;
  try{shown=kind==='share'?open({kind:'share'}):window.ArcoInstall.open({automatic:true})===true;}
  catch(_){if(kind==='share'&&!document.getElementById(ID)?.open)modal=null;}
  if(!shown){daily[field]=false;daily.activeOwner='';daily.activeUntil=0;daily.notBefore=0;}
 }
 function onCourseResult({level,score,token}){const end=Math.ceil(level/10)*10;if(score<8||!validEnd(end)||!complete(end)||state.seen.includes(end)||state.pending.some(p=>p.end===end))return false;state.pending.push({end,token:String(token)});save();setTimeout(pump,120);return true;}
 function tick(runPump=true){
  const clock=performance.now(),wall=Date.now();
  const delta=Math.max(0,Math.min(5000,clock-last,wall-lastWall));
  const interval={start:wall-delta,end:wall,allowed:wasVisible&&!disposed&&!reminderOpen()&&!window.ArcoSplash?.active};
  last=clock;lastWall=wall;wasVisible=!document.hidden;
  updateDaily(interval,runPump);
 }
 function notifyBusy(){A.notify(tr('busy'));}
 function status(text){const e=document.getElementById('eg-status');if(e)e.textContent=text;}
 function getShareUrl(){const input=document.getElementById('eg-share-url'),box=document.getElementById('eg-url-box');const raw=box&&!box.hidden?input.value:publicUrl(),u=validUrl(raw);if(!u){box.hidden=false;input?.focus();status(tr('invalidUrl'));return '';}state.shareUrl=u;save();syncSharePreview(u);return u;}
 // Native sharing has no HTML/hyperlink-label field. Keep its real URL intact.
 function sharePayload(url){return {title:tr('shareLinkLabel'),text:tr('shareText')+'\n\n'+tr('shareLinkLabel'),url};}
 function shareMessage(url){const data=sharePayload(url);return data.text+(data.url?'\n'+data.url:'');}
 // One clipboard item, two representations: a named link in rich-text editors,
 // and a usable URL in apps that only accept plain text. Never copy raw HTML as text.
 function shareHtml(url){
  const safe=validUrl(url);if(!safe)return '';
  return '<div>'+esc(tr('shareText')).replace(/\n/g,'<br>')+'<br><br><a href="'+esc(safe)+'" style="text-decoration:underline">'+esc(tr('shareLinkLabel'))+'</a></div>';
 }
 function syncSharePreview(url){const input=document.getElementById('eg-share-message');if(input)input.value=shareMessage(url);const box=document.getElementById('eg-share-rich-copy');if(box)box.innerHTML=shareHtml(url);}
 // Scoped compatibility fallback, never a permanent global copy handler.
 function legacyRichCopy(html,plain,host){
  if(typeof document.execCommand!=='function')return false;
  const prior=document.activeElement,sel=window.getSelection(),ranges=[];
  if(sel)for(let i=0;i<sel.rangeCount;i++)ranges.push(sel.getRangeAt(i).cloneRange());
  const box=document.createElement('div');box.contentEditable='true';box.tabIndex=-1;
  box.setAttribute('aria-hidden','true');
  box.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';
  box.innerHTML=html;let richWritten=false,ok=false;
  const handle=e=>{if(!e.clipboardData)return;try{e.clipboardData.setData('text/html',html);e.clipboardData.setData('text/plain',plain);e.preventDefault();richWritten=true;}catch(_){}};
  try{
   host.append(box);box.focus({preventScroll:true});const range=document.createRange();range.selectNodeContents(box);
   sel?.removeAllRanges();sel?.addRange(range);box.addEventListener('copy',handle);
   ok=document.execCommand('copy')===true&&richWritten;
  }catch(_){}finally{
   box.removeEventListener('copy',handle);box.remove();
   try{sel?.removeAllRanges();for(const range of ranges)if(range.commonAncestorContainer.isConnected)sel?.addRange(range);}catch(_){}
   if(prior?.isConnected)prior.focus({preventScroll:true});
  }
  return ok;
 }
 async function writeShareClipboard(html,plain,host,current){
  if(window.isSecureContext&&navigator.clipboard?.write&&typeof window.ClipboardItem==='function'){
   try{
    const Item=window.ClipboardItem;
    if(typeof Item.supports!=='function'||Item.supports('text/html')){
     // Start in the trusted click; never await network/image/permissions first.
     await navigator.clipboard.write([new Item({
      'text/html':new Blob([html],{type:'text/html'}),
      'text/plain':new Blob([plain],{type:'text/plain'})
     })]);return 'rich';
    }
   }catch(_){}
  }
  if(!current())return 'cancelled';
  if(legacyRichCopy(html,plain,host))return 'rich';
  if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(plain);return 'plain';}catch(_){}}
  return 'manual';
 }
 function showRichCopy(html,select){
  const preview=document.getElementById('eg-share-preview');if(!preview)return;
  preview.hidden=false;let box=document.getElementById('eg-share-rich-copy');
  if(!box){box=document.createElement('div');box.id='eg-share-rich-copy';box.tabIndex=0;box.className='eg-rich-copy';preview.prepend(box);}
  box.setAttribute('aria-label',tr('sharePreview'));box.innerHTML=html;
  const input=document.getElementById('eg-share-message');if(input)input.hidden=true;
  if(select){box.focus({preventScroll:true});const range=document.createRange();range.selectNodeContents(box);const sel=window.getSelection();sel?.removeAllRanges();sel?.addRange(range);}
 }
 let copyBusy=false;
 async function copyShare(url,message=shareMessage(url)){
  const owner=modal;if(!validUrl(url)||owner?.kind!=='share'||copyBusy)return;
  const html=shareHtml(url),button=document.querySelector('[data-eg="copy"]'),current=()=>modal===owner;
  copyBusy=true;if(button)button.disabled=true;
  try{
   const outcome=await writeShareClipboard(html,message,document.getElementById(ID),current);
   if(!current())return;
   if(outcome==='rich'){status(tr('copiedRich'));return;}
   if(outcome==='plain'){showRichCopy(html,false);status(tr('plainOnly'));return;}
   if(outcome==='manual'){showRichCopy(html,true);status(tr('manualRich'));}
  }finally{copyBusy=false;if(button?.isConnected)button.disabled=false;}
 }
 async function share(){
  if(shareBusy||modal?.kind!=='share')return;
  const url=getShareUrl();if(!url)return;
  const owner=modal,data=sharePayload(url),message=shareMessage(url);
  shareBusy=true;const button=document.querySelector('[data-eg="share"]');if(button)button.disabled=true;
  try{
   if(navigator.share&&window.isSecureContext){await navigator.share(data);if(modal===owner)status(tr('shared'));}
   else await copyShare(url,message);
  }catch(err){
   if(modal!==owner)return;
   if(err?.name==='AbortError')status(tr('cancelled'));else await copyShare(url,message);
  }finally{shareBusy=false;if(button?.isConnected)button.disabled=false;}
 }
 function reset(){close();generation++;state={version:1,seen:[],pending:[],shareUrl:''};dailyCache=freshDaily(Date.now());lastStored='';try{STORE.removeItem(DAILY);STORE.removeItem(LOCK);}catch(_){}last=performance.now();lastWall=Date.now();wasVisible=!document.hidden;cooldown=0;save();saveSession();}
 const d=document.createElement('dialog');d.id=ID;d.dataset.noTranslate='';d.className='eg-dialog';document.body.append(d);
 // No persistent feature panel, app button, or NEW badge. Invitations are timed only.
 document.addEventListener('click',e=>{
  const el=e.target.closest('[data-eg]');if(!el)return;
  const action=el.dataset.eg;
  if(action==='close')close();
  else if(action==='challenge'&&modal?.kind==='milestone'){
   const end=modal.end;close();
   if(window.ArcoDuel.prepareAiRange(Array.from({length:10},(_,i)=>end-9+i))){
    A.notify(tr('aiReady',range(end)));
    setTimeout(()=>{
     const panel=document.querySelector('.ai-panel');if(!panel)return;
     const top=panel.getBoundingClientRect().top+scrollY-(document.querySelector('.header')?.getBoundingClientRect().height||90)-16;
     window.scrollTo({top,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
     const h=panel.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}
    },100);
   }else notifyBusy();
  }else if(action==='share')share();
  else if(action==='copy')copyShare(getShareUrl());
 });
 document.addEventListener('input',e=>{if(e.target.id==='eg-share-url')syncSharePreview(validUrl(e.target.value));});
 d.addEventListener('cancel',e=>{e.preventDefault();close();});d.addEventListener('close',()=>{if(modal&&!d.open)close();});d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();});
 document.addEventListener('visibilitychange',()=>{tick();if(document.hidden)window.ArcoMusic?.stopMilestone?.();saveSession();});
 document.addEventListener('arco:localized',()=>{if(locale()===lastLocale)return;lastLocale=locale();if(modal){renderModal();document.querySelector('#'+ID+' [autofocus]')?.focus({preventScroll:true});}});
 document.addEventListener('arco:feature-reset',reset);
 window.addEventListener('pagehide',()=>{tick(false);disposed=true;saveSession();});window.addEventListener('pageshow',()=>{disposed=false;last=performance.now();lastWall=Date.now();wasVisible=!document.hidden;saveSession();});
 window.addEventListener('hashchange',()=>{if(modal&&modal.route!==location.hash)close();setTimeout(pump,200);});
 STORE.addEventListener('storage',e=>{if(e.key===DAILY){readDaily();return;}if(e.key!==KEY||!e.newValue)return;try{const v=JSON.parse(e.newValue);if(Array.isArray(v.seen))state.seen=[...new Set([...state.seen,...v.seen.filter(validEnd)])];}catch(_){}});
 document.addEventListener('arco:install-closed',()=>{
  last=performance.now();lastWall=Date.now();cooldown=performance.now()+COOLDOWN;saveSession();
 });
 setInterval(tick,1000);save();saveSession();
 return {onCourseResult,openShare:()=>open({kind:'share'}),snapshot:()=>{
  const daily=readDaily(),next=!daily.installShown&&!daily.installSkipped?'install':!daily.shareShown?'share':null;
  return {seen:[...state.seen],pending:state.pending.map(x=>({...x})),dailyDate:daily.date,
   foregroundMs:daily.elapsed,shareShown:daily.shareShown,installShown:daily.installShown,installSkipped:daily.installSkipped,
   thresholdMs:next==='share'?SHARE_AT:next==='install'?INSTALL_AT:null,thresholdsMs:{share:SHARE_AT,install:INSTALL_AT},
   nextReminder:next,remindersShown:Number(daily.shareShown)+Number(daily.installShown),dailyKey:DAILY,
   modal:modal?{...modal}:null,shareUrl:publicUrl()};
 },reset};
})();


;
/* Original script block 21 arco-dialog-refresh. */
'use strict';
(()=>{let locale=window.ArcoI18n?.locale;document.addEventListener('arco:localized',()=>{const next=window.ArcoI18n?.locale;if(locale===next)return;locale=next;const d=document.getElementById('settings');if(d?.open){const open=[...d.querySelectorAll('details[open]')].map(x=>x.className);const focus=document.activeElement?.id;const top=d.scrollTop;d.dataset.compact==='settings'?window.ARCO.openSettings():window.ARCO.about();d.querySelectorAll('details').forEach(x=>x.open=open.includes(x.className));d.scrollTop=top;if(focus)document.getElementById(focus)?.focus({preventScroll:true});}const w=document.getElementById('welcome');if(w?.open&&(w.dataset.welcomeLayout==='original'||w.dataset.compact)){delete w.dataset.compact;w.dataset.welcomeLayout='original';w.innerHTML=window.ArcoDialogs.welcome();}});})();


;
/* Original script block 22 arco-install-js. */
'use strict';
window.ArcoInstall=(()=>{
 const TEXT={"title": ["\u65b0\u589e ARCO APP", "Add the ARCO app", "ARCO als App hinzuf\u00fcgen"], "label": ["\u65b0\u589e APP", "Add app", "App hinzuf\u00fcgen"], "hint": ["\u52a0\u5230\u4e3b\u756b\u9762\uff0c\u96a8\u6642\u7e7c\u7e8c\u5b78\u7fd2\u3002", "Keep ARCO on your home screen for your next practice.", "Mit ARCO auf dem Startbildschirm jederzeit weiterlernen."], "install": ["\u65b0\u589e APP", "Install app", "App installieren"], "done": ["\u77e5\u9053\u4e86", "Got it", "Verstanden"], "close": ["\u95dc\u9589", "Close", "Schlie\u00dfen"], "cancel": ["\u7a0d\u5f8c\u518d\u8aaa", "Not now", "Sp\u00e4ter"], "other": ["\u5176\u4ed6\u88dd\u7f6e", "Other devices", "Andere Ger\u00e4te"], "backup": ["\u9032\u5ea6\u63d0\u9192", "Your progress", "Dein Fortschritt"], "backupCopy": ["\u90e8\u5206\u88dd\u7f6e\u7684 APP \u8207\u700f\u89bd\u5668\u5b58\u6a94\u5206\u958b\u3002\u65b0\u589e\u524d\u53ef\u5148\u532f\u51fa\u9032\u5ea6\uff0c\u9700\u8981\u6642\u5728 APP \u5167\u532f\u5165\u3002", "Some devices keep app and browser data separate. Export progress before installing, then import it in the app if needed.", "Manche Ger\u00e4te speichern App- und Browserdaten getrennt. Exportiere vor der Installation deinen Fortschritt und importiere ihn bei Bedarf in der App."], "export": ["\u532f\u51fa\u9032\u5ea6", "Export progress", "Fortschritt exportieren"], "iosLabel": ["iPhone / iPad \u00b7 Safari", "iPhone / iPad \u00b7 Safari", "iPhone / iPad \u00b7 Safari"], "ios1": ["\u5728 Safari \u9ede\u300c\u5206\u4eab\u300d\uff1b\u82e5\u672a\u986f\u793a\uff0c\u5148\u958b\u555f\u9801\u9762\u9078\u55ae\u3002", "In Safari, tap Share (open the page menu first if needed).", "In Safari auf Teilen tippen, falls n\u00f6tig zuerst das Seitenmen\u00fc \u00f6ffnen."], "ios2": ["\u9078\u300c\u52a0\u5165\u4e3b\u756b\u9762\u300d\u3002", "Choose Add to Home Screen.", "Zum Home-Bildschirm w\u00e4hlen."], "ios3": ["\u82e5\u6709\u300c\u6253\u958b\u70ba\u7db2\u9801 App\u300d\uff0c\n\u958b\u555f\u5f8c\u518d\u9ede\u300c\u52a0\u5165\u300d\u3002", "Enable Open as Web App if offered, then tap Add.", "Falls vorhanden: Als Web-App \u00f6ffnen aktivieren, dann Hinzuf\u00fcgen."], "androidLabel": ["Android \u00b7 Chrome", "Android \u00b7 Chrome", "Android \u00b7 Chrome"], "android1": ["\u5728 Chrome \u958b\u555f\u6b64\u7db2\u7ad9\uff0c\n\u9ede\u53f3\u4e0a\u89d2 \u22ee\u3002", "Open this site in Chrome and tap \u22ee.", "Diese Website in Chrome \u00f6ffnen und auf \u22ee tippen."], "android2": ["\u9078\u64c7\u5b89\u88dd\u6216\u65b0\u589e\u81f3\u4e3b\u756b\u9762\uff08\u540d\u7a31\u4f9d\u700f\u89bd\u5668\u7248\u672c\u800c\u7570\uff09\u3002", "Choose the install or add-to-home-screen option (the name varies by browser version).", "Installation oder Zum Startbildschirm hinzuf\u00fcgen w\u00e4hlen (Bezeichnung je nach Browserversion)."], "android3": ["\u78ba\u8a8d\u65b0\u589e ARCO\u3002", "Confirm to add ARCO.", "Das Hinzuf\u00fcgen von ARCO best\u00e4tigen."], "desktopLabel": ["\u96fb\u8166 \u00b7 Chrome / Edge", "Computer \u00b7 Chrome / Edge", "Computer \u00b7 Chrome / Edge"], "desktop1": ["\u7528 Chrome \u6216 Edge \u958b\u555f\u6b64\u7db2\u7ad9\u3002", "Open this site in Chrome or Edge.", "Diese Website in Chrome oder Edge \u00f6ffnen."], "desktop2": ["\u9ede\u7db2\u5740\u5217\u7684\u5b89\u88dd\u5716\u793a\uff0c\n\u6216\u5f9e\u700f\u89bd\u5668\u9078\u55ae\u9078\u64c7\u5b89\u88dd APP\u3002", "Use the install icon in the address bar, or Install this site as an app in the browser menu.", "Das Installationssymbol in der Adressleiste oder Website als App installieren im Browsermen\u00fc w\u00e4hlen."], "desktop3": ["\u78ba\u8a8d\u5b89\u88dd\uff0c\u4e4b\u5f8c\u5f9e APP \u5716\u793a\u958b\u555f\u3002", "Confirm installation, then open ARCO from its app icon.", "Installation best\u00e4tigen. Danach ARCO \u00fcber das App-Symbol \u00f6ffnen."], "macLabel": ["Mac \u00b7 Safari", "Mac \u00b7 Safari", "Mac \u00b7 Safari"], "mac1": ["\u5728 Safari \u9078\u300c\u6a94\u6848\u300d\uff0c\u518d\u9078\u300c\u52a0\u5165 Dock \u4e2d\u300d\u3002", "In Safari choose File, then Add to Dock.", "In Safari Ablage und dann Zum Dock hinzuf\u00fcgen w\u00e4hlen."], "mac2": ["\u78ba\u8a8d\u540d\u7a31\u4e26\u9ede\u300c\u52a0\u5165\u300d\u3002", "Confirm the name and click Add.", "Den Namen best\u00e4tigen und auf Hinzuf\u00fcgen klicken."], "mac3": ["\u9700 macOS Sonoma 14 \u6216\u66f4\u65b0\u7248\u672c\u3002", "Requires macOS Sonoma 14 or later.", "Ben\u00f6tigt macOS Sonoma 14 oder neuer."], "native": ["\u78ba\u8a8d\u5f8c\uff0c\u5c31\u80fd\u5f9e APP \u5716\u793a\u76f4\u63a5\u958b\u555f\u3002", "Confirm in your browser to add ARCO to this device.", "Best\u00e4tige im Browser, um ARCO auf diesem Ger\u00e4t hinzuzuf\u00fcgen."], "local": ["\u672c\u6a5f HTML \u7121\u6cd5\u5b89\u88dd APP\uff0c\u8acb\u4f7f\u7528\u4e0a\u7dda\u7684 ARCO \u7db2\u5740\u3002", "A local HTML file cannot install the app. Use the live ARCO website.", "Eine lokale HTML-Datei kann die App nicht installieren. Nutze die veroeffentlichte ARCO-Website."], "insecure": ["\u8acb\u4f7f\u7528 HTTPS \u7db2\u5740\u65b0\u589e APP\u3002", "Open the HTTPS version of this site to install.", "Zum Installieren bitte die HTTPS-Version \u00f6ffnen."], "embedded": ["\u8acb\u5f9e\u9078\u55ae\u9078\u300c\u4ee5\u700f\u89bd\u5668\u958b\u555f\u300d\uff0c\u518d\u65b0\u589e APP\u3002", "Open this page in Safari or Chrome from the app menu, then add ARCO.", "Diese Seite \u00fcber das App-Men\u00fc in Safari oder Chrome \u00f6ffnen und ARCO hinzuf\u00fcgen."], "iosOther": ["\u8acb\u5148\u4ee5 Safari \u958b\u555f\u6b64\u7db2\u7ad9\u3002", "Open this website in Safari first.", "Diese Website zuerst in Safari \u00f6ffnen."], "copied": ["\u7db2\u5740\u5df2\u8907\u88fd\u3002", "Link copied.", "Link kopiert."], "copy": ["\u8907\u88fd\u7db2\u5740", "Copy link", "Link kopieren"], "manualCopy": ["\u8acb\u8907\u88fd\u4e0b\u65b9\u7db2\u5740\u3002", "Copy the link below.", "Bitte den folgenden Link kopieren."], "installed": ["ARCO \u5df2\u65b0\u589e\u3002", "ARCO has been added.", "ARCO wurde hinzugef\u00fcgt."], "working": ["\u8acb\u5b8c\u6210\u700f\u89bd\u5668\u7684\u5b89\u88dd\u78ba\u8a8d\u3002", "Complete installation in your browser.", "Installation im Browser best\u00e4tigen."], "dismissed": ["\u4e4b\u5f8c\u4e5f\u80fd\u5f9e\u700f\u89bd\u5668\u9078\u55ae\u65b0\u589e\u3002", "You can also add ARCO later from your browser menu.", "ARCO l\u00e4sst sich auch sp\u00e4ter \u00fcber das Browsermen\u00fc hinzuf\u00fcgen."], "failed": ["\u672a\u80fd\u958b\u555f\u7cfb\u7d71\u5b89\u88dd\uff0c\u8acb\u4f9d\u4e0b\u65b9\u6b65\u9a5f\u65b0\u589e\u3002", "The system installation could not open. Use the steps below.", "Die Systeminstallation konnte nicht ge\u00f6ffnet werden. Nutze die folgenden Schritte."], "busy": ["\u5b8c\u6210\u4f5c\u7b54\u5f8c\u518d\u65b0\u589e APP\u3002", "Finish this quiz or duel before installing.", "Bitte vor der Installation das Quiz oder Duell beenden."], "appTitle": ["ARCO", "ARCO", "ARCO"], "unknown": ["\u6b64\u700f\u89bd\u5668\u6c92\u6709\u63d0\u4f9b\u76f4\u63a5\u5b89\u88dd\u3002\u53ef\u7528 Chrome \u6216 Edge\u3002", "This browser has not offered installation. Try Chrome or Edge.", "Dieser Browser bietet gerade keine Installation an. Versuche Chrome oder Edge."], "prompting": ["\u8acb\u5728\u7cfb\u7d71\u8996\u7a97\u78ba\u8a8d\u5b89\u88dd\u3002", "Confirm installation in the system window.", "Bitte die Installation im Systemdialog best\u00e4tigen."], "accepted": ["\u5df2\u9001\u51fa\u5b89\u88dd\u8acb\u6c42\uff0c\u7b49\u5f85\u7cfb\u7d71\u5b8c\u6210\u3002", "Installation requested. Waiting for the system to finish.", "Installation angefordert. Warte auf den Abschluss durch das System."], "cancelled": ["\u5df2\u53d6\u6d88\u5b89\u88dd\u3002", "Installation cancelled.", "Installation abgebrochen."], "unavailable": ["\u700f\u89bd\u5668\u76ee\u524d\u672a\u63d0\u4f9b\u4e00\u9375\u5b89\u88dd\uff0c\u8acb\u4f9d\u4e0b\u65b9\u6b65\u9a5f\u65b0\u589e\u3002", "Your browser is not offering direct installation right now. Use the steps below.", "Der Browser bietet derzeit keine direkte Installation an. Nutze die folgenden Schritte."]};

 const G=window.ArcoInstallGate,A=window.ARCO,E=A.escape,D=window.ArcoDialogs;
 const t=k=>TEXT[k]?.[window.ArcoI18n?.locale==='en'?1:window.ArcoI18n?.locale==='de'?2:0]||k;
 const mode=matchMedia('(display-mode: standalone)'),minimal=matchMedia('(display-mode: minimal-ui)');
 const standalone=()=>mode.matches||minimal.matches||navigator.standalone===true;
 const available=()=>!standalone()&&!G.installed;
 const ua=navigator.userAgent;
 const ios=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const android=/Android/i.test(ua),mac=/Macintosh|Mac OS X/i.test(ua)&&!ios;
 const safari=/Safari/i.test(ua)&&!/Chrome|Chromium|Edg|CriOS|FxiOS|OPR|Android/i.test(ua);
 const embedded=/FBAN|FBAV|Instagram|Line\/|MicroMessenger|; wv\)/i.test(ua);
 const platform=ios?'ios':android?'android':mac&&safari?'mac':'desktop';
 const local=location.protocol==='file:',secure=/^https?:$/.test(location.protocol)&&window.isSecureContext;
 const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5M12 3v11m-4-4 4 4 4-4"/></svg>';
 let opener=null,prompting=false,locale='',swStatus='not-started',nativeOutcome='idle',lastError='',forceGuide=false,pageActive=true;
 const dialog=document.createElement('dialog');dialog.id='arco-install-dialog';dialog.className='compact-dialog app-install-dialog';dialog.dataset.noTranslate='';dialog.setAttribute('aria-labelledby','install-title');dialog.setAttribute('aria-describedby','install-hint');document.body.append(dialog);
 const activeWork=()=>{const q=A.getQuiz(),r=window.ArcoDuel?.getRoom();return !!(q&&!q.finished)||!!window.ArcoPlacement?.active()||!!(r&&!['error','result'].includes(r.status));};
 // Capability first. Use only the browser installation API; stay on this production site.
 const canPrompt=()=>available()&&secure&&typeof G.prompt?.prompt==='function'&&!prompting;
 const signal=()=>document.dispatchEvent(new CustomEvent('arco:install-state',{detail:{outcome:nativeOutcome,prompting}}));
 function steps(p){return `<p class="install-platform">${E(t(p+'Label'))}</p><ol class="install-steps">${[1,2,3].map(i=>`<li><span>${i}</span><div>${t(p+i).split('\n').map(line=>`<span class="dialog-sentence">${E(line)}</span>`).join('')}</div></li>`).join('')}</ol>`;}
 function url(){if(!/^https?:$/.test(location.protocol))return '';const u=new URL('./',location.href);u.hash='';u.search='';return u.href;}
 function render(){
  locale=window.ArcoI18n?.locale||'zh-TW';const native=canPrompt()&&!forceGuide;
  const note=local?t('local'):!secure?t('insecure'):embedded?t('embedded'):ios&&!safari?t('iosOther'):!native&&!ios&&!(mac&&safari)?t('unavailable'):'';
  dialog.innerHTML=`<button class="icon-button compact-close" data-install-close aria-label="${E(t('close'))}">${A.icon('close')}</button>
   <div class="install-app-mark" aria-hidden="true">${A.brandMark()}</div><h2 id="install-title" tabindex="-1">${E(t('title'))}</h2><p id="install-hint">${D.lines(t('hint'))}</p>
   ${note?`<p class="install-note">${E(note)}</p>`:''}
   ${native?`<p class="install-native-copy">${E(t('native'))}</p><button type="button" class="btn install-primary" data-install-prompt>${icon}${E(t('install'))}</button><button class="text-button install-later" data-install-close>${E(t('cancel'))}</button>`:`${steps(platform)}<button type="button" class="btn install-primary" data-install-close>${E(t('done'))}</button>`}
   <details class="compact-details install-backup"><summary>${E(t('backup'))}</summary><p>${E(t('backupCopy'))}</p><button type="button" class="text-button" data-action="export">${E(t('export'))}</button></details>
   ${native?'':`<details class="compact-details install-others"><summary>${E(t('other'))}</summary>${['ios','android','desktop','mac'].filter(p=>p!==platform).map(steps).join('')}</details>`}
   ${url()&&(embedded||ios&&!safari)?`<button class="text-button" type="button" data-install-copy>${E(t('copy'))}</button>`:''}
   <div class="install-manual-url" hidden><label class="sr-only" for="install-copy-url">URL</label><input id="install-copy-url" readonly value="${E(url())}"></div><p id="install-status" class="dialog-status" role="status"></p>`;
 }
 function focusTitle(){dialog.querySelector('#install-title')?.focus({preventScroll:true});}
 function setStatus(text){const n=dialog.querySelector('#install-status');if(n)n.textContent=text;}
 function refresh(){
  if(!available()&&dialog.open){close();return;}
  const key=window.ArcoI18n?.locale||'zh-TW';
  if(dialog.open&&locale!==key){render();focusTitle();}
 }
 function open(options={}){
  if(!available()||prompting||nativeOutcome==='accepted')return false;
  if(activeWork()){if(!options.automatic)A.notify(t('busy'));return false;}
  if(document.hidden||!pageActive||window.ArcoSplash?.active||document.querySelector('dialog[open]'))return false;
  opener=document.activeElement;forceGuide=options.forceGuide===true;
  render();dialog.showModal();focusTitle();return true;
 }
 function close(){if(!dialog.open)return;dialog.close();if(opener?.isConnected&&!opener.hidden)opener.focus({preventScroll:true});}
 async function runNative(event,route){
  try{
   // First privileged operation in the trusted click. No await, timer, or custom dialog before it.
   const resultPromise=event.prompt();
   close();signal();
   const result=await resultPromise;
   const choice=result?.outcome?result:await event.userChoice;
   if(G.installed||standalone()){nativeOutcome='installed';}
   else if(choice?.outcome==='accepted'){nativeOutcome='accepted';A.notify(t('accepted'));}
   else if(choice?.outcome==='dismissed'){nativeOutcome='dismissed';A.notify(t('cancelled'));}
   else throw new Error('No installation outcome');
  }catch(error){
   lastError=String(error?.name||'Error');nativeOutcome='error';prompting=false;
   // Only an actual failure falls back. A user cancellation never opens another prompt.
   if(pageActive&&location.hash===route&&dialog.open){forceGuide=true;render();focusTitle();setStatus(t('failed'));}
   else if(pageActive&&location.hash===route&&open({automatic:true,forceGuide:true}))setStatus(t('failed'));
   else if(pageActive)A.notify(t('failed'));
  }finally{
   prompting=false;signal();refresh();
   document.dispatchEvent(new Event('arco:install-closed'));
  }
 }
 function requestInstall(){
  if(prompting)return false;
  if(!available()){A.notify(t('installed'));return true;}
  if(nativeOutcome==='accepted'){A.notify(t('accepted'));return true;}
  if(activeWork()){A.notify(t('busy'));return false;}
  const other=document.querySelector('dialog[open]');
  if(document.hidden||!pageActive||window.ArcoSplash?.active||(other&&other!==dialog))return false;
  // Timer/deferred callers must only open our invitation; the system prompt requires a click.
  if(navigator.userActivation&&navigator.userActivation.isActive===false){
   if(dialog.open){render();focusTitle();return true;}
   return open({automatic:true});
  }
  if(canPrompt()){
   if(!dialog.open)opener=document.activeElement;
   const event=G.prompt;G.prompt=null;prompting=true;nativeOutcome='prompting';lastError='';forceGuide=false;
   void runNative(event,location.hash);return true;
  }
  if(dialog.open){forceGuide=true;render();focusTitle();return true;}
  return open({forceGuide:true});
 }
 async function copy(){const u=url();if(!u)return;try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(u);setStatus(t('copied'));}catch(_){dialog.querySelector('.install-manual-url').hidden=false;dialog.querySelector('#install-copy-url')?.select();setStatus(t('manualCopy'));}}
 document.addEventListener('click',e=>{if(e.target.closest('[data-install-close]'))close();else if(e.target.closest('[data-install-prompt]'))requestInstall();else if(e.target.closest('[data-install-copy]'))copy();});
 dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
 dialog.addEventListener('close',()=>document.dispatchEvent(new Event('arco:install-closed')));
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();});
 document.addEventListener('arco:install-change',()=>{
  if(canPrompt()){nativeOutcome='ready';forceGuide=false;}
  refresh();if(dialog.open&&!prompting){render();focusTitle();}signal();
 });
 document.addEventListener('arco:installed',()=>{nativeOutcome='installed';close();refresh();signal();A.notify(t('installed'));});
 document.addEventListener('arco:localized',refresh);mode.addEventListener?.('change',()=>{if(standalone()){nativeOutcome='installed';close();}refresh();signal();});minimal.addEventListener?.('change',refresh);
 const settings=document.getElementById('settings');if(settings)new MutationObserver(refresh).observe(settings,{childList:true});
 window.addEventListener('pagehide',()=>{pageActive=false;});window.addEventListener('pageshow',()=>{pageActive=true;refresh();});window.addEventListener('hashchange',()=>{if(dialog.open)close();});
 async function register(){
  if(!secure||!('serviceWorker' in navigator)){swStatus=local?'local-preview':'unsupported';signal();return;}
  swStatus='registering';signal();
  try{
   const root=new URL('./',document.baseURI);
   const manifest=new URL('./site.webmanifest',document.baseURI);
   const res=await fetch(manifest,{cache:'no-cache'});if(!res.ok)throw Error('manifest');const info=await res.json();
   if(info.arco_test_build)throw Error('A production manifest is required');
   if(new URL(info.id||info.start_url,manifest).href!==root.href||new URL(info.scope,manifest).href!==root.href)throw Error('wrong deployment');
   const r=await navigator.serviceWorker.register(new URL('./sw.js',document.baseURI),{scope:'./',updateViaCache:'none'});swStatus='registered';
   r.update().catch(()=>{});
   if(r.installing)r.installing.addEventListener('statechange',signal);
  }catch(error){swStatus='unavailable';}
  signal();
 }
 refresh();void register();
 return {open,close,refresh,available,requestInstall,snapshot:()=>({platform,ios,embedded,local,secure,standalone:standalone(),canPrompt:canPrompt(),installed:G.installed,open:dialog.open,prompting,nativeOutcome,lastError,serviceWorker:swStatus})};
})();


;
/* Original script block 23 arco-homepage-share-check. */
'use strict';
(()=>{
 if(new URLSearchParams(location.search).get('sharecheck')!=='1')return;
 let attempts=0;
 const timer=setInterval(()=>{
  if(window.ArcoEngagement?.openShare()){clearInterval(timer);return;}
  if(++attempts>=240)clearInterval(timer);
 },500);
 window.addEventListener('pagehide',()=>clearInterval(timer),{once:true});
})();

