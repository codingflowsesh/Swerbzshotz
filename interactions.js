/* v53-tap-feedback */
(()=> {
 const sel='button:not([disabled]),a[href],[role="button"]';
 const delayed='[data-route],[data-cat],[data-index],[data-action="menu"],[data-action="menu-close"],[data-action="gallery"],[data-action="book"],[data-action="sports-book"],[data-action="category-book"],[data-action="expand"],[data-action="close"]';
 let down=null,recent=null;
 const timers=new WeakMap(),busy=new WeakSet(),synthesized=new WeakMap();
 const fast='[data-action=book],[data-action=sports-book],[data-action=category-book],[data-action=close],[data-action=faq]';
 const internal='[data-route],[data-cat],[data-index],[data-action],[data-hero-slide]';
 function resetRecent(){if(recent?.timer)clearTimeout(recent.timer);recent=null}
 function activate(el){busy.delete(el);if(el.isConnected){synthesized.set(el,performance.now());el.click()}}
 function clear(el){if(!el)return;clearTimeout(timers.get(el));el.classList.remove('ss-pressed')}
 function finish(el,ms){if(!el)return;clearTimeout(timers.get(el));timers.set(el,setTimeout(()=>el.classList.remove('ss-pressed'),ms))}
 document.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  const el=e.target.closest(sel);if(!el||el.getAttribute('aria-disabled')==='true')return;
  if(down)clear(down.el);
  clearTimeout(timers.get(el));el.classList.add('ss-pressed');
  down={el,id:e.pointerId,x:e.clientX,y:e.clientY,type:e.pointerType};
 },{capture:true,passive:true});
 document.addEventListener('pointermove',e=>{
  if(down?.id===e.pointerId&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>12){clear(down.el);down=null;resetRecent()}
 },{capture:true,passive:true});
 document.addEventListener('pointercancel',e=>{if(down?.id===e.pointerId){clear(down.el);down=null;resetRecent()}},{capture:true,passive:true});
 document.addEventListener('pointerup',e=>{
  if(down?.id!==e.pointerId)return;
  resetRecent();recent={el:down.el,type:down.type,at:performance.now()};finish(down.el,135);down=null;
  const tap=recent;if((tap.type==='touch'||tap.type==='pen')&&tap.el.matches(internal))tap.timer=setTimeout(()=>{if(recent!==tap)return;recent=null;activate(tap.el)},tap.el.matches(fast)?70:150);
 },{capture:true,passive:true});
 document.addEventListener('click',e=>{
  if(!e.isTrusted)return;
  const el=e.target.closest(sel);
  if(el&&performance.now()-(synthesized.get(el)??-Infinity)<400&&e.detail>0&&recent?.el!==el){e.preventDefault();e.stopImmediatePropagation();return}
  if(!el||!recent||recent.el!==el||performance.now()-recent.at>400)return;
  const tact=recent.type==='touch'||recent.type==='pen';resetRecent();
  if(!tact||!el.matches(delayed)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(busy.has(el))return;
  busy.add(el);setTimeout(()=>activate(el),el.matches(fast)?40:95);
 },true);
 window.addEventListener('blur',()=>{if(down)clear(down.el);down=null;resetRecent()});
})();

/* v57-selector-selection-guard */
(()=>{
 const inSelector=node=>Boolean((node?.nodeType===1?node:node?.parentElement)?.closest('.collection-selector'));
 const clear=()=>{const selection=window.getSelection();if(selection&&(inSelector(selection.anchorNode)||inSelector(selection.focusNode)))selection.removeAllRanges()};
 document.addEventListener('selectstart',e=>{if(inSelector(e.target)){e.preventDefault();clear()}},true);
 document.addEventListener('contextmenu',e=>{if(inSelector(e.target))e.preventDefault()},true);
 document.addEventListener('dragstart',e=>{if(inSelector(e.target))e.preventDefault()},true);
 document.addEventListener('selectionchange',clear);
 document.addEventListener('pointerdown',e=>{if(inSelector(e.target))clear()},{capture:true,passive:true});
})();

/* v61-viewport-sync */
(()=>{
 let queued=false;
 const sync=()=>{queued=false;if(document.documentElement.classList.contains('inquiry-sheet-open'))return;
  const vv=window.visualViewport, height=vv&&vv.scale===1?vv.height:window.innerHeight;
  if(Number.isFinite(height)&&height>0)document.documentElement.style.setProperty('--hero-visible-height',Math.round(height)+'px');
 };
 const update=()=>{if(!queued){queued=true;requestAnimationFrame(sync)}};
 sync();window.addEventListener('resize',update,{passive:true});window.addEventListener('orientationchange',update,{passive:true});window.visualViewport?.addEventListener('resize',update,{passive:true});
})();
