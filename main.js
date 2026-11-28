(function(){
var el=document.getElementById('typed'),txt='Cyber Security Engineer',i=0,del=false;
function tick(){
  el.textContent=txt.slice(0,i);
  var d=del?45:110;
  if(!del&&i===txt.length){del=true;d=1800}
  else if(del&&i===0){del=false;d=500}
  else i+=del?-1:1;
  setTimeout(tick,d);
}
if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=txt}else{tick()}
var b=document.querySelector('.burger'),l=document.querySelector('.links');
b.addEventListener('click',function(){var o=l.classList.toggle('open');b.setAttribute('aria-expanded',o)});
l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');b.setAttribute('aria-expanded','false')}});
var secs=[].slice.call(document.querySelectorAll('main section')),as=[].slice.call(l.querySelectorAll('a:not(.cta)'));
function spy(){var y=scrollY+120,cur=secs[0].id;secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
 as.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})}
addEventListener('scroll',spy,{passive:true});spy();
document.getElementById('form').addEventListener('submit',function(e){e.preventDefault();
 document.getElementById('note').textContent="The contact form isn't connected yet. Please reach me through the social links for now."});
})();
(function(){
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var els=[].slice.call(document.querySelectorAll('.sec .head,.about .ring,.about>div:nth-child(2),.card,.cert,.contact .c-l,.contact form,.foot'));
els.forEach(function(el){var sib=[].slice.call(el.parentNode.children).filter(function(c){return c.classList.contains('rv-c')||els.indexOf(c)>-1});el.style.setProperty('--i',Math.min(sib.indexOf(el),4));el.classList.add('rv')});
document.documentElement.classList.add('rv-on');
var last=scrollY,dir=1;addEventListener('scroll',function(){dir=scrollY>=last?1:-1;last=scrollY},{passive:true});
var io=new IntersectionObserver(function(en){en.forEach(function(e){
 if(e.isIntersecting){e.target.style.setProperty('--ty',(dir>0?38:-38)+'px');e.target.classList.add('in')}
 else if(e.boundingClientRect.top>0||e.boundingClientRect.bottom<0){e.target.classList.remove('in')}
})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(el){io.observe(el)});
})();
