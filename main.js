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
document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();
 document.getElementById('note').textContent=window.NOTE_TXT||"The contact form isn't connected yet. Please reach me through the social links for now."});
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
(function(){var a=document.querySelector('a[href="cv.pdf"]');if(!a)return;
function save(){var bin=atob(window.CV_B64),u=new Uint8Array(bin.length);for(var k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);
var url=URL.createObjectURL(new Blob([u],{type:'application/pdf'})),d=document.createElement('a');d.href=url;d.download='Ahmed_Hamdy_CV.pdf';document.body.appendChild(d);d.click();setTimeout(function(){URL.revokeObjectURL(url);d.remove()},1500)}
a.addEventListener('click',function(e){e.preventDefault();if(window.CV_B64)return save();var s=document.createElement('script');s.src='cv-data.js?v=32';s.onload=save;document.head.appendChild(s)})})();
})();
