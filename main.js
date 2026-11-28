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
