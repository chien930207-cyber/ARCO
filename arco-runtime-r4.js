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
  qr: () => window.ArcoQR ? Promise.resolve() : load('./data/qr.js'),
  legacyQuestions: () => window.ARCO_LEGACY_QUESTIONS ? Promise.resolve() : load('./data/legacy-questions.js'),
  locale: lang => lang !== 'en' || window.ARCO_LOCALE_PACKS?.en
   ? Promise.resolve()
   : load('./data/locale-en.js')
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
  window.gtag('config', id, { send_page_view: false, anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
  if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
   const s = document.createElement('script');
   s.async = true;
   s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
   s.onerror = () => { s.remove(); };
   document.head.appendChild(s);
  }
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
    layers: 'm12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5m-18 5 9 5 9-5',
    share: 'M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13',
    copy: 'M9 9h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM5 15H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1',
    link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
    qr: 'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm3.5-7.5h.01M17.5 6.5h.01M6.5 17.5h.01M14 14h3v3h-3Zm5 0h2v2h-2Zm-5 5h2v2h-2Zm4 0h3v2h-3Zm1-3h2v1h-2Z'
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
 const L=(z,e)=>window.ArcoI18n?.locale==='en'?e:z;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const titleText=t=>window.ArcoI18n?.t(t)||t;
 const names={1:()=>L('全音符','Whole note'),2:()=>L('二分音符','Half note'),4:()=>L('四分音符','Quarter note'),8:()=>L('八分音符','Eighth note'),16:()=>L('十六分音符','Sixteenth note')};
 const rests={1:()=>L('全休止符','Whole rest'),2:()=>L('二分休止符','Half rest'),4:()=>L('四分休止符','Quarter rest'),8:()=>L('八分休止符','Eighth rest'),16:()=>L('十六分休止符','Sixteenth rest')};
 const tag=(s,x,y,cls='',anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" class="${cls}">${esc(s)}</text>`;
 const line=(x,y,x2,y2,cls='')=>`<path d="M${x} ${y}L${x2} ${y2}" class="${cls}"/>`;
 const svg=(inside,w=640,h=210,label)=>`<svg xmlns="http://www.w3.org/2000/svg" class="notation-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label||L('樂譜示意圖','Music notation example'))}"><title>${esc(label||L('依音符與標籤觀察本課觀念','Observe the notes and labels'))}</title>${inside}</svg>`;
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
 function meter(top,bottom){return svg([0,1,2,3,4].map(i=>line(28,48+i*14,200,48+i*14,'staff-line')).join('')+clef('treble',26,104)+tag(top,106,72,'time-num')+tag(bottom,106,101,'time-num')+tag(L('每小節的拍數','Beats per bar'),250,69,'diagram-copy','start')+tag(L('一拍的音符單位','Note value per beat'),250,103,'diagram-copy','start')+line(131,62,233,62,'annotation')+line(131,97,233,97,'annotation'),640,142,L('單拍子的拍號','Simple time signature'));}
 function rhythm(values,{top=null,bottom=4,rests:rs=[],dots=[],groups=[],triplet=false,tie=false,labels=false}={}){
  const count=values.length,w=640,left=top?142:72,span=w-left-30,durs=values.map((v,i)=>4/v*(dots.includes(i)?1.5:1)),total=durs.reduce((a,b)=>a+b,0),yy=94;let s=[0,1,2,3,4].map(i=>line(24,66+i*14,w-25,66+i*14,'staff-line')).join('');
  s+=clef('treble',28,122);if(top)s+=tag(top,110,91,'time-num')+tag(bottom,110,119,'time-num');
  let at=0;const xs=durs.map(d=>{const x=left+(at+d/2)*span/total;at+=d;return x;});
  values.forEach((v,i)=>{const grouped=groups.some(a=>a.includes(i));s+=rs.includes(i)?rest(xs[i],94,v):note(xs[i],yy,v,{dot:dots.includes(i),up:true,flag:!grouped});if(labels)s+=tag(rs.includes(i)?L('休','rest'):(i+1),xs[i],158,'note-label');});
  for(const ids of groups){if(ids.length<2)continue;const valid=ids.filter(i=>xs[i]!==undefined);if(valid.length<2)continue;s+=`<path d="M${xs[valid[0]]+7} 60H${xs[valid.at(-1)]+7}" class="beam"/>`;if(values[valid[0]]>=16)s+=`<path d="M${xs[valid[0]]+7} 69H${xs[valid.at(-1)]+7}" class="beam"/>`;}
  if(triplet){s+=`<path d="M${xs[0]-10} 40v-6H${xs.at(-1)+10}v6" class="bracket"/>`+tag('3', (xs[0]+xs.at(-1))/2,25,'note-label');}
  if(tie&&count===2)s+=`<path d="M${xs[0]+8} 107Q${(xs[0]+xs[1])/2} 143 ${xs[1]-8} 107" class="slur"/>`;
  if(top)s+=line(w-25,66,w-25,122,'barline');return svg(s,w,182);
 }
 function keyboard({selected=[],labels=true}={}){const ws=[60,62,64,65,67,69,71,72],bl=[{n:61,p:1},{n:63,p:2},{n:66,p:4},{n:68,p:5},{n:70,p:6}],ww=68,x0=48;let s='';ws.forEach((n,i)=>{s+=`<rect x="${x0+i*ww}" y="20" width="${ww-2}" height="135" rx="5" class="keyboard-white ${selected.includes(n)?'key-highlight':''}"/>`;if(labels)s+=tag(pitch(n).letter,x0+i*ww+ww/2,142,'piano-letter');});bl.forEach(o=>s+=`<rect x="${x0+o.p*ww-21}" y="20" width="40" height="83" rx="4" class="keyboard-black ${selected.includes(o.n)?'key-highlight':''}"/>`);return svg(s,640,176);}
 function timeline(rows,divisions=8){let h=45+rows.length*70,s='';rows.forEach((r,i)=>{const y=48+i*70;s+=tag(r.label,12,y+5,'diagram-copy','start');const left=130,width=480;for(let j=0;j<=divisions;j++)s+=line(left+j*width/divisions,y-18,left+j*width/divisions,y+19,'time-grid');s+=line(left,y,left+width,y,'staff-line');r.hits.forEach(t=>s+=`<circle cx="${left+t*width/divisions}" cy="${y}" r="7" class="note-dot"/>`);});return svg(s,640,h);}
function keySignature(flat=false,count=1){const names=flat?['B4','E5','A4','D5','G4','C5','F4']:['F5','C5','G5','D5','A4','E5','B4'];let s=[0,2,4,6,8].map(i=>line(24,142-i*7,615,142-i*7,'staff-line')).join('')+clef('treble',31,142);names.slice(0,count).forEach((name,i)=>{s+=tag(flat?'♭':'♯',118+i*34,142-(pitch(name).step-30)*7+6,'accidental');});return svg(s,640,192,L('寫在譜號後面的調號','Key signature after the clef'));}
 function circleFifths(){const a=['C','G','D','A','E','B','F♯ / G♭','D♭','A♭','E♭','B♭','F'];let s=`<circle cx="240" cy="180" r="123" class="circle-guide"/>`;a.forEach((n,i)=>{const ang=i*Math.PI/6-Math.PI/2,x=240+147*Math.cos(ang),y=180+147*Math.sin(ang);s+=tag(n,x,y+6,'circle-note');});s+=tag(L('每一步','Each step'),240,170,'diagram-copy')+tag(L('上行完全五度','Up a perfect fifth'),240,200,'diagram-copy');return svg(s,480,360);}
 const playButton=(notes,seconds=.45)=>`<button type="button" class="diagram-play" data-notation-audio="${esc(JSON.stringify({notes,seconds}))}" aria-label="${esc(L('播放這個譜例','Play this example'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 11 7-11 7z"/></svg>${L('聽這個例子','Listen')}</button>`;
 const figure=(heading,drawing,caption='',audio)=>`<figure class="notation-plate"><figcaption><strong>${esc(heading)}</strong>${audio?playButton(audio):''}</figcaption>${drawing}${caption?`<p class="diagram-caption">${esc(caption)}</p>`:''}</figure>`;
 function durationCards(restMode=false){return `<div class="duration-cards">${[1,2,4,8,16].map(v=>{const cap=(restMode?rests:names)[v](),beats=4/v;let drawing=[0,1,2,3,4].map(i=>line(10,42+i*14,110,42+i*14,'staff-line')).join('');drawing+=restMode?rest(60,70,v):note(58,76,v,{up:true});return `<figure class="duration-card">${svg(drawing,120,125,cap)}<figcaption><strong>${esc(cap)}</strong><span>${beats} ${L('拍',beats===1?'beat':'beats')}</span></figcaption>${!restMode?playButton(['C4'],beats*.5):''}</figure>`;}).join('')}</div><p class="diagram-caption">${L('此表以四分音符 = 1 拍；符號大小不是音量大小。','Here a quarter note = 1 beat. Symbol size is not loudness.')}</p>`;}
 const SCALE={31:['C4','D4','E4','F4','G4','A4','B4','C5'],35:['A3','B3','C4','D4','E4','F4','G4','A4'],38:['A3','B3','C4','D4','E4','F4','G♯4','A4'],39:['A3','B3','C4','D4','E4','F♯4','G♯4','A4'],71:['C4','D4','E4','F4','G4','A4','B4','C5'],72:['D4','E4','F4','G4','A4','B4','C5','D5'],73:['E4','F4','G4','A4','B4','C5','D5','E5'],74:['C4','D4','E4','F♯4','G4','A4','B4','C5'],75:['G3','A3','B3','C4','D4','E4','F4','G4'],76:['A3','B3','C4','D4','E4','F4','G4','A4'],77:['B3','C4','D4','E4','F4','G4','A4','B4'],78:['C4','D4','E4','G4','A4','C5'],79:['A3','C4','D4','E4','G4','A4'],80:['A3','C4','D4','E♭4','E4','G4','A4'],98:['C4','D4','E4','F♯4','G♯4','A♯4','C5'],99:['C4','D♭4','E♭4','E4','F♯4','G4','A4','B♭4','C5']};
 const CHORDS={41:[['C4','E4','G4']],42:[['C4','E4','G4'],['C4','E♭4','G4']],43:[['C4','E♭4','G4'],['C4','E♭4','G♭4']],44:[['C4','E4','G4'],['C4','E4','G♯4']],45:[['C4','D4','G4'],['C4','F4','G4'],['C4','E4','G4']],46:[['C4','G4'],['C4','G4','C5']],47:[['C4','E4','G4'],['C4','E4','G4','D5']],48:[['C4','E4','G4'],['E4','G4','C5']],49:[['C4','E4','G4'],['E4','G4','C5'],['G3','C4','E4']],50:[['C4','E4','G4'],['B3','C4','E4','G4']],51:[['C4','E4','G4'],['D4','F4','A4'],['E4','G4','B4'],['F4','A4','C5'],['G4','B4','D5'],['A4','C5','E5'],['B4','D5','F5']],52:[['C4','E4','G4'],['D4','F4','A4'],['G3','B3','D4'],['C4','E4','G4']],53:[['C4','E4','G4'],['D4','F4','A4'],['G3','B3','D4'],['C4','E4','G4']],54:[['G3','D4','B4'],['C4','E4','C5']],55:[['C4','E4','G4'],['G3','B3','D4']],56:[['F3','A3','C4'],['C4','E4','G4']],57:[['G3','B3','D4'],['A3','C4','E4']],58:[['C4','E4','G4'],['G3','B3','D4'],['A3','C4','E4'],['F3','A3','C4']],59:[['D4','F4','A4'],['G3','B3','D4'],['C4','E4','G4']],61:[['C4','E4','G4'],['C4','E4','G4','B4']],62:[['C4','E4','G4','B4'],['C4','E4','G4','B♭4']],63:[['C4','E4','G4','B♭4'],['C4','E♭4','G4','B♭4']],64:[['C4','E♭4','G4','B♭4'],['C4','E♭4','G♭4','B♭4']],65:[['C4','E♭4','G♭4','B♭4'],['C4','E♭4','G♭4','B𝄫4']],66:[['C4','E♭4','G4','B♭4'],['C4','E♭4','G4','B4']],67:[['G3','B3','D4','F4'],['B3','D4','F4','G4'],['D4','F4','G4','B4'],['F3','G3','B3','D4']],68:[['C4','E4','G4','B♭4','D5','F5','A5']],70:[['D4','F♯4','A4','C5'],['G3','B3','D4'],['C4','E4','G4']],90:[['C4','E4','G4'],['A3','C4','E4'],['D4','F♯4','A4','C5'],['G3','B3','D4']],91:[['C4','E4','G4'],['F3','A3','C4'],['F3','A♭3','C4'],['C4','E4','G4']],92:[['D4','F4','A4','C5'],['D♭4','F4','A♭4','C♭5'],['C4','E4','G4','B4']],93:[['G3','B3','D4','F4','A♭4'],['C4','E4','G4']],94:[['F3','A♭3','D♭4'],['G3','B3','D4'],['C4','E♭4','G4']],95:[['A♭3','C4','F♯4'],['A♭3','C4','D4','F♯4'],['A♭3','C4','E♭4','F♯4'],['G3','B3','D4','G4']],96:[['C4','E4','G4'],['E4','G♯4','B4'],['A♭3','C4','E♭4']]};
 const chordLabels={41:['C'],42:['C','Cm'],43:['Cm','Cdim'],44:['C','Caug'],45:['Csus2','Csus4','C'],46:['C5','C5'],47:['C','Cadd9'],48:['C','C/E'],49:['C','C/E','C/G'],50:['C','C/B'],51:['I','ii','iii','IV','V','vi','vii°'],52:['I','ii','V','I'],53:['T','PD','D','T'],54:['V','I'],55:['I','V'],56:['IV','I'],57:['V','vi'],58:['I','V','vi','IV'],59:['ii','V','I'],61:['C','Cmaj7'],62:['Cmaj7','C7'],63:['C7','Cm7'],64:['Cm7','Cm7♭5'],65:['Cm7♭5','Cdim7'],66:['Cm7','Cm(maj7)'],67:['G7','G7/B','G7/D','G7/F'],68:['C13'],70:['V/V','V','I'],90:['C','Am','D7','G'],91:['C','F','Fm','C'],92:['Dm7','D♭7','Cmaj7'],93:['G7(♭9)','C'],94:['N6','V','i'],95:['It+6','Fr+6','Ger+6','V'],96:['C','E','A♭']};
 function drawLesson(l){const n=l.id,heading=titleText(l.title),out=[];const add=(t,s,c='',audio)=>out.push(figure(t,s,c,audio));
  if(n===1){add(L('兩個黑鍵左邊，找到 C','Find C beside two black keys'),keyboard({selected:[60,72]}),L('每到下一個 C，音域數字加一。白鍵音名依序循環。','The octave number rises at each next C. White-key names repeat in order.'),['C4','D4','E4','F4','G4','A4','B4','C5']);}
  else if(n===2){add(L('E → F → 相鄰黑鍵：每次半音','E → F → adjacent black key: one semitone at a time'),keyboard({selected:[64,65,66]}),L('E–F 中間沒有黑鍵。此圖先看相鄰位置，黑鍵命名在下一課。','There is no black key between E and F. Focus on adjacent positions; accidental names come next.'),['E4','F4',66]);}
  else if(n===3){add(L('字母相同，記號改變音高','Same letter, altered pitch'),staff(['F4','F♯4','F4','E4','E♭4','E4']),L('右移半音是升高，左移半音是降低；還原回到原字母音。','Right by a semitone raises; left lowers. A natural restores the original letter pitch.'),['F4','F♯4','F4','E4','E♭4','E4']);}
  else if(n===4||n===5){const bass=n===5,cs=bass?'bass':'treble',lines=bass?['G2','B2','D3','F3','A3']:['E4','G4','B4','D5','F5'],spaces=bass?['A2','C3','E3','G3']:['F4','A4','C5','E5'];
   add(L('五條線：由下往上','The five lines, bottom to top'),staff(lines,{clef:cs,lineNumbers:true}),L('符頭中心壓在線上；留意譜號指向的基準線。','The center of each notehead lies on a line. Notice the clef’s reference line.'),lines);
   add(L('四個間：夾在兩線之間','The four spaces between lines'),staff(spaces,{clef:cs}),L('線和間交替走，音名字母也依序往上。','Alternate line and space positions as note letters rise.'),spaces);
   add(L('中央 C 與加線','Middle C and ledger lines'),staff(bass?['A3','B3','C4']:['C4','D4','E4'],{clef:cs}),L('中央 C 在兩種譜表都代表 C4，只是記譜位置不同。','Middle C is C4 in both clefs; only its written position differs.'),bass?['A3','B3','C4']:['C4','D4','E4']);
   if(bass)add(L('同一個 C4，兩種寫法','One C4, two written positions'),staff(['C4'],{clef:'treble'})+staff(['C4'],{clef:'bass'}));
  }
  else if(n===6||n===7){out.push(durationCards(n===7));add(n===6?L('同樣兩拍，不同分法','Two beats, different divisions'):L('安靜也佔時間','Silence takes time too'),rhythm(n===6?[4,8,8]:[4,4,4],{rests:n===7?[1]:[],groups:n===6?[[1,2]]:[]}),n===6?L('一個四分 + 兩個八分 = 2 拍；一條符槓代表八分音符。','One quarter + two eighths = 2 beats. One beam identifies eighths.'):L('第 2 拍休止，仍在心裡數到 2，下一音在第 3 拍進入。','Rest on beat 2, keep counting, and enter on beat 3.'));}
  else if(n===8){add('3/4',meter(3,4));add('4/4',meter(4,4));add(L('3/4：二分 + 四分','3/4: half + quarter'),rhythm([2,4],{top:3,bottom:4}),L('2 + 1 = 3 拍，恰好一小節。','2 + 1 = 3 beats: one complete bar.'));add(L('4/4：四分 + 二分 + 四分','4/4: quarter + half + quarter'),rhythm([4,2,4],{top:4,bottom:4}),L('1 + 2 + 1 = 4 拍；符號數量不等於拍數。','1 + 2 + 1 = 4 beats. Symbol count is not beat count.'));}
  else if(n===9){add(L('附點 = 原長度 + 一半','Dot = original length + half'),rhythm([4,8],{dots:[0]}),L('附點四分 1.5 拍，加八分 0.5 拍，共 2 拍。','Dotted quarter 1.5 + eighth 0.5 = 2 beats.'));}
  else if(n===10){add(L('連結線：同音只起音一次','Tie: same pitch, one onset'),rhythm([2,2],{tie:true}),L('兩個二分音符連起來，總長 4 拍；第二個符頭不重新彈。','Two tied half notes last 4 beats; do not rearticulate the second.'));add(L('圓滑線：不同音連貫演奏','Slur: connect different pitches'),staff(['C4','D4','E4'],{arc:true}),'',['C4','D4','E4']);}
  else if(n===11){add(L('相同 4 秒，不同拍速','The same 4 seconds, different tempos'),timeline([{label:'60 BPM',hits:[0,2,4,6,8]},{label:'120 BPM',hits:[0,1,2,3,4,5,6,7,8]}],8),L('每兩格是一秒。120 BPM 每秒兩拍，不表示每個音都變成八分音符。','Every two grid spaces represent one second. 120 BPM has two beats per second; it does not change every note into an eighth.'));}
  else if(n===12||n===13){let per=n===12?2:4,val=per*4;add(L('一拍內的等分','Equal divisions within a beat'),rhythm(Array(per).fill(val),{groups:[Array.from({length:per},(_,i)=>i)],labels:false}),n===12?'1 &':'1 e & a');add(L('兩拍的位置對照','Two-beat position map'),timeline([{label:L('大拍','Beat'),hits:[0,per,per*2]},{label:L('細分','Subdivision'),hits:Array.from({length:per*2},(_,i)=>i)}],per*2));}
  else if(n===14){add(L('三連音：三個佔原本兩個的位置','Triplet: three in the time of two'),rhythm([8,8,8],{groups:[[0,1,2]],triplet:true,labels:false}),L('此組八分三連音合計一個四分拍，不是 1.5 拍。','These three triplet eighths together last one quarter-note beat, not 1.5.'));}
  else if(n===15){add('6/8 = 3 + 3',rhythm([8,8,8,8,8,8],{top:6,bottom:8,groups:[[0,1,2],[3,4,5]]}),L('上方 6 表示六個八分單位；常以兩個附點四分大拍感受。不是六個四分拍。','The 6 counts eighth-note units. The usual feel is two dotted-quarter beats, not six quarter beats.'));add(L('兩個大拍','Two main beats'),timeline([{label:L('大拍','Beat'),hits:[0,3]},{label:L('八分','Eighths'),hits:[0,1,2,3,4,5]}],6));}
  else if(n===16){add(L('弱起先進，下一小節回到 1','Pickup first, then the next bar’s 1'),timeline([{label:L('數拍','Count'),hits:[0,1,2,3,4,5,6,7]},{label:L('起音','Onsets'),hits:[3,4,5]}],8),L('前四格是準備拍；第 4 格先進，下一組第 1 格接續。','The first four cells are a count-in. Enter in cell 4, then continue on the next group’s first beat.'));}
  else if(n===17){add(L('起音離開正拍','Onsets away from the beat'),timeline([{label:L('大拍','Beat'),hits:[0,2,4,6]},{label:L('起音','Onsets'),hits:[0,3,6]}],8),L('第 2 拍的 & 提前起音，跨過第 3 拍；大拍仍照常前進。','An onset on the & of beat 2 is held across beat 3 while the pulse continues.'));}
  else if(n===18){add(L('等長與長短：相同兩拍','Even and swung: the same two beats'),timeline([{label:'Straight',hits:[0,1.5,3,4.5]},{label:'Swing 2:1',hits:[0,2,3,5]}],6),L('2:1 是入門示意；實際 swing 比例會隨速度與風格變化。','2:1 is a teaching approximation; real swing ratios vary with tempo and style.'));}
  else if(n===19){add('7/8 = 2 + 2 + 3',rhythm([8,8,8,8,8,8,8],{top:7,bottom:8,groups:[[0,1],[2,3],[4,5,6]]}),L('每格八分音符一樣長；分組長度是 2、2、3，不是最後一組加速。','Each eighth stays equally long. Groups contain 2, 2 and 3 notes; do not rush the last group.'));}
  else if(n===20){add('3 : 2',timeline([{label:'3',hits:[0,2,4,6]},{label:'2',hits:[0,3,6]}],6),L('起點與終點一起到達，中間的起音不同步；可以用六格找到共同時間線。','Both rows share start and finish, but their middle onsets differ. Six cells provide a common grid.'));}
  else if(n>=21&&n<=30){const pairs={21:[['C4','E4'],['D4','G4']],22:[['C4','D♭4'],['C4','D4']],23:[['C4','E♭4'],['C4','E4']],24:[['C4','F4'],['C4','G4']],25:[['C4','A♭4'],['C4','A4'],['C4','B♭4'],['C4','B4']],26:[['C4','D5'],['C3','E4']],27:[['C4','F♯4'],['C4','G♭4']],28:[['C4','E4'],['E4','C5']],29:[['D♯4','E♭4'],['F♯4','F𝄪4']],30:[['C4','E4'],['F4','A4']]};pairs[n].forEach(ns=>add(ns.join(' → '),staff(ns),'',ns));}
  else if(n>=71&&n<=77){const modes={71:{ns:['C4','D4','E4','F4','G4','A4','B4','C5'],accent:[],zh:'C Ionian（平行調式）：與大調完全相同；經典白鍵位置為 C–C。',en:'C Ionian (parallel): identical to C major. Classic white-key position: C–C.'},72:{ns:['C4','D4','E♭4','F4','G4','A4','B♭4','C5'],accent:[2,5,6],zh:'C Dorian（平行調式）：相對自然小調升高 6 音（A）；經典白鍵位置為 D–D。',en:'C Dorian (parallel): minor with a raised 6th (A). Classic white-key position: D–D.'},73:{ns:['C4','D♭4','E♭4','F4','G4','A♭4','B♭4','C5'],accent:[1,2,5,6],zh:'C Phrygian（平行調式）：特徵音為降 2 音（D♭）；經典白鍵位置為 E–E。',en:'C Phrygian (parallel): characterized by ♭2 (D♭). Classic white-key position: E–E.'},74:{ns:['C4','D4','E4','F♯4','G4','A4','B4','C5'],accent:[3],zh:'C Lydian（平行調式）：特徵音為升 4 音（F♯）；經典白鍵位置為 F–F。',en:'C Lydian (parallel): characterized by ♯4 (F♯). Classic white-key position: F–F.'},75:{ns:['C4','D4','E4','F4','G4','A4','B♭4','C5'],accent:[6],zh:'C Mixolydian（平行調式）：特徵音為降 7 音（B♭）；經典白鍵位置為 G–G。',en:'C Mixolydian (parallel): characterized by ♭7 (B♭). Classic white-key position: G–G.'},76:{ns:['C4','D4','E♭4','F4','G4','A♭4','B♭4','C5'],accent:[2,5,6],zh:'C Aeolian（平行調式）：與自然小調完全相同；經典白鍵位置為 A–A。',en:'C Aeolian (parallel): identical to natural minor. Classic white-key position: A–A.'},77:{ns:['C4','D♭4','E♭4','F4','G♭4','A♭4','B♭4','C5'],accent:[1,2,4,5,6],zh:'C Locrian（平行調式）：含降 2（D♭）與減五度（G♭）；經典白鍵位置為 B–B。',en:'C Locrian (parallel): has ♭2 (D♭) and ♭5 (G♭). Classic white-key position: B–B.'}};const m=modes[n];const dif=m.ns.slice(1).map((p,i)=>pitch(p).midi-pitch(m.ns[i]).midi);add(heading,staff(m.ns,{accent:m.accent}),L(m.zh,m.en),m.ns.map(p=>['C3',p]));out.push(`<div class="step-chain">${dif.map(x=>`<span>${x} ${L('半音','semitones')}</span>`).join('')}</div>`);}
  else if(SCALE[n]){const ns=SCALE[n];add(heading,staff(ns),'',ns);const dif=ns.slice(1).map((p,i)=>pitch(p).midi-pitch(ns[i]).midi);out.push(`<div class="step-chain">${dif.map(x=>`<span>${x} ${L('半音','semitones')}</span>`).join('')}</div>`);if(n===39){const down=['A4','G4','F4','E4','D4','C4','B3','A3'];add(L('古典式下行：回到自然小調','Classical descent: natural minor'),staff(down),'',down);}}
  else if(n===32)add(L('五度圈','Circle of fifths'),circleFifths());
else if(n===33||n===34){const flat=n===34;add(flat?L('F 大調：一個降號','F major: one flat'):L('G 大調：一個升號','G major: one sharp'),keySignature(flat,1),flat?L('B 的位置寫降號，表示各八度的 B 都要降半音。','A flat at B applies to B in every octave.'):L('F 的位置寫升號，表示各八度的 F 都要升半音。','A sharp at F applies to F in every octave.'));add(flat?L('B♭ 大調：依序 B♭、E♭','B♭ major: B♭ then E♭'):L('D 大調：依序 F♯、C♯','D major: F♯ then C♯'),keySignature(flat,2));add(L('完整加入順序','Full order of addition'),keySignature(flat,7),flat?'B–E–A–D–G–C–F':'F–C–G–D–A–E–B');}
  else if(n===36){add('C → C',staff(SCALE[31]),'',SCALE[31]);add('A → A',staff(SCALE[35]),'',SCALE[35]);}
  else if(n===37){add(L('C 大調','C major'),staff(SCALE[31]),'',SCALE[31]);const ns=['C4','D4','E♭4','F4','G4','A♭4','B♭4','C5'];add(L('C 自然小調','C natural minor'),staff(ns),'',ns);}
  else if(n===40){add('do · re · mi · fa · sol · la · ti · do',staff(SCALE[31],{labels:['1 / do','2 / re','3 / mi','4 / fa','5 / sol','6 / la','7 / ti','1 / do']}),'',SCALE[31]);}
  else if(CHORDS[n]){const ns=CHORDS[n];let labs=chordLabels[n];if(n===48)labs=[L('根音 · C','Root · C'),L('第一轉位 · C/E','1st inv · C/E')];if(n===49)labs=[L('根音 · C','Root · C'),L('第一轉位 · C/E','1st inv · C/E'),L('第二轉位 · C/G','2nd inv · C/G')];if(n===51)labs=['I · C','ii · Dm','iii · Em','IV · F','V · G','vi · Am','vii° · Bdim'];add(heading,staff(ns,{labels:labs}),L('同一欄的音一起發聲；不同欄依左到右比較。','Notes in a column sound together. Compare columns from left to right.'),ns);if(n===92){add(L('三全音替代導音線：G7 → D♭7 → Cmaj7','Tritone sub guide tones: G7 → D♭7 → Cmaj7'),staff([['F4','B4'],['F4','C♭5'],['E4','B4']],{labels:['G7 (7·3)','D♭7 (3·7)','Cmaj7 (3·7)']}),L('F 與 B（C♭）在 G7 與 D♭7 中互換角色，構成相同的三全音張力。','F and B (C♭) swap roles between G7 and D♭7, sharing the exact same tritone tension.'),[['F4','B4'],['F4','C♭5'],['E4','B4']]);}}
  else if(n===60){add(L('共同音保留，只移動需要變化的聲部','Keep common tones; move only what changes'),staff([['C4','E4','G4'],['C4','E4','A4']],{labels:['C','Am']}),'',[['C4','E4','G4'],['C4','E4','A4']]);}
  else if(n===69){add('Dm7 → G7 → Cmaj7',staff([['F4','C5'],['F4','B4'],['E4','B4']],{labels:['3 · 7','7 · 3','3 · 7']}),L('只看三音與七音：F 保留到 G7，C 降到 B；接著 F 降到 E，B 保留。','Thirds and sevenths only: hold F, move C to B; then move F to E and hold B.'),[['F4','C5'],['F4','B4'],['E4','B4']]);}
  else if(n===81){add(L('短動機與重複','A short motif and its repetition'),staff(['C4','D4','G4','C4','D4','G4'],{labels:['C4','D4','G4','C4','D4','G4']}),'',['C4','D4','G4','C4','D4','G4']);}
  else if(n===82||n===83){const ns=n===82?['C4','D4','E4']:['E4','F4','E4'],snd=n===82?[['C3','G3','C4'],['C3','G3','D4'],['C3','G3','E4']]:[['C3','G3','E4'],['C3','G3','F4'],['C3','G3','E4']];add(heading,staff(ns,{accent:[1],connect:true}),n===82?L('在 C 和弦上，D 把 C 與 E 連起來。','Over C major, D connects C and E.'):L('離開 E 再回 E，中間 F 是上鄰音。','Leave E and return to E: F is the upper neighbor.'),snd);}
  else if(n===84){add(L('預備 → 掛留 → 解決','Preparation → suspension → resolution'),staff(['C5','C5','B4'],{labels:['C','G (4)','G (3)'],connect:true}),L('下方標籤是和弦：C 在 C 和弦先預備，延留到 G 和弦形成四度張力，再下行解決至 B（三度）。','Labels below show the chords: prepare C over C major, hold it over G major as a 4th, then resolve down to B (the 3rd).'),[['C4','E4','G4','C5'],['G3','D4','C5'],['G3','D4','B4']]);}
  else if(n===85){add(L('下一和弦的音提早出現','A tone of the next chord arrives early'),staff(['B4','C5','C5'],{labels:['G','G','C'],connect:true}),L('和弦仍是 G 時，C 先在弱位置出現；之後 C 和弦到來。','C arrives at a weak position while G is still sounding, before the C chord arrives.'),[['G3','D4','B4'],['G3','D4','C5'],['C3','G3','C5']]);}
  else if(n===86){add(L('低音 C 持續，上方和聲改變','Bass C stays while harmony changes'),staff([['C3','E3','G3'],['C3','F3','A3'],['C3','G3','B3'],['C3','E3','G3']],{clef:'bass',labels:['C','F/C','G/C','C']}),'',[['C3','E3','G3'],['C3','F3','A3'],['C3','G3','B3'],['C3','E3','G3']]);}
  else if(n===87){add(L('真實模進：全部升全音','Real sequence: every pitch up a whole tone'),staff(['C4','D4','E4','D4','E4','F♯4']),'',['C4','D4','E4','D4','E4','F♯4']);}
  else if(n===88){out.push(`<div class="form-map"><div><b>A</b><span>${L('主題','Theme')}</span></div><div><b>B</b><span>${L('對比','Contrast')}</span></div><div><b>A′</b><span>${L('主題回歸','Theme returns')}</span></div></div>`);add(L('A 的形狀要能被認出','Keep A recognizable'),staff(['C4','E4','G4','G4','E4','C4']),L('示意主題，不是特定樂曲。A′ 可以改裝飾，但仍保留可辨認的核心。','An illustrative theme, not a quoted composition. A′ may change decoration while keeping its recognizable core.'));}
  else if(n===89){add(L('原句','Original'),staff(['C4','D4','E4']),'',['C4','D4','E4']);add(L('每音升全音','Each pitch up a whole tone'),staff(['D4','E4','F♯4']),'',['D4','E4','F♯4']);}
  else if(n===97){add(L('舊附點四分 = 新四分','Old dotted quarter = new quarter'),svg(note(175,83,4,{dot:true})+tag('=',320,91,'time-num')+note(465,83,4)+tag(L('舊拍','Old beat'),175,145,'note-label')+tag(L('新拍','New beat'),465,145,'note-label'),640,175),L('舊四分 120 BPM：舊一拍 0.5 秒，新一拍 0.75 秒，所以新速度是 80 BPM。圖中兩符號以等值重新定義，不按原拍同時讀。','Old quarter = 120 BPM: 0.5 seconds per old beat, 0.75 per new beat, so the new tempo is 80 BPM. The symbols are equated under different beat definitions.'));add(L('共同八分音符對齊（12 格）','Common eighth-note grid (12 eighths)'),timeline([{label:L('舊拍 120','Old 120'),hits:[0,2,4,6,8,10,12]},{label:L('新拍 80','New 80'),hits:[0,3,6,9,12]}],12),L('每格是一個等長的八分音符：舊拍每 2 格一拍，新拍每 3 格一拍（120 ÷ 1.5 = 80 BPM）。','Each cell is one equal eighth note: the old beat takes 2 cells, the new beat takes 3 (120 ÷ 1.5 = 80 BPM).'));}
  else if(n===100){const row=[0,2,1,5,4,8,6,11,7,3,10,9],pc=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'],inv=row.map(x=>(12-x)%12),rev=[...row].reverse(),ri=[...inv].reverse();const rowHtml=(name,arr)=>`<div class="tone-row-head"><h4>${name}</h4>${playButton(arr.map(x=>60+x),.36)}</div><div class="tone-row-cells">${arr.map(x=>`<span><b>${x}</b><small>${pc[x]}</small></span>`).join('')}</div>`;out.push(`<div class="tone-row">${rowHtml('P₀',row)}${rowHtml('I₀',inv)}${rowHtml('R₀',rev)}${rowHtml('RI₀',ri)}<p>${L('與本課示範音訊一致的原創音列。每列包含 0–11 各一次；倒影用 −x mod 12，逆行反轉順序，逆行倒影為兩者結合。','Original tone row matching this lesson’s audio demo. Each row uses 0–11 once; inversion is −x mod 12, retrograde reverses order, and retrograde-inversion combines both.')}</p></div>`);}
  return out.join('');
 }
 function draw(d){if(d.kind==='lesson')return drawLesson(window.ARCO_DATA.levels[d.id-1]);if(d.kind==='staff')return staff(d.notes,d);if(d.kind==='symbol'){let s=[0,1,2,3,4].map(i=>line(30,52+i*14,290,52+i*14,'staff-line')).join('');s+=d.rest?rest(160,80,d.value):note(160,88,d.value,{up:true});return svg(s,320,160,L('觀察符號形狀','Observe the symbol’s shape'));}if(d.kind==='meter')return meter(d.top,d.bottom);if(d.kind==='rhythm')return rhythm(d.values,d);if(d.kind==='keySignature')return keySignature(!!d.flat,d.count||1);if(d.kind==='keyboard')return keyboard(d);return '';}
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
 const COPY={"settings": ["\u8a2d\u5b9a", "Settings"], "close": ["\u95dc\u9589", "Close"], "volume": ["\u8a66\u807d\u97f3\u91cf", "Listening volume"], "sfx": ["\u7b54\u984c\u97f3\u6548", "Answer sounds"], "motion": ["\u52d5\u614b\u6548\u679c", "Animations"], "backup": ["\u9032\u5ea6\u5099\u4efd", "Progress backup"], "backupCopy": ["\u9032\u5ea6\u5132\u5b58\u5728\u6b64\u700f\u89bd\u5668\u3002\u63db\u88dd\u7f6e\u524d\uff0c\u8acb\u5148\u532f\u51fa\u5099\u4efd\u3002", "Progress is saved in this browser. Export a backup before switching devices."], "export": ["\u532f\u51fa\u9032\u5ea6", "Export progress"], "import": ["\u532f\u5165\u9032\u5ea6", "Import progress"], "migrateImport": ["\u532f\u5165\u820a\u7db2\u5740\u7d00\u9304", "Import legacy site data"], "reset": ["\u521d\u59cb\u5316", "Reset"], "resetInfo": ["\u6e05\u9664\u672c\u6a5f\u5b78\u7fd2\u7d00\u9304\u8207\u8a2d\u5b9a\u3002", "Clear local progress and settings."], "about": ["\u95dc\u65bc ARCO", "About ARCO"], "aboutIntro": ["\u6a02\u7406\u6559\u5b78\u7db2\u7ad9", "A music theory learning website"], "aboutBody": ["100 \u7d1a\u8ab2\u7a0b\uff0c\u5f9e\u8a8d\u8b58\u97f3\u7b26\u958b\u59cb\u3002", "100 levels, starting with the basics of notation."], "materials": ["\u6559\u6750\u8207\u6388\u6b0a", "Learning resources and licenses"], "privacy": ["\u9032\u5ea6\u8207\u96b1\u79c1", "Progress and privacy"], "where": ["\u5f9e\u54ea\u88e1\u958b\u59cb\uff1f", "Where will you start?"], "whereCopy": ["\u505a 15 \u984c\u6e2c\u9a57\uff0c\u627e\u5230\u9069\u5408\u7684\u8d77\u9ede\u3002", "Find your starting point with 15 questions."], "placement": ["\u958b\u59cb\u7a0b\u5ea6\u6e2c\u9a57", "Take the placement test"], "first": ["\u5f9e\u7b2c1\u7d1a\u958b\u59cb", "Start at level 1"], "oldImport": ["\u532f\u5165\u820a\u9032\u5ea6", "Import saved progress"], "leaveQuiz": ["\u96e2\u958b\u9019\u6b21\u6311\u6230\uff1f", "Leave this challenge?"], "leaveQuizCopy": ["\u9019\u6b21\u4f5c\u7b54\u5c07\u4e0d\u8a08\u6210\u7e3e\u3002", "This attempt will not count toward your score."], "leavePlacement": ["\u96e2\u958b\u7a0b\u5ea6\u6e2c\u9a57\uff1f", "Leave the placement test?"], "leavePlacementCopy": ["\u9019\u6b21\u672a\u5b8c\u6210\u7684\u6e2c\u9a57\u5c07\u4e0d\u8a08\u5206\u3002", "This unfinished test will not be scored."], "leaveBattle": ["\u96e2\u958b\u9019\u5834\u5c0d\u6230\uff1f", "Leave this duel?"], "leaveBattleCopy": ["\u96e2\u958b\u5c07\u7d50\u675f\u672c\u5c40\u3002\n\u5c0d\u6230\u5012\u6578\u4ecd\u5728\u7e7c\u7e8c\u3002", "Leaving ends this match.\nThe countdown is still running."], "leaveBattleButton": ["\u96e2\u958b\u5c0d\u6230", "Leave duel"], "importTitle": ["\u532f\u5165\u9019\u4efd\u9032\u5ea6\uff1f", "Import this progress?"], "importCopy": ["\u5c07\u53d6\u4ee3\u76ee\u524d\u7684\u5b78\u7fd2\u7d00\u9304\u3002", "This replaces your current learning records."], "resetTitle": ["\u521d\u59cb\u5316 ARCO\uff1f", "Reset ARCO?"], "resetCopy": ["\u672c\u6a5f\u7d00\u9304\u3001\u8a2d\u5b9a\u8207\u81ea\u52d5\u5099\u4efd\u5c07\u6e05\u9664\u3002\n\u7121\u6cd5\u5fa9\u539f\uff0c\u8acb\u5148\u532f\u51fa\u5099\u4efd\u3002", "Local records, settings and automatic backups will be erased.\nThis cannot be undone. Export a backup first."], "cancel": ["\u53d6\u6d88", "Cancel"], "continue": ["\u7e7c\u7e8c\u5b78\u7fd2", "Keep learning"], "copyTitle": ["\u4f60\u7684\u5206\u4eab\uff0c\u5c0d ARCO \u5718\u968a\u5f88\u91cd\u8981\u3002", "Your support means a lot to the ARCO team."], "copyLine1": ["\u8b1d\u8b1d\u4f60\u5e6b\u52a9\u66f4\u591a\u4eba\u627e\u5230\u9019\u88e1\uff0c", "Thank you for helping others find ARCO"], "copyLine2": ["\u4e5f\u7d66\u6211\u5011\u6301\u7e8c\u6539\u9032\u7684\u52d5\u529b\u3002", "and encouraging us to keep improving."], "congrats": ["\u606d\u559c\u5b8c\u6210\u901910\u7d1a\uff01", "Ten levels. Well played!"], "install": ["\u65b0\u589e APP", "Add app"], "new": ["\u65b0\u529f\u80fd", "New feature"], "installHint": ["\u52a0\u5230\u4e3b\u756b\u9762\uff0c\u96a8\u6642\u7e7c\u7e8c\u5b78\u7fd2\u3002", "Add ARCO to your home screen and pick up where you left off."]};
 const t=k=>COPY[k]?.[window.ArcoI18n?.locale==='en'?1:0]||k;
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

 <details class="compact-details backup-details" data-dialog-backup><summary>${t('backup')}</summary><p>${t('backupCopy')}</p><div class="settings-buttons"><button class="btn secondary" data-action="export">${t('export')}</button><button class="btn secondary" data-action="import">${t('import')}</button></div><button type="button" class="btn secondary" style="width:100%;margin-top:10px" data-action="migrate-import">${t('migrateImport')}</button></details>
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
  return `<button type="button" class="icon-button welcome-close" data-action="welcome-dismiss" aria-label="${text("先逛逛首頁")}">${A.icon('close')}</button><div class="welcome-art" aria-hidden="true"><span>ARCO</span><div class="welcome-art-caption">${text("\u628a\u6a02\u7406\uff0c\u5e36\u9032\u6f14\u594f\u3002")}</div></div><div class="welcome-copy"><h1 id="welcome-title">${text("\u5f9e\u9069\u5408\u4f60\u7684\u8d77\u9ede\u958b\u59cb\u3002")}</h1><p>${text("15 \u984c\u627e\u5230\u7a0b\u5ea6\uff0c\u4e5f\u53ef\u76f4\u63a5\u5f9e\u7b2c 1 \u7d1a\u5b78\u8d77\u3002")}</p><div class="welcome-facts"><span>${A.icon('clock')}${text("\u6e2c\u9a57\u4e0d\u9650\u6642")}</span><span>${A.icon('check')}${text("\u6bcf\u95dc\u7b54\u5c0d 8 \u984c\u6649\u7d1a")}</span></div><button class="btn" data-action="placement-start" autofocus>${text("\u958b\u59cb 15 \u984c\u7a0b\u5ea6\u6e2c\u9a57")} ${A.icon('arrow')}</button><button class="btn secondary" data-action="start-from-first">${text("\u4e0d\u6e2c\u9a57\uff0c\u5f9e\u7b2c 1 \u7d1a\u958b\u59cb")}</button><button class="text-button welcome-import" data-action="import">${text("\u532f\u5165\u820a\u9032\u5ea6")}</button><button class="text-button welcome-browse" data-action="welcome-dismiss">${text("先逛逛首頁與鋼琴")}</button></div>`;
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
 document.addEventListener('click',e=>{if(e.target.closest('[data-action="welcome-dismiss"]')){const d=document.getElementById('welcome');if(d?.open)d.close();const st=window.ARCO?.getState?.();if(st&&!st.onboardingSeen){st.onboardingSeen=true;window.ARCO.save();}}});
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
  if(raw.wrong&&typeof raw.wrong==='object')for(const id of Object.keys(raw.wrong)){if(!Q.has(id))continue;const entry=raw.wrong[id];out.wrong[id]={misses:Math.min(999,Math.max(1,Number(entry?.misses)||1)),last:Math.max(0,Number(entry?.last)||0),streak:Math.min(2,Math.max(0,Math.trunc(Number(entry?.streak)||0))),choice:Number.isInteger(entry?.choice)&&entry.choice>=0&&entry.choice<4?entry.choice:null};}
  hydrateBattleQ();
  if(raw.duelWrong&&typeof raw.duelWrong==='object')for(const id of Object.keys(raw.duelWrong)){if(typeof id!=='string'||!id||id.length>64)continue;if(BattleQ.size&&!BattleQ.has(id))continue;const e=raw.duelWrong[id];out.duelWrong[id]={misses:Math.min(999,Math.max(1,Math.trunc(Number(e?.misses)||1))),last:Math.max(0,Number(e?.last)||0),streak:Math.min(2,Math.max(0,Math.trunc(Number(e?.streak)||0))),choice:Number.isInteger(e?.choice)&&e.choice>=0&&e.choice<4?e.choice:null,token:typeof e?.token==='string'?e.token.slice(0,160):''};}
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

 let quiz=null,homeChapter=0,toastTimer,catalogFilter='all',catalogSearch='',catalogStatus='all',reviewChapter='all',reviewSort='recent',lastRemovedMistake=null,currentRoute='',lastAudioButton=null,pendingConfirmation=null;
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
  else if(route==='review')renderReview();
  else if(route==='placement'){if(window.ArcoPlacement)ArcoPlacement.render();else setTimeout(()=>window.ArcoPlacement?.render(),0);}
  else if(route==='duel'){if(window.ARCO_DUEL_DATA){if(window.ArcoDuel)ArcoDuel.render();else setTimeout(()=>window.ArcoDuel?.render(),0);}else{setContent('<div class="empty-state"><p>正在載入對戰題庫…</p></div>');window.ArcoLoader.duelBank().then(()=>{if(currentRoute==='duel')window.ArcoDuel?.render();}).catch(()=>notify('無法載入對戰題庫，請檢查網路後重試。'));}}
  else{location.replace('#home');return;}
  window.ArcoAnalytics?.page(route);
  window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});
 }
 function piano(){
  const naturals=[['C',60,'A'],['D',62,'S'],['E',64,'D'],['F',65,'F'],['G',67,'G'],['A',69,'H'],['B',71,'J'],['C',72,'K']];
  const accidentals=[[12.5,61,'C♯','W'],[25,63,'D♯','E'],[50,66,'F♯','T'],[62.5,68,'G♯','Y'],[75,70,'A♯','U']];
  return `<div class="instrument" aria-label="可試彈的鋼琴"><div class="instrument-top"><div class="instrument-title">${icon('music')}<span>先聽聽看</span></div><button class="text-button" data-action="home-demo">播放 C 大調</button></div><div class="instrument-note"><span class="note-name" id="piano-note">C</span><span class="note-detail" id="piano-detail">中央 C · C4</span></div><div class="piano">${naturals.map(([name,m,kbd])=>`<button class="white-key" data-action="piano" data-midi="${m}" aria-label="彈奏 ${name}${m===72?'5':'4'}"><span class="key-label">${name}</span><kbd class="key-hint" aria-hidden="true">${kbd}</kbd></button>`).join('')}${accidentals.map(([left,m,n,kbd])=>`<button class="black-key" style="left:${left}%" data-action="piano" data-midi="${m}" aria-label="彈奏 ${n}4"><kbd class="key-hint" aria-hidden="true">${kbd}</kbd></button>`).join('')}</div><div class="instrument-bottom"><span>點選琴鍵或按鍵盤 A–K，聽見音與音的距離。</span><span class="key-tag">C major</span></div></div>`;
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

 function renderCatalog(){setContent(`<div class="page-head catalog-head"><div><h1>100 級，慢慢練成你的。</h1><p>每級一個樂理觀念，10 題練習，答對 8 題晉級。</p></div><span class="badge ">${hasStart()?'目前關卡：第 '+unlock()+' 級':'測驗找起點，或從第 1 級開始'}</span></div>${!hasStart()?`<div class="release-notice"><p>可先測驗找到起點，也能不測驗，直接從第 1 級學起。之後每關答對 8 題晉級。</p><div class="notice-actions"><button class="btn" data-action="placement-start">開始 15 題測驗 ${icon('arrow')}</button><button class="btn secondary" data-action="start-from-first">從第 1 級開始</button></div></div>`:''}<div class="toolbar"><div class="search-box">${icon('search')}<input id="course-search" type="search" value="${escape(catalogSearch)}" placeholder="搜尋主題或級數，例如：和弦、72" aria-label="搜尋課程"></div><select id="chapter-filter" aria-label="篩選課程階段"><option value="all">全部階段</option>${D.chapters.map(c=>`<option value="${c.id}" ${String(c.id)===catalogFilter?'selected':''}>${String(c.id+1).padStart(2,'0')} ${escape(c.title)}</option>`).join('')}</select><select id="status-filter" aria-label="篩選學習狀態"><option value="all">全部狀態</option><option value="passed" ${catalogStatus==='passed'?'selected':''}>已通過</option><option value="unpassed" ${catalogStatus==='unpassed'?'selected':''}>尚未通過</option><option value="open" ${catalogStatus==='open'?'selected':''}>可直接進入</option><option value="placement" ${catalogStatus==='placement'?'selected':''}>測驗開放</option></select><span class="result-count" id="catalog-count"></span></div><div id="catalog-results"></div>`);updateCatalog();}
 function updateCatalog(){const term=catalogSearch.trim().toLowerCase();let count=0;let html='';for(const c of D.chapters){if(catalogFilter!=='all'&&String(c.id)!==catalogFilter)continue;const levels=D.levels.filter(l=>l.chapter===c.id&&(!term||(String(l.id)===term||`${l.title} ${l.english} ${window.ArcoI18n?.t(l.title)||''}`.toLowerCase().includes(term)))&&(catalogStatus==='all'||(catalogStatus==='open'?accessible(l.id):catalogStatus==='placement'?placementOpen(l.id):catalogStatus==='passed'?(scoreMap()[l.id]||0)>=8:(scoreMap()[l.id]||0)<8)));if(!levels.length)continue;count+=levels.length;html+=`<section class="catalog-section"><div class="catalog-section-head"><span class="chapter-num">${String(c.id+1).padStart(2,'0')}</span><div><h2>${escape(c.title)}</h2><p>${escape(c.description)}</p></div></div><div class="course-grid">${levels.map(courseCard).join('')}</div></section>`;}$('#catalog-count').textContent=`${count} 個課程`;$('#catalog-results').innerHTML=html||`<div class="empty-state">${icon('search')}<h2>還沒有符合的課程</h2><p>試著縮短關鍵字，或將階段與狀態改成全部。</p><button class="btn secondary" data-action="clear-search">清除篩選</button></div>`;}
 function staffView(s){if(!s)return '';const y=110-s.step*7,ledger=[];for(let i=-2;i>=s.step;i-=2)ledger.push(i);for(let i=10;i<=s.step;i+=2)ledger.push(i);const up=s.step<4;return `<svg viewBox="0 0 280 155" class="staff" role="img" aria-label="${s.clef==='bass'?'低':'高'}音譜表，音符位於自最下方線起算第 ${s.step} 個半線距"><title>請依音符在五線譜的位置讀出音名</title>${[0,2,4,6,8].map(i=>`<path d="M22 ${110-i*7}H258"/>`).join('')}<text x="33" y="${s.clef==='bass'?100:110}" font-size="${s.clef==='bass'?68:82}">${s.clef==='bass'?'𝄢':'𝄞'}</text>${ledger.map(i=>`<path d="M132 ${110-i*7}h36"/>`).join('')}<ellipse cx="150" cy="${y}" rx="9" ry="6" transform="rotate(-18 150 ${y})"/><path d="M${up?158:142} ${y}v${up?-36:36}" stroke-width="1.8"/></svg>`;}
 const sourceLink=(url,label)=>`<a class="source-link" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)} ${icon('external')}</a>`;
 function audioCard(demo,kind='lesson',id=''){return `<div class="audio-card"><div class="audio-head"><button class="play-button" data-action="play-audio" data-kind="${kind}" data-id="${escape(id)}" aria-label="播放示範">${icon('play')}</button><strong>聽聽這個例子</strong></div><p>${escape(demo.label)}</p><p class="audio-note">合成示範</p></div>`;}
function lessonExplanation(text){return `<p>${escape(text)}</p>`;}
 function lessonStep(number,title,id){return `<div class="lesson-section-heading"><span class="lesson-step" aria-hidden="true">${number}</span><h2${id?` id="${id}"`:''}>${title}</h2></div>`;}
function renderLesson(id){
  const l=lesson(id);if(!l){go('courses');return;}if(!hasStart()){placementGate();return;}
  if(!accessible(id)){setContent(`<div class="empty-state">${icon('lock')}<h1>這一級還沒解鎖</h1><p>請先完成目前的第 ${unlock()} 級，答對至少 8 題後解鎖下一關。</p><div class="empty-actions"><button class="btn" data-action="lesson" data-id="${unlock()}">前往第 ${unlock()} 級 ${icon('arrow')}</button><a class="btn secondary" href="#courses">返回課程路線</a></div></div>`);return;}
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
     ${l.quickRule?`<div class="lesson-quick-rule"><strong>一秒記法</strong><p>${escape(l.quickRule)}</p></div>`:''}
     ${l.teaching?.length?`<div class="concept-stack teaching-sequence">${l.teaching.map((t,i)=>`<section class="concept-explanation"><h3><span class="teaching-index">${i+1}</span>${escape(t.heading)}</h3><p>${escape(t.text)}</p></section>`).join('')}</div>`:`<div class="lesson-keypoint"><h3>本課重點</h3><p>${escape(l.summary)}</p></div><div class="concept-stack teaching-sequence">${l.understand.map((t,i)=>`<section class="concept-explanation"><h3><span class="teaching-index">${i+1}</span>${['核心觀念','進階理解','實戰應用'][i]||'補充重點'}</h3>${lessonExplanation(t)}</section>`).join('')}</div>`}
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
    <nav class="lesson-pager" aria-label="切換鄰近課程">${id>1?`<button type="button" class="lesson-pager-btn is-prev" data-action="lesson" data-id="${id-1}">${icon('back')}<span><small>上一級</small><strong>${String(id-1).padStart(2,'0')} ${escape(lesson(id-1).title)}</strong></span></button>`:'<span class="lesson-pager-empty" aria-hidden="true"></span>'}${id<100?`<button type="button" class="lesson-pager-btn is-next ${accessible(id+1)?'':'is-locked'}" data-action="lesson" data-id="${id+1}"><span><small>下一級</small><strong>${String(id+1).padStart(2,'0')} ${escape(lesson(id+1).title)}</strong></span>${icon(accessible(id+1)?'arrow':'lock')}</button>`:''}</nav>
   </article><div class="lesson-sidebar"><div class="lesson-cover" aria-hidden="true"><img src="${ArcoVisual.art[chapterArt(l.chapter)]}" alt="" width="2172" height="724"><div class="lesson-cover-caption"><span>${String(id).padStart(2,'0')}<small>${escape(c.english)}</small></span></div></div>
    <aside id="lesson-challenge" class="lesson-aside" tabindex="-1" aria-labelledby="lesson-challenge-title">${lessonStep(number('lesson-challenge'),'開始挑戰','lesson-challenge-title')}<p class="challenge-intro">理解後，用 10 題確認自己。</p><div class="challenge-metrics"><div><strong>10<span> 題</span></strong><span>每級題數</span></div><div><strong>8<span> 題</span></strong><span>答對即可過關</span></div></div><div class="aside-stat"><span>作答時間</span><strong>不限時</strong></div><div class="aside-stat"><span>最佳成績</span><strong>${scoreMap()[id]!==undefined?scoreMap()[id]+' / 10':'尚未挑戰'}</strong></div><button class="btn light" data-action="start-quiz" data-id="${id}">開始 10 題挑戰 ${icon('arrow')}</button><p class="challenge-note">${skipped?'測驗已開放本課，可隨時複習。':'答錯可以回教材找原因，再重新挑戰。'}</p>${l.showWorkshop?'<button class="text-button aside-practice" data-action="lesson-anchor" data-target="lesson-practice">先做互動實作</button>':''}</aside>
    ${id<100?`<div class="aside-next"><span>下一級</span><button data-action="lesson" data-id="${id+1}">${String(id+1).padStart(2,'0')} ${escape(lesson(id+1).title)} ${icon(accessible(id+1)?'arrow':'lock')}<span class="sr-only">${accessible(id+1)?'可直接進入':'未解鎖'}</span></button></div>`:''}<a class="text-button all-courses-link" href="#courses">${icon('back')}返回所有課程</a>
   </div></div>
   <nav class="lesson-mobile-bar" aria-label="課程快速操作"><button type="button" class="lesson-mobile-step" data-action="lesson" data-id="${Math.max(1,id-1)}" ${id<=1?'disabled':''} aria-label="${id>1?'上一級':'已為第一級'}">${icon('back')}<span>上一級</span></button><button type="button" class="btn small lesson-mobile-cta" data-action="start-quiz" data-id="${id}">開始 10 題挑戰 ${icon('arrow')}</button><button type="button" class="lesson-mobile-step ${id<100&&!accessible(id+1)?'is-locked':''}" data-action="lesson" data-id="${Math.min(100,id+1)}" ${id>=100?'disabled':''} aria-label="${id<100?'下一級':'已為最後一級'}"><span>下一級</span>${icon(id<100&&!accessible(id+1)?'lock':'arrow')}</button></nav>
   </div>`);
  if(l.showWorkshop){if(window.ArcoPractice)ArcoPractice.mount(l);else setTimeout(()=>window.ArcoPractice?.mount(l),0);}
 } function startQuiz(id,review=false,battleReview=false){if(!hasStart()&&!battleReview){go('placement');return;}stopAudio();let items;if(review){if(battleReview&&!hydrateBattleQ().size){ensureBattleQ().then(()=>startQuiz(id,review,battleReview)).catch(()=>notify('無法載入對戰題庫，請重試。'));return;}const bucket=battleReview?S.duelWrong:S.wrong,map=battleReview?BattleQ:Q;const pool=Object.keys(bucket).filter(k=>map.has(k)&&(reviewChapter==='all'||Math.floor((map.get(k).level-1)/10)===Number(reviewChapter)));items=shuffle(pool).slice(0,10).map(k=>map.get(k)).filter(Boolean);if(!items.length){notify(reviewChapter==='all'?'目前沒有待複習的錯題。':'篩選結果目前沒有錯題。');return;}}else{if(!accessible(id)){notify('請先通過目前關卡，再解鎖下一級。');return;}items=lesson(id).questions.map(q=>Q.get(q.id));}
  quiz={token:'course:'+Date.now()+':'+Math.random().toString(36).slice(2),level:id,review,battleReview,test:false,index:0,questions:items.map(q=>({...q,order:shuffle([0,1,2,3])})),answers:[],finished:false,committed:false};window.ArcoAnalytics?.track('quiz_start',{level:id,mode:review?(battleReview?'battle_review':'course_review'):'course'});go('quiz');
 }
 function questionMarkup(q,answered=null){const answeredFlag=answered!==null;return `<h1 id="question-heading">${escape(q.prompt)}</h1>${window.ArcoNotation.question(q)}${q.audio?audioCard(q.audio,'question',q.id):''}<div class="options" role="group" aria-label="答案選項">${q.order.map((original,j)=>`<button class="option ${answeredFlag?(original===q.correct?'correct':original===answered?'wrong':'dim'):''}" data-action="answer" data-choice="${original}" ${answeredFlag?'disabled':''}><span class="letter">${'ABCD'[j]}</span><span class="option-copy">${escape(q.options[original])}</span>${answeredFlag&&original===q.correct?icon('check'):answeredFlag&&original===answered?icon('close'):''}</button>`).join('')}</div>`;}
 function renderQuiz(){if(!quiz)return;const q=quiz.questions[quiz.index],a=quiz.answers[quiz.index],done=a!==undefined;const correct=quiz.answers.filter(x=>x.correct).length;
  setContent(`<div class="quiz-wrap"><div class="quiz-top"><button class="text-button" data-action="leave-quiz">${icon('back')}${quiz.review?'返回錯題本':'返回課程'}</button><div class="quiz-meta"><b>${quiz.review?(quiz.battleReview?'對戰錯題複習':'課程錯題複習'):'第 '+quiz.level+' 級 · '+escape(lesson(quiz.level).title)}</b><br>${quiz.review?'複習不影響過關':'正式闖關'} · 不限時</div></div><div class="question-progress" aria-label="已作答 ${quiz.answers.length} 題，共 ${quiz.questions.length} 題" style="grid-template-columns:repeat(${quiz.questions.length},1fr)">${quiz.questions.map((_,i)=>`<i class="${quiz.answers[i]?(quiz.answers[i].correct?'right':'wrong'):i===quiz.index?'current':''}"></i>`).join('')}</div><article class="quiz-card"><div class="question-label"><span>第 ${quiz.index+1} 題 / ${quiz.questions.length}</span><span>已答對 ${correct} 題</span></div><div class="question-phase">${escape(q.phase||'觀念練習')}</div>${questionMarkup(q,done?a.choice:null)}${done?`<div class="answer-feedback ${a.correct?'':'bad'}" tabindex="-1" role="status"><strong>${a.correct?'答對了。':'這題先記下來。'}</strong><p>${!a.correct?'正確答案：'+escape(q.options[q.correct])+'。 ':''}${escape(q.explanation)}</p>${quiz.review&&a.correct?`<p class="review-streak-note">${a.reviewGraduated?'連續答對 2 次，已移出錯題本。':'連續答對 1 / 2 次，下次再答對即可移出錯題本。'}</p>`:''}</div>`:''}<div class="quiz-bottom"><p class="hint">${done?'':'鍵盤 1–4 作答'}</p>${done?`<button class="btn" data-action="next-question">${quiz.index===quiz.questions.length-1?'查看結果':'下一題'} ${icon('arrow')}</button>`:''}</div></article></div>`);
  if(done)$('[data-action="next-question"]')?.focus({preventScroll:true});
 }
 function answer(choice){if(!quiz||quiz.finished||quiz.answers[quiz.index]!==undefined||!Number.isInteger(choice)||choice<0||choice>3)return;const q=quiz.questions[quiz.index],correct=choice===q.correct;const bucket=quiz.battleReview?S.duelWrong:S.wrong;let reviewGraduated=false,reviewStreak=0;if(!correct){const prev=bucket[q.id];bucket[q.id]={...prev,misses:Math.min(999,(prev?.misses||0)+1),last:Date.now(),streak:0,choice};}else if(quiz.review&&bucket[q.id]){reviewStreak=(bucket[q.id].streak||0)+1;if(reviewStreak>=2){delete bucket[q.id];reviewGraduated=true;}else{bucket[q.id]={...bucket[q.id],streak:reviewStreak,last:Date.now()};}}quiz.answers.push({choice,correct,reviewGraduated,reviewStreak});save();stopAudio();ArcoAudio.effect(correct);renderQuiz();}
 function nextQuestion(){if(!quiz||!quiz.answers[quiz.index])return;stopAudio();if(quiz.index<quiz.questions.length-1){quiz.index++;renderQuiz();$('#question-heading')?.scrollIntoView({block:'nearest'});}else{finishQuiz();go('result');}}
 function finishQuiz(){if(!quiz||quiz.committed||quiz.answers.length!==quiz.questions.length)return;quiz.finished=true;quiz.committed=true;const score=quiz.answers.filter(a=>a.correct).length;quiz.score=score;if(!quiz.review){const bucket='best';S[bucket][quiz.level]=Math.max(score,S[bucket][quiz.level]||0);S.attempts.push({level:quiz.level,score,test:quiz.test,at:Date.now()});S.attempts=S.attempts.slice(-300);}save();window.ArcoAnalytics?.track('quiz_complete',{level:quiz.level,score,total:quiz.questions.length,passed:score>=8,mode:quiz.review?(quiz.battleReview?'battle_review':'course_review'):'course'});}
 function answerReview(q,a,i){return `<details class="answer-item ${a.correct?'':'bad'}" ${a.correct?'':'open'}><summary><span class="answer-status">${a.correct?'答對':'再練'}</span><span>${i+1}. ${escape(q.prompt)}</span></summary><div class="answer-detail">${window.ArcoNotation.question(q)}<p>正確答案：${escape(q.options[q.correct])}</p>${!a.correct?`<p class="muted">你的答案：${escape(q.options[a.choice]??'未作答')}</p>`:''}<p class="muted">${escape(q.explanation)}</p></div></details>`;}
 function renderResult(){if(!quiz)return;const passed=quiz.score>=8,title=quiz.review?'再練一次，就更清楚。':passed?'這一級，通過了。':'再練一次，就會更熟。';
  const graduated=quiz.review?quiz.answers.filter(a=>a.reviewGraduated).length:0;
  let description=quiz.review?`已複習 ${quiz.questions.length} 題，其中 ${graduated} 題連續答對 2 次並移出錯題本。`:passed?(quiz.level===100?'你已完成這一級的全部練習。':'第 '+(quiz.level+1)+' 級已解鎖。準備好再繼續。'):`答對 ${quiz.score} 題，還差 ${8-quiz.score} 題到達過關門檻。看一下原因，再挑戰一次。`;
  const hasMoreReview=quiz.review?Object.keys(quiz.battleReview?S.duelWrong:S.wrong).length>0:true;
  setContent(`<div class="quiz-wrap"><a class="text-button" href="${quiz.review?'#review':'#lesson/'+quiz.level}">${icon('back')}${quiz.review?'返回錯題本':'返回課程'}</a><section class="result-hero"><div class="score-circle"><strong>${quiz.score}</strong><span>/ ${quiz.questions.length} 題答對</span></div><div><h1>${title}</h1><p>${description}</p><div class="result-actions">${!quiz.review&&passed&&quiz.level<100?`<button class="btn light" data-action="lesson" data-id="${quiz.level+1}">前往第 ${quiz.level+1} 級 ${icon('arrow')}</button>`:''}${hasMoreReview?`<button class="btn ${!quiz.review&&passed&&quiz.level<100?'secondary result-secondary':'light'}" data-action="${quiz.review?(quiz.battleReview?'battle-review-quiz':'review-quiz'):'start-quiz'}" data-id="${quiz.level}">${quiz.review?'繼續複習':'再練這一級'}</button>`:''}<a class="btn secondary result-secondary" href="#courses">查看課程路線</a></div></div></section><div class="section-heading"><div><h2>作答回顧</h2><p>展開查看解析。</p></div><a class="text-button" href="#review">錯題本 ${icon('arrow')}</a></div><div class="answer-list">${quiz.questions.map((q,i)=>answerReview(q,quiz.answers[i],i)).join('')}</div></div>`);
  if(!quiz.review&&!quiz.resultNotified){quiz.resultNotified=true;const celebrating=window.ArcoEngagement?.onCourseResult({level:quiz.level,score:quiz.score,token:quiz.token});if(!celebrating)document.dispatchEvent(new CustomEvent('arco:result',{detail:{kind:passed?'course-pass':'course-fail',token:quiz.token}}));}
 }
function recordBattleMistake(q,answer,token){
  hydrateBattleQ();
  if(!q||!BattleQ.has(q.id)||!answer||answer.correct===true)return;
  const previous=S.duelWrong[q.id];if(previous?.token===token)return;
  S.duelWrong[q.id]={misses:Math.min(999,(previous?.misses||0)+1),last:Date.now(),streak:0,choice:Number.isInteger(answer.choice)&&answer.choice>=0&&answer.choice<4?answer.choice:null,token:String(token).slice(0,160)};save();
 }
 function renderReview(){
  hydrateBattleQ();
  if(Object.keys(S.duelWrong).length&&!BattleQ.size){
   ensureBattleQ().then(()=>{if(currentRoute==='review')renderReview();}).catch(()=>{});
  }
  const chCounts=new Map();
  for(const [bucket,map] of [[S.wrong,Q],[S.duelWrong,BattleQ]]){
   for(const id of Object.keys(bucket)){const q=map.get(id);if(!q)continue;const ch=Math.floor((q.level-1)/10);chCounts.set(ch,(chCounts.get(ch)||0)+1);}
  }
  const totalMistakes=Object.keys(S.wrong).length+Object.keys(S.duelWrong).length;
  const topWeak=[...chCounts.entries()].sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,3);
  const toolbar=totalMistakes?`<div class="review-toolbar"><select id="review-chapter-filter" aria-label="依章節篩選錯題"><option value="all" ${reviewChapter==='all'?'selected':''}>全部章節</option>${D.chapters.map(c=>`<option value="${c.id}" ${String(c.id)===reviewChapter?'selected':''}>${String(c.id+1).padStart(2,'0')} ${escape(c.title)}</option>`).join('')}</select><select id="review-sort-filter" aria-label="排序錯題"><option value="recent" ${reviewSort==='recent'?'selected':''}>最近答錯</option><option value="weak" ${reviewSort==='weak'?'selected':''}>最容易錯優先</option></select>${topWeak.length?`<div class="review-weak-strip" role="group" aria-label="最常出錯章節"><span class="review-weak-label">最常出錯章節</span>${topWeak.map(([ch,cnt])=>`<button type="button" class="review-weak-chip ${String(ch)===reviewChapter?'active':''}" data-action="review-filter-chapter" data-chapter="${ch}" aria-pressed="${String(ch)===reviewChapter}">${String(ch+1).padStart(2,'0')} ${escape(D.chapters[ch].title)} · ${cnt} 題</button>`).join('')}${reviewChapter!=='all'?`<button type="button" class="text-button review-reset-filter" data-action="review-filter-chapter" data-chapter="all">顯示全部</button>`:''}</div>`:''}</div>`:'';
  const undoBanner=lastRemovedMistake?`<div class="review-undo-banner" role="status"><span>已移出一題錯題，可隨時復原。</span><button type="button" class="btn secondary small" data-action="undo-mistake">復原</button></div>`:'';
  const list=(bucket,map,battle)=>{if(battle&&Object.keys(bucket).length&&!map.size)return `<section class="notebook-section battle-notebook" id="battle-mistakes"><div class="section-heading"><div><h2>對戰錯題</h2><p>正在載入題庫…</p></div></div></section>`;const allIds=Object.keys(bucket).filter(id=>map.has(id));const ids=allIds.filter(id=>reviewChapter==='all'||Math.floor((map.get(id).level-1)/10)===Number(reviewChapter)).sort((a,b)=>reviewSort==='weak'?((bucket[a].streak||0)-(bucket[b].streak||0)||(bucket[b].misses||1)-(bucket[a].misses||1)||(bucket[a].last||0)-(bucket[b].last||0)):((bucket[b].last||0)-(bucket[a].last||0)));return `<section class="notebook-section ${battle?'battle-notebook':'course-notebook'}" id="${battle?'battle-mistakes':'course-mistakes'}"><div class="section-heading"><div><h2>${battle?'對戰錯題':'課程錯題'}</h2><p>${ids.length} 題待複習</p></div>${ids.length?`<button class="btn secondary small" data-action="${battle?'battle-review-quiz':'review-quiz'}">複習 ${Math.min(10,ids.length)} 題 ${icon('arrow')}</button>`:''}</div>${ids.length?`<div class="answer-list">${ids.map(id=>{const q=map.get(id),l=lesson(q.level),entry=bucket[id],st=entry.streak||0;const hasChoice=Number.isInteger(entry.choice)&&entry.choice>=0&&entry.choice<q.options.length;return `<article class="answer-item review-row" data-notebook-qid="${escape(id)}"><div class="review-row-head"><span>第 ${q.level} 級 · ${escape(l.title)}</span><span>／答錯 ${entry.misses} 次</span><span class="review-mastery ${st?'is-half':''}">精通進度 ${st} / 2</span></div><h3>${escape(q.prompt)}</h3>${window.ArcoNotation.question(q)}${(battle||hasChoice)?`<p class="review-your-answer">你的答案：${escape(hasChoice?q.options[entry.choice]:'未作答（逾時）')}</p>`:''}<p class="correct-answer">正確答案：${escape(q.options[q.correct])}</p><p>${escape(q.explanation)}</p><div class="review-actions"><button class="text-button" data-action="lesson" data-id="${q.level}">${accessible(q.level)?'回到這一課':'查看課程（尚未解鎖）'} ${icon('arrow')}</button>${q.audio?`<button class="text-button" data-action="play-audio" data-kind="${battle?'duel':'review'}" data-id="${escape(id)}">${icon('play')}重聽示範</button>`:''}<button class="text-button" data-action="${battle?'battle-mastered':'mastered'}" data-id="${escape(id)}">${icon('check')}已經弄懂，移出錯題本</button></div></article>`;}).join('')}</div>`:`<div class="empty-state compact-empty">${icon('check')}<p>${reviewChapter!=='all'&&allIds.length?'篩選結果目前沒有錯題。':battle?'對戰答錯或逾時的題目會留在這裡。':'目前沒有待複習的課程錯題。'}</p></div>`}</section>`;};
  const courseEmpty=!hasStart()&&!Object.keys(S.wrong).length?`<section class="notebook-section course-notebook" id="course-mistakes"><div class="section-heading"><div><h2>課程錯題</h2><p>尚未設定課程起點</p></div></div><div class="empty-state compact-empty review-gate-card">${icon('placement')}<div><p>先透過程度測驗或從第 1 級開始，即可記錄課程錯題；下方對戰錯題已可直接複習。</p><div class="studio-actions"><button class="btn small" data-action="placement-start">開始 15 題測驗 ${icon('arrow')}</button><button class="btn secondary small" data-action="start-from-first">從第 1 級開始</button></div></div></div></section>`:list(S.wrong,Q,false);
  setContent(`<div class="page-head"><div><h1>錯題本</h1><p>連續答對 2 次即可移出錯題本，也可手動標記已弄懂。</p></div></div>${undoBanner}${toolbar}${courseEmpty}${list(S.duelWrong,BattleQ,true)}`);
 } function openSettings(){
  const dialog=$('#settings');dialog.dataset.compact='settings';dialog.dataset.noTranslate='';
  dialog.innerHTML=window.ArcoDialogs.settings(S);if(!dialog.open)dialog.showModal();
 }

 function resetInMemory(){
  window.ArcoMusic?.reset();
  window.ArcoI18n?.reset();window.ArcoDuel?.resetPreferences();window.ArcoPlacement?.leaveRoute(true);window.ArcoPractice?.reset();stopAudio();
  S=fresh();quiz=null;loadedProgress=false;homeChapter=0;catalogFilter='all';catalogSearch='';catalogStatus='all';reviewChapter='all';currentRoute='';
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
  else if(a==='review-filter-chapter'){reviewChapter=el.dataset.chapter||'all';renderReview();}
  else if(a==='battle-mastered'){if(S.duelWrong[el.dataset.id]){lastRemovedMistake={battle:true,id:el.dataset.id,entry:{...S.duelWrong[el.dataset.id]}};delete S.duelWrong[el.dataset.id];save();renderReview();notify('已移出錯題本，可點上方「復原」。');}}
  else if(a==='mastered'){if(S.wrong[el.dataset.id]){lastRemovedMistake={battle:false,id:el.dataset.id,entry:{...S.wrong[el.dataset.id]}};delete S.wrong[el.dataset.id];save();renderReview();notify('已移出錯題本，可點上方「復原」。');}}
  else if(a==='undo-mistake'){if(lastRemovedMistake){const {battle,id,entry}=lastRemovedMistake;lastRemovedMistake=null;(battle?S.duelWrong:S.wrong)[id]=entry;save();renderReview();notify('已復原錯題。');}}
  else if(a==='export')exportProgress();else if(a==='import')$('#import-file').click();
  else if(a==='migrate-import'){closeDialog();window.ArcoMigrate?.openImportModal({routeMode:false});}
  else if(a==='factory-reset'){closeDialog();confirmAction({title:'恢復原廠設定？',message:'將清除這個瀏覽器的 ARCO 測驗結果、課程進度、錯題、練習紀錄、偏好與自動備份。無法復原，請先匯出進度備份。',confirmText:'確定初始化',cancelText:'保留紀錄',onConfirm:factoryReset});}

 });
 document.addEventListener('input',e=>{if(e.target.id==='course-search'){catalogSearch=e.target.value;updateCatalog();}else if(e.target.id==='setting-volume'){S.volume=Number(e.target.value)/100;save();}});
 document.addEventListener('change',e=>{
  if(e.target.id==='chapter-filter'){catalogFilter=e.target.value;updateCatalog();}
  else if(e.target.id==='status-filter'){catalogStatus=e.target.value;updateCatalog();}
  else if(e.target.id==='review-chapter-filter'){reviewChapter=e.target.value;renderReview();}
  else if(e.target.id==='review-sort-filter'){reviewSort=e.target.value==='weak'?'weak':'recent';renderReview();}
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
 const homePianoKeys={a:60,w:61,s:62,e:63,d:64,f:65,t:66,g:67,y:68,h:69,u:70,j:71,k:72};
 document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
  if(currentRoute==='home'){const m=homePianoKeys[e.key.toLowerCase()];if(m!==undefined){e.preventDefault();stopAudio();markKey([m]);ArcoAudio.key(m);const keyEl=document.querySelector(`.piano [data-midi="${m}"]`);if(keyEl){clearTimeout(keyEl._t);keyEl._t=setTimeout(()=>keyEl.classList.remove('active'),350);}return;}}
  if(currentRoute==='quiz'&&quiz&&!quiz.finished){if(/^[1-4]$/.test(e.key)&&quiz.answers[quiz.index]===undefined){e.preventDefault();answer(quiz.questions[quiz.index].order[Number(e.key)-1]);}else if(e.key==='Enter'&&quiz.answers[quiz.index]!==undefined&&e.target===document.body){e.preventDefault();nextQuestion();}}
 });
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
 const sharpNames=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
 const flatNames=['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B'];
 const sharpLessons=new Set([3,29,31,33,38,39,40,44,74,96]);
 const flatLessons=new Set([34,37,43,62,63,64,65,80,91,92,93,94]);
 let session=null;
 const spellingFor=t=>{if(sharpLessons.has(t.id))return sharpNames;if(flatLessons.has(t.id))return flatNames;const p=String(t.w?.prompt||'');if(p.includes('♯')&&!p.includes('♭'))return sharpNames;if(p.includes('♭')&&!p.includes('♯'))return flatNames;return compact;};
 const label=m=>(session?spellingFor(session):compact)[m%12]+(Math.floor(m/12)-1);
 function record(){const s=A.getState();s.practices=s.practices||{};return s.practices[session.id]||(s.practices[session.id]={verified:false,steps:[false,false,false],at:0});}
 function mount(l){if(!l.showWorkshop||!l.workshop||!$('#practice-studio'))return;if(!session||session.id!==l.id){let octave=4,span=1;if(l.workshop.kind==='keys'&&l.workshop.target?.length){const minOct=Math.floor(Math.min(...l.workshop.target)/12)-1,maxOct=Math.floor(Math.max(...l.workshop.target)/12)-1;span=maxOct>minOct?2:1;octave=Math.min(span===2?5:6,Math.max(2,minOct));}session={id:l.id,w:l.workshop,notes:[],selected:[],choice:null,octave,span,bpm:l.workshop.bpm||80,feedback:'',correct:false};}draw();}
 function rhythmCellMeta(t,i){
  const w=t.w;
  if(t.id===19){const subs=['第 1 組','拍內','第 2 組','拍內','第 3 組','拍內','拍內'],mains=['1','2','1','2','1','2','3'];return {start:[0,2,4].includes(i),sub:subs[i]||'拍內',main:mains[i]||String(i+1)};}
  if(w.gridPerBeat===2&&w.group===2){const b=Math.floor(i/2)+1,start=i%2===0;return {start,sub:start?'第 '+b+' 拍':'反拍',main:start?String(b):'&'};}
  if(w.gridPerBeat===4&&w.group===4){const b=Math.floor(i/4)+1,r=i%4,start=r===0;return {start,sub:start?'第 '+b+' 拍':'細分',main:start?String(b):['','e','&','a'][r]};}
  if(w.gridPerBeat===3&&w.group===3){const b=Math.floor(i/3)+1,r=i%3,start=r===0;if(t.id===15)return {start,sub:start?'第 '+b+' 大拍':'細分',main:String(i+1)};return {start,sub:start?'第 '+b+' 拍':'細分',main:start?String(b):['','la','li'][r]};}
  if(w.gridPerBeat===1){const bar=Math.floor(i/4)+1,b=(i%4)+1;return {start:i%4===0,sub:i%4===0?'第 '+bar+' 小節':'拍',main:String(b)};}
  return {start:!!(w.group&&i%w.group===0),sub:'格',main:String(i+1)};
 }
 function draw(){if(!session||!$('#practice-studio'))return;const t=session,w=t.w,r=record();
 let controls='';
 const whiteDefs=[[0,'C','A','K'],[2,'D','S','L'],[4,'E','D',';'],[5,'F','F',''],[7,'G','G',''],[9,'A','H',''],[11,'B','J','']];
 const blackDefs=[[1,'C♯','D♭',1,'W','O'],[3,'D♯','E♭',2,'E','P'],[6,'F♯','G♭',4,'T',''],[8,'G♯','A♭',5,'Y',''],[10,'A♯','B♭',6,'U','']];
 if(w.kind==='keys'){
  const span=t.span===2?2:1,totalW=7*span,octOpts=span===2?[2,3,4,5]:[2,3,4,5,6],sp=spellingFor(t);
  let whites='',blacks='';
  for(let o=0;o<span;o++){
   const oct=t.octave+o;
   whites+=whiteDefs.map(([i,n,k0,k1])=>{const midi=(oct+1)*12+i,inTray=t.notes.includes(midi),kbd=o===0?k0:k1;return `<button type="button" class="practice-key white-key ${inTray?'in-tray':''}" data-action="practice-key" data-midi="${midi}" aria-label="輸入 ${names[i]} 第 ${oct} 八度"><span class="key-label">${n}<small>${oct}</small></span>${kbd?`<kbd class="key-hint" aria-hidden="true">${kbd}</kbd>`:''}</button>`;}).join('');
   blacks+=blackDefs.map(([i,sharp,flat,slot,k0,k1])=>{const midi=(oct+1)*12+i,inTray=t.notes.includes(midi),left=((o*7+slot)/totalW*100).toFixed(4),kbd=o===0?k0:k1,pri=sp===flatNames?flat:sharp,sec=sp===flatNames?sharp:flat;return `<button type="button" class="practice-key black-key ${inTray?'in-tray':''}" style="left:${left}%" data-action="practice-key" data-midi="${midi}" aria-label="輸入 ${names[i]} 第 ${oct} 八度"><span class="key-label">${pri}<small>${sec}</small></span>${kbd?`<kbd class="key-hint" aria-hidden="true">${kbd}</kbd>`:''}</button>`;}).join('');
  }
  controls=`<div class="studio-tools"><label>琴鍵音域 <select id="practice-octave" aria-label="琴鍵八度">${octOpts.map(n=>`<option value="${n}" ${n===t.octave?'selected':''}>${span===2?`第 ${n}–${n+1} 八度`:`第 ${n} 八度`}</option>`).join('')}</select></label><span>${w.mode==='chord'?'和弦：音級核對，不限八度':w.mode==='voicing'?'配置：須彈出正確的八度與音高（點擊順序不限）':'旋律：順序與八度都要相符'}</span></div><div class="practice-piano-wrap"><div class="practice-piano ${span===2?'is-two-octave':''}" role="group" aria-label="音高琴鍵">${whites}${blacks}</div></div><div class="note-tray" aria-label="目前輸入的音">${t.notes.length?t.notes.map((n,i)=>`<button class="note-chip" data-action="practice-remove" data-index="${i}" aria-label="移除第 ${i+1} 個音 ${label(n)}">${E(label(n))}<span aria-hidden="true">×</span></button>`).join(''):'<span class="muted">點選琴鍵，建立你的音型。點已輸入的音可移除。</span>'}</div>`;
 }
 else if(w.kind==='rhythm')controls=`<p class="studio-help">每格的時值依上方題目；只標「重新起音」的位置。深色為已選，空格仍保留時間。</p><div class="rhythm-grid-wrap"><div class="rhythm-grid" style="--steps:${w.steps}" role="group" aria-label="節奏起音格">${Array.from({length:w.steps},(_,i)=>{const meta=rhythmCellMeta(t,i);return `<button class="rhythm-cell ${t.selected.includes(i)?'selected':''} ${meta.start?'group-start':''}" data-action="practice-cell" data-index="${i}" aria-pressed="${t.selected.includes(i)}"><small>${E(meta.sub)}</small><strong>${E(meta.main)}</strong><span>${t.selected.includes(i)?'起音':'留空'}</span></button>`;}).join('')}</div></div><label class="studio-tempo">示範速度 <input type="range" min="40" max="160" step="5" value="${t.bpm}" id="practice-bpm" aria-label="示範速度"><output id="practice-bpm-label">${t.bpm}</output><span>${E(w.beatUnit||'四分音符／分鐘')}</span></label>`;
 else controls=`<div class="practice-choices" role="group" aria-label="實作判斷選項">${w.choices.map((s,i)=>`<button class="practice-choice ${t.choice===i?'selected':''}" data-action="practice-choice" data-index="${i}" aria-pressed="${t.choice===i}">${E(s)}</button>`).join('')}</div>`;
 $('#practice-studio').innerHTML=`<div class="studio-head"><div><h3>這次的練習</h3></div><span class="badge ${r.verified?'verified':''}">${r.verified?'已核對成功':'互動實作'}</span></div><p class="studio-prompt">${E(w.prompt)}</p>${w.notation?window.ArcoNotation.staff(w.notation,{clef:w.clef||'treble',labels:false}):''}${controls}<div class="studio-actions"><button class="btn small" data-action="practice-check">核對我的答案</button>${w.kind!=='choice'?`<button class="btn secondary small" data-action="practice-play">${A.icon('play')}聽我的版本</button><button class="text-button" data-action="practice-example">聽目標示範</button>`:''}<button class="text-button" data-action="practice-clear">重新練習</button><button class="text-button" data-action="practice-stop">停止聲音</button></div><div id="practice-feedback" class="practice-feedback ${t.feedback?(t.correct?'good':'needs-work'):''}" role="status" aria-live="polite">${E(t.feedback)}</div><p class="studio-limit">${w.kind==='keys'?'核對的是固定琴鍵音高；同音異名視為同音，不檢測指法、節奏或音準。':w.kind==='rhythm'?'核對起音格的位置；不量測真人拍點、延音與演奏力度。':'這是編配判斷練習；完成後，仍請用自己的樂器實際演奏比較。'}不會因完成實作直接解鎖下一級。</p>`;
 }
 function current(){return session;}
 function changed(){session.feedback='';session.correct=false;draw();}
 function check(){const t=session,w=t.w;let ok=false,why='';
 if(w.kind==='keys'){
  if(!t.notes.length){t.feedback='先用琴鍵輸入你的版本。';draw();return;}
  const normal=arr=>w.mode==='chord'?[...new Set(arr.map(n=>n%12))].sort((a,b)=>a-b):w.mode==='voicing'?[...arr].sort((a,b)=>a-b):arr;
  ok=JSON.stringify(normal(t.notes))===JSON.stringify(normal(w.target));
  why=w.mode==='chord'?'逐一檢查根音、三音與其餘和弦音；此題不限制八度。':w.mode==='voicing'?'請檢查每個音的音高與八度是否正確（點擊順序不限；同音異名視為同音）。':'請一起檢查音的順序與八度；同音異名在鍵盤上視為同音。';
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
 document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
  if(!/^#lesson\/\d+$/.test(location.hash)||!session||session.w.kind!=='keys')return;
  if(e.key==='Backspace'&&session.notes.length>0){e.preventDefault();session.notes.pop();changed();return;}
  const map=session.span===2?{a:0,w:1,s:2,e:3,d:4,f:5,t:6,g:7,y:8,h:9,u:10,j:11,k:12,o:13,l:14,p:15,';':16}:{a:0,w:1,s:2,e:3,d:4,f:5,t:6,g:7,y:8,h:9,u:10,j:11};
  const semi=map[e.key.toLowerCase()];
  if(semi!==undefined){const midi=(session.octave+1)*12+semi,btn=document.querySelector(`#practice-studio [data-action="practice-key"][data-midi="${midi}"]`);if(btn){e.preventDefault();action('practice-key',btn);}}
 });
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
    const sp = new URLSearchParams(location.search);
    if (sp.get('sharecheck') === '1' || sp.has('room') || sp.has('migrate') || /^#arco-migrate(?:-raw)?=/.test(location.hash)) return;
    const d = $('#welcome');
    if (!A.getState().placement && A.getState().placementRecord && location.hash!=='#duel') { start(); return; }
    if (A.hasStart() || A.getState().onboardingSeen || ['#placement', '#duel'].includes(location.hash) || !d) return;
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
  function start(forceRetake = false) {
    if (!forceRetake && (run?.phase==='result' || A.getState().placement || restoreCompleted())) { close(); A.go('placement'); return; }
    if (active()) {
      A.confirmAction({title:'重新開始程度測驗？',message:'目前未完成的作答將不計入結果。已看過的題目仍保留，下次優先抽取新題目。',confirmText:'重新抽題',onConfirm:()=>{run=null;start(true);}});
      return;
    }
    try {
      const questions = sample();
      seen(); close(); A.stopAudio();
      run = { id: token(), phase: 'test', questions, index: 0, selection: null, responses: [],
        committed: new Set(), exposed: new Set(), accepted: false, busy: false, reviewFilter: 'wrong', retake: forceRetake };
      window.ArcoAnalytics?.track('placement_start',{retake:forceRetake});
      A.go('placement');
    } catch (err) { A.notify(err.message || '無法開始測驗，請重新載入網站。'); }
  }
  function retake() {
    run = null;
    start(true);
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
      A.setContent(`<section class="placement-intro"><div class="feature-mark">${A.icon('check')}</div><h1>已完成程度測驗</h1><p>測驗起點：第 ${start} 級。</p><div class="studio-actions"><button class="btn" data-action="lesson" data-id="${A.unlock()}">繼續學習 ${A.icon('arrow')}</button><button class="btn secondary" data-action="placement-retake">重新測驗（保留進度）</button><a class="text-button" href="#courses">查看課程</a></div></section>`);return;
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
    const hasPlacement = Boolean(A.getState().placement);
    const primaryBtn = hasPlacement && run.start <= previous
      ? `<button class="btn light" data-action="lesson" data-id="${A.unlock()}">繼續學習 ${A.icon('arrow')}</button>`
      : `<button class="btn light" data-action="placement-accept" data-run="${E(run.id)}">從第 ${effective} 級開始 ${A.icon('arrow')}</button>`;
    A.setContent(`<div class="quiz-wrap placement-result"><section class="result-hero"><div class="score-circle"><strong>${run.start}</strong><span>建議起始級數</span></div><div><h1>測驗完成</h1><p>答對 ${run.correct} / ${TOTAL} 題${run.cautious ? '，建議先補穩前段觀念。' : '。'}</p><div class="result-actions">${primaryBtn}<button class="btn secondary result-secondary" data-action="placement-retake">重新測驗（保留進度）</button></div></div></section><section class="placement-access"><div class="feature-mark">${A.icon('unlock')}</div><div><h2>第 1–${effective} 級開放複習</h2><p>${effective < 100 ? '從第 ' + effective + ' 級起，每關答對 8 題即可解鎖下一關。' : '已開放全部課程，可繼續完成挑戰。'}${previous > run.start ? '你原有的開放範圍不變。' : ''}</p></div></section><div class="placement-explainer"><h2>各階段表現</h2><div class="placement-tier-results">${run.bandScores.map(b => `<div><span>${b.from}–${b.to} 級</span><strong>${b.correct}<small> / 3</small></strong><span>${E(b.title)}</span><span class="tier-verdict">${A.icon(b.correct >= 2 ? 'check' : 'book')}${b.correct >= 2 ? '達標' : '待加強'}</span></div>`).join('')}</div><details class="placement-method"><summary>起點如何決定？</summary><p>每階段至少答對 2 / 3 題才往後推進；前段有缺口時先補強。15 題僅供學習分流，不是正式能力檢定。</p></details></div>${reviewAnswers()}<div class="studio-actions"><a class="text-button" href="#courses">查看課程 ${A.icon('arrow')}</a></div></div>`);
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
    else if (a === 'placement-retake') retake();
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
  $('#welcome')?.addEventListener('cancel', () => { seen(); });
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
 let room=null,peerLoad=null,preferredMode='internet',joinCode='',lastError='',selection=new Set(ALL),seen=[],pendingInvite=null,copyFeedbackTimer=0,qrOpener=null,lastView='';
 const SCOPE_TIERS=[
  {id:'all',from:1,to:100},
  {id:'t1',from:1,to:20},
  {id:'t2',from:21,to:40},
  {id:'t3',from:41,to:60},
  {id:'t4',from:61,to:80},
  {id:'t5',from:81,to:100}
 ];
 const INVITE_TEXT={

  roomCodeLabel:['房間代碼','Room code'],
  quickShare:['快速分享','Quick share'],
  copiedInvite:['已複製邀請','Invite copied'],
  copiedInviteToast:['已複製完整邀請（含房號與連結），直接貼給朋友即可加入。','Full invite copied (room code & link). Paste it to your friend to join.'],
  showQr:['顯示 QR Code','Show QR code'],
  qrThumbCaption:['掃碼加入','Scan to join'],
  qrTitle:['掃描 QR Code 加入對戰','Scan QR code to join'],
  qrHint:['請朋友用手機相機掃描，即可自動帶入房號加入。','Have your friend scan with their phone camera to join with the room code ready.'],
  qrLoadFail:['無法載入 QR Code 元件，請改用快速分享。','Unable to load the QR code generator. Use Quick share instead.'],
  qrBadge:['房號 ','Room '],
  qrShareImg:['分享 QR Code 圖片','Share QR image'],
  qrSavePng:['儲存圖片','Save PNG'],
  qrSaved:['已下載 QR Code 圖片。','QR code image saved.'],
  qrCopiedImg:['已複製 QR Code 圖片，直接貼到聊天室即可。','QR image copied. Paste it into any chat.'],
  qrRenderFail:['無法產生 QR Code 圖片，請改用快速分享。','Could not generate the QR image. Use Quick share instead.'],
  shareNativeOk:['已開啟系統分享。','Opened system share sheet.'],
  shareCancelled:['已取消分享。','Sharing cancelled.'],
  shareManual:['請選取下方邀請文字複製。','Select and copy the invite message below.'],
  sharePayloadTitle:['ARCO 樂理對戰邀請（房號 {0}）','ARCO Music Theory Duel (Room {0})'],
  sharePayloadText:['來玩 ARCO 樂理雙人對戰！\n房號：{0}（{1}）\n點擊連結即可快速加入：','Join my ARCO music theory duel!\nRoom: {0} ({1})\nTap the link to join:'],
  close:['關閉','Close'],
  inviteEyebrow:['收到對戰邀請','Duel invitation'],
  inviteHeading:['朋友邀請你加入房號 {0}','You are invited to room {0}'],
  inviteDesc:['點擊下方按鈕即可加入朋友的對戰房間。','Tap below to enter your friend’s duel room.'],
  inviteNickname:['你的暱稱','Your nickname'],
  inviteNicknamePh:['例如：今天練琴了嗎','e.g. PianoFan'],
  inviteJoinBtn:['立即加入房間 {0}','Join room {0} now'],
  inviteDismiss:['略過邀請','Dismiss'],
  inviteInvalid:['邀請連結中的房號無效，請確認為 4 位數字。','The invite link room code is invalid (4 digits required).'],
  inviteBusy:['你已在房間中，請先離開目前房間再加入新邀請。','You are already in a room. Leave it before joining another invite.'],
  tierAll:['全範圍','All levels'],
  tierT1:['入門 1–20','Beginner 1–20'],
  tierT2:['基礎 21–40','Basic 21–40'],
  tierT3:['進階 41–60','Intermediate 41–60'],
  tierT4:['挑戰 61–80','Challenging 61–80'],
  tierT5:['高階 81–100','Advanced 81–100'],
  tierLabelAll:['全範圍','All'],
  tierLabelT1:['入門','Beginner'],
  tierLabelT2:['基礎','Basic'],
  tierLabelT3:['進階','Intermediate'],
  tierLabelT4:['挑戰','Challenging'],
  tierLabelT5:['高階','Advanced'],
  roomDifficulty:['調整本房難度','Room difficulty'],
  roomScopeLine:['{0} · {1} 題隨機抽選 · 第 10 題魔王 ×2','{0} · {1} questions · Question 10 boss ×2']
 };
 const locIdx=()=>window.ArcoI18n?.locale==='en'?1:0;
 const it=(k,...args)=>{let s=INVITE_TEXT[k]?.[locIdx()]||INVITE_TEXT[k]?.[0]||k;args.forEach((v,i)=>{s=s.replace('{'+i+'}',String(v));});return s;};
 const tierKey=(id,short=false)=>(short?'tierLabel':'tier')+id.charAt(0).toUpperCase()+id.slice(1);
 const tierLevels=tier=>Array.from({length:tier.to-tier.from+1},(_,i)=>tier.from+i);
 function activeTierId(levels){
  const ns=E.normalizeLevels(levels);
  for(const tier of SCOPE_TIERS){
   const len=tier.to-tier.from+1;
   if(ns.length===len&&ns[0]===tier.from&&ns[len-1]===tier.to)return tier.id;
  }
  return '';
 }
 function formatScope(levels){
  const ns=E.normalizeLevels(levels);
  const tid=activeTierId(ns);
  if(tid==='all')return it('tierAll');
  const desc=E.describe(ns);
  return window.ArcoI18n?.t(desc)||desc;
 }
 function tierPillsMarkup(actionName,activeId,short=false){
  return SCOPE_TIERS.map(tier=>`<button type="button" class="duel-tier-pill ${activeId===tier.id?'active':''}" data-action="${actionName}" data-tier="${tier.id}" aria-pressed="${activeId===tier.id}">${esc(it(tierKey(tier.id,short)))}</button>`).join('');
 }
 function buildInviteUrl(code,mode){
  const canon=document.querySelector('link[rel="canonical"]')?.href||'https://arco-tw.pages.dev/';
  let base;
  if(/^https?:$/.test(location.protocol)&&!/\.github\.io$/i.test(location.hostname)){base=new URL('./',location.href);}
  else{base=new URL(canon);}
  base.search='';base.hash='';
  if(base.origin==='https://arco-tw.pages.dev'&&base.pathname==='/index.html')base.pathname='/';
  base.searchParams.set('room',String(code));
  if(mode==='local')base.searchParams.set('mode','local');
  base.hash='duel';
  return base.href;
 }
 const shareBodyFor=(code,levels)=>it('sharePayloadText',code,formatScope(levels));
 const fullInviteMessage=(code,levels,url)=>shareBodyFor(code,levels)+'\n'+url;
 async function copyText(text){
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);return true;}}catch(_){}
  try{
   const ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');
   ta.style.cssText='position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0';
   document.body.appendChild(ta);ta.focus({preventScroll:true});ta.select();ta.setSelectionRange(0,text.length);
   const ok=document.execCommand?.('copy')===true;ta.remove();return ok;
  }catch(_){return false;}
 }
 function ensureDialog(id,cls){
  let d=document.getElementById(id);if(d)return d;
  d=document.createElement('dialog');d.id=id;d.className='compact-dialog '+cls;d.dataset.noTranslate='';
  d.addEventListener('cancel',e=>{e.preventDefault();closeInviteDialogs();});
  d.addEventListener('click',e=>{if(e.target!==d)return;const rect=d.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeInviteDialogs();});
  document.body.appendChild(d);return d;
 }
 function closeInviteDialogs(){
  const q=document.getElementById('arco-duel-qr-dialog');
  if(q?.open){q.close();if(qrOpener?.isConnected)qrOpener.focus({preventScroll:true});qrOpener=null;}
 }
 function clearInviteUrl(){
  if(!/^https?:$/.test(location.protocol))return;
  try{
   const u=new URL(location.href);
   if(!u.searchParams.has('room')&&!u.searchParams.has('mode'))return;
   u.searchParams.delete('room');u.searchParams.delete('mode');
   const next=u.pathname+(u.search?u.search:'')+(u.hash||'');
   history.replaceState(history.state,'',next);
  }catch(_){}
 }
 function consumeUrlInvite(){
  let params;try{params=new URLSearchParams(location.search);}catch(_){return false;}
  if(!params.has('room')){
   if(params.get('mode')==='local')preferredMode='local';
   return false;
  }
  const raw=(params.get('room')||'').trim();
  const mode=params.get('mode')==='local'?'local':'internet';
  if(room&&room.status!=='error'){A.notify(it('inviteBusy'));clearInviteUrl();return false;}
  if(!/^\d{4}$/.test(raw)){lastError=it('inviteInvalid');A.notify(it('inviteInvalid'));clearInviteUrl();if(location.hash!=='#duel')A.go('duel');return false;}
  pendingInvite={code:raw,mode};joinCode=raw;preferredMode=mode;lastError='';
  window.ArcoAnalytics?.track('duel_invite_open',{mode});
  if(location.hash!=='#duel'){A.go('duel');return true;}
  return true;
 }
 function inviteBannerMarkup(){
  if(!pendingInvite)return '';
  const inv=pendingInvite;
  return `<section class="duel-invite-banner" data-no-translate aria-label="${esc(it('inviteEyebrow'))}"><div class="duel-invite-banner-head"><div class="duel-invite-banner-mark">${icon('users')}</div><div><span class="subtle-label">${esc(it('inviteEyebrow'))}</span><h2>${esc(it('inviteHeading',inv.code))}</h2><p>${esc(it('inviteDesc'))}</p></div><div class="duel-invite-banner-code" aria-label="${esc(it('qrBadge')+inv.code)}">${esc(inv.code)}</div></div><div class="duel-invite-banner-controls"><label for="duel-invite-name" class="sr-only">${esc(it('inviteNickname'))}</label><input id="duel-invite-name" maxlength="12" value="${esc(A.getState().name)}" placeholder="${esc(it('inviteNicknamePh'))}" autocomplete="nickname"><button type="button" class="btn" data-action="duel-invite-join">${esc(it('inviteJoinBtn',inv.code))} ${icon('arrow')}</button><button type="button" class="text-button" data-action="duel-invite-dismiss">${esc(it('inviteDismiss'))}</button></div></section>`;
 }
 async function mountInlineQr(code,mode){
  const holder=document.getElementById('duel-inline-qr');if(!holder)return;
  try{
   await window.ArcoLoader.qr();
   if(!room||room.code!==code||room.mode!==mode||!holder.isConnected)return;
   const url=buildInviteUrl(code,mode);
   const svg=window.ArcoQR.toSvg(url,{margin:3,dark:'#101c2b',light:'#ffffff',label:it('qrTitle')+' '+code});
   holder.replaceChildren(svg);
  }catch(_){if(holder.isConnected)holder.textContent=it('qrLoadFail');}
 }
 function setModalStatus(id,msg){const el=document.getElementById(id);if(el)el.textContent=msg;}
 function renderQrDialog(){
  const r=room;if(!r||r.status==='error'||r.mode==='ai')return;
  const d=ensureDialog('arco-duel-qr-dialog','duel-qr-dialog');
  const url=buildInviteUrl(r.code,r.mode);
  const badge=it('qrBadge')+r.code;
  d.setAttribute('aria-labelledby','duel-qr-title');
  d.innerHTML=`<button type="button" class="icon-button compact-close" data-duel-modal="close-qr" aria-label="${esc(it('close'))}">${icon('close')}</button><h2 id="duel-qr-title" tabindex="-1">${esc(it('qrTitle'))}</h2><div class="duel-qr-stage" id="duel-modal-qr"></div><div class="duel-qr-badge">${esc(badge)}</div><p class="duel-qr-hint">${esc(it('qrHint'))}</p><button type="button" class="btn duel-modal-primary" data-duel-modal="share-qr">${icon('share')}${esc(it('qrShareImg'))}</button><button type="button" class="btn secondary small duel-qr-save" data-duel-modal="download-qr">${icon('download')}${esc(it('qrSavePng'))}</button><p id="duel-qr-status" class="dialog-status" role="status"></p>`;
  const stage=d.querySelector('#duel-modal-qr');
  window.ArcoLoader.qr().then(()=>{
   if(!stage.isConnected||!room||room.code!==r.code)return;
   const svg=window.ArcoQR.toSvg(url,{margin:4,dark:'#101c2b',light:'#ffffff',label:it('qrTitle')+' '+r.code});
   stage.replaceChildren(svg);
  }).catch(()=>{if(stage.isConnected){stage.textContent=it('qrLoadFail');setModalStatus('duel-qr-status',it('qrLoadFail'));}});
 }
 async function openQrDialog(opener){
  const r=room;if(!r||r.status==='error'||r.mode==='ai')return;
  qrOpener=opener||document.activeElement;
  renderQrDialog();
  const d=document.getElementById('arco-duel-qr-dialog');
  if(d&&!d.open)d.showModal();
  d?.querySelector('#duel-qr-title')?.focus({preventScroll:true});
  window.ArcoAnalytics?.track('duel_show_qr',{mode:r.mode});
 }
 function markShareCopied(btn){
  if(!btn)return;
  clearTimeout(copyFeedbackTimer);
  btn.classList.add('is-copied');
  btn.innerHTML=icon('check')+esc(it('copiedInvite'));
  copyFeedbackTimer=setTimeout(()=>{if(btn.isConnected){btn.classList.remove('is-copied');btn.innerHTML=icon('share')+esc(it('quickShare'));}},2200);
 }
 async function shareRoom(btn){
  const r=room;if(!r||r.status==='error'||r.mode==='ai')return;
  const url=buildInviteUrl(r.code,r.mode);
  const title=it('sharePayloadTitle',r.code);
  const text=shareBodyFor(r.code,r.levels);
  const full=fullInviteMessage(r.code,r.levels,url);
  if(navigator.share&&window.isSecureContext){
   try{
    await navigator.share({title,text,url});
    window.ArcoAnalytics?.track('duel_share_link',{method:'native'});
    A.notify(it('shareNativeOk'));return;
   }catch(err){
    if(err?.name==='AbortError'){A.notify(it('shareCancelled'));return;}
   }
  }
  const ok=await copyText(full);
  if(ok){
   markShareCopied(btn);
   A.notify(it('copiedInviteToast'));
   window.ArcoAnalytics?.track('duel_share_link',{method:'clipboard'});
   return;
  }
  const box=document.getElementById('duel-manual-box'),ta=document.getElementById('duel-manual-text');
  if(box&&ta){ta.value=full;box.hidden=false;ta.focus({preventScroll:true});ta.select();}
  A.notify(it('shareManual'));
 }
 async function makeQrBlob(code,mode){
  await window.ArcoLoader.qr();
  const url=buildInviteUrl(code,mode);
  const canvas=document.createElement('canvas');
  window.ArcoQR.toCanvas(canvas,url,{size:600,margin:4,dark:'#101c2b',light:'#ffffff',caption:'ARCO · '+it('qrBadge')+code});
  const blob=await new Promise((res,rej)=>canvas.toBlob(b=>b?res(b):rej(Error('blob')),'image/png'));
  return {blob,url};
 }
 async function shareQrImage(){
  const r=room;if(!r||r.status==='error'||r.mode==='ai')return;
  let result;try{result=await makeQrBlob(r.code,r.mode);}catch(_){setModalStatus('duel-qr-status',it('qrRenderFail'));return;}
  const {blob,url}=result;
  const file=new File([blob],'arco-duel-'+r.code+'.png',{type:'image/png'});
  const title=it('sharePayloadTitle',r.code),text=shareBodyFor(r.code,r.levels);
  if(navigator.share&&window.isSecureContext){
   try{
    if(typeof navigator.canShare==='function'&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title,text});window.ArcoAnalytics?.track('duel_share_qr',{method:'native'});return;}
    if(!navigator.canShare){await navigator.share({files:[file],title,text});window.ArcoAnalytics?.track('duel_share_qr',{method:'native'});return;}
   }catch(err){if(err?.name==='AbortError')return;}
   try{await navigator.share({title,text,url});window.ArcoAnalytics?.track('duel_share_qr',{method:'native'});return;}catch(err){if(err?.name==='AbortError')return;}
  }
  if(window.isSecureContext&&navigator.clipboard?.write&&typeof window.ClipboardItem==='function'){
   try{await navigator.clipboard.write([new window.ClipboardItem({'image/png':blob})]);setModalStatus('duel-qr-status',it('qrCopiedImg'));window.ArcoAnalytics?.track('duel_share_qr',{method:'clipboard'});return;}catch(_){}
  }
  await downloadQrImage();
 }
 async function downloadQrImage(){
  const r=room;if(!r||r.status==='error'||r.mode==='ai')return;
  try{
   const {blob}=await makeQrBlob(r.code,r.mode);
   const u=URL.createObjectURL(blob),a=document.createElement('a');
   a.href=u;a.download='arco-duel-'+r.code+'.png';document.body.appendChild(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(u),1000);
   setModalStatus('duel-qr-status',it('qrSaved'));
   window.ArcoAnalytics?.track('duel_share_qr',{method:'download'});
  }catch(_){setModalStatus('duel-qr-status',it('qrRenderFail'));}
 }
 document.addEventListener('click',async e=>{
  const el=e.target.closest('[data-duel-modal]');if(!el)return;
  const act=el.dataset.duelModal;
  if(act==='close-qr'){closeInviteDialogs();return;}
  if(!room||room.status==='error'||room.mode==='ai')return;
  if(act==='share-qr'){await shareQrImage();return;}
  if(act==='download-qr'){await downloadQrImage();}
 });
 let lastDuelLocale=window.ArcoI18n?.locale||'zh-TW';
 document.addEventListener('arco:localized',()=>{
  const nextLoc=window.ArcoI18n?.locale||'zh-TW';
  if(nextLoc===lastDuelLocale)return;
  lastDuelLocale=nextLoc;
  const qrD=document.getElementById('arco-duel-qr-dialog');
  if(qrD?.open)renderQrDialog();
  if(location.hash!=='#duel')return;
  if(room&&['waiting','connecting'].includes(room.status)){roomView();window.ArcoI18n?.apply();}
  else if(!room){
   if(pendingInvite){const typed=$('#duel-invite-name')?.value;lobby();if(typed!==undefined&&$('#duel-invite-name'))$('#duel-invite-name').value=typed;window.ArcoI18n?.apply();}
   else{const pills=document.querySelector('.duel-shared-scope .duel-tier-pills');if(pills)pills.innerHTML=tierPillsMarkup('duel-scope-tier',activeTierId([...selection]));syncScope();}
  }
 });
 const aiProfiles={easy:{name:'入門陪練',accuracy:.55,min:8500,max:14500},normal:{name:'標準對手',accuracy:.75,min:5000,max:11000},hard:{name:'進階樂手',accuracy:.92,min:2400,max:6500}};
 try{const p=JSON.parse(window.ArcoStorage.getItem(KEY)||'null');if(p){seen=Array.isArray(p.seen)?p.seen.filter(id=>typeof id==='string'&&id.length<=64&&(!E.Q.size||E.Q.has(id))).slice(-1200):[];}}catch(_){}
 const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');
 const randomCode=()=>String(1000+crypto.getRandomValues(new Uint32Array(1))[0]%9000);
 const currentLevel=()=>Math.max(1,Math.min(100,A.getState().lastLevel||1));
 function savePrefs(){try{window.ArcoStorage.setItem(KEY,JSON.stringify({seen:seen.slice(-1200)}));}catch(_){}}
 function markSeen(ids){seen=seen.filter(x=>!ids.includes(x));seen.push(...ids);seen=seen.slice(-1200);savePrefs();}
 function ruleMarkup(){return `<div class="rule"><h3>每局 10 題</h3><p>讀題 ${PREVIEW_MS/1000} 秒，作答 ${ROUND_MS/1000} 秒，公布答案後自動接題。</p></div><div class="rule"><h3>連對與速度加分</h3><p>難度越高、答得越快，得分越多。</p></div><div class="rule"><h3>第 10 題魔王 ×2</h3><p>錯題解析在整局結束後查看。</p></div><details class="battle-rules"><summary>計分規則</summary><div><p>難度基分：1–20 級 100；21–40 級 150；41–60 級 200；61–80 級 250；81–100 級 300。</p><p>作答未滿 3 / 6 / 9 / 12 秒，速度倍率依序為 2 / 1.75 / 1.5 / 1.25；12–30 秒為 1 倍。</p><p>連對 1 / 2–3 / 4–5 / 6 題以上，倍率為 1 / 1.2 / 1.4 / 1.6。錯誤或逾時中斷連對。</p><p>得分 = 基分 × 速度 × 連對；魔王題再乘 2。</p></div></details>`;}

 function scopeControlsMarkup(includeSummary=true,idPrefix=''){const current=currentLevel(),chapter=Math.floor((current-1)/10);return `<div class="scope-shortcuts"><button type="button" class="btn secondary small" data-action="duel-scope-all">全範圍</button><button type="button" class="btn secondary small" data-action="duel-scope-current">目前課程：第 ${current} 級</button><button type="button" class="btn secondary small" data-action="duel-scope-chapter">目前章節：${chapter*10+1}–${chapter*10+10} 級</button><button type="button" class="text-button" data-action="duel-scope-clear">清除選取</button></div><div class="scope-chapters">${A.D.chapters.map((c,i)=>`<label class="scope-chip"><input type="checkbox" data-scope-chapter="${i}" aria-label="選取 ${i*10+1} 到 ${i*10+10} 級"><span><strong>${i*10+1}–${i*10+10} 級</strong><small>${esc(c.title)}</small></span></label>`).join('')}</div><details class="scope-custom"><summary>自訂範圍或個別課程</summary><div class="scope-range"><label>起始級數<input ${idPrefix?'id="'+idPrefix+'-from"':''} data-scope-from type="number" min="1" max="100" value="${current}"></label><span aria-hidden="true">至</span><label>結束級數<input ${idPrefix?'id="'+idPrefix+'-to"':''} data-scope-to type="number" min="1" max="100" value="${Math.min(current+9,100)}"></label><button type="button" class="btn secondary small" data-action="duel-scope-add">加入此範圍</button></div><label class="scope-search">找課程<input ${idPrefix?'id="'+idPrefix+'-search"':''} data-scope-search type="search" placeholder="輸入級數或課程名稱"></label><div class="scope-levels">${A.D.levels.map(l=>`<label class="scope-level" data-scope-label="${l.id}"><input type="checkbox" data-scope-level="${l.id}"><span><b>${l.id}</b> ${esc(l.title)}</span></label>`).join('')}</div></details>${includeSummary?'<div class="scope-summary" id="scope-summary" data-scope-summary aria-live="polite"></div>':''}`;}
 function sharedScopeMarkup(){return `<section class="duel-shared-scope" aria-label="對戰題庫範圍"><div class="duel-difficulty-head"><span class="duel-difficulty-title">對戰題庫範圍（雙人開房與 AI 陪練共用）</span><span class="scope-summary duel-scope-badge" data-scope-summary aria-live="polite"></span></div><div class="duel-tier-pills" data-no-translate>${tierPillsMarkup('duel-scope-tier',activeTierId([...selection]))}</div><details class="duel-custom-details"><summary>自訂章節或個別課程</summary><div class="duel-custom-body"><p class="scope-help">所有課程皆可選，同時套用於雙人開房與 AI 陪練，不影響闖關進度。</p>${scopeControlsMarkup(false,'scope')}</div></details></section>`;}
 function aiLobby(){return `<section class="ai-panel"><div class="ai-panel-heading"><div><span class="subtle-label">一個人也能開局</span><h2 class="icon-heading">${icon('ai')}和 AI 陪練比一場。</h2><p>沿用上方題庫範圍，選擇一位對手即可開局。</p></div><span class="badge">3,000 題對戰題庫</span></div><div class="ai-profiles">${Object.entries(aiProfiles).map(([key,p])=>`<div class="ai-profile"><div class="ai-emblem" aria-hidden="true">${icon(key==='easy'?'music':key==='normal'?'metronome':'layers')}</div><h3>${p.name}</h3><p>${key==='easy'?'留較多思考時間，也會答錯。':key==='normal'?'反應速度與答對傾向居中。':'反應更快，答對傾向較高。'}</p><button class="btn ${key==='normal'?'':'secondary'} small" data-action="duel-ai" data-profile="${key}">挑戰${p.name} ${icon('arrow')}</button></div>`).join('')}</div><p class="connection-note">AI 為離線電腦對手，不使用生成式模型。</p></section>`;}
 function syncScope(){
  const tid=activeTierId([...selection]);
  document.querySelectorAll('[data-scope-chapter]').forEach(el=>{const start=Number(el.dataset.scopeChapter)*10+1,count=ALL.filter(n=>n>=start&&n<start+10&&selection.has(n)).length;el.checked=count===10;el.indeterminate=count>0&&count<10;el.closest('label').classList.toggle('is-selected',count>0);});
  document.querySelectorAll('[data-scope-level]').forEach(el=>{el.checked=selection.has(Number(el.dataset.scopeLevel));});
  document.querySelectorAll('[data-action="duel-scope-tier"]').forEach(el=>{const on=el.dataset.tier===tid;el.classList.toggle('active',on);el.setAttribute('aria-pressed',String(on));});
  document.querySelectorAll('[data-scope-summary]').forEach(el=>{el.textContent=selection.size?`${E.describe([...selection])} · ${selection.size*30} 題可抽選`:'請至少選一個範圍，再開始對戰。';el.classList.toggle('is-empty',!selection.size);});
  document.querySelectorAll('[data-action="duel-ai"],[data-action="duel-create"]').forEach(el=>el.disabled=!selection.size);
 }
 function lobby(){lastView='lobby';A.setContent(`<div class="page-head"><div><h1>對戰大廳</h1><p>與朋友對戰，或找 AI 陪練。</p></div><span class="badge">3,000 題 · 10 題一局</span></div>${inviteBannerMarkup()}${sharedScopeMarkup()}<div class="duel-intro"><section class="duel-panel"><div class="feature-mark">${icon('users')}</div><h2>約一場樂理對戰</h2><p>一人開房，另一人輸入四位數代碼或掃碼加入。</p><div class="form-field"><label for="duel-name">你的暱稱</label><input id="duel-name" maxlength="12" value="${esc(A.getState().name)}" placeholder="例如：今天練琴了嗎" autocomplete="nickname"></div><button class="btn" data-action="duel-create">建立四位數房間 ${icon('arrow')}</button><hr><div class="form-field"><label for="duel-code">朋友的房間代碼</label><input class="room-code-input" id="duel-code" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" value="${esc(joinCode)}" placeholder="0000" autocomplete="off"></div><button class="btn secondary" data-action="duel-join">加入朋友的房間</button>${lastError?`<div class="connection-state" role="alert">${esc(lastError)}</div>`:''}<details class="connection-help"><summary>連線說明</summary><p class="connection-note">使用網際網路連線（PeerJS / WebRTC）。雙方需重新載入最新版本；部分公司或校園防火牆可能阻擋連線。房號不是密碼，請勿使用敏感暱稱。</p></details></section><aside class="duel-side"><div class="duel-side-heading"><img class="duel-side-art" src="${ArcoVisual.art.duel}" alt="木質弦樂樂器與金色譜線" width="450" height="600"><h2><span class="caption-line">觀念要懂，</span><span class="caption-line">答得快也有獎勵。</span></h2></div>${ruleMarkup()}</aside></div>${aiLobby()}`);syncScope();}
 function render(){if(!window.ARCO_DUEL_DATA){window.ArcoLoader.duelBank().then(()=>{if(location.hash==='#duel')render();}).catch(()=>{A.notify('無法載入對戰題庫，請重試。');});return;}if(!room){lobby();return;}if(['syncing','preview','playing','reveal'].includes(room.status)){lastView='game';gameView();return;}if(room.status==='result'){lastView='result';resultView();return;}roomView();}
 function createState(host,mode,code,name,levels=ALL){return {id:uid(),host,mode,code,name,levels,otherName:'',otherId:'',status:'connecting',notice:'正在連線，請保持此分頁開啟。',guestReady:false,peer:null,conn:null,channel:null,round:null,index:0,scores:{host:0,guest:0},streaks:{host:0,guest:0},answers:{},answerStatus:{},nextReady:{host:false,guest:false},wins:{host:0,guest:0},matches:0,log:[],lastSeen:Date.now(),matchId:'',rtt:0};}
 function roomView(){
  const entering=lastView!=='room';lastView='room';
  const r=room,joined=!!r.otherId,error=r.status==='error',showInvite=!error&&r.mode!=='ai';
  const roomScope=E.normalizeLevels(r.levels?.length?r.levels:ALL);
  const scopeLine=esc(it('roomScopeLine',formatScope(roomScope),roomScope.length*30));
  const roomTierMarkup=(r.host&&r.status==='waiting'&&r.mode!=='ai')?`<div class="duel-room-tiers" data-no-translate><span class="duel-room-tiers-label">${esc(it('roomDifficulty'))}</span><div class="duel-tier-pills">${tierPillsMarkup('duel-room-tier',activeTierId(roomScope),true)}</div></div>`:'';
  const inviteMarkup=!showInvite?`<div class="room-code" aria-label="房號 ${r.code.split('').join(' ')}">${esc(r.code)}</div>`:joined?`<div class="room-code" aria-label="${esc(it('qrBadge')+r.code.split('').join(' '))}">${esc(r.code)}</div>`:`<div class="duel-invite-card" data-no-translate><div class="duel-invite-main"><span class="subtle-label">${esc(it('roomCodeLabel'))}</span><div class="room-code" aria-label="${esc(it('qrBadge')+r.code.split('').join(' '))}">${esc(r.code)}</div><div class="duel-share-actions"><button type="button" class="btn small" data-action="duel-share">${icon('share')}${esc(it('quickShare'))}</button><button type="button" class="btn secondary small" data-action="duel-qr">${icon('qr')}${esc(it('showQr'))}</button></div><div class="duel-manual-copy" id="duel-manual-box" hidden><label class="sr-only" for="duel-manual-text">${esc(it('quickShare'))}</label><textarea id="duel-manual-text" rows="3" readonly></textarea></div></div><div class="duel-invite-qr-col"><button type="button" class="duel-qr-preview" data-action="duel-qr" aria-label="${esc(it('showQr'))}"><span class="duel-qr-thumb" id="duel-inline-qr"></span><span class="duel-qr-caption">${esc(it('qrThumbCaption'))}</span></button></div></div>`;
  A.setContent(`<div class="quiz-wrap"><div class="quiz-top"><button class="text-button" data-action="duel-leave">${icon('back')}返回對戰大廳</button><span class="badge">${r.mode==='local'?'雙分頁測試':'線上對戰'}</span></div><section class="duel-panel"><h1 style="font-size:28px">${error?'連線已停止':r.status==='connecting'?'正在建立連線':joined?'兩位都到齊了。':'房間已開，等一位朋友。'}</h1>${inviteMarkup}<p class="duel-room-scope" data-no-translate>${scopeLine}</p>${roomTierMarkup}<div class="players"><div class="player"><strong>${esc(r.host?r.name:r.otherName||'房主')}</strong><span>房主${r.host?' · 你':''}</span></div><div class="player"><strong>${esc(r.host?r.otherName||'等待加入':r.name)}</strong><span>${joined?(r.guestReady?'已準備':'尚未準備'):'尚未連線'}${!r.host?' · 你':''}</span></div></div>${error?'<button class="btn secondary" data-action="duel-leave">回大廳重試</button>':r.host?`<button class="btn" data-action="duel-start" ${!joined||!r.guestReady?'disabled':''}>兩人開始挑戰 ${icon('arrow')}</button>`:`<button class="btn" data-action="duel-ready" ${!joined||r.guestReady?'disabled':''}>${r.guestReady?'已準備，等房主開始':'我準備好了'}</button>`}<div class="connection-state" role="status">${esc(r.notice)}</div><p class="connection-note">請朋友點擊邀請連結、掃描 QR Code，或輸入四位數房號加入。雙方皆保持在此頁面即可開始。</p></section></div>`);
  if(entering)window.scrollTo({top:0,behavior:'instant'});
  if(showInvite&&!joined)void mountInlineQr(r.code,r.mode);
 }
 function packet(type,data={},target){if(!room)return null;return {app:TOKEN,hash:E.BANK.hash,flow:FLOW,sender:room.id,target:target||room.otherId||'',type,data};}
 function send(type,data={},target){const r=room;if(!r||r.mode==='ai')return;try{const msg=packet(type,data,target);if(r.channel)r.channel.postMessage(msg);else if(r.conn?.open)r.conn.send(msg);}catch(_){fail('訊息無法送達，請回大廳重新連線。');}}
 function cleanupTimers(r){['timer','connectTimer','aiTimer','prepareTimer','autoTimer','autoGuard'].forEach(k=>clearTimeout(r[k]));['tick','heartbeat','autoTick'].forEach(k=>clearInterval(r[k]));}
 function fail(message){const r=room;if(!r)return;cleanupTimers(r);r.status='error';r.notice=message;try{r.channel?.close();r.conn?.close();r.peer?.destroy();}catch(_){}A.stopAudio();render();}
 function heartbeat(){const r=room;if(!r)return;clearInterval(r.heartbeat);r.lastSeen=Date.now();r.heartbeat=setInterval(()=>{if(room!==r)return;if(r.otherId){if(Date.now()-r.lastSeen>16000){fail('超過 16 秒未收到對方回應，本局已停止，請重新開房。');return;}send('ping',{at:Date.now()});}},3000);}
 function readForm(){joinCode=($('#duel-code')?.value||'').trim();const name=($('#duel-name')?.value||A.getState().name||'練習中的樂手').trim().slice(0,12)||'練習中的樂手';A.setName(name);savePrefs();return {name,mode:preferredMode};}
 async function start(host){const cfg=readForm();lastError='';if(host&&!selection.size){A.notify('請至少選擇一個題庫範圍。');return;}if(!host&&!/^\d{4}$/.test(joinCode)){lastError='房間代碼需要 4 個數字。';lobby();$('#duel-code').focus();return;}if(cfg.mode==='local'&&!window.BroadcastChannel){lastError='瀏覽器不支援分頁同步，請使用新版瀏覽器。';lobby();return;}const levels=host?E.normalizeLevels([...selection]):ALL;leave(false);room=createState(host,cfg.mode,host?randomCode():joinCode,cfg.name,levels);render();if(cfg.mode==='local')startLocal();else await startInternet();}
 function startLocal(){const r=room;try{r.channel=new BroadcastChannel('arco-music-v230-room-'+r.code);r.channel.onmessage=e=>receive(e.data);}catch(_){fail('無法開啟分頁通道；請讓兩頁使用完全相同的 http/https 網址。');return;}if(r.host){send('probe',{},'*');r.connectTimer=setTimeout(()=>{if(room!==r||r.status==='error')return;r.status='waiting';r.notice='房間開啟中，等待另一個分頁加入。';heartbeat();render();},350);}else{send('hello',{name:r.name},'*');r.connectTimer=setTimeout(()=>{if(room===r&&!r.otherId)fail('找不到房間，請確認相同網址、瀏覽器、版本與分頁測試模式。');},6500);heartbeat();}}
 async function loadPeer(){if(window.Peer)return window.Peer;if(peerLoad)return peerLoad;peerLoad=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';s.integrity='sha384-nlUQ8ZqCbvStErob+biJNzSgltf6urV3VGqhfIfzhmg9RXmpeRm76ELw0pYnKlTR';s.crossOrigin='anonymous';s.async=true;const timer=setTimeout(()=>{s.remove();peerLoad=null;reject(Error('timeout'));},10000);s.onload=()=>{clearTimeout(timer);if(window.Peer)resolve(window.Peer);else{peerLoad=null;reject(Error('peer unavailable'));}};s.onerror=()=>{clearTimeout(timer);peerLoad=null;s.remove();reject(Error('load'));};document.head.appendChild(s);});return peerLoad;}
 async function startInternet(attempt=0){const r=room;try{const Peer=await loadPeer();if(room!==r)return;const p=new Peer(r.host?'arco-music-v230-'+r.code:undefined,{debug:0});r.peer=p;r.connectTimer=setTimeout(()=>{if(room===r&&r.status==='connecting')fail('連線逾時，請檢查房號與網路。');},15000);p.on('open',()=>{if(room!==r)return;if(r.host){clearTimeout(r.connectTimer);r.status='waiting';r.notice='已連上訊號服務，請分享四位數房號。';render();}else wire(p.connect('arco-music-v230-'+r.code,{reliable:true,serialization:'json'}),false);heartbeat();});p.on('connection',c=>{if(room!==r){c.close();return;}if(r.conn){c.on('open',()=>{c.send(packet('busy',{},'*'));setTimeout(()=>c.close(),250);});return;}wire(c,true);});p.on('error',err=>{if(room!==r)return;if(err.type==='unavailable-id'&&r.host&&attempt<3){clearTimeout(r.connectTimer);r.peer=null;p.destroy();r.code=randomCode();startInternet(attempt+1);return;}fail(err.type==='peer-unavailable'?'找不到房間，請確認相同版本與房號，且房主仍在線。':'無法完成網路連線，請確認網路狀態後重試。');});p.on('disconnected',()=>{if(room===r&&r.peer===p&&r.status!=='error')fail('訊號服務連線已中斷，請重新開房。');});}catch(_){if(room===r)fail('無法載入網路連線元件，請檢查網路後重試，或先使用 AI 陪練。');}}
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
  if(msg.type==='mismatch'){fail('對戰版本不同，請兩人重新載入最新版本後再開房。');return;}
  if(msg.type==='hello'&&r.host){if(r.otherId&&r.otherId!==msg.sender){send('busy',{},msg.sender);return;}if(msg.hash!==E.BANK.hash||msg.flow!==FLOW){send('mismatch',{},msg.sender);fail('對方的對戰流程版本不同，請兩人更新網頁後重新開房。');return;}if(!['waiting','connecting'].includes(r.status))return;r.otherId=msg.sender;r.otherName=String(d.name||'另一位樂手').slice(0,12);r.lastSeen=Date.now();r.status='waiting';r.notice='朋友已加入，等對方按準備。';send('welcome',{name:r.name,levels:r.levels});render();return;}
  if(msg.type==='welcome'&&!r.host&&!r.otherId){if(msg.hash!==E.BANK.hash||msg.flow!==FLOW){fail('對戰版本不同，請兩人更新網頁後重新開房。');return;}r.otherId=msg.sender;r.otherName=String(d.name||'房主').slice(0,12);const lv=E.normalizeLevels(d.levels);if(lv.length)r.levels=lv;r.status='waiting';r.notice='已加入。準備好後按「我準備好了」。';clearTimeout(r.connectTimer);r.lastSeen=Date.now();render();return;}
  if(msg.sender!==r.otherId)return;if(msg.hash!==E.BANK.hash){fail('對方題庫版本已改變，請重新連線。');return;}r.lastSeen=Date.now();
  if(msg.type==='scope'&&!r.host&&r.status==='waiting'){const lv=E.normalizeLevels(d.levels);if(lv.length){r.levels=lv;render();}return;}
  if(msg.type==='ping'){send('pong',{at:d.at});return;}
  if(msg.type==='pong'){const sample=Date.now()-Number(d.at);if(sample>=0&&sample<5000)r.rtt=sample;return;}
  if(msg.type==='leave'){fail('對方已離開房間，本局已停止。');return;}
  if(msg.type==='ready'&&r.host&&r.status==='waiting'){r.guestReady=true;r.notice='兩人已準備，可開始。';send('ready-confirm');render();return;}
  if(msg.type==='ready-confirm'&&!r.host&&r.status==='waiting'){r.guestReady=true;r.notice='已準備，等房主開始。';render();return;}
  if(msg.type==='prepare'&&!r.host){
   const q=E.Q.get(d.qid);if(!q||!Number.isInteger(d.index)||d.index<0||d.index>9||!validOrder(d.order)||typeof d.matchId!=='string'||typeof d.roundId!=='string')return;
   if(d.index===0){if(r.status!=='waiting')return;r.reviewFilter='wrong';window.ArcoAnalytics?.track('duel_start',{mode:'internet_guest',ai_profile:'none',level_count:r.levels?.length||100});}else if(r.status!=='reveal'||d.matchId!==r.matchId||d.index!==r.index+1)return;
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
  const scope=r.levels?.length?E.normalizeLevels(r.levels):ALL;
  try{r.prepared=E.sample(scope,seen).map(q=>q.id);}catch(e){A.notify(e.message);return;}
  r.matchId=uid();r.reviewFilter='wrong';r.index=0;r.scores={host:0,guest:0};r.streaks={host:0,guest:0};r.log=[];markSeen(r.prepared);window.ArcoAnalytics?.track('duel_start',{mode:r.mode,ai_profile:r.aiProfile||'none',level_count:scope.length});beginRound();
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
  if(seconds){const remaining=r.status==='playing'?r.deadlineMono-now:r.status==='preview'?r.answerMono-now:0;seconds.textContent=r.status==='syncing'?'—':String(Math.max(0,Math.ceil(remaining/1000)));if(label){const rawLbl=r.status==='preview'?'讀題':r.status==='syncing'?'同步':'作答';label.textContent=window.ArcoI18n?.t(rawLbl)||rawLbl;}if(meter){const fraction=r.status==='playing'?(r.deadlineMono-now)/ROUND_MS:r.status==='preview'?(r.answerMono-now)/PREVIEW_MS:0;meter.style.transform=`scaleX(${Math.max(0,Math.min(1,fraction))})`;meter.classList.toggle('urgent',r.status==='playing'&&remaining<=3000);}}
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
 function breakdown(a){const en=window.ArcoI18n?.locale==='en';if(!a?.correct)return en?'0 pts · Streak reset':'0 分 · 連對歸零';return en?`${a.base} base × ${a.speed} speed × ${a.combo} streak${a.boss===2?' × 2 boss':''} = ${a.points} pts`:`${a.base} 基分 × ${a.speed} 速度 × ${a.combo} 連對${a.boss===2?' × 2 魔王':''} ＝ ${a.points} 分`;}
 function scoreBoard(){const r=room,before=['syncing','preview','playing'].includes(r.status),scores=before?r.round.scores:r.scores,streaks=before?r.round.streaks:r.streaks;return `<div class="duel-scoreboard">${['host','guest'].map(who=>{const mine=who===(r.host?'host':'guest'),name=who==='host'?(r.host?r.name:r.otherName):(r.host?r.otherName:r.name);return `<div><div class="player-name">${esc(name)}${mine?' · 你':''}</div><div class="points">${scores?.[who]||0}<small> 分</small></div><span class="streak-tag">連對 ${streaks?.[who]||0} 題</span></div>`;}).join('')}</div>`;}
 function gameView(){const r=room,q=E.Q.get(r.round.qid),me=r.host?'host':'guest',other=r.host?'guest':'host',mine=r.answers[me],revealed=r.status==='reveal',visible=['playing','reveal'].includes(r.status),syncing=r.status==='syncing';
  const demo=q.audio?A.audioCard({...q.audio,label:'試聽不暫停計時'},'duel',q.id):'';
  A.setContent(`<div class="quiz-wrap battle-game"><div class="quiz-top"><button class="text-button" data-action="duel-leave">${icon('back')}${r.mode==='ai'?'離開對戰':'離開房間'}</button><div class="quiz-meta">${r.mode==='ai'?'AI 陪練 · '+esc(r.otherName):'雙人對戰 · 房號 '+r.code}<br>${esc(E.describe(r.levels?.length?r.levels:ALL))}</div>${window.ArcoMusic?.battleControlMarkup()||''}</div>${scoreBoard()}<article class="quiz-card ${r.index===9?'boss-card':''}"><div class="question-label"><span>第 ${r.index+1} 題 / 10</span>${r.index===9?`<span class="boss-badge">${icon('trophy')}魔王題 ×2</span>`:''}<span class="duel-clock"><span id="duel-clock-label">${revealed?'完成':syncing?'同步':r.status==='preview'?'讀題':'作答'}</span>${icon('clock')}<b id="duel-seconds" data-no-translate>${revealed?'—':r.status==='preview'?String(PREVIEW_MS/1000):syncing?'—':String(ROUND_MS/1000)}</b>${revealed?'':'秒'}</span></div><div class="battle-time-track" aria-hidden="true" data-no-translate><span id="duel-timer-fill" style="transform:scaleX(${revealed?0:1})"></span></div><div class="battle-question-meta"><span>${esc(C.tierNames[q.tier-1])}</span><span>第 ${q.level} 級 · ${esc(A.lesson(q.level).title)}</span></div>${syncing?'<div class="battle-sync" role="status">正在同步題目，兩邊到齊再開始。</div>':`<h1 tabindex="-1" id="battle-question">${esc(q.prompt)}</h1>${window.ArcoNotation.question(q)}${demo}`}${visible?`<div class="options" role="group" aria-label="答案選項">${r.round.order.map((choice,i)=>`<button class="option ${revealed?(choice===q.correct?'correct':mine?.choice===choice?'wrong':'dim'):mine?.choice===choice?'current':''}" type="button" aria-pressed="${mine?.choice===choice}" data-action="duel-answer" data-choice="${choice}" data-round="${r.round.roundId}" ${mine||revealed?'disabled':''}><span class="letter">${'ABCD'[i]}</span><span class="option-copy">${esc(q.options[choice])}</span>${revealed&&choice===q.correct?icon('check'):revealed&&mine?.choice===choice?icon('close'):''}</button>`).join('')}</div>`:!syncing?`<div class="battle-preview" role="status"><span>選項即將出現</span>${r.mode==='ai'?`<button type="button" class="btn secondary small duel-skip-btn" data-action="duel-skip-preview">直接作答 ${icon('arrow')}</button>`:''}</div>`:''}${revealed?`<div class="answer-feedback round-reveal ${mine?.correct?'':'bad'}" role="status"><div class="round-result-line"><strong>${mine?.correct?'答對了':mine?.choice===null?'這題未作答':'這題未答對'}</strong></div><p>正確答案：<strong>${esc(q.options[q.correct])}</strong></p><p class="score-formula">${esc(breakdown(mine))}</p></div><div class="auto-round-footer"><div class="auto-round-progress" aria-hidden="true"><span></span></div><strong id="duel-auto-status">3 秒後自動${r.index===9?'查看結果':'開始下一題'}</strong>${r.mode==='ai'?`<button type="button" class="btn secondary small duel-skip-btn" data-action="duel-skip-reveal">${r.index===9?'立即查看結果':'立即下一題'} ${icon('arrow')}</button>`:''}</div>`:visible?`<div class="connection-state" id="duel-wait-status" role="status">${waitText()}</div>`:''}</article></div>`);
 }
 function reviewMarkup(){const r=room,me=r.host?'host':'guest';const errors=r.log.filter(entry=>!entry.answers[me]?.correct).length;const filter=r.reviewFilter||'wrong';const entries=r.log.map((entry,i)=>({...entry,index:i})).filter(entry=>filter==='all'||!entry.answers[me]?.correct);
  return `<section class="battle-review"><div class="battle-review-heading"><div><h2>本局回顧</h2><p>錯題已存入下方的對戰錯題本。</p></div><div class="review-filter" role="group" aria-label="篩選作答紀錄"><button class="btn ${filter==='wrong'?'':'secondary'} small" data-action="duel-review-filter" data-filter="wrong" aria-pressed="${filter==='wrong'}">錯題 ${errors}</button><button class="btn ${filter==='all'?'':'secondary'} small" data-action="duel-review-filter" data-filter="all" aria-pressed="${filter==='all'}">全部 10 題</button></div></div>${!entries.length?`<div class="battle-review-empty">${icon('check')}<h3>這一局全部答對。</h3><p>可切換「全部 10 題」回看。</p></div>`:entries.map(entry=>{const q=E.Q.get(entry.qid),mine=entry.answers[me],choice=Number.isInteger(mine?.choice)?q.options[mine.choice]:'未作答（逾時）';return `<details class="battle-review-row" ${filter==='wrong'?'open':''}><summary><span>${String(entry.index+1).padStart(2,'0')}${entry.boss?' · 魔王':''}</span><strong>${esc(q.prompt)}</strong><b>${mine?.correct?'答對':'待複習'}</b></summary><div>${window.ArcoNotation.question(q)}<p class="review-your-answer">你的答案：${esc(choice)}</p><p class="review-correct-answer">正確答案：<strong>${esc(q.options[q.correct])}</strong></p><h3>觀念解析</h3><p>${esc(q.explanation)}</p>${q.audio?A.audioCard({...q.audio,label:'重聽示範，對照正確答案。'},'duel',q.id):''}<p class="hint">課程：第 ${q.level} 級 ${esc(A.lesson(q.level).title)}</p></div></details>`;}).join('')}</section>`;
 }
 function resultView(){const r=room,me=r.host?'host':'guest',other=r.host?'guest':'host',tied=r.scores[me]===r.scores[other];A.setContent(`<div class="quiz-wrap"><button class="text-button" data-action="duel-leave">${icon('back')}返回對戰大廳</button><section class="result-hero"><div class="score-circle"><strong style="font-size:35px">${r.scores[me]}</strong><span>你的總分</span></div><div><h1>${tied?'這局平手，下次再分高下。':r.scores[me]>r.scores[other]?'這一局，你勝出了。':'好一場練習，再來一次。'}</h1><p>已完成第 ${r.matches} 局，對戰不影響課程晉級。</p><div class="result-actions">${r.host?'<button class="btn light" data-action="duel-rematch">再來一局</button>':'<span class="hint">等待房主邀請再來一局。</span>'}<button class="btn secondary result-secondary" data-action="duel-leave">${r.mode==='ai'?'更換題庫或對手':'離開房間'}</button></div></div></section>${scoreBoard()}<div class="quiet-banner"><div><h3>本房間累計勝場</h3><p>${esc(r.host?r.name:r.otherName)} ${r.wins.host} 勝 / ${esc(r.host?r.otherName:r.name)} ${r.wins.guest} 勝。平手不計勝場。</p></div></div>${reviewMarkup()}</div>`);window.ArcoAnalytics?.duelComplete(r.matchId,{mode:r.mode,outcome:tied?'draw':r.scores[me]>r.scores[other]?'win':'loss'});document.dispatchEvent(new CustomEvent('arco:result',{detail:{kind:tied?'battle-draw':r.scores[me]>r.scores[other]?'battle-win':'battle-loss',token:'battle:'+r.matchId+':'+me}}));}
 function requestLeave(){const r=room;if(r&&['syncing','preview','playing','reveal'].includes(r.status)){A.confirmAction({title:'離開這場對戰？',message:'離開會結束本局，不計入課程成績。確認視窗開啟時，對戰時間仍會繼續。',confirmText:'返回對戰大廳',cancelText:'繼續對戰',onConfirm:()=>leave()});}else leave();}
 async function action(name,el){
  if(name==='duel-scope-tier'){
   const tier=SCOPE_TIERS.find(t=>t.id===el.dataset.tier);
   if(tier){selection=new Set(tierLevels(tier));savePrefs();syncScope();}
   return;
  }
  if(name.startsWith('duel-scope-')){
   const current=currentLevel();if(name==='duel-scope-all')selection=new Set(ALL);
   else if(name==='duel-scope-clear')selection.clear();
   else if(name==='duel-scope-current')selection=new Set([current]);
   else if(name==='duel-scope-chapter'){const start=Math.floor((current-1)/10)*10+1;selection=new Set(ALL.filter(n=>n>=start&&n<start+10));}
   else if(name==='duel-scope-add'){const wrap=el.closest('.scope-range')||document;const from=Number(wrap.querySelector('[data-scope-from]')?.value),to=Number(wrap.querySelector('[data-scope-to]')?.value);if(!Number.isInteger(from)||!Number.isInteger(to)||from<1||to>100||from>to){A.notify('請輸入 1–100 的級數，結束級數不能小於起始級數。');return;}for(let n=from;n<=to;n++)selection.add(n);}
   savePrefs();syncScope();return;
  }
  if(name==='duel-ai'){startAi(el.dataset.profile);return;}
  if(name==='duel-invite-dismiss'){pendingInvite=null;clearInviteUrl();lobby();return;}
  if(name==='duel-invite-join'){
   if(!pendingInvite)return;
   const inv=pendingInvite,typed=($('#duel-invite-name')?.value??$('#duel-name')?.value??A.getState().name??'').trim().slice(0,12)||'練習中的樂手';
   A.setName(typed);joinCode=inv.code;preferredMode=inv.mode;pendingInvite=null;clearInviteUrl();savePrefs();
   if($('#duel-name'))$('#duel-name').value=typed;
   if($('#duel-code'))$('#duel-code').value=inv.code;
   window.ArcoAnalytics?.track('duel_invite_join',{mode:inv.mode});
   await start(false);return;
  }
  if(name==='duel-create'){pendingInvite=null;clearInviteUrl();await start(true);return;}
  if(name==='duel-join'){pendingInvite=null;clearInviteUrl();await start(false);return;}
  if(name==='duel-leave'){requestLeave();return;}
  const r=room;if(!r)return;
  if(name==='duel-room-tier'&&r.host&&r.status==='waiting'&&r.mode!=='ai'){
   const tier=SCOPE_TIERS.find(t=>t.id===el.dataset.tier);
   if(tier){r.levels=tierLevels(tier);selection=new Set(r.levels);savePrefs();if(r.otherId)send('scope',{levels:r.levels});roomView();}
   return;
  }
  if(name==='duel-ready'&&!r.host&&r.otherId&&r.status==='waiting'&&!r.guestReady){r.guestReady=true;send('ready');r.notice='已準備，等待房主開始。';render();}
  else if(name==='duel-start')hostStart();
  else if(name==='duel-skip-preview'&&r.mode==='ai'&&r.status==='preview'){r.answerMono=performance.now();r.deadlineMono=r.answerMono+ROUND_MS;r.localDeadline=Date.now()+ROUND_MS;r.startedAt=Date.now();openAnswers();}
  else if(name==='duel-skip-reveal'&&r.mode==='ai'&&r.status==='reveal'){clearAuto(r);r.nextReady.host=true;r.nextReady.guest=true;maybeAdvance();}
  else if(name==='duel-answer'&&r.status==='playing'&&el.dataset.round===r.round.roundId){const me=r.host?'host':'guest';if(r.answers[me])return;const elapsedMs=performance.now()-r.answerMono;if(elapsedMs<0||elapsedMs>=ROUND_MS){pulse();return;}const choice=Number(el.dataset.choice);if(!Number.isInteger(choice)||choice<0||choice>3)return;A.stopAudio();if(r.host)takeAnswer('host',choice);else{r.answers.guest={choice};send('answer',{...roundRef(),choice,elapsedMs});render();}}
  else if(name==='duel-review-filter'&&r.status==='result'){r.reviewFilter=el.dataset.filter==='all'?'all':'wrong';resultView();}
  else if(name==='duel-rematch'&&r.host&&r.status==='result'){r.status='waiting';r.guestReady=r.mode==='ai';r.notice='等待朋友準備下一局。';r.round=null;if(r.mode==='ai')hostStart();else{send('rematch');render();}}
  else if(name==='duel-share'){await shareRoom(el);}
  else if(name==='duel-qr'){await openQrDialog(el);}
 }
 document.addEventListener('change',e=>{const el=e.target;if(el.matches('[data-scope-chapter]')){const start=Number(el.dataset.scopeChapter)*10+1;for(let n=start;n<start+10;n++){if(el.checked)selection.add(n);else selection.delete(n);}savePrefs();syncScope();}else if(el.matches('[data-scope-level]')){if(el.checked)selection.add(Number(el.dataset.scopeLevel));else selection.delete(Number(el.dataset.scopeLevel));savePrefs();syncScope();}});
 document.addEventListener('input',e=>{if(!e.target.matches('[data-scope-search]'))return;const term=e.target.value.trim().toLowerCase(),container=e.target.closest('.scope-custom')||document;container.querySelectorAll('[data-scope-label]').forEach(el=>{const l=A.lesson(el.dataset.scopeLabel);el.hidden=!!term&&!`${l.id} ${l.title} ${l.english} ${window.ArcoI18n?.t(l.title)||''}`.toLowerCase().includes(term);});});
 document.addEventListener('keydown',e=>{if(!room||room.status!=='playing'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!(/^[1-4]$/).test(e.key))return;const choice=room.round.order[Number(e.key)-1],el=$(`[data-action="duel-answer"][data-choice="${choice}"]`);if(el&&!el.disabled){e.preventDefault();action('duel-answer',el);}});
 function leave(show=true){closeInviteDialogs();const r=room;if(r){send('leave');room=null;cleanupTimers(r);try{r.channel?.close();r.conn?.close();r.peer?.destroy();}catch(_){}A.stopAudio();}if(show){lastError='';lobby();}}
 function resetPreferences(){leave(false);preferredMode='internet';joinCode='';pendingInvite=null;lastError='';selection=new Set(ALL);seen=[];}
 function prepareAiRange(levels){if(room&&!['result','error'].includes(room.status))return false;const next=E.normalizeLevels(levels);if(!next.length)return false;if(room)leave(false);selection=new Set(next);savePrefs();A.go('duel');return true;}
 const invitedAtBoot=consumeUrlInvite();
 return {prepareAiRange,render,action,leave,requestLeave,resetPreferences,active:()=>!!room&&room.status!=='error',getRoom:()=>room,question:id=>E.Q.get(id),selection:()=>[...selection],pulse,buildInviteUrl,openQrDialog,invitedAtBoot};
})();
 if(location.hash==='#duel'||window.ArcoDuel.invitedAtBoot)window.ArcoLoader.duelBank().then(()=>window.ArcoDuel.render()).catch(()=>{});

