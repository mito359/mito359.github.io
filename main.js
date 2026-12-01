(function(){
var el=document.getElementById('typed'),txt='Cybersecurity Student',i=0,del=false;window.setTyped=function(t){txt=t;i=0;del=false;el.textContent=''};
function tick(){
  el.textContent=txt.slice(0,i);
  var d=del?45:110;
  if(!del&&i===txt.length){del=true;d=1800}
  else if(del&&i===0){del=false;d=500}
  else i+=del?-1:1;
  setTimeout(tick,d);
}
tick();
var b=document.querySelector('.burger'),l=document.querySelector('.links');
b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)});
l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');b.setAttribute('aria-expanded','false')}});
var secs=[].slice.call(document.querySelectorAll('main section')),as=[].slice.call(l.querySelectorAll('a:not(.cta)'));
function spy(){var y=scrollY+120,cur=secs[0].id;secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
 as.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',spy,{passive:true});spy();
(function(){
var form=document.getElementById('form'),note=document.getElementById('note'),btn=form.querySelector('button');
var WA='201010294954',MAIL_ENDPOINT='https://api.web3forms.com/submit',W3KEY='9f6df994-8e2d-4ac3-9b46-086ab56d875e',FS_ENDPOINT='https://formsubmit.co/ajax/876cdb8e4f101648503c57be6affe77e',busy=false;
var T={en:{need:'Please write your message first.',ok:'Sent. I got your message by email and WhatsApp is open so you can send it there too.',mail:'Sent to my email. WhatsApp could not open, so message me from the WhatsApp icon.',fail:'The email did not go through. WhatsApp is open, please send it there.',failb:'Could not send. Please use the WhatsApp icon instead.'},
ar:{need:'اكتب رسالتك الأول.',ok:'تم الإرسال. وصلتني على الإيميل، وواتساب اتفتح عشان تبعتها هناك كمان.',mail:'تم الإرسال على الإيميل. واتساب مافتحش، كلمني من أيقونة واتساب.',fail:'الإيميل ماوصلش. واتساب اتفتح، ابعتها من هناك.',failb:'ماقدرتش أبعت. استخدم أيقونة واتساب بدل كده.'}};
function L(){return document.documentElement.lang==='ar'?T.ar:T.en}
form.addEventListener('submit',function(e){e.preventDefault();if(busy)return;
 var f=form.querySelectorAll('input'),ta=form.querySelector('textarea');
 var d={first:f[0].value.trim(),last:f[1].value.trim(),email:f[2].value.trim(),phone:f[3].value.trim(),msg:ta.value.trim()};
 if(!d.msg){note.textContent=L().need;ta.focus();return}
 var name=(d.first+' '+d.last).trim();
 var txt='Hi Ahmed, I am '+(name||'a visitor')+' (from your portfolio).\n\n'+d.msg+(d.email?'\n\nEmail: '+d.email:'')+(d.phone?'\nMobile: '+d.phone:'');
 var w=window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(txt),'_blank','noopener');
 busy=true;btn.disabled=true;
 var okEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email);
 var subj='Portfolio message from '+(name||'a visitor');
 var p1={access_key:W3KEY,name:name||'Portfolio visitor',phone:d.phone,message:d.msg,subject:subj,from_name:'Portfolio'};if(okEmail)p1.email=d.email;
 var p2={name:name||'Portfolio visitor',email:okEmail?d.email:'no-reply@portfolio.local',phone:d.phone,message:d.msg,_subject:subj,_template:'table',_captcha:'false'};
 function post(u,p){return fetch(u,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(p)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){return r.ok&&j.success!=='false'&&j.success!==false})}).catch(function(){return false})}
 post(MAIL_ENDPOINT,p1).then(function(ok){return ok?true:post(FS_ENDPOINT,p2)})
 .then(function(ok){busy=false;btn.disabled=false;
  note.textContent=ok?(w?L().ok:L().mail):(w?L().fail:L().failb);
  if(ok)form.reset()});
});
})();
})();
(function(){
var rm=false;
var bar=document.createElement('div');bar.id='prog';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
var bw=document.querySelector('.bgword'),hp=document.querySelector('.hero-pic'),tick=false;
function frame(){tick=false;var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 bar.style.transform='scaleX('+(h>0?Math.min(1,y/h):0)+')';
 if(y<innerHeight*1.4){if(bw)bw.style.setProperty('--py',(y*.28).toFixed(1)+'px');if(hp)hp.style.setProperty('--py',(y*-.08).toFixed(1)+'px')}}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});frame();
if(!('IntersectionObserver' in window))return;
var els=[].slice.call(document.querySelectorAll('.sec .head,.about .ring,.about>div:nth-child(2),.card,.cert,.contact .c-l,.contact form,.foot'));
els.forEach(function(el){var sib=[].slice.call(el.parentNode.children).filter(function(c){return els.indexOf(c)>-1});el.style.setProperty('--i',Math.min(sib.indexOf(el),3));
 if(el.classList.contains('card'))el.style.setProperty('--rot',((sib.indexOf(el)%2)?2.5:-2.5)+'deg');el.classList.add('rv')});
