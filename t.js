/* Site tracker: counts page views + live visitors (first-party analytics only, no ads, no cookies). */
(function(){
 if(window.__pulse)return;window.__pulse=1;
 var s=document.currentScript,site=(s&&s.getAttribute('data-site'))||'site';
 var ld=function(u,cb){var x=document.createElement('script');x.src=u;x.async=true;x.onload=cb;document.head.appendChild(x)};
 var base=s.src.replace(/t\.js.*$/,'');
 ld(base+'pulse.js',function(){
  var v=Pulse.vid(),cc='XX';
  var last=0;
  var ping=function(){if(document.visibilityState!=='visible')return;var m=Pulse.min();if(last===m)return;last=m;Pulse.hit('lv-'+site+'-'+m);Pulse.hit('lc-'+cc+'-'+m)};
    Pulse.country().then(function(c){
   cc=c;
   if(!sessionStorage.getItem('pv_'+site)){try{sessionStorage.setItem('pv_'+site,'1')}catch(e){}
    Pulse.hit('view-'+site);Pulse.hit('vw-'+site+'-d'+Pulse.day());try{var hk='pu_'+Pulse.day();if(!localStorage.getItem(hk)){localStorage.setItem(hk,'1');Pulse.hit('uq-d'+Pulse.day())}}catch(e){}}
   ping();setInterval(ping,15000);
   document.addEventListener('visibilitychange',ping);
  });
 });
})();
