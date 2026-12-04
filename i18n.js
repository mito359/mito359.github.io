(function(){
var D=[
['.links a[href="#home"]','h','الرئيسية'],
['.links a[href="#about"]','h','عني'],
['.links a[href="#experience"]','h','الخبرة'],
['#experience .eyebrow','h','// شغلي'],
['#experience .head h2','h','خبرتي <em>العملية</em>'],
['#experience h4','h','دروبيفاي'],
['#cv-t','h','اختار نسخة السيرة الذاتية'],
['.cv-n1','h','تحميل نسخة ATS'],
['.cv-s1','h','بدون صورة'],
['.cv-n2','h','تحميل السيرة الذاتية'],
['.cv-s2','h','بصورة'],
['#experience .xp-date','h','منذ يناير 2024'],
['#experience .xp-role','h','مؤسس والرئيس التنفيذي ومدير السوشيال ميديا في دروبيفاي، وكالة إبداع وتسويق في القاهرة. بقود الوكالة وبدير حساباتها على السوشيال ميديا.'],
['#experience .card a','h','دروبيفاي على فيسبوك'],
['.links a[href="#studies"]','h','الدراسة'],
['.links a[href="#certs"]','h','الشهادات'],
['.links a.cta','h','تواصل'],
['.hero .eyebrow','h','أهلاً، أنا'],
['.hero h1','h','سايبر مع أحمد<small class="rn">أحمد حمدي</small>'],
['#role-t','h','وأنا'],
['.hero .lead','h','أمانك أولاً. بدوّر على نقاط الضعف وبحمي الأنظمة والبيانات، باختبارات منتظمة ومتابعة مستمرة مع كل عميل.'],
['.btns .btn.red','h','تحميل السيرة الذاتية'],
['.btns .btn.out','h','شوف دراستي'],
['.btns .btn.dark','h','كلمني'],
['#about .eyebrow','h','// أنا مين'],
['#about .head h2','h','نبذة <em>عني</em>'],
['#about h3','h','أنا <em>طالب أمن سيبراني</em>'],
['#about .body','h','أنا طالب أمن سيبراني. بساعد في حماية الأنظمة والبيانات عن طريق اكتشاف نقاط الضعف قبل المهاجمين، باختبارات منتظمة ومتابعة مستمرة مع كل عميل. حصلت على شهادات كتير من كورسات مختلفة وبدرس حاليًا في الجامعة العربية المفتوحة.'],
['.tags span:nth-child(1)','h','الأمن السيبراني'],
['.tags span:nth-child(3)','h','الدعم الفني لتكنولوجيا المعلومات'],
['#studies .eyebrow','h','// دراستي'],
['#studies .head h2','h','اللي <em>درسته</em>'],
['#studies .card:nth-child(1) h4','h','الأمن السيبراني'],
['#studies .card:nth-child(1) p','h','اكتشاف نقاط الضعف وحماية الأنظمة والبيانات.'],
['#studies .card:nth-child(2) h4','h','شبكات سيسكو (CCNA)'],
['#studies .card:nth-child(2) p','h','درست شبكات CCNA من سيسكو ضمن دراستي في الجامعة العربية المفتوحة.'],
['#studies .card:nth-child(3) h4','h','الدعم الفني لتكنولوجيا المعلومات'],
['#studies .card:nth-child(3) p:first-of-type','h','كورس خلّصته في OmniTech بيغطي أساسيات الدعم الفني وحل مشاكل الأجهزة والأنظمة والشبكات.'],
['#studies .card:nth-child(4) h4','h','تصميم الشعارات'],
['#studies .card:nth-child(4) p','h','درست تصميم الشعارات والتصميم البصري.'],
['#certs .eyebrow','h','// إثباتاتي'],
['#certs .head h2','h','الشهادات <em>والكورسات</em>'],
['.c-meetup img','alt','شهادة حضور، Tech Meetup'],
['.c-aou img','alt','شهادة مشاركة وإتمام، إتقان تطوير Full-Stack، الجامعة العربية المفتوحة مصر'],
['.c-meetup h4','h','شهادة حضور - Tech Meetup'],
['.c-aou h4','h','إتقان تطوير Full-Stack'],
['.c-meetup p','h','Insight Academy'],
['.c-aou p','h','الجامعة العربية المفتوحة، مصر'],
['.c-om:nth-of-type(3) h4','h','CCNA إدارة الشبكات'],
['.c-om:nth-of-type(3) img','alt','شهادة إتمام، CCNA إدارة الشبكات، أكاديمية أومني تك، أحمد حمدي'],
['.c-om:nth-of-type(4) h4','h','MCSA إدارة Windows Server'],
['.c-om:nth-of-type(4) img','alt','شهادة إتمام، MCSA إدارة Windows Server، أكاديمية أومني تك، أحمد حمدي'],
['.c-om:nth-of-type(5) h4','h','متخصص البنية التحتية لتقنية المعلومات'],
['.c-om:nth-of-type(5) img','alt','شهادة إتمام، متخصص البنية التحتية لتقنية المعلومات، أكاديمية أومني تك، أحمد حمدي'],
['.c-om p','h','أكاديمية أومني تك'],
['#contact .eyebrow','h','// كلمني'],
['#contact .head h2','h','تواصل <em>معايا!</em>'],
['.c-l h3','h','خلينا <em>نتواصل</em>'],
['.c-l .body','h','لو عندك فرصة شغل أو عايز نتواصل، ابعتلي رسالة وهرد عليك في أقرب وقت.'],
['#form input[placeholder="First name"]','p','الاسم الأول'],
['#form input[placeholder="Last name"]','p','اسم العائلة'],
['#form input[type=email]','p','البريد الإلكتروني'],
['#form input[type=tel]','p','الموبايل'],
['#form textarea','p','رسالتك'],
['#form button','h','ابعت الرسالة'],
['.foot p','h','&copy; 2026 سايبر مع أحمد. جميع الحقوق محفوظة.']
];
var TYPED={en:'Cybersecurity Student',ar:'طالب أمن سيبراني'};
var NOTE={en:"The contact form isn't connected yet. Please reach me through the social links for now.",ar:'نموذج التواصل لسه مش متوصل. كلمني من خلال حسابات السوشيال دلوقتي.'};
var TITLE={en:document.title,ar:'سايبر مع أحمد | أحمد حمدي، طالب أمن سيبراني'};
var DESC={ar:'سايبر مع أحمد: بورتفوليو أحمد حمدي، طالب أمن سيبراني ومصمم شعارات.'};var MD=document.querySelector('meta[name=description]');if(MD)DESC.en=MD.getAttribute('content');
var items=[];
D.forEach(function(d){var els=document.querySelectorAll(d[0]);if(!els.length)return;els=[].slice.call(els);
 items.push({els:els,k:d[1],ar:d[2],en:els.map(function(e){return d[1]==='h'?e.innerHTML:d[1]==='p'?e.getAttribute('placeholder'):e.getAttribute('alt')})})});
function apply(l){
 var ar=l==='ar',root=document.documentElement;
 root.lang=l;root.dir=ar?'rtl':'ltr';
 items.forEach(function(it){it.els.forEach(function(e,i){var v=ar?it.ar:it.en[i];
  if(it.k==='h')e.innerHTML=v;else if(it.k==='p'){e.setAttribute('placeholder',v);e.setAttribute('aria-label',v)}else e.setAttribute('alt',v)})});
 document.title=TITLE[l];if(MD)MD.setAttribute('content',DESC[l]);window.NOTE_TXT=NOTE[l];
 var n=document.getElementById('note');if(n&&n.textContent)n.textContent=NOTE[l];
 if(window.setTyped)window.setTyped(TYPED[l]);
 [].slice.call(document.querySelectorAll('#lang .o')).forEach(function(o){o.classList.toggle('on',o.getAttribute('data-l')===l)});
 document.getElementById('lang').setAttribute('aria-pressed',ar);
 try{localStorage.setItem('lang',l)}catch(e){}
}
var saved='en';try{saved=localStorage.getItem('lang')||'en'}catch(e){}
apply(saved==='ar'?'ar':'en');
document.getElementById('lang').addEventListener('click',function(){apply(document.documentElement.lang==='ar'?'en':'ar')});
})();