document.documentElement.classList.add('rv-on');
var last=scrollY,dir=1;addEventListener('scroll',function(){dir=scrollY>=last?1:-1;last=scrollY},{passive:true});
var io=new IntersectionObserver(function(en){en.forEach(function(e){
 if(e.isIntersecting){e.target.style.setProperty('--ty',(dir>0?70:-70)+'px');e.target.classList.add('in')}
 else if(e.boundingClientRect.top>0||e.boundingClientRect.bottom<0){e.target.classList.remove('in')}
})},{threshold:0,rootMargin:'0px 0px 0px 0px'});
els.forEach(function(el){io.observe(el)});
(function(){var a=document.querySelector('a[href="cv.pdf"]'),pop=document.getElementById('cvpop');if(!a||!pop)return;
var last=null,files={reg:{v:'CV_B64',src:'cv-data.js?v=46',name:'Ahmed_Hamdy_CV.pdf'},ats:{v:'CVATS_B64',src:'cv-ats-data.js?v=46',name:'Ahmed_Hamdy_CV_ATS.pdf'}};
function save(k){var f=files[k],bin=atob(window[f.v]),u=new Uint8Array(bin.length);for(var n=0;n<bin.length;n++)u[n]=bin.charCodeAt(n);
var url=URL.createObjectURL(new Blob([u],{type:'application/pdf'})),d=document.createElement('a');d.href=url;d.download=f.name;document.body.appendChild(d);d.click();setTimeout(function(){URL.revokeObjectURL(url);d.remove()},1500)}
function load(k,cb){var f=files[k];if(window[f.v]){cb&&cb();return}if(f.loading){f.loading.push(cb);return}f.loading=[cb];var s=document.createElement('script');s.src=f.src;s.onload=function(){var q=f.loading;f.loading=null;q.forEach(function(c){c&&c()})};s.onerror=function(){var q=f.loading;f.loading=null;s.remove();alert('Could not load the CV file. Check your connection and try again.')};document.head.appendChild(s)}
function get(k){if(window[files[k].v])return save(k);load(k,function(){save(k)})}
function preload(){load('reg');load('ats')}
setTimeout(preload,2500)
function open(){preload();last=document.activeElement;pop.hidden=false;requestAnimationFrame(function(){pop.classList.add('on')});document.documentElement.classList.add('cv-open');var f=pop.querySelector('[data-cv]');f&&f.focus()}
function close(){pop.classList.remove('on');document.documentElement.classList.remove('cv-open');setTimeout(function(){pop.hidden=true},220);last&&last.focus&&last.focus()}
a.addEventListener('click',function(e){e.preventDefault();open()});
pop.addEventListener('click',function(e){var o=e.target.closest('[data-cv]');if(o){get(o.getAttribute('data-cv'));close();return}if(e.target===pop||e.target.closest('.cv-x'))close()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden)close()});
})();
})();

/* v4: hover only for a real mouse, press-only for touch; no sticky red */
(function(){var r=document.documentElement,sel='.card,.cert,.cvbox,.cvopt,.tags span,.soc',cur=[];
function clr(){for(var i=0;i<cur.length;i++)cur[i].classList.remove('hot');cur=[]}
function mark(t){clr();while(t&&t!==document.documentElement&&t.classList){t.classList.add('hot');cur.push(t);t=t.parentElement}}
document.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'||e.pointerType==='pen'){r.style.setProperty('--mx',e.clientX+'px');r.style.setProperty('--my',e.clientY+'px')}
 var t=e.target.closest&&e.target.closest(sel);if(t){var b=t.getBoundingClientRect();t.style.setProperty('--x',(e.clientX-b.left)+'px');t.style.setProperty('--y',(e.clientY-b.top)+'px')}
 if(e.pointerType==='mouse'||e.pointerType==='pen')mark(e.target)},{passive:true});
document.addEventListener('pointerover',function(e){if(e.pointerType==='mouse'||e.pointerType==='pen')mark(e.target)},{passive:true});
document.addEventListener('pointerleave',function(e){clr()},true);
document.documentElement.addEventListener('mouseleave',clr);
document.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'){mark(e.target)}},{passive:true});
['pointerup','pointercancel','touchend','touchcancel'].forEach(function(n){document.addEventListener(n,function(e){if(e.pointerType==='mouse')return;setTimeout(clr,160);if(document.activeElement&&document.activeElement.blur&&!document.documentElement.classList.contains('kbd'))try{document.activeElement.blur()}catch(_){}},{passive:true})});
document.addEventListener('keydown',function(e){if(e.key==='Tab')r.classList.add('kbd')});document.addEventListener('pointerdown',function(){r.classList.remove('kbd')},{passive:true});
})();
(function(){var n=document.querySelector('.nav');if(!n)return;function s(){n.classList.toggle('scrolled',(window.pageYOffset||document.documentElement.scrollTop)>8)}s();window.addEventListener('scroll',s,{passive:true})})();
