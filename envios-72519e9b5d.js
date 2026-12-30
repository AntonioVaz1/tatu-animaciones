(() => {
'use strict';
if (document.getElementById('tatu-envios-estilo') || /^(?:\/checkout|\/comprar|\/account)(?:\/|$)/.test(location.pathname)) return;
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
const nav=document.querySelector('.js-navigation-bar');
if(nav && /envío gratis a sucursal/i.test(nav.textContent))nav.classList.add('te-franja');
const truck='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 17H2V5h12v12H8m6-9h4l4 5v4h-2m-6 0h2m-2-4h8"/><circle cx="5.5" cy="17.5" r="2.3"/><circle cx="18" cy="17.5" r="2.3"/></svg>';
function money(el){
 const s=el?.textContent.trim().replace(/[^0-9,]/g,'').replace(',','.');
 return Math.round(Number(s)*100);
}
function badges(scope){
 const min=money(document.querySelector('.js-ship-free-min-price'));
 for(const tag of scope.querySelectorAll(label)){
  const item=tag.closest('.js-item-product');
  if(!item.dataset.productId)continue;
  const price=money(item.querySelector('.js-price-display'));
  let available=false;
  try { available=JSON.parse(item.dataset.variants).some(v=>v.available && Math.round(v.price_number*100)===price) }catch(e){continue}
  const ok=available && price>0 && (min>0?price>min:(!tag.hidden && tag.style.display!=='none'));
  if(tag.classList.contains('te-sello')===ok && (!ok || tag.querySelector('.te-copy')))continue;
  tag.classList.toggle('te-sello',ok);
  if(ok){
   tag.querySelectorAll(':scope > .te-copy').forEach(e=>e.remove());
   const copy=document.createElement('span');
   copy.className='te-copy';
   copy.innerHTML='<span>Envío</span> gratis a sucursal';
   for(const n of Array.from(tag.childNodes))if(n.nodeType===3 && n.textContent.trim())n.remove();
   tag.append(copy);
  }else {tag.querySelector('.te-copy')?.remove();tag.append('Gratis')}
 }
}
function eligible(box){
 const msg=box.querySelector('.js-free-shipping-minimum-message');
 const min=msg?.querySelector('.js-ship-free-min-price');
 const cents=Number(box.querySelector('#price_display')?.getAttribute('data-product-price'));
 const submit=box.querySelector('#product_form input.js-addtocart');
 if(!min || !cents || !submit || submit.classList.contains('nostock') || submit.disabled)return false;
 const threshold=Number(min.textContent.replace(/[^0-9,]/g,'').replace(',','.'));
 return threshold>0 && cents>Math.round(threshold*100);
}
function product(){
 const box=document.getElementById('single-product');
 if(!box)return;
 const shadow=document.querySelector(hostSelector)?.shadowRoot;
 const root=shadow||box;
 const pos=shadow?root.querySelector('.offer .prices,.offer .price'):box.querySelector('.rg-esca')||box.querySelector('.js-price-container');
 const active=!!pos && eligible(box);
 const old=root.querySelector('.te-beneficio');
 if(shadow)box.querySelector('.te-beneficio')?.remove();
 box.classList.toggle('te-con-envio',active);
 if(!active){old?.remove();return}
 if(shadow&&!root.getElementById('tatu-envios-estilo'))style(root,bandCss);
 if(old && old.previousElementSibling===pos)return;
 const bar=old||document.createElement('div');
 bar.className='te-beneficio';
 bar.innerHTML=truck+'<div><strong><b>Envío</b> gratis a sucursal Andreani</strong><span>50% de descuento en el envío a domicilio</span></div>';
 pos.after(bar);
}
let pending=false;
function run(){pending=false;badges(document);product()}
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