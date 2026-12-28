(()=>{
'use strict';
const records=[["Tatú Billetera Pop-up",["Marrón café"],"https://antoniovaz1.github.io/tatu-animaciones/pop1268/01.webp"],["Tatú Billetera Pop-up",["Negro liso"],"https://antoniovaz1.github.io/tatu-animaciones/pop1268/12.webp"],["Tatú Billetera Pop-up",["Negro carbono"],"https://antoniovaz1.github.io/tatu-animaciones/pop1268/13.webp"],["Tatú Billetera Pop-up Slim",["Marrón café"],"https://antoniovaz1.github.io/tatu-animaciones/slim4/v0.webp"],["Tatú Billetera Pop-up Slim",["Negro carbono"],"https://antoniovaz1.github.io/tatu-animaciones/slim4/v30.webp"],["Tatú Billetera Pop-up Slim",["Marrón caramelo"],"https://antoniovaz1.github.io/tatu-animaciones/slim4/v10.webp"],["Tatú Billetera Pop-up Slim",["Negro tela"],"https://antoniovaz1.github.io/tatu-animaciones/slim4/v20.webp"],["Tatú Tarjetero con Solapa",["Cuero sintético negro","Negro mate"],"https://antoniovaz1.github.io/tatu-animaciones/solapa4/SN-M01.webp"],["Tatú Tarjetero con Solapa",["Cuero sintético negro","Plateado"],"https://antoniovaz1.github.io/tatu-animaciones/solapa4/SN-P01.webp"],["Tatú Tarjetero con Solapa",["Negro carbono","Negro mate"],"https://antoniovaz1.github.io/tatu-animaciones/solapa4/NC-M01.webp"],["Tatú Tarjetero con Solapa",["Negro carbono","Plateado"],"https://antoniovaz1.github.io/tatu-animaciones/solapa4/NC-P01.webp"],["Tatú Tarjetero con Solapa",["Cuero sintético café","Negro mate"],"https://antoniovaz1.github.io/tatu-animaciones/solapa4/SC-M01.webp"],["Tatú Tarjetero con Solapa",["Cuero sintético café","Plateado"],"https://antoniovaz1.github.io/tatu-animaciones/solapa4/SC-P01.webp"],["Tatú Porta Pasaporte",["Azul intenso"],"https://dcdn-us.mitiendanube.com/stores/008/426/206/products/1407_azul-74ff9eff5de1f1416b17963171072177-1024-1024.jpg"],["Tatú Porta Pasaporte",["Negro carbono"],"https://dcdn-us.mitiendanube.com/stores/008/426/206/products/o01_portada-3f22d16bdb8781d8e517951009876237-1024-1024.jpg"],["Tatú Porta Pasaporte",["Negro"],"https://dcdn-us.mitiendanube.com/stores/008/426/206/products/o01_portada-3f22d16bdb8781d8e517951009876237-1024-1024.jpg"],["Tatú Porta Pasaporte",["Marrón suela"],"https://dcdn-us.mitiendanube.com/stores/008/426/206/products/1407_marron-e46f98fe02901e642f17963173474847-1024-1024.jpg"],["Tatú Tarjetero Slim",["Negro Texturado"],"https://antoniovaz1.github.io/tatu-animaciones/tarjetero4/NM01.webp"],["Tatú Tarjetero Slim",["Negro charol"],"https://antoniovaz1.github.io/tatu-animaciones/tarjetero4/CH01.webp"],["Tatú Tarjetero Slim",["Marrón tabaco"],"https://antoniovaz1.github.io/tatu-animaciones/tarjetero4/TB01.webp"],["Tatú Tarjetero Slim",["Verde bosque"],"https://antoniovaz1.github.io/tatu-animaciones/tarjetero4/VB01.webp"],["Tatú Tarjetero Slim",["Negro tela"],"https://antoniovaz1.github.io/tatu-animaciones/tarjetero4/NT01.webp"]];
const key=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const scope='.js-cross-selling-container';
const css='@media(max-width:820px){.slimRoot .editorial{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}.slimRoot .editorial>img,.slimRoot .editorial>img:first-child{grid-area:auto;width:100%;max-width:100%;height:auto;aspect-ratio:auto;contain:none;object-fit:contain}}';
function expand(){
 for(const el of document.querySelectorAll('#tatu-slim4,#tatu-pop1268,#tatu-solapa4,#tatu-tarjetero4')){
  const root=el.shadowRoot;
  if(!root||root.querySelector('#tatu-mobile-photos'))continue;
  const style=document.createElement('style');style.id='tatu-mobile-photos';style.textContent=css;root.append(style);
 }
}
const orig=new WeakMap();
function sync(box){
 const img=box.querySelector('img.js-cross-selling-product-image'),title=box.querySelector('.js-cross-selling-product-name');
 if(!img||!title)return;
 const label=key(title.textContent),options=Array.from(box.querySelectorAll('select[id^="js-cross-selling-option-value"]'),s=>key(s.selectedOptions[0]?.textContent||s.value));
 const item=records.find(([name,opts])=>key(name)===label&&opts.length===options.length&&opts.every((v,i)=>key(v)===options[i]));
 if(!item)return;
 const url=item[2],alt=item[0]+' · '+item[1].join(' · ');
 if(img.getAttribute('src')===url&&img.getAttribute('srcset')===url+' 1x'&&img.alt===alt)return;
 if(!orig.has(img))orig.set(img,img.currentSrc||img.src);
 img.onerror=()=>{img.onerror=null;const fallback=orig.get(img);if(fallback){img.removeAttribute('srcset');img.src=fallback}img.alt='Imagen de referencia del producto';};
 img.removeAttribute('data-srcset');img.removeAttribute('data-src');img.removeAttribute('sizes');img.removeAttribute('data-sizes');
 img.srcset=url+' 1x';img.src=url;img.alt=alt;
}
let queued=false;
function refresh(){
 if(queued)return;queued=true;
 requestAnimationFrame(()=>{queued=false;expand();document.querySelectorAll(scope).forEach(sync)});
}
function start(){
 new MutationObserver(changes=>{if(changes.some(c=>c.target.closest?.('#js-cross-selling-modal')||Array.from(c.addedNodes).some(n=>n.nodeType===1&&(n.id?.startsWith('tatu-')||n.id==='js-cross-selling-modal'||n.matches(scope)||n.querySelector(scope)))))refresh()}).observe(document.body,{childList:true,subtree:true});
 for(const ev of ['input','change'])document.addEventListener(ev,e=>{if(e.target.closest?.(scope)){refresh();setTimeout(refresh,350)}},true);
 refresh();
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
})();
