/* Pulse core: shared by redirect pages, site tracker and dashboard. No accounts, no server. */
(function(w){
var P={NS:'tp3699fcb0c7',EV:'tp-ev-35797842b5',LV:'tp-lv-35797842b5',
 AB:'https://abacus.jasoncameron.dev',NT:'https://ntfy.sh',
 CC:'US GB CA AU DE FR IT ES NL SE NO DK IE NZ PK IN AE SA QA KW OM BH BD LK NP ID MY PH TH VN BR MX AR CL CO TR EG NG ZA KE MA DZ RU UA PL RO JP KR SG HK CN'.split(' ')};
P.vid=function(){try{var v=localStorage.getItem('pv');if(!v){v=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);localStorage.setItem('pv',v)}return v}catch(e){return 'x'+Math.random().toString(36).slice(2,8)}};
P.country=function(){
 try{var c=sessionStorage.getItem('pc');if(c)return Promise.resolve(c)}catch(e){}
 return new Promise(function(res){
  var done=false,t=setTimeout(function(){if(!done){done=true;res('XX')}},1500);
  fetch('https://ipwho.is/?fields=country_code,success').then(function(r){return r.json()}).then(function(j){
   if(done)return;done=true;clearTimeout(t);var c=(j&&j.success&&j.country_code)||'XX';try{sessionStorage.setItem('pc',c)}catch(e){}res(c)
  }).catch(function(){if(!done){done=true;clearTimeout(t);res('XX')}});
 });
};
P.hit=function(key){return fetch(P.AB+'/hit/'+P.NS+'/'+key).then(function(r){return r.status}).catch(function(){return 0})};
P.get=function(key){return fetch(P.AB+'/get/'+P.NS+'/'+key).then(function(r){return r.json()}).then(function(j){return +j.value||0}).catch(function(){return 0})};
P.send=function(topic,obj){try{return fetch(P.NT+'/'+topic,{method:'POST',body:JSON.stringify(obj),keepalive:true}).catch(function(){})}catch(e){}};
P.read=function(topic,since){return fetch(P.NT+'/'+topic+'/json?poll=1&since='+since).then(function(r){return r.text()}).then(function(t){
 var o=[];t.split('\n').forEach(function(l){if(!l)return;try{var m=JSON.parse(l);if(m.event==='message'){var d=JSON.parse(m.message);d.ts=m.time;o.push(d)}}catch(e){}});return o}).catch(function(){return []})};
P.min=function(o){return Math.floor(Date.now()/60000)-(o||0)};P.hr=function(o){return Math.floor(Date.now()/3600000)-(o||0)};
P.day=function(){return Math.floor((Date.now()+18000000)/86400000)};
w.Pulse=P;
})(window);
