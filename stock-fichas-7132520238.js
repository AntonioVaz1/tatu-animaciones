(()=>{
'use strict';
function mount(){
 const box=document.getElementById('single-product'),form=box?.querySelector('#product_form');
 if(!form||form.hasAttribute('data-tatu-stock'))return;
 // La Slim ya incluye su propio indicador y las fichas de packs ya calculan las combinaciones.
 const id=(form.dataset.store||'').replace(/^product-form-/,'');
 if(id==='380492331')return;
 const hosts='#tatu-solapa4,#tatu-tarjetero4,#tatu-pop1268,#tatu-pasa1407,#tatu-pack4';
 const css=`
 #colores .tatu-qty,#stock.tatu-qty,#product_form .tatu-qty{
  --stock-text:#85360d;--stock-dot:#c95319;--stock-wash:#f9e2cd;
  box-sizing:border-box;display:inline-flex;align-items:center;gap:7px;
  font:600 15px/1.3 TatuPlex,"IBM Plex Sans",Arial,sans-serif;letter-spacing:0;
  color:var(--stock-text);background:var(--stock-wash);padding:4px 10px;border-radius:4px;white-space:nowrap;text-transform:none
 }
 .tatu-qty:before{content:'';display:block;flex:none;width:7px;height:7px;border-radius:50%;background:var(--stock-dot)}
 .offer #colores:has(.tatu-qty){display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;line-height:1.3}
 #stock.tatu-qty{white-space:normal;text-align:left;max-width:100%;font-family:PackPlex,Arial,sans-serif}
 #product_form[data-store="product-form-385647440"] .js-free-shipping-minimum-message{display:none!important}
 #product_form[data-tatu-stock] .tatu-qty{margin:0 0 12px}
 #product_form[data-tatu-stock] .form-label.tatu-stock-label{display:flex;align-items:center;gap:5px;flex-wrap:wrap;width:100%}
 #product_form .tatu-stock-label .tatu-qty{margin:0 0 0 auto}
 #product_form[data-tatu-stock=visible] :is(.rg-stock,.js-latest-products-available,.js-last-product,.product-stock-alert){display:none!important}
 @media(max-width:820px){
  #colores .tatu-qty,#stock.tatu-qty,#product_form .tatu-qty{font-size:13px;padding:3px 8px;gap:5px}
  :host(#tatu-solapa4) .offer #colores>span:first-child{display:grid;flex:1;min-width:145px}
 }
 `;
 function style(root){
  if(root.querySelector('#tatu-stock-style'))return;
  const tag=document.createElement('style');tag.id='tatu-stock-style';tag.textContent=css;
  (root===document?document.head:root).append(tag);
 }
 const qty=document.createElement('span');
 qty.className='tatu-qty';qty.setAttribute('role','status');qty.setAttribute('aria-atomic','true');
 form.dataset.tatuStock='init';
 function update(){
  const root=document.querySelector(hosts)?.shadowRoot;
  const pack=root?.querySelector('.offer #stock');
  if(pack){
   qty.remove();
   if(form.dataset.tatuStock!=='custom')form.dataset.tatuStock='custom';
   style(root);
   pack.classList.add('tatu-qty');
   pack.setAttribute('aria-live','polite');
   return;
  }
  const row=root?.querySelector('.offer #colores');
  const label=form.querySelector('.js-product-variants-group > .form-label');
  const actions=form.querySelector('.product-actions');
  if(root?!row:!label&&!actions)return;
  let vs;
  try{vs=JSON.parse(box.dataset.variants)}catch{return}
  if(!Array.isArray(vs)||!vs.length)return;
  const options=[...form.querySelectorAll('select.js-variation-option')];
  const v=vs.length===1?vs[0]:options.length?vs.find(x=>options.every((e,k)=>x['option'+k]===e.value)&&x['option'+options.length]==null):null;
  if(!v){qty.remove();form.dataset.tatuStock='init';return}
  const n=v.stock;
  const msg=v.available===false||n===0?'Agotado':!Number.isInteger(n)||n<0?'Disponible':n===1?'Queda 1':'Quedan '+n;
  style(root||document);
  if(qty.textContent!==msg)qty.textContent=msg;
  if(row){if(qty.parentElement!==row)row.append(qty)}
  else if(label){label.classList.add('tatu-stock-label');if(qty.parentElement!==label)label.append(qty)}
  else if(qty.nextElementSibling!==actions)actions.before(qty);
  const state=root?'custom':'visible';
  if(form.dataset.tatuStock!==state)form.dataset.tatuStock=state;
 }
 let frame=0;
 function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;update()})}
 form.addEventListener('change',schedule,true);
 const observer=new MutationObserver(ms=>{
  if(ms.some(m=>m.target===box||form.contains(m.target)||[...m.addedNodes,...m.removedNodes].some(el=>el.nodeType===1&&(el.matches(hosts)||el.querySelector(hosts)))))schedule();
 });
 observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-variants']});
 update();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
