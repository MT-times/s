(function(){
'use strict';
var C=window.MT_CONFIG||{},L=window.MT={};
L.configured=!!(C.SUPABASE_URL&&C.SUPABASE_ANON_KEY&&window.supabase&&window.supabase.createClient);
L.sb=L.configured?window.supabase.createClient(C.SUPABASE_URL,C.SUPABASE_ANON_KEY):null;
L.SITE_URL=C.SITE_URL||'';
L.X_URL='https://x.com/mttimes_?s=11';L.X_HANDLE='@mttimes_';
document.documentElement.lang='ar';document.documentElement.dir='rtl';
L.$=function(s,r){return(r||document).querySelector(s)};
L.h=function(tag,p,kids){var e=document.createElement(tag);
  if(p)Object.keys(p).forEach(function(k){var v=p[k];
    if(k==='class')e.className=v;else if(k==='text')e.textContent=v;
    else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);
    else if(v===true)e.setAttribute(k,'');else if(v!==false&&v!=null)e.setAttribute(k,v)});
  (kids||[]).forEach(function(c){if(c!=null)e.append(c)});return e};
var h=L.h;
L.safeUrl=function(u){u=(u||'').trim();return /^https:\/\//.test(u)?u:''};
L.today=function(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
L.fdate=function(s){var d=new Date(s+'T12:00:00');return isNaN(d)?(s||''):d.toLocaleDateString('ar-u-ca-gregory-nu-latn',{day:'numeric',month:'long'})};
L.rel=function(s){var a=new Date(s+'T12:00:00'),b=new Date(L.today()+'T12:00:00');if(isNaN(a))return '';var n=Math.round((b-a)/864e5);
  if(n<0)return '';if(n===0)return 'اليوم';if(n===1)return 'أمس';if(n===2)return 'قبل يومين';if(n<=10)return 'قبل '+n+' أيام';return ''};
L.ytId=function(u){var m=/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/.exec(u||'');return m?m[1]:''};
L.kickSlug=function(u){var m=/^https:\/\/(?:www\.)?kick\.com\/([A-Za-z0-9_-]+)\/?(?:$|\?)/.exec((u||'').trim());return m&&!/^(video|videos|categories|clips)$/i.test(m[1])?m[1]:''};
L.xLink=function(v){v=(v||'').trim();if(!v)return '';
  var m=/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})(?:[/?#].*)?$/i.exec(v);if(m)return 'https://x.com/'+m[1];
  v=v.replace(/^@/,'');return /^[A-Za-z0-9_]{1,15}$/.test(v)?'https://x.com/'+v:''};

/* الأيقونات (SVG ثابتة) */
var IC={
 x:'<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
 kick:'<path d="M4 3h5.2v6h1.9l3.2-6H20l-4.6 8.2L20.4 21h-5.8l-3.4-6.4h-2V21H4z"/>',
 home:'<path d="M12 2.5 1.5 12H5v9h5.5v-6h3v6H19v-9h3.5z"/>',
 users:'<circle cx="9" cy="8" r="4"/><path d="M1 21c0-4.2 3.6-6.5 8-6.5s8 2.3 8 6.500z"/><circle cx="18" cy="9" r="3"/><path d="M18.5 14.200c2.9.3 4.5 2.1 4.5 4.800V21h-4v-2c0-1.9-.6-3.5-1.7-4.600z"/>',
 game:'<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 15v-2h2v2zm3.3-6.800c-.4.7-1 1-1.5 1.5-.4.4-.5.8-.5 1.300h-2c0-1 .2-1.6.8-2.2.6-.6 1.2-.8 1.5-1.3.3-.4.2-1.2-.8-1.2-.7 0-1.1.5-1.2 1.200l-2-.2C8.2 7.7 9.8 6.5 11.7 6.500c1.9 0 3.3 1 3.3 2.6 0 .5-.2.8-.7 1.100z"/>',
 crescent:'<path d="M20.5 14.500A9 9 0 0 1 9.5 3.5 9 9 0 1 0 20.5 14.500z"/>',
 clock:'<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1.2 5v4.700l3.6 2.1-1 1.7-4.8-2.800V7z"/>',
 live:'<path fill-rule="evenodd" d="M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm0 3.500a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z"/><circle cx="12" cy="12" r="1.6"/>',
 play:'<path d="M7 4.500v15l13-7.500z"/>',
 search:'<path fill-rule="evenodd" d="M10.5 3a7.5 7.5 0 1 0 4.4 13.600l4.3 4.3 1.8-1.8-4.3-4.300A7.5 7.5 0 0 0 10.5 3zm0 2.500a5 5 0 1 1 0 10 5 5 0 0 1 0-10z"/>',
 bolt:'<path d="M13.5 1.5 4 14h6l-1.5 8.500L20 10h-6.500z"/>',
 out:'<path d="M8 5h11v11h-2.500V9.300l-9.7 9.700L5 17.200l9.7-9.700H8z"/>',
 back:'<path d="M16 3.5 7.5 12l8.5 8.5 2-2L11.5 12 18 5.500z"/>',
 close:'<path d="M5.4 3.6 12 10.200l6.6-6.6 1.8 1.800L13.8 12l6.6 6.6-1.8 1.800L12 13.800l-6.6 6.6-1.8-1.800L10.2 12 3.6 5.400z"/>',
 check:'<path d="m9.5 17.5-5-5L2.7 14.300l6.8 6.800L21.3 9.300l-1.8-1.800z"/>',
 expand:'<path d="M3 3h7v2.500H5.500V10H3zm11 0h7v7h-2.500V5.500H14zM3 14h2.500v4.500H10V21H3zm15.5 0H21v7h-7v-2.500h4.500z"/>',
 flame:'<path d="M12 1.500c1 4 6 6 6 11.500a6 6 0 0 1-12 0c0-2.2 1-3.8 2.2-5 .3 1.7 1.1 2.6 2.1 2.900C9.4 8.7 10.4 5 12 1.500z"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m7.5 10.7 9.5-4.8.9 1.8-9.5 4.800zm0 2.6 9.5 4.8-.9 1.8-9.5-4.800z"/>',
 refresh:'<path d="M12 3.500a8.5 8.5 0 1 0 8.2 10.700l-2.4-.7A6 6 0 1 1 12 6c1.7 0 3.2.7 4.3 1.800L13.5 10.500H21V3l-2.7 2.700A8.4 8.4 0 0 0 12 3.500z"/>'
};
L.icon=function(name,cls){var s=h('span',{class:'ico'+(cls?' '+cls:''),'aria-hidden':'true'});
  s.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" focusable="false">'+(IC[name]||'')+'</svg>';return s};

/* النصوص القابلة للتعديل من لوحة التحكم */
L.TEXT_DEFS=[
 ['nav_home','القائمة: الرئيسية','الرئيسية'],['nav_creators','القائمة: المبدعين','المبدعين'],['nav_game','القائمة: اللعبة','اللعبة'],
 ['kicker','الجملة الصغيرة فوق الاسم','أخبار ومباشر سيرفر MT'],
 ['btn_x','زر X (قبل الحساب)','تابعنا'],['btn_creators','زر المبدعين','صناع المحتوى'],['btn_game','زر اللعبة','العب الآن'],
 ['clock_label','عنوان الساعة','بتوقيت مكة المكرمة'],['ticker_label','عنوان الشريط المتحرك','عاجل'],
 ['stat_live','إحصائية: يبثون','يبثون الآن'],['stat_creators','إحصائية: المبدعين','صانع محتوى'],
 ['sec_live','عنوان قسم المباشر','على الهواء'],['empty_live','رسالة لو ما فيه بث','ما فيه أحد يبث الآن. ارجع بعد شوي، أو تصفّح صناع المحتوى.'],
 ['sec_news','عنوان قسم الأخبار','أهم الأخبار'],['empty_news','رسالة لو ما فيه أخبار','ما فيه أخبار مهمة الآن.'],
 ['sec_photos','عنوان قسم الصور','لقطات ومقاطع'],['empty_photos','رسالة لو ما فيه صور','ما فيه صور أو مقاطع بعد.'],
 ['sec_crew','عنوان شريط الأسماء','طاقم MT'],
 ['gban_t','لافتة اللعبة: العنوان','اختبر معلوماتك الدينية'],['gban_p','لافتة اللعبة: الوصف','أسئلة دينية بثلاثة مستويات، بعضها بالصور، وبعد كل سؤال تعرف الجواب والشرح.'],['gban_btn','لافتة اللعبة: الزر','ابدأ اللعبة'],
 ['footer_copy','حقوق الموقع (استخدم {year} للسنة)','© {year} MT TIMES.'],['footer_tag','الجملة تحت الحقوق','موقع يشاركك جميع تفاصيل السيرفر'],
 ['creators_title','صفحة المبدعين: العنوان','مبدعو MT'],
 ['creators_sub','صفحة المبدعين: الوصف','قناة كيك وحساب X لكل صانع محتوى في السيرفر.'],
 ['game_title','صفحة اللعبة: العنوان','لعبة الأسئلة الدينية'],
 ['game_sub','صفحة اللعبة: الوصف','اختر مستواك وجاوب قبل ما ينتهي الوقت. بعد كل سؤال تظهر الإجابة الصحيحة مع شرحها.']
];
var TMAP={};L.TEXT_DEFS.forEach(function(d){TMAP[d[0]]=d[2]});
L.T=function(st,k){var v=st&&st.t&&st.t[k];v=(v!=null&&String(v).trim()!=='')?String(v):(TMAP[k]||'');return v.replace('{year}',new Date().getFullYear())};
L.shown=function(st,k){return !(st&&st.show&&st.show[k]===false)};
L.SECTIONS=[['stats','شريط الوقت والأرقام'],['ticker','الشريط البرتقالي المتحرك'],['live','قسم على الهواء'],['news','قسم الأخبار'],['photos','قسم اللقطات والمقاطع'],['crew','شريط أسماء المبدعين'],['game','لافتة اللعبة']];

/* عارض ملء الشاشة (صورة / فيديو / بث) */
L.viewer=function(o){
  var box=h('div',{id:'vw',role:'dialog','aria-modal':'true'}),content;
  function key(e){if(e.key==='Escape')shut()}
  function shut(){try{if((document.fullscreenElement||document.webkitFullscreenElement)){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}}catch(e){}
    box.remove();document.removeEventListener('keydown',key);document.documentElement.classList.remove('vwopen')}
  if(o.type==='video'){content=h('video',{src:o.src,controls:true,autoplay:true,playsinline:true,preload:'auto'})}
  else if(o.type==='iframe'){content=h('iframe',{src:o.src,allow:'autoplay; fullscreen; encrypted-media; picture-in-picture',allowfullscreen:true,title:o.title||''})}
  else content=h('img',{src:o.src,alt:''});
  box.append(content,h('button',{class:'vwx',type:'button','aria-label':'إغلاق',onclick:shut},[L.icon('close')]));
  document.body.append(box);document.documentElement.classList.add('vwopen');document.addEventListener('keydown',key);
  try{var rf=box.requestFullscreen||box.webkitRequestFullscreen;if(rf)rf.call(box)}catch(e){}
  if(o.type==='video'){var v=content;v.addEventListener('loadedmetadata',function(){try{if(v.webkitEnterFullscreen&&!(document.fullscreenElement||document.webkitFullscreenElement))v.webkitEnterFullscreen()}catch(e){}},{once:true});var p=v.play();if(p&&p.catch)p.catch(function(){})}
  return shut};
L.lightbox=function(){document.addEventListener('click',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.getAttribute('data-zoom'))L.viewer({type:'image',src:t.src})})};
L.media=function(raw){
  var u=L.safeUrl(raw);if(!u)return null;
  var y=L.ytId(u);
  if(y)return h('iframe',{src:'https://www.youtube-nocookie.com/embed/'+y+'?rel=0',allow:'accelerometer; encrypted-media; picture-in-picture; fullscreen',allowfullscreen:true,loading:'lazy',title:'مقطع'});
  if(/\.(png|jpe?g|webp|gif|avif)(\?|$)/i.test(u))return h('img',{src:u,alt:'',loading:'lazy','data-zoom':'1',decoding:'async'});
  if(/\.(mp4|webm|mov|m4v|ogv)(\?|$)/i.test(u)||u.indexOf('/storage/v1/object/public/')>-1){
    var v=h('video',{src:u,controls:true,playsinline:true,preload:'metadata'});
    return h('div',{class:'vwrap'},[v,h('button',{class:'fsbtn',type:'button','aria-label':'ملء الشاشة',onclick:function(){v.pause();L.viewer({type:'video',src:u})}},[L.icon('expand')])]);
  }
  return h('a',{class:'btn primary',href:u,target:'_blank',rel:'noopener',text:'شاهد المقطع'});
};

/* ساعة مكة المكرمة */
var FMT=null;
function fmts(){
  if(FMT)return FMT;
  try{FMT={
    t:new Intl.DateTimeFormat('ar-SA-u-nu-latn',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}),
    g:new Intl.DateTimeFormat('ar-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',year:'numeric'}),
    h:new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn',{timeZone:'Asia/Riyadh',day:'numeric',month:'long',year:'numeric'})}}catch(e){FMT={}}
  return FMT}
L.tick=function(){
  var f=fmts(),a=L.$('#clk');if(!a||!f.t)return;
  var d=new Date(),s=f.t.format(d).replace(/[  ]/g,' '),i=s.lastIndexOf(' ');
  a.textContent=i>0?s.slice(0,i):s;L.$('#ampm').textContent=i>0?s.slice(i+1):'';
  L.$('#gdate').textContent=f.g.format(d);L.$('#hdate').textContent=f.h.format(d).replace(/\s*هـ\s*هـ/,' هـ');
};

/* الهيكل المشترك: رأس + شريط تنقل ثابت */
var NAV=[['home','nav_home','index.html'],['users','nav_creators','creators.html'],['game','nav_game','game.html']];
L.chrome=function(active){
  document.body.insertBefore(h('div',{id:'bg','aria-hidden':'true'},[h('div',{class:'img'}),h('div',{class:'shade'})]),document.body.firstChild);
  var head=h('header',{class:'hd'},[h('div',{class:'in'},[
    h('a',{class:'brandlink',href:'index.html','aria-label':'MT TIMES'},[h('img',{class:'logo',src:'logo.png',alt:'',width:'34',height:'34'}),h('span',{class:'bname',text:'MT TIMES'})]),
    h('a',{class:'xbtn',href:L.X_URL,target:'_blank',rel:'noopener','aria-label':'حساب MT TIMES على X'},[L.icon('x'),h('span',{class:'xh',text:L.X_HANDLE})])])]);
  var nav=h('nav',{class:'seg','aria-label':'الأقسام'},[h('div',{class:'in'},NAV.map(function(n){
    return h('a',{href:n[2],'aria-current':active===n[0]?'page':null},[L.icon(n[0]),h('span',{'data-t':n[1],text:TMAP[n[1]]})])}))]);
  var app=L.$('#app');app.insertBefore(nav,app.firstChild);app.insertBefore(head,app.firstChild);
};
/* يطبّق الإعدادات المحفوظة: الاسم، حساب X، الشعار، نصوص القائمة */
L.applyBrand=function(st){
  st=st||{};
  if(st.xurl&&L.safeUrl(st.xurl))L.X_URL=L.safeUrl(st.xurl);if(st.xhandle)L.X_HANDLE=st.xhandle;
  Array.prototype.forEach.call(document.querySelectorAll('.xbtn'),function(a){a.href=L.X_URL;var s=a.querySelector('.xh');if(s)s.textContent=L.X_HANDLE});
  Array.prototype.forEach.call(document.querySelectorAll('[data-t]'),function(e){e.textContent=L.T(st,e.getAttribute('data-t'))});
  Array.prototype.forEach.call(document.querySelectorAll('.bname'),function(e){e.textContent=st.name||'MT TIMES'});
  var lg=L.safeUrl(st.logo);if(lg)Array.prototype.forEach.call(document.querySelectorAll('img.logo'),function(e){e.src=lg});
};
/* الشعار الكبير: أول كلمة داخل مربع برتقالي */
L.wordmark=function(name){
  var p=(name||'MT TIMES').trim().split(/\s+/),first=p.shift()||'MT';
  return h('h1',{class:'wm','aria-label':name||'MT TIMES'},[h('b',{text:first}),p.length?h('span',{text:p.join(' ')}):null]);
};

/* المبدعين */
var NAMES=['Shongxbong','Abuswe7l','Jaser','Darkalo','Sopfx','Osamah','Tmnaa','Firas','Xlxwi','Azz','BRG','Majah92','Abukayan','OFLAG','EAGLE','ABS','WELLY','Mody','Lirx','Muvxn','Brof','Frl','Abdulrhman','Ysmo','7soo','Azeez','Ab2dy','Vilon','Xeid','Xtroet','IMLKq','Nq','Drfx','Rpwy','Ckiv','Fahad','Iabdullahh','1Rwi','Zeyadx','Alneratzory','iiklus','Sult','Sda7','S6mito','7omah','Stafks','Saad','fawaz','alfhdyq8','Hnody','Q_fhd','99ar','Ymt3b','Fighter','Botangy','Otnnx'];
var SLUG={azz:'azzz'};
/* صور كيك الأصلية (تم التأكد من الاسم لكل قناة). الباقي يضاف من لوحة التحكم. */
var KP={
 firas:['6069133','5cf2381f-d2a7-4a23-b1c9-15ae76574110'],
 abuswe7l:['32459970','2e4961c1-1dd7-4a45-bcae-7c453983a096'],
 azzz:['5586028','be339095-e5e4-4094-a562-44aa4efa536f'],
 majah92:['5904315','0fcd35cb-5aa0-4577-b709-b971aa617083'],
 ab2dy:['6454354','8abc02e5-0b38-48cc-8e11-25daec701066'],
 xeid:['6077235','09235cec-e5d4-461c-a0be-a301b463441c'],
 alfhdyq8:['39774436','cbc5d066-c0fb-4571-860d-4317c42f30fb'],
 s6mito:['5593948','90cc327e-1faa-4227-ac16-8afa0a4fb629'],
 alneratzory:['345881','3ea2c1eb-c066-4458-ae8d-58ba5b1a7d2d'],
 q_fhd:['19233515','0d256017-19b6-4562-a3d9-3bb6fcb2f65a']};
function kickPhoto(s){var p=KP[s];return p?'https://files.kick.com/images/user/'+p[0]+'/profile_image/conversion/'+p[1]+'-fullsize.webp':''}
L.DEFAULTS=NAMES.map(function(n){var s=n.toLowerCase();s=SLUG[s]||s;return{name:n,slug:s,photo:kickPhoto(s)}});
function pick(o,k){return o[k]!==undefined&&o[k]!==null&&o[k]!==''}
L.mergeCreators=function(rows){
  var map={},order=[];
  L.DEFAULTS.forEach(function(d){map[d.slug]={key:d.slug,defSlug:d.slug,id:null,name:d.name,slug:d.slug,url:'https://kick.com/'+d.slug,x:'',photo:d.photo,live:false,hide:false,isDefault:true};order.push(d.slug)});
  (rows||[]).forEach(function(r){
    var slug=(L.kickSlug(r.url)||(r.slug||'')||(r.name||'')).toString().toLowerCase().replace(/[^a-z0-9_-]/g,'');
    if(!slug)return;
    var rp=(r.replaces||'').toString().toLowerCase();
    if(rp&&rp!==slug&&map[rp]&&map[rp].isDefault&&!map[rp].id){delete map[rp];order=order.filter(function(k){return k!==rp})}
    var c=map[slug];if(!c){c=map[slug]={key:slug,id:null,name:r.name||slug,slug:slug,url:'https://kick.com/'+slug,x:'',photo:'',live:false,hide:false,isDefault:false};order.push(slug)}
    c.id=r.id;if(pick(r,'name'))c.name=r.name;if(L.kickSlug(r.url))c.url=r.url;
    if(pick(r,'x'))c.x=r.x;if(pick(r,'photo'))c.photo=r.photo;
    c.live=!!r.live;c.hide=!!r.hide});
  return order.map(function(k){return map[k]});
};
L.initials=function(n){var s=(n||'').replace(/[^A-Za-z0-9؀-ۿ]/g,'');return (s.slice(0,2)||'MT').toUpperCase()};
L.avatar=function(c,cls){
  var box=h('span',{class:'av'+(cls?' '+cls:'')+(c.live?' on':'')});
  function fb(){box.textContent='';box.append(h('b',{text:L.initials(c.name)}))}
  var u=L.safeUrl(c.photo);
  if(u){var im=h('img',{src:u,alt:'',loading:'lazy',referrerpolicy:'no-referrer'});im.addEventListener('error',fb);box.append(im)}else fb();
  return box};
/* بطاقة المبدع: إطار كاميرا + لوحة الاسم + أزرار */
L.poster=function(c){
  var x=L.xLink(c.x),shot=h('div',{class:'shot'});
  function ini(){return h('b',{class:'ini',text:L.initials(c.name)})}
  var u=L.safeUrl(c.photo);
  if(u){var im=h('img',{src:u,alt:c.name,loading:'lazy',decoding:'async',referrerpolicy:'no-referrer'});
    im.addEventListener('error',function(){im.remove();shot.prepend(ini())});shot.append(im)}else shot.append(ini());
  ['tl','tr','bl','br'].forEach(function(p){shot.append(h('i',{class:'cr '+p}))});
  if(c.live)shot.append(h('span',{class:'rec'},[h('i'),'مباشر']));
  var go=h('div',{class:'go'},[h('a',{class:'k',href:c.url,target:'_blank',rel:'noopener','aria-label':'قناة '+c.name+' على كيك'},[L.icon('kick'),h('span',{text:'Kick'})])]);
  if(c.live)go.append(h('button',{class:'w',type:'button',onclick:function(){L.viewer({type:'iframe',src:'https://player.kick.com/'+c.slug,title:c.name})}},[L.icon('play'),h('span',{text:'شاهد'})]));
  go.append(h('a',{class:'xx'+(x?'':' off'),href:x||null,target:x?'_blank':null,rel:x?'noopener':null,'aria-label':'حساب '+c.name+' على X','aria-disabled':x?null:'true'},[L.icon('x')]));
  return h('article',{class:'cc'+(c.live?' on':'')},[shot,h('div',{class:'plate'},[h('h3',{text:c.name}),h('span',{class:'sl',text:'kick.com/'+c.slug})]),go]);
};
L.stats=function(D){
  var vis=D.creators.filter(function(c){return !c.hide}),live=vis.filter(function(c){return c.live});
  return{creators:vis,live:live}};
L.importantNews=function(D){
  return D.news.filter(function(n){return n.imp}).sort(function(a,b){return (b.date||'').localeCompare(a.date||'')||(b.created_at||'').localeCompare(a.created_at||'')}).slice(0,6)};

/* البيانات */
L.shape=function(rows){
  var D={settings:{},news:[],streamers:[],photos:[],links:[],creators:[]};
  rows.forEach(function(r){
    var it=Object.assign({},r.data||{},{id:r.id,created_at:r.created_at});
    if(r.kind==='settings')D.settings=it;else if(r.kind==='news')D.news.push(it);else if(r.kind==='streamer')D.streamers.push(it);
    else if(r.kind==='photo')D.photos.push(it);else if(r.kind==='link')D.links.push(it)});
  D.creators=L.mergeCreators(D.streamers);
  return D};
L.demo=function(){var D={demo:true,settings:{name:'MT TIMES',tag:'أخبار ومباشر سيرفر MT السعودي.',alert:''},
  news:[{id:'d1',title:'هذا خبر تجريبي',date:L.today(),body:'الموقع يعمل بوضع تجريبي لأن قاعدة البيانات غير مربوطة بعد.',imp:true,media:''}],
  streamers:[],photos:[],links:[]};D.creators=L.mergeCreators([]);return D};
L.loadAll=function(){
  if(!L.sb)return Promise.resolve(L.demo());
  return L.sb.from('items').select('id,kind,data,created_at,updated_at').order('created_at',{ascending:false}).then(function(r){if(r.error)throw r.error;return L.shape(r.data||[])});
};
/* التذييل المشترك */
L.footer=function(st,links){
  var T=function(k){return L.T(st,k)};
  links=(links||[]).filter(function(l){return l.name&&L.safeUrl(l.url)});
  return h('footer',{class:'ft'},[h('div',{class:'in'},[
    h('div',{class:'ghost','aria-hidden':'true',text:st&&st.name||'MT TIMES'}),
    links.length?h('div',{class:'flinks'},links.map(function(l){return h('a',{class:'btn sm',href:L.safeUrl(l.url),target:'_blank',rel:'noopener',text:l.name})})):null,
    h('a',{class:'btn sm light xbtn2',href:L.X_URL,target:'_blank',rel:'noopener',style:'width:max-content'},[L.icon('x'),L.X_HANDLE]),
    h('div',{class:'fcopy'},[h('b',{text:T('footer_copy')}),h('span',{text:T('footer_tag')})])])]);
};
})();
