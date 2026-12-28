(function(){
if(location.pathname!=='/'||window.tatuHomeInventory)return;
window.tatuHomeInventory=true;
var style=document.createElement('style');
style.textContent='.rg-hometk{display:none!important}.template-home main.main-content>.tatu-total{order:2}';

var total=0,stamp=0,pending=false;
function show(){
 var old=document.querySelector('.rg-hometk'),bar=document.querySelector('.tatu-total');
 if(!total||!old){if(bar)bar.remove();return;}
 if(!bar){bar=document.createElement('div');bar.className='rg-tk tatu-total';}
 if(old.nextElementSibling!==bar)old.parentNode.insertBefore(bar,old.nextSibling);
 var msg=total+(total===1?' unidad disponible':' unidades disponibles');
 if(bar.getAttribute('aria-label')===msg)return;
 bar.setAttribute('aria-label',msg);bar.setAttribute('role','status');
 var line=document.createElement('span');line.setAttribute('aria-hidden','true');line.textContent=(msg+' ● ').repeat(20);
 bar.textContent='';bar.appendChild(line);
}
function calculate(html){
 var wanted=[376642193,380492331,380493007,380493341,380493567,380494185],seen={},models={},sum=0;
 var tmp=document.createElement('template');tmp.innerHTML=html;
 var items=tmp.content.querySelectorAll('.js-product-item-private[data-variants]');
 for(var i=0;i<items.length;i++){
  var raw=items[i].getAttribute('data-variants');
  if(!raw)continue;
  var rows=JSON.parse(raw);
  for(var j=0;j<rows.length;j++){
   var v=rows[j],id=+v.product_id;
   if(wanted.indexOf(id)<0)continue;
   if(!v.id||!Number.isInteger(v.stock))return 0;
   if(seen[v.id])continue;
   seen[v.id]=true;models[id]=true;
   if(v.available&&v.is_visible)sum+=Math.max(0,v.stock);
  }
 }
 return Object.keys(models).length===6?sum:0;
}
function update(){
 if(pending||document.hidden||Date.now()-stamp<60000)return;
 pending=true;stamp=Date.now();
 var ctl=new AbortController(),timer=setTimeout(function(){ctl.abort();},12000);
 fetch('/productos/?tatu_stock='+Math.floor(stamp/60000),{cache:'no-store',signal:ctl.signal}).then(function(r){return r.ok?r.text():'';}).then(calculate).catch(function(){return 0;}).then(function(n){clearTimeout(timer);total=n;pending=false;show();});
}
function start(){document.head.appendChild(style);
 var main=document.querySelector('main');if(!main)return;
 new MutationObserver(show).observe(main,{childList:true});
 update();document.addEventListener('visibilitychange',update);window.addEventListener('pageshow',update);setInterval(update,65000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
