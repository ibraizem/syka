/* SYKA · correctif ciblé. Réutilise le logo vectoriel fourni et les deux vraies
   photos recadrées à la source. Ne remplace ni config.js ni les traductions. */
(() => {
 'use strict';
 if (window.SYKA_IDENTITE_IMAGES?.version === '20261020-source') return;
 const script = document.currentScript;
 let base;
 try { base=new URL('.',script?.src || document.baseURI); }
 catch (_) { base=new URL('https://syka.invalid/'); }
 const embedded = window.SYKA_IDENTITE_ASSETS || {};
 const asset = filename => embedded[filename] || new URL('assets/' + filename, base).href;
 const logo = asset('logo-syka-officiel.svg');
 const photos = {
  'pendentifs-editoriaux.webp': {file:'pendentifs-syka-recadrage.webp',width:636,height:773},
  'boucles-editoriales.webp': {file:'boucles-syka-recadrage.webp',width:680,height:825}
 };
 // Filled by the pack builder: supports a self-contained HTML too.
 const inlineSignatures = {"275727:tVudWhKwLJLwADAsPFzWtfLgBAxKuyJA9JJm4bNbn8oSuwrBQwDo+e4AQqiQA9agEZIEDB7dm72oAIZ8w2TdP2TzxdKgAAAAAA==": "pendentifs-editoriaux.webp", "217075:e/AD0nSUwAAEDnF5w9OFnsr/TPRcBX0KQAAAALYAB8ssU4GRAgAAoZWCAFmPaElgAN7lJNbAgpZcANEw6gwfQCf4AAKY2cAAAAA=": "boucles-editoriales.webp"};
 let queued = false;
 function identify(source) {
  if (!source) return null;
  if (source.startsWith('data:')) {
   const key = source.length + ':' + source.slice(-100);
   return photos[inlineSignatures[key]] || null;
  }
  try {
   const filename = decodeURIComponent(String(source).split(/[?#]/)[0].split('/').pop());
   return photos[filename] || Object.values(photos).find(v => v.file === filename) || null;
  } catch (_) { return null; }
 }
 function refresh() {
  queued=false;
  const brand=document.querySelector('.site-header .brand');
  if (brand && !brand.classList.contains('syka-brand-officiel')) {
   const img=document.createElement('img');
   img.src=logo; img.width=205; img.height=174;
   img.alt='SYKA — Arafrikan Jewelry'; img.decoding='async';
   brand.replaceChildren(img);
   brand.classList.add('syka-brand-officiel');
  }
  document.querySelectorAll('img').forEach(img => {
   const match=identify(img.getAttribute('src')) || identify(img.currentSrc);
   if (!match) return;
   const next=asset(match.file);
   if (img.src !== next) img.src=next;
   if (img.hasAttribute('srcset')) img.removeAttribute('srcset');
   img.closest('picture')?.querySelectorAll('source').forEach(s => {
    if(s.getAttribute('srcset')!==next) s.setAttribute('srcset',next);
   });
   img.width=match.width; img.height=match.height;
   img.classList.add('syka-photo-recadrage-source');
  });
 }
 function schedule() { if(!queued){queued=true;queueMicrotask(refresh);} }
 const init=() => {
  refresh();
  // A gallery/collection popup may add another occurrence of the same asset.
  new MutationObserver(schedule).observe(document.body,{
   childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset']
  });
  const mq=window.matchMedia('(min-width:1101px)');
  mq.addEventListener('change',event => {
   if(!event.matches)return;
   const button=document.querySelector('.menu-toggle');
   button?.setAttribute('aria-expanded','false');
   document.querySelector('.primary-nav')?.classList.remove('is-open');
  });
  window.SYKA_IDENTITE_IMAGES={version:'20261020-source',refresh};
 };
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
 else init();
})();