;
/* Original script block 17 . */
/* ARCO_LOCALE_DATA loaded from ./data/locale-en.js */

;
/* Original script block 18 . */
'use strict';
/** Display-only localization. Never changes question IDs, answer indices or game state. */
window.ArcoI18n = (()=>{
 const KEY='arco.locale.v1';
 const PACKS = window.ARCO_LOCALE_PACKS = window.ARCO_LOCALE_PACKS || {};
 const supported=['zh-TW','en'], sourceText=new WeakMap(), sourceAttrs=new WeakMap(), missing=new Set();
 let locale='zh-TW', observer=null, scheduled=false, applying=false, controlId=0;
 try{const saved=window.ArcoStorage.getItem(KEY);if(supported.includes(saved))locale=saved;else if(saved){window.ArcoStorage.setItem(KEY,'zh-TW');}}catch(_){}
 const labels={
  'zh-TW':{settings:'\u8a2d\u5b9a',language:'\u8a9e\u8a00',new:'\u65b0\u529f\u80fd',preview:'',source:'\u539f\u6587'},
  en:{settings:'Settings',language:'Language',new:'New feature',preview:'',source:'Original: Traditional Chinese'}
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
   const join=(prefix,tail)=>{const v=t(tail,depth+1);return CJK.test(v)?null:prefix+v;};
   if((m=trim.match(/^\u5f48\u594f\s+(.+)$/)))return 'Play '+m[1];
   if((m=trim.match(/^\u8f38\u5165 (.+) \u7b2c (\d+) \u516b\u5ea6$/)))return `Enter ${m[1]} in octave ${m[2]}`;
   if((m=trim.match(/^\u79fb\u9664\u7b2c (\d+) \u500b\u97f3 (.+)$/)))return `Remove note ${m[1]} (${m[2]})`;
   if((m=trim.match(/^(\u9ad8|\u4f4e)\u97f3\u8b5c\u8868\uff0c\u97f3\u7b26\u4f4d\u65bc\u81ea\u6700\u4e0b\u65b9\u7dda\u8d77\u7b97\u7b2c (-?\d+) \u500b\u534a\u7dda\u8ddd$/)))return `${m[1]==='\u9ad8'?'Treble':'Bass'} staff: note position ${m[2]}, measured in half-line spaces from the bottom line.`;
   if((m=trim.match(/^(\d+\s+)(.+)$/s))){const v=join(m[1],m[2]);if(v!==null)return v;}

   if((m=trim.match(/^\u7b2c 1[\u2013-](\d+) \u7d1a\u958b\u653e\u8907\u7fd2$/)))return `Levels 1\u2013${m[1]} open for review`;
   if((m=trim.match(/^\u5f9e\u7b2c (\d+) \u7d1a\u8d77\uff0c\u6bcf\u95dc\u7b54\u5c0d 8 \u984c\u5373\u53ef\u89e3\u9396\u4e0b\u4e00\u95dc\u3002$/)))return `From level ${m[1]}, answer 8 questions correctly to unlock each next level.`;
   if((m=trim.match(/^\u5df2\u4f5c\u7b54 (\d+) \u984c\uff0c\u5171 (\d+) \u984c$/)))return `Answered ${m[1]} of ${m[2]} questions`;
   if((m=trim.match(/^\/ (\d+) \u984c\u7b54\u5c0d$/)))return `/ ${m[1]} correct`;
   if((m=trim.match(/^\u7b54\u5c0d (\d+) \u984c\uff0c\u9084\u5dee (\d+) \u984c\u5230\u9054\u904e\u95dc\u9580\u6abb\u3002\u770b\u4e00\u4e0b\u539f\u56e0\uff0c\u518d\u6311\u6230\u4e00\u6b21\u3002$/)))return `${m[1]} correct; ${m[2]} more needed to pass. Review the explanations and try again.`;
   if((m=trim.match(/^\uff0f\u7b54\u932f (\d+) \u6b21$/)))return `/ ${m[1]} incorrect attempts`;
   if((m=trim.match(/^\u5df2\u5b8c\u6210\u7b2c (\d+) \u5c40\uff0c\u5c0d\u6230\u4e0d\u5f71\u97ff\u8ab2\u7a0b\u6649\u7d1a\u3002$/)))return `Match ${m[1]} complete. Duels do not affect course progression.`;
   if((m=trim.match(/^(.*?) (\d+) \u52dd \/ (.*?) (\d+) \u52dd\u3002\u5e73\u624b\u4e0d\u8a08\u52dd\u5834\u3002$/)))return `${t(m[1],depth+1)}: ${m[2]} wins / ${t(m[3],depth+1)}: ${m[4]} wins. Draws do not count as wins.`;

   if((m=trim.match(/^\u7b2c (\d+) \u7d1a\u5df2\u89e3\u9396\u3002\u6e96\u5099\u597d\u518d\u7e7c\u7e8c\u3002$/)))return `Level ${m[1]} unlocked. Continue when you are ready.`;
   if((m=trim.match(/^\u5df2\u8907\u7fd2 (\d+) \u984c\uff0c\u7b54\u5c0d\u7684\u984c\u76ee\u5df2\u5f9e\u932f\u984c\u672c\u79fb\u9664\u3002$/)))return `Reviewed ${m[1]} questions. Correct answers have been removed from the mistake notebook.`;
   if((m=trim.match(/^\u5df2\u8907\u7fd2 (\d+) \u984c\uff0c\u5176\u4e2d (\d+) \u984c\u9023\u7e8c\u7b54\u5c0d 2 \u6b21\u4e26\u79fb\u51fa\u932f\u984c\u672c\u3002$/)))return `Reviewed ${m[1]} questions; ${m[2]} reached 2 consecutive correct answers and graduated from the notebook.`;
   if((m=trim.match(/^\u7cbe\u901a\u9032\u5ea6 (\d+) \/ 2$/)))return `Mastery ${m[1]} / 2`;
   if((m=trim.match(/^\u6700\u4f73 (\d+) \/ 10$/)))return `Best ${m[1]} / 10`;
   if((m=trim.match(/^(\d+) \u984c\u5f85\u8907\u7fd2$/)))return `${m[1]} ${m[1]==='1'?'question':'questions'} to review`;
   if((m=trim.match(/^\u7b2c (\d+)[\u2013-](\d+) \u516b\u5ea6$/)))return `Octaves ${m[1]}\u2013${m[2]}`;
   if((m=trim.match(/^\u7b2c (\d+) \u62cd$/)))return `Beat ${m[1]}`;
   if((m=trim.match(/^\u7b2c (\d+) \u5927\u62cd$/)))return `Main beat ${m[1]}`;
   if((m=trim.match(/^\u7b2c (\d+) \u7d44$/)))return `Group ${m[1]}`;
   if((m=trim.match(/^\u7b2c (\d+) \u5c0f\u7bc0$/)))return `Bar ${m[1]}`;
   if((m=trim.match(/^(\d+) \u984c$/)))return `${m[1]} ${m[1]==='1'?'question':'questions'}`;
   if((m=trim.match(/^\u7b2c ([0-9\u2013\u3001 -]+) \u7d1a$/)))return 'Levels '+m[1].replace(/\u3001/g,', ');
   if((m=trim.match(/^(\d+) \u984c\u53ef\u62bd\u9078$/)))return `${m[1]} questions available`;

   if((m=trim.match(/^(\u5206\u9801\u6e2c\u8a66|\u96d9\u4eba\u5c0d\u6230) \u00b7 \u623f\u865f (\d+)$/)))return `${m[1]==='\u5206\u9801\u6e2c\u8a66'?'Two-tab test':'Two-player duel'} - room ${m[2]}`;
   const prefixes=[
    ['\u9019\u6b21\u9084\u6c92\u7b26\u5408\u76ee\u6a19\u3002','Not quite yet. '],
    ['\u6838\u5c0d\u6210\u529f\u3002\u63a5\u8457\u7528\u81ea\u5df1\u7684\u6a02\u5668\u5b8c\u6210\u4e0b\u65b9\u4efb\u52d9\uff0c\u518d\u4ee5\u6210\u529f\u6a19\u6e96\u6aa2\u67e5\u3002','Correct. Now try the task on your instrument and check it against the success criteria. ']
   ];
   for(const [src,dst] of prefixes){if(trim.startsWith(src)){const v=join(dst,trim.slice(src.length).trim());if(v!==null)return v;}}
   if((m=trim.match(/^\u6e2c\u9a57\u8d77\u9ede\uff1a\u7b2c (\d+) \u7d1a\u3002\u76ee\u524d\u7e7c\u7e8c\u7b2c (\d+) \u7d1a\u3002\u6bcf\u95dc\u7b54\u5c0d 8 \/ 10 \u984c\uff0c\u4f9d\u5e8f\u89e3\u9396\u4e0b\u4e00\u95dc\u3002$/)))return `Placement: level ${m[1]}. Continue at level ${m[2]}. Answer 8 out of 10 correctly to unlock each next level.`;
   if((m=trim.match(/^\u5f9e\u7b2c 1 \u7d1a\u8d77\u6b65\uff0c\u76ee\u524d\u7e7c\u7e8c\u7b2c (\d+) \u7d1a\u3002\u6bcf\u95dc\u7b54\u5c0d 8 \/ 10 \u984c\uff0c\u4f9d\u5e8f\u89e3\u9396\u4e0b\u4e00\u95dc\u3002$/)))return `Started at level 1. Continue at level ${m[1]}. Answer 8 out of 10 correctly to unlock each next level.`;
  }

  if(depth<3){
   const parts=trim.split(/([\u3002\uff1a\uff1b\u00b7\u30fb\n]|\s[|]\s)/);let changed=false,untranslated=false;
   if(parts.length>1){const v=parts.map(s=>{if(!CJK.test(s))return s.replace(/\u3002/g,'. ').replace(/\uff1a/g,': ').replace(/\uff1b/g,'; ');const r=t(s,depth+1);if(r===s&&CJK.test(r))untranslated=true;else changed=true;return r;});if(changed&&!untranslated)return v.join('');}
   const lead=trim.match(/^([0-9]+[.\u3001]\s*)(.+)$/s);if(lead){const r=t(lead[2],depth+1);if(r!==lead[2])return lead[1]+r;}
   const level=trim.match(/^\u7b2c\s*(\d+)\s*\u7d1a(\s*[\u00b7:\uff1a]\s*)(.*)$/s);
   if(level){const r=t(level[3],depth+1);if(!CJK.test(r))return 'Level '+level[1]+' - '+r;}
  }
  missing.add(trim);return text;
 }
 function localizeNode(node){
  if(!node.parentElement||node.parentElement.closest('script,style,textarea,[data-no-translate]'))return;
  const now=node.nodeValue;let rec=sourceText.get(node);
  if(!rec||now!==rec.rendered)rec={source:now,rendered:now};
  const player=node.parentElement.closest('.player strong,.score-name,.player-name');
  let playerText=null;
  if(player){const m=rec.source.trim().match(/^(.*?)( · 你)?$/);const builtIn=['房主','等待加入','練習中的樂手','入門陪練','標準對手','進階樂手'];if(!builtIn.includes(m[1])&&!m[2])return;playerText=(builtIn.includes(m[1])?t(m[1]):m[1])+(m[2]?(locale==='en'?' · You':m[2]):'');}
  const rendered=playerText===null?t(rec.source):playerText;if(rendered!==now)node.nodeValue=rendered;rec.rendered=rendered;sourceText.set(node,rec);if(locale!=='zh-TW'&&CJK.test(rendered)&&!node.parentElement.hasAttribute('lang')){node.parentElement.dataset.arcoSourceLang='';node.parentElement.lang='zh-Hant';}
 }
 const choices=[['zh-TW','TW','\u7e41\u9ad4\u4e2d\u6587'],['en','EN','English']];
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
  document.title=locale==='zh-TW'?"ARCO\uff5c\u6a02\u7406\u5b78\u7fd2\u5e73\u53f0":'ARCO | Music Theory Learning Platform';
  const meta=document.querySelector('meta[name=description]');if(meta){meta.content=locale==='zh-TW'?"100 \u7d1a\u6a02\u7406\u7df4\u7fd2\u3002\u6bcf\u8ab2\u4e00\u500b\u89c0\u5ff5\uff0c\u5148\u807d\u518d\u8a66\uff0c\u628a\u77e5\u8b58\u5e36\u9032\u6f14\u594f\u3002":'100 music theory lessons with listening examples, practical exercises and duels.';}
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
     <span class="language-code">${short}</span><span class="language-name" lang="${value==='zh-TW'?'zh-Hant':value}">${name}</span>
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
 en:{heading:'Background music',toggle:'Enable background music',track:'Current track',volume:'Music volume',names:['Bach | Prelude in C major','Bach | Goldberg Aria','Chopin | Nocturne in G major'],battle:'Battle music',battleToggle:'Enable battle music',muteBattle:'Mute battle music',unmuteBattle:'Enable battle music',battleVolume:'Battle volume',battleNames:['Bach | Prelude in D major BWV 850','Bach | Prelude in C minor BWV 847','Bach | Prelude in D minor BWV 851'],hint:'Three-track rotation. Plays in course quizzes; pauses for ear training, examples and piano.',off:'Off',playing:'Playing',loading:'Loading recording…',gesture:'Tap to play',assessment:'Paused during placement',lesson:'Paused for listening',hidden:'Paused in the background',silent:'Volume is 0',cue:'Result sound',opening:'Opening sound',error:'Recording unavailable. Check your connection.',retry:'Try again',credits:'Performances and sources',performer:'Piano',sourceLabel:'Recording source',licenseLabel:'CC0 dedication',sourceNote:'Real piano recordings. Result cues are short excerpts from the same series with fades.',privacy:'Music and result sounds load online. Learning records are not sent.',newLabel:'New feature',loop:'Three-track loop',cueError:'Result audio could not load. Your score was saved.'}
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
 function settingsMarkup(){const l=lang();uiStamp='';return `<section class="music-settings" id="arco-music-settings" data-no-translate aria-labelledby="music-heading"><div class="music-heading-row"><h3 id="music-heading">${html(l.heading)} <span class="new-tag">NEW</span></h3><label class="switch"><input id="music-enabled" type="checkbox" ${prefs.enabled?'checked':''} aria-label="${html(l.toggle)}"><span></span></label></div><div class="music-controls"><label for="music-track">${html(l.track)} · ${html(l.loop)}</label><select id="music-track">${STUDY.map((t,i)=>`<option value="${t.id}" ${t.id===prefs.track?'selected':''}>${html(l.names[i])}</option>`).join('')}</select><div class="music-volume"><label for="music-volume">${html(window.ArcoI18n?.locale==='en'?'Volume':'音量')}</label><input id="music-volume" type="range" min="0" max="100" value="${prefs.volume}"><output id="music-volume-value">${prefs.volume}%</output></div></div><div class="music-heading-row battle-music-setting"><h4>${html(l.battle)}</h4><label class="switch"><input id="music-battle-enabled" type="checkbox" ${prefs.battleEnabled?'checked':''} aria-label="${html(l.battleToggle)}"><span></span></label></div><select id="music-battle-track" aria-label="${html(l.battle)}">${BATTLE.map((t,i)=>`<option value="${t.id}" ${t.id===prefs.battleTrack?'selected':''}>${html(l.battleNames[i])}</option>`).join('')}</select><div class="music-volume"><label for="music-battle-volume">${html(window.ArcoI18n?.locale==='en'?'Volume':'音量')}</label><input id="music-battle-volume" type="range" min="0" max="100" value="${prefs.battleVolume}"><output id="music-battle-volume-value">${prefs.battleVolume}%</output></div><div class="music-state"><span id="music-status" role="status" aria-live="polite">${html(l[status]||l.off)}</span><button type="button" class="text-button" id="music-retry" ${['error','gesture'].includes(status)?'':'hidden'}>${html(status==='gesture'?l.gesture:l.retry)}</button></div><p id="music-hint">${html(l.hint)}</p><details class="music-credits" id="music-credits">${credits()}</details></section>`;}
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
   if(u.origin==='https://arco-tw.pages.dev'&&u.pathname==='/index.html')u.pathname='/';
   return u.href;
  }catch(_){return '';}
 }
 function defaultUrl(){if(!/^https?:$/.test(location.protocol)||/\.github\.io$/i.test(location.hostname))return '';return validUrl(new URL('./',location.href).href);}
 function publicUrl(){const canon=validUrl(document.querySelector('link[rel=canonical]')?.href);return (canon&&!/\.github\.io$/i.test(new URL(canon).hostname))?canon:(defaultUrl()||validUrl(state.shareUrl)||'https://arco-tw.pages.dev/');}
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
 const TEXT={"title": ["\u65b0\u589e ARCO APP", "Add the ARCO app"], "label": ["\u65b0\u589e APP", "Add app"], "hint": ["\u52a0\u5230\u4e3b\u756b\u9762\uff0c\u96a8\u6642\u7e7c\u7e8c\u5b78\u7fd2\u3002", "Keep ARCO on your home screen for your next practice."], "install": ["\u65b0\u589e APP", "Install app"], "done": ["\u77e5\u9053\u4e86", "Got it"], "close": ["\u95dc\u9589", "Close"], "cancel": ["\u7a0d\u5f8c\u518d\u8aaa", "Not now"], "other": ["\u5176\u4ed6\u88dd\u7f6e", "Other devices"], "backup": ["\u9032\u5ea6\u63d0\u9192", "Your progress"], "backupCopy": ["\u90e8\u5206\u88dd\u7f6e\u7684 APP \u8207\u700f\u89bd\u5668\u5b58\u6a94\u5206\u958b\u3002\u65b0\u589e\u524d\u53ef\u5148\u532f\u51fa\u9032\u5ea6\uff0c\u9700\u8981\u6642\u5728 APP \u5167\u532f\u5165\u3002", "Some devices keep app and browser data separate. Export progress before installing, then import it in the app if needed."], "export": ["\u532f\u51fa\u9032\u5ea6", "Export progress"], "iosLabel": ["iPhone / iPad \u00b7 Safari", "iPhone / iPad \u00b7 Safari"], "ios1": ["\u5728 Safari \u9ede\u300c\u5206\u4eab\u300d\uff1b\u82e5\u672a\u986f\u793a\uff0c\u5148\u958b\u555f\u9801\u9762\u9078\u55ae\u3002", "In Safari, tap Share (open the page menu first if needed)."], "ios2": ["\u9078\u300c\u52a0\u5165\u4e3b\u756b\u9762\u300d\u3002", "Choose Add to Home Screen."], "ios3": ["\u82e5\u6709\u300c\u6253\u958b\u70ba\u7db2\u9801 App\u300d\uff0c\n\u958b\u555f\u5f8c\u518d\u9ede\u300c\u52a0\u5165\u300d\u3002", "Enable Open as Web App if offered, then tap Add."], "androidLabel": ["Android \u00b7 Chrome", "Android \u00b7 Chrome"], "android1": ["\u5728 Chrome \u958b\u555f\u6b64\u7db2\u7ad9\uff0c\n\u9ede\u53f3\u4e0a\u89d2 \u22ee\u3002", "Open this site in Chrome and tap \u22ee."], "android2": ["\u9078\u64c7\u5b89\u88dd\u6216\u65b0\u589e\u81f3\u4e3b\u756b\u9762\uff08\u540d\u7a31\u4f9d\u700f\u89bd\u5668\u7248\u672c\u800c\u7570\uff09\u3002", "Choose the install or add-to-home-screen option (the name varies by browser version)."], "android3": ["\u78ba\u8a8d\u65b0\u589e ARCO\u3002", "Confirm to add ARCO."], "desktopLabel": ["\u96fb\u8166 \u00b7 Chrome / Edge", "Computer \u00b7 Chrome / Edge"], "desktop1": ["\u7528 Chrome \u6216 Edge \u958b\u555f\u6b64\u7db2\u7ad9\u3002", "Open this site in Chrome or Edge."], "desktop2": ["\u9ede\u7db2\u5740\u5217\u7684\u5b89\u88dd\u5716\u793a\uff0c\n\u6216\u5f9e\u700f\u89bd\u5668\u9078\u55ae\u9078\u64c7\u5b89\u88dd APP\u3002", "Use the install icon in the address bar, or Install this site as an app in the browser menu."], "desktop3": ["\u78ba\u8a8d\u5b89\u88dd\uff0c\u4e4b\u5f8c\u5f9e APP \u5716\u793a\u958b\u555f\u3002", "Confirm installation, then open ARCO from its app icon."], "macLabel": ["Mac \u00b7 Safari", "Mac \u00b7 Safari"], "mac1": ["\u5728 Safari \u9078\u300c\u6a94\u6848\u300d\uff0c\u518d\u9078\u300c\u52a0\u5165 Dock \u4e2d\u300d\u3002", "In Safari choose File, then Add to Dock."], "mac2": ["\u78ba\u8a8d\u540d\u7a31\u4e26\u9ede\u300c\u52a0\u5165\u300d\u3002", "Confirm the name and click Add."], "mac3": ["\u9700 macOS Sonoma 14 \u6216\u66f4\u65b0\u7248\u672c\u3002", "Requires macOS Sonoma 14 or later."], "native": ["\u78ba\u8a8d\u5f8c\uff0c\u5c31\u80fd\u5f9e APP \u5716\u793a\u76f4\u63a5\u958b\u555f\u3002", "Confirm in your browser to add ARCO to this device."], "local": ["\u672c\u6a5f HTML \u7121\u6cd5\u5b89\u88dd APP\uff0c\u8acb\u4f7f\u7528\u4e0a\u7dda\u7684 ARCO \u7db2\u5740\u3002", "A local HTML file cannot install the app. Use the live ARCO website."], "insecure": ["\u8acb\u4f7f\u7528 HTTPS \u7db2\u5740\u65b0\u589e APP\u3002", "Open the HTTPS version of this site to install."], "embedded": ["\u8acb\u5f9e\u9078\u55ae\u9078\u300c\u4ee5\u700f\u89bd\u5668\u958b\u555f\u300d\uff0c\u518d\u65b0\u589e APP\u3002", "Open this page in Safari or Chrome from the app menu, then add ARCO."], "iosOther": ["\u8acb\u5148\u4ee5 Safari \u958b\u555f\u6b64\u7db2\u7ad9\u3002", "Open this website in Safari first."], "copied": ["\u7db2\u5740\u5df2\u8907\u88fd\u3002", "Link copied."], "copy": ["\u8907\u88fd\u7db2\u5740", "Copy link"], "manualCopy": ["\u8acb\u8907\u88fd\u4e0b\u65b9\u7db2\u5740\u3002", "Copy the link below."], "installed": ["ARCO \u5df2\u65b0\u589e\u3002", "ARCO has been added."], "working": ["\u8acb\u5b8c\u6210\u700f\u89bd\u5668\u7684\u5b89\u88dd\u78ba\u8a8d\u3002", "Complete installation in your browser."], "dismissed": ["\u4e4b\u5f8c\u4e5f\u80fd\u5f9e\u700f\u89bd\u5668\u9078\u55ae\u65b0\u589e\u3002", "You can also add ARCO later from your browser menu."], "failed": ["\u672a\u80fd\u958b\u555f\u7cfb\u7d71\u5b89\u88dd\uff0c\u8acb\u4f9d\u4e0b\u65b9\u6b65\u9a5f\u65b0\u589e\u3002", "The system installation could not open. Use the steps below."], "busy": ["\u5b8c\u6210\u4f5c\u7b54\u5f8c\u518d\u65b0\u589e APP\u3002", "Finish this quiz or duel before installing."], "appTitle": ["ARCO", "ARCO"], "unknown": ["\u6b64\u700f\u89bd\u5668\u6c92\u6709\u63d0\u4f9b\u76f4\u63a5\u5b89\u88dd\u3002\u53ef\u7528 Chrome \u6216 Edge\u3002", "This browser has not offered installation. Try Chrome or Edge."], "prompting": ["\u8acb\u5728\u7cfb\u7d71\u8996\u7a97\u78ba\u8a8d\u5b89\u88dd\u3002", "Confirm installation in the system window."], "accepted": ["\u5df2\u9001\u51fa\u5b89\u88dd\u8acb\u6c42\uff0c\u7b49\u5f85\u7cfb\u7d71\u5b8c\u6210\u3002", "Installation requested. Waiting for the system to finish."], "cancelled": ["\u5df2\u53d6\u6d88\u5b89\u88dd\u3002", "Installation cancelled."], "unavailable": ["\u700f\u89bd\u5668\u76ee\u524d\u672a\u63d0\u4f9b\u4e00\u9375\u5b89\u88dd\uff0c\u8acb\u4f9d\u4e0b\u65b9\u6b65\u9a5f\u65b0\u589e\u3002", "Your browser is not offering direct installation right now. Use the steps below."]};

 const G=window.ArcoInstallGate,A=window.ARCO,E=A.escape,D=window.ArcoDialogs;
 const t=k=>TEXT[k]?.[window.ArcoI18n?.locale==='en'?1:0]||k;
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
 function url(){if(/\.github\.io$/i.test(location.hostname))return document.querySelector('link[rel="canonical"]')?.href||'https://arco-tw.pages.dev/';if(!/^https?:$/.test(location.protocol))return '';const u=new URL('./',location.href);u.hash='';u.search='';return u.href;}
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
   const hadController=Boolean(navigator.serviceWorker.controller);
   let swReloaded=false;
   navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadController&&!swReloaded&&!activeWork()){swReloaded=true;location.reload();}});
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

