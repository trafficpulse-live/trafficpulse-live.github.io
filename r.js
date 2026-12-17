/* Short-link redirect: counts the click (total + country), then forwards. Keeps ?utm params. */
(function(){
 var s=document.currentScript,to=s.getAttribute('data-to'),key=s.getAttribute('data-key');
 var go=function(){var q=location.search||'';location.replace(to+(to.indexOf('?')<0?q:q.replace('?','&')))};
 var hard=setTimeout(go,4000);
 Pulse.country().then(function(cc){
  var v=Pulse.vid(),k2='cc-'+(Pulse.CC.indexOf(cc)<0?'XX':cc);
  Promise.all([Pulse.hit('click-'+key),Pulse.hit('click-all'),Pulse.hit(k2),Pulse.hit('lv-'+key+'-'+Pulse.min()),Pulse.hit('cl-'+key+'-d'+Pulse.day())]).then(function(h){
   return 1;
  }).then(function(){clearTimeout(hard);go()},function(){clearTimeout(hard);go()});
 });
})();
