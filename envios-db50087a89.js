(() => {
'use strict';
if (document.getElementById('tatu-envios-estilo') || /^(?:\/checkout|\/comprar|\/account)(?:\/|$)/.test(location.pathname)) return;
const included = new Set('380493567 380492331 376642193 380493007 380493341 385683460 385683707 385683777 385683827'.split(' '));
const label = '.js-item-product .shipping-label[data-promotion-type="free-shipping"]';
const hostSelector = '#tatu-slim4,#tatu-pasa1407,#tatu-pop1268,#tatu-solapa4,#tatu-pack4,#tatu-tarjetero4';
const cardCss = `
:is(.template-home,.template-category) .js-header .js-navigation-bar.te-franja{background:#174e36!important;color:#fff!important}
:is(.template-home,.template-category) .js-header .js-navigation-bar.te-franja .navigation-bar-item,:is(.template-home,.template-category) .js-header .js-navigation-bar.te-franja .navigation-bar-item *{color:#fff!important}
:is(.template-home,.template-category) .js-header .js-navigation-bar.te-franja .navigation-bar-item svg{fill:currentColor!important}
.js-item-product .product-labels-bottom:has(.te-sello){max-width:calc(100% - 10px);left:5px;right:auto;bottom:6px;pointer-events:none}
.js-item-product .shipping-label.te-sello{
 display:block!important;color:#fff!important;background:#174e36!important;font:600 0px/1.18 "IBM Plex Sans",Arial,sans-serif!important;
 text-transform:none!important;letter-spacing:0!important;white-space:normal!important;
 text-align:center;border:none!important;border-radius:3px!important;padding:7px 9px!important;
 max-width:100%;width:max-content;box-sizing:border-box;box-shadow:0 1px 3px #20180822
}
.js-item-product .te-sello svg{width:16px!important;height:16px!important;fill:currentColor!important;vertical-align:middle;margin-right:4px!important}
@media(max-width:900px){.js-item-product .shipping-label.te-sello{padding:6px 5px!important}.js-item-product .te-sello svg{width:14px!important;height:14px!important}}
.js-item-product .shipping-label.te-sello .te-copy{font:600 clamp(10px,2.95vw,13px)/1.18 Arial,sans-serif!important;vertical-align:middle;color:white!important}
.js-item-product .shipping-label.te-sello .te-copy span{font:inherit!important;color:inherit!important}
@media(max-width:600px){.js-item-product .shipping-label.te-sello .te-copy{font-size:clamp(10px,2.95vw,12px)!important}}
#single-product.te-con-envio .product-free-shipping{display:none!important}
`;
const bandCss = `
.te-beneficio{box-sizing:border-box;display:flex;align-items:center;gap:12px;background:#dceadf;color:#123f2a;padding:12px 15px;text-align:left;font:400 15px/1.3 "IBM Plex Sans",Arial,sans-serif;letter-spacing:0;text-transform:none;width:100%;margin:0 0 10px;border:0}
.te-beneficio svg{display:block;flex:none;width:29px;height:29px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
.te-beneficio strong{display:block;font:700 18px/1.2 "IBM Plex Sans",Arial,sans-serif;color:inherit;letter-spacing:0;margin:0 0 3px;text-transform:none!important}
.te-beneficio span{display:block;font:inherit;color:inherit}
.offer .prices:has(+ .te-beneficio),.offer .price:has(+ .te-beneficio),.rg-esca:has(+ .te-beneficio){margin-bottom:0!important}
@media(max-width:600px){.te-beneficio{font-size:13px;gap:9px;padding:10px;margin-bottom:8px}.te-beneficio svg{width:23px;height:23px}.te-beneficio strong{font-size:clamp(14px,4.1vw,17px)}}
`;
function style(root,css){
 const el=document.createElement('style'); el.id='tatu-envios-estilo'; el.textContent=css; root.append(el);
}
style(document.head,cardCss+bandCss);

function header(){
 const nav=document.querySelector('.js-navigation-bar');
 if(!nav)return;
 const walker=document.createTreeWalker(nav,NodeFilter.SHOW_TEXT);
 for(let n;n=walker.nextNode();){
  const box=document.getElementById('single-product');
  if(/envío gratis a sucursal desde [\s$]*65\.000/i.test(n.data))n.data=n.data.replace(/envío gratis a sucursal desde [\s$]*65\.000/i,box && includedPage(box)?'Envío gratis a tu casa o sucursal':'Envío gratis en productos desde $65.000');
 }
 if(/envío gratis/i.test(nav.textContent))nav.classList.add('te-franja');
}
const truck='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 17H2V5h12v12H8m6-9h4l4 5v4h-2m-6 0h2m-2-4h8"/><circle cx="5.5" cy="17.5" r="2.3"/><circle cx="18" cy="17.5" r="2.3"/></svg>';
function money(el){
 const s=el?.textContent.trim().replace(/[^0-9,]/g,'').replace(',','.');
 return Math.round(Number(s)*100);
}
function badges(scope){

 for(const tag of scope.querySelectorAll(label)){
  const item=tag.closest('.js-item-product');
  if(!item.dataset.productId)continue;
  const price=money(item.querySelector('.js-price-display'));
  let available=false;
  try { available=JSON.parse(item.dataset.variants).some(v=>v.available && Math.round(v.price_number*100)===price) }catch(e){continue}
  const ok=available && price>0 && included.has(item.dataset.productId);
  if(tag.classList.contains('te-sello')===ok && (!ok || tag.querySelector('.te-copy')))continue;
  tag.classList.toggle('te-sello',ok);
  if(ok){
   tag.querySelectorAll(':scope > .te-copy').forEach(e=>e.remove());
   const copy=document.createElement('span');
   copy.className='te-copy';
   copy.innerHTML='<span>Envío</span> gratis';
   for(const n of Array.from(tag.childNodes))if(n.nodeType===3 && n.textContent.trim())n.remove();
   tag.append(copy);
  }else {tag.querySelector('.te-copy')?.remove();tag.append('Gratis')}
 }
}
function includedPage(box){
 const key=box.querySelector('#product_form')?.dataset.store||'';
 return included.has(key.replace(/^product-form-/,''));
}
const revised=new WeakSet();
function wording(root,free){
 if(revised.has(root))return;
 revised.add(root);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 for(let n;n=walker.nextNode();){
  if(n.data.length>400||!/sucursal|domicilio/i.test(n.data)||n.parentElement?.closest('style,script,textarea'))continue;
  const copy=n.data.trim();
  let value=copy;
  if(free){
   if(/^(?:Envío )?Gratis a sucursal Andreani[. ]/i.test(copy)||/^Sí, (?:a sucursal Andreani|el envío a sucursal)/i.test(copy))
    value='El envío con Andreani es gratis. Elegí entrega a domicilio o retiro en sucursal.';
   else if(copy==='Envío a sucursal')value=n.parentElement.closest('summary')?'Envío gratis':'Envío a domicilio o sucursal';
   else value=copy.replace(/Envío gratis a sucursal/g,'Envío gratis');
  }else if(copy==='Envío gratis a sucursal Andreani desde $65.000. A domicilio, 50% de descuento.'){
    value='Calculá el envío con tu código postal en el carrito.';
  }
  if(copy!==value)n.data=n.data.replace(copy,value);
 }
}
function product(){
 const box=document.getElementById('single-product');
 if(!box)return;
 const shadow=document.querySelector(hostSelector)?.shadowRoot;
 const root=shadow||box;
 const pos=shadow?root.querySelector('.offer .prices,.offer .price'):box.querySelector('.rg-esca')||box.querySelector('.js-price-container');
 const free=includedPage(box);
 if(shadow)wording(shadow,free);
 const active=!!pos && free && !box.querySelector('#product_form input.js-addtocart.nostock');
 const old=root.querySelector('.te-beneficio');
 if(shadow)box.querySelector('.te-beneficio')?.remove();
 box.classList.toggle('te-con-envio',active);
 if(!active){old?.remove();return}
 if(shadow&&!root.getElementById('tatu-envios-estilo'))style(root,bandCss);
 if(old && old.previousElementSibling===pos)return;
 const bar=old||document.createElement('div');
 bar.className='te-beneficio';
 bar.innerHTML=truck+'<div><strong><b>Envío</b> gratis</strong><span>A tu domicilio o a una sucursal Andreani</span></div>';
 pos.after(bar);
}
let pending=false;
function run(){pending=false;header();badges(document);product()}
function request(){if(!pending){pending=true;requestAnimationFrame(run)}}
const observer=new MutationObserver(changes=>{
 for(const m of changes){
  if(m.type==='attributes'){
   if(m.target.matches('.shipping-label,.js-stock-label-private,#price_display,#product_form input.js-addtocart')){request();return}
  }else if(m.target.closest?.('#single-product,.shipping-label,.js-price-display,.js-ship-free-min-price') || Array.from(m.addedNodes).some(n=>n.nodeType===1&&(n.matches(hostSelector+',.js-item-product,.shipping-label,#single-product')||n.querySelector('.js-item-product,.shipping-label,#single-product,'+hostSelector)))){request();return}
 }
});
observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','disabled','data-product-price','hidden']});
document.addEventListener('change',request,true);
run();
[400,1400,3500].forEach(ms=>setTimeout(request,ms));
})();