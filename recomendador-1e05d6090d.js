(()=>{
if(location.pathname!=='/')return;
function mount(){
if(!document.querySelector('.rg-bq'))return false;
(()=>{
const root=document.querySelector('.rg-bq');
if(!root||root.dataset.nuevo)return;
root.dataset.nuevo=1;
const host=document.createElement('div');root.replaceChildren(host);root.style.cssText='display:block;width:100%;padding:0;margin:0;max-width:none';
const ui=host.attachShadow({mode:'open'});
const db=[["tatu-billetera-pop-up-1ykoc","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/tatu-piedra-1268-6324-1db0332adb269e0c7817983064329275-1024-1024.jpg",84999],["tatu-billetera-pop-up-slim","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/tatu-piedra-1404-6298-a75e440a2ed0ce48ab17983064253237-1024-1024.jpg",74999],["tatu-tarjetero-extraible","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/b01_portada-21ff3d5ae45eddf96717950419983193-1024-1024.jpg",69999],["tatu-tarjetero-con-solapa","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/tatu-piedra-1406-6397-76587300ecb700b11a17983064179040-1024-1024.jpg",73999],["tatu-porta-pasaporte","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/o01_portada-3f22d16bdb8781d8e517951009876237-1024-1024.jpg",65000],["tatu-tarjetero-slim","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/tatu-piedra-1408-6495-fd305ab33370fec98b17983064100375-1024-1024.jpg",19999],["tatu-llavero-de-liberacion-rapida-qxuik","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/llavero_e07-79ea099c2aa42ef94f17963400004834-1024-1024.jpg",24999],["tatu-pack-viajero","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/p_viajero_v2-22aed200f0b841c7e317963547399705-1024-1024.jpg",112999],["tatu-pack-tres-momentos","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/p_tres_v2-7b4de3b9a18d7758fe17963589608869-1024-1024.jpg",152999],["tatu-pack-doble-pop-up-slim","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/p_slim_v2-f9dee67b46102ef23817963550297473-1024-1024.jpg",119999],["tatu-pack-doble-pasaporte","https://dcdn-us.mitiendanube.com/stores/008/426/206/products/p_pasa_v1-897eb7499fbd4ab4a317963517152714-1024-1024.jpg",106999]];
const names=['Billetera Pop-up','Billetera Pop-up Slim','Tarjetero Extraíble','Tarjetero con Solapa','Porta Pasaporte','Tarjetero Slim','','Pack Viajero','Pack Tres Momentos','Pack Doble Pop-up Slim','Pack Doble Porta Pasaportes'];
const desc=['Hasta 9 lugares en total, incluida la ventana del DNI. Los billetes doblados se sujetan por fuera con el clip trasero integrado.','Hasta 10 lugares en total, incluido el del DNI. El clip de regalo para billetes se lleva aparte.','Hasta 15 tarjetas. Los billetes doblados se sujetan por fuera, bajo la banda elástica.','Hasta 8 tarjetas, contando el DNI si lo llevás. El clip de regalo para billetes va aparte.','Para organizar el pasaporte, los pasajes y las tarjetas.','Hasta 7 tarjetas, incluido el DNI. Podés guardar algún billete doblado en el bolsillo lateral.','','Porta Pasaporte y Pop-up Slim. El clip de la Slim se lleva aparte.','Pop-up Slim, Porta Pasaporte y Tarjetero Extraíble. La Slim lleva clip aparte y el Extraíble tiene banda exterior.','Dos Pop-up Slim. Cada una tiene su propio clip para llevar los billetes aparte.','Dos porta pasaportes para separar los documentos de cada viajero.'];
const css=`<style>
*{box-sizing:border-box}article{font:16px/1.4 system-ui;color:#25211f;background:#ebe4d9;padding:clamp(18px,4vw,48px) 5%;text-align:left;letter-spacing:normal;text-transform:none}section{max-width:1040px;margin:auto}
header,footer{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}
h2,h3,p{margin:0}h2{font:900 clamp(23px,4vw,38px)/1.1 'Arial Narrow',sans-serif;letter-spacing:-1px;text-transform:uppercase}h3{font:bold 21px/1.2 system-ui;margin:20px 0 14px;outline:none}small{display:block;font:14px/1.4 system-ui;color:#60564d;margin-top:4px}
nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(262px,100%),1fr));gap:10px}
button,a{color:inherit;cursor:pointer;font:inherit;border:0;background:none;padding:10px 0;text-decoration:underline;min-height:44px}
nav button{background:#fffdf8;text-decoration:none;text-align:left;padding:16px 30px 16px 15px;position:relative;border:1px solid transparent;border-radius:6px}
nav button:after{content:'›';position:absolute;right:12px;top:calc(50% - 16px);font-size:22px}nav button:hover,button:focus-visible,a:focus-visible{outline:2px solid #b64c17;outline-offset:-2px}
.grid{grid-template-columns:repeat(auto-fit,minmax(80px,1fr))}.grid button{text-align:center;padding:12px 0;font-weight:bold}.grid button:after{content:none}
figure{margin:12px 0;display:flex;align-items:center;gap:20px;background:#fffdf8;padding:16px;border-radius:6px}img{width:32%;max-width:220px;aspect-ratio:1;object-fit:cover}figcaption{flex:1}figcaption h3{margin:0 0 6px}strong{display:block;margin:10px 0;font-size:22px}a{display:inline-block;background:#ef702b;padding:13px 22px;text-decoration:none;font-weight:800;text-transform:uppercase;font-size:14px}
footer{margin-top:12px;font-size:14px}aside{margin:12px 0;background:#fffdf8;padding:16px}aside a{margin-top:14px}
@media(max-width:620px){figure{display:block}img{width:100%;max-width:none;height:175px;object-fit:contain;margin-bottom:12px}a{text-align:center;width:100%}h3{font-size:19px}article{font-size:15px}}
</style>`;
let hist=[],s={};
function choose(){
const {goal,gift,cash,n,travel}=s;
if(!goal)return ['¿Para qué lo querés?','goal',[['dia','Para todos los días','Tarjetas, DNI y efectivo'],['viaje','Para viajar','Pasaporte y documentos'],['regalo','Para regalar','Una pieza o un pack']]];
if(goal==='viaje'){
 if(!travel)return ['¿Qué necesitás organizar?','travel',[[4,'Un pasaporte y pasajes'],[7,'Pasaporte y billetera','Pop-up Slim con clip aparte'],[10,'Dos pasaportes'],[8,'Viaje y uso diario','Pasaporte, billetera y tarjetero']]];
 return [travel]
}
if(goal==='regalo'){
 if(!gift)return ['¿Qué te gustaría regalar?','gift',[['uno','Una billetera o un tarjetero'],[4,'Un porta pasaporte'],[9,'Dos billeteras','Dos Slim con clips separados'],[10,'Dos porta pasaportes'],[7,'Billetera y porta pasaporte','Clip separado para los billetes'],[8,'Un set de tres piezas','Billetera, tarjetero y porta pasaporte']]];
 if(gift!=='uno')return [gift]
}
if(!cash)return [gift?'¿Cómo lleva los billetes?':'¿Cómo llevás los billetes?','cash',[['none','Sin efectivo','Solo tarjetas y documentos'],['in','Adentro','Hasta 7 tarjetas, incluido el DNI. Algún billete doblado en el bolsillo lateral.'],['out','Sujetos por fuera','Hasta 15 tarjetas. Clip integrado o banda elástica.'],['clip','En un clip aparte','Hasta 15 tarjetas. Clip de regalo separado de la billetera.'],...(gift?[['unknown','No sé cómo los lleva']]:[])],'Los modelos admiten hasta 15 tarjetas y están pensados para pocos billetes.'];
if(cash==='in')return [5];
if(!n){
 const ranges=cash==='out'?[[9,'Hasta 9'],[15,'10 a 15']]:cash==='clip'?[[8,'Hasta 8'],[10,'9 a 10'],[15,'11 a 15']]:[[7,'Hasta 7'],[10,'8 a 10'],[15,'11 a 15']];
 return ['¿Cuántas tarjetas en total?','n',[...ranges,...(gift?[['unknown','No sé']]:[])],'El DNI y la SUBE cuentan como una tarjeta cada uno.'];
}
if(n==='unknown')return cash==='clip'?[3,1]:cash==='out'?[0,2]:[5,0,2];
if(cash==='out')return n<=9?[0,2]:[2];
if(cash==='clip')return n<=8?[3,1]:n<=10?[1]:[2];
return n<=7?[5,3]:n<=10?[1,2]:[2]
}
function draw(move){
const [a,b,c,d]=choose(),opts=typeof a==='string'&&a!=='!',none=a==='!',unknown=s.n==='unknown'||s.cash==='unknown';
const product=i=>{const [slug,img,price]=db[i];return `<figure><img src="${img}" alt="${names[i]}"><figcaption><h3>${names[i]}</h3><p>${desc[i]}</p><strong>$${price.toLocaleString('es-AR')}</strong><a href="https://tatuoficial.com/productos/${slug}/">Ver producto →</a></figcaption></figure>`};
ui.innerHTML=css+`<article><section><header><h2>Encontrá tu Tatú</h2></header><small>${hist.map(h=>h.label).join(' · ')}</small><h3 tabindex="-1">${opts?a:none?'No hay una coincidencia exacta':unknown?'Opciones para comparar':'Te recomendamos'}</h3>`+
(opts?`${d?'<p style="margin-bottom:14px">'+d+'</p>':''}<nav class="${b==='n'?'grid':''}">${c.map(([v,t,h],i)=>`<button data-i="${i}"><b>${t}</b>${h?'<small>'+h+'</small>':''}</button>`).join('')}</nav>`:none?`<aside>${b}<br><a href="https://tatuoficial.com/tarjeteros-y-billeteras-10d6p/">Ver colección</a></aside>`:
(s.cash==='in'?'<p>¿Más de 7 tarjetas? <button id="change">Ver opciones con billetes por fuera</button></p>':s.cash==='clip'&&a===2?'<p>Para esa cantidad, el Extraíble incluye un clip aparte y también tiene banda exterior.</p>':'')+product(a)+(b!==undefined?'<b>También podés comparar</b>'+product(b):'')+(c!==undefined?product(c):''))+
(hist.length?'<footer><button id="back">← Volver</button><button id="reset">Empezar de nuevo</button></footer>':'')+'</section></article>';
ui.querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>{const [v,l]=c[+el.dataset.i];hist.push({s,label:b==='n'?v==='unknown'?'Cantidad sin confirmar':l+' tarjetas':l});s={...s,[b]:v};draw(true)});
if(hist.length){ui.getElementById('back').onclick=()=>{s=hist.pop().s;draw(true)};ui.getElementById('reset').onclick=()=>{s={};hist=[];draw(true)}}
const change=ui.getElementById('change');
if(change)change.onclick=()=>{hist[hist.length-1].label='Sujetos por fuera';s={...s,cash:'out'};draw(true)};
if(move){ui.querySelector('h3').focus({preventScroll:true});if(host.getBoundingClientRect().top<85||host.getBoundingClientRect().top>innerHeight*.4)window.scrollBy({top:host.getBoundingClientRect().top-100,behavior:'instant'})}
}
draw(false)
})();

return true;
}
if(!mount()){
 const observer=new MutationObserver(()=>{if(mount())observer.disconnect()});
 observer.observe(document,{childList:true,subtree:true});
 setTimeout(()=>observer.disconnect(),30000);
}
})();