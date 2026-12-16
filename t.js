/* Site tracker: counts page views + live visitors (first-party analytics only, no ads, no cookies). */
(function(){
 if(window.__pulse)return;window.__pulse=1;
 var s=document.currentScript,site=(s&&s.getAttribute('data-site'))||'site';
 var ld=function(u,cb){var x=document.createElement('script');x.src=u;x.async=true;x.onload=cb;document.head.appendChild(x)};
 var base=s.src.replace(/t\.js.*$/,'');
 ld(base+'pulse.js',function(){
  var v=Pulse.vid(),cc='XX';
  var ping=function(){if(document.visibilityState==='visible')Pulse.send(Pulse.LV,{k:site,v:v,c:cc,t:Date.now()})};
  Pulse.country().then(function(c){
   cc=c;
   if(!sessionStorage.getItem('pv_'+site)){try{sessionStorage.setItem('pv_'+site,'1')}catch(e){}
    Pulse.hit('view-'+site);Pulse.send(Pulse.EV,{e:'view',k:site,v:v,c:cc,p:location.pathname,t:Date.now()})}
   ping();setInterval(ping,90000);
   document.addEventListener('visibilitychange',ping);
  });
 });
})();
