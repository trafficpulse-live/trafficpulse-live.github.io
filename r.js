/* Short-link redirect: counts the click (total + country), then forwards. Keeps ?utm params. */
(function(){
 var s=document.currentScript,to=s.getAttribute('data-to'),key=s.getAttribute('data-key');
 var go=function(){var q=location.search||'';location.replace(to+(to.indexOf('?')<0?q:q.replace('?','&')))};
 var hard=setTimeout(go,2200);
 Pulse.country().then(function(cc){
  var v=Pulse.vid();
  var jobs=[Pulse.hit('click-'+key),Pulse.hit('click-all'),Pulse.hit('cc-'+(Pulse.CC.indexOf(cc)<0?'XX':cc))];
  jobs.push(Pulse.send(Pulse.EV,{e:'click',k:key,v:v,c:cc,t:Date.now()}));
  jobs.push(Pulse.send(Pulse.LV,{k:key,v:v,c:cc,t:Date.now()}));
  Promise.all(jobs).then(function(){clearTimeout(hard);go()},function(){clearTimeout(hard);go()});
 });
})();
