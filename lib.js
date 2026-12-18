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

/* ===== الأيقونات: خطوط ناعمة (stroke) ===== */
var FILL={x:1,kick:1,play:1,rec:1,heart:1,star:1,pause:1};
var IC={
 x:'<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
 kick:'<path d="M4 3h5.2v6h1.9l3.2-6H20l-4.6 8.2L20.4 21h-5.8l-3.4-6.4h-2V21H4z"/>',
 play:'<path d="M7 4.5v15l12.5-7.5z"/>',
 pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',
 rec:'<circle cx="12" cy="12" r="7"/>',
 heart:'<path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11z"/>',
 star:'<path d="m12 2.500 2.900 6.200 6.600.8-4.900 4.600 1.300 6.700L12 17.500l-5.900 3.300 1.300-6.700L2.500 9.500l6.600-.8z"/>',
 home:'<path d="M3.500 11 12 3.500l8.500 7.500M5.500 9.500V20h4.500v-5.500h4V20h4.500V9.500"/>',
 news:'<path d="M5 4.500h11a1.500 1.500 0 0 1 1.500 1.500v13H6.500A1.500 1.500 0 0 1 5 17.500zM17.500 8.500H20a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2M8.500 8.500h5.500M8.500 12h5.500M8.500 15.500h3"/>',
 shield:'<path d="M12 3 4.500 6v5.500c0 4.500 3.100 8 7.500 9.500 4.400-1.500 7.500-5 7.500-9.500V6z"/><path d="m9 12 2.200 2.200L15.500 10"/>',
 users:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.4-3.300 3.100-5.500 6.500-5.500s6.100 2.200 6.500 5.500M16.500 4.600a3.500 3.500 0 0 1 0 6.600M18 14.700c2 .6 3.300 2.400 3.500 5.300"/>',
 film:'<rect x="3.500" y="8.500" width="17" height="11.500" rx="2"/><path d="m3.500 8.500 2.700-4.600 3.200 1.100L6.700 9.500M10.500 5.300l3.200-1.100-2.700 5.300M15.500 4.200l3.200 1.100-2.700 4.200"/><path d="m10.500 12.500 3.500 2.300-3.500 2.300z"/>',
 mic:'<rect x="8.500" y="3" width="7" height="11.500" rx="3.500"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3.500M8.500 21.500h7"/>',
 live:'<circle cx="12" cy="12" r="2.200"/><path d="M7.800 7.800a6 6 0 0 0 0 8.400M16.200 7.800a6 6 0 0 1 0 8.400M4.900 4.900a10 10 0 0 0 0 14.200M19.100 4.900a10 10 0 0 1 0 14.200"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.300l3.500 2"/>',
 bolt:'<path d="M13 2.500 4.500 13.500H11l-1 8 8.500-11H12z"/>',
 search:'<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>',
 arrow:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 out:'<path d="M7 17 17 7M8.500 7H17v8.500"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 photo:'<rect x="3.500" y="4.500" width="17" height="15" rx="2.500"/><circle cx="9" cy="10" r="1.700"/><path d="m4.500 18 5-4.500 3.500 3 3-2.500 3.500 3.500"/>',
 refresh:'<path d="M20 11a8 8 0 1 0-2.300 5.700M20 4.500V11h-6.500"/>',
 up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
 flame:'<path d="M12 2.500c.6 3.700 5.500 5.500 5.500 10.500a5.500 5.500 0 0 1-11 0c0-2 .9-3.400 2-4.500.3 1.500 1 2.300 1.900 2.600C10 8.300 10.800 5.200 12 2.500z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.5-3.800 3.500-6 7.500-6s7 2.200 7.500 6"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 volume:'<path d="M4 9.500v5h3.500l5 4v-13l-5 4zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',
 skip:'<path d="m5 5 9 7-9 7zM17.500 5v14"/>'
};
L.icon=function(name,cls){var s=h('span',{class:'ico'+(cls?' '+cls:''),'aria-hidden':'true'});
  s.innerHTML=FILL[name]?'<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" focusable="false">'+(IC[name]||'')+'</svg>'
    :'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">'+(IC[name]||'')+'</svg>';return s};

/* ===== النصوص القابلة للتعديل ===== */
L.TEXT_DEFS=[
 ['nav_home','القائمة: الرئيسية','الرئيسية'],['nav_news','القائمة: الأخبار','الأخبار'],['nav_roster','القائمة: الأطراف','الأطراف'],['nav_creators','القائمة: المبدعين','المبدعين'],['nav_stage','القائمة: التمثيل','التمثيل'],
 ['kicker','الجملة الصغيرة فوق الاسم','أخبار ومباشر سيرفر MT'],
 ['hero_tag','الوصف تحت الاسم','كل اللي يصير في سيرفر MT في مكان واحد: الأخبار، الأطراف، صناع المحتوى، ولعبة التمثيل.'],
 ['btn_news','زر الأخبار','آخر الأخبار'],['btn_roster','زر الأطراف','تصفح الأطراف'],['btn_stage','زر التمثيل','العب تمثيل'],['btn_x','زر X (قبل الحساب)','تابعنا'],
 ['clock_label','عنوان الساعة','بتوقيت مكة المكرمة'],['ticker_label','عنوان الشريط المتحرك','عاجل'],
 ['stat_live','إحصائية: يبثون','يبثون الآن'],['stat_creators','إحصائية: المبدعين','صانع محتوى'],['stat_members','إحصائية: الأعضاء','عضو في الأطراف'],
 ['sec_live','عنوان قسم المباشر','على الهواء'],['empty_live','رسالة لو ما فيه بث','ما فيه أحد يبث الآن. ارجع بعد شوي.'],
 ['sec_news','عنوان قسم الأخبار','أهم الأخبار'],['empty_news','رسالة لو ما فيه أخبار','ما فيه أخبار مهمة الآن.'],
 ['sec_roster','عنوان قسم الأطراف','الأطراف'],['sub_roster','وصف قسم الأطراف','تعرّف على كل طرف في السيرفر وأعضائه.'],
 ['sec_stage','عنوان لافتة التمثيل','لعبة التمثيل'],['sub_stage','وصف لافتة التمثيل','اختر مشهد من مسلسل، وزّعوا الأدوار بينكم، وكل واحد يقلّد صوت الشخصية. بعدها شاهدوا النتيجة وصوّتوا لأفضل ممثل.'],
 ['sec_photos','عنوان قسم الصور','لقطات ومقاطع'],['empty_photos','رسالة لو ما فيه صور','ما فيه صور أو مقاطع بعد.'],
 ['sec_crew','عنوان شريط الأسماء','طاقم MT'],
 ['footer_copy','حقوق الموقع (استخدم {year} للسنة)','© {year} MT TIMES.'],['footer_tag','الجملة تحت الحقوق','موقع يشاركك جميع تفاصيل السيرفر'],
 ['news_title','صفحة الأخبار: العنوان','الأخبار'],['news_sub','صفحة الأخبار: الوصف','كل الأخبار المهمة عن السيرفر، من الأحدث للأقدم.'],
 ['roster_title','صفحة الأطراف: العنوان','الأطراف'],['roster_sub','صفحة الأطراف: الوصف','اختر الطرف وتصفح أعضاءه.'],
 ['creators_title','صفحة المبدعين: العنوان','مبدعو MT'],['creators_sub','صفحة المبدعين: الوصف','قناة كيك وحساب X لكل صانع محتوى في السيرفر.'],
 ['tip_title','الدعم: العنوان','ادعم MT TIMES'],['tip_desc','الدعم: الوصف','الموقع مجاني للجميع. إذا عجبك وتبي تدعم استمراره، أي دعم بسيط يفرق معنا.'],['tip_btn','الدعم: نص الزر','ادعمنا'],['stage_pick_h','التمثيل: عنوان اختيار المشهد','اختر المشهد'],['stage_watch_h','التمثيل: عنوان المشاهدة','المشهد بأصواتكم'],['stage_vote_h','التمثيل: عنوان التصويت','من أفضل ممثل؟'],['stage_result_h','التمثيل: عنوان النتائج','النتائج'],['stage_voices_h','التمثيل: عنوان سماع الأصوات','استمعوا لأصواتكم'],['stage_title','صفحة التمثيل: العنوان','لعبة التمثيل'],['stage_sub','صفحة التمثيل: الوصف','قلّد الممثلين: وزّعوا الأدوار، سجّلوا أصواتكم، وشاهدوا المشهد بأصواتكم.']
];
var TMAP={};L.TEXT_DEFS.forEach(function(d){TMAP[d[0]]=d[2]});
L.T=function(st,k){var v=st&&st.t&&st.t[k];v=(v!=null&&String(v).trim()!=='')?String(v):(TMAP[k]||'');return v.replace('{year}',new Date().getFullYear())};
L.shown=function(st,k){return !(st&&st.show&&st.show[k]===false)};
L.SECTIONS=[['stats','بطاقة الساعة والأرقام'],['ticker','شريط العاجل'],['live','قسم على الهواء'],['news','قسم الأخبار'],['roster','قسم الأطراف'],['stage','لافتة لعبة التمثيل'],['photos','قسم اللقطات والمقاطع'],['crew','شريط أسماء المبدعين']];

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

/* ===== الهيكل المشترك ===== */
var NAV=[['home','nav_home','index.html'],['news','nav_news','news.html'],['shield','nav_roster','roster.html'],['users','nav_creators','creators.html'],['film','nav_stage','stage.html']];
L.chrome=function(active){
  document.body.insertBefore(h('div',{id:'bg','aria-hidden':'true'},[h('div',{class:'img'}),h('div',{class:'glow'})]),document.body.firstChild);
  document.body.insertBefore(h('div',{id:'pgbar','aria-hidden':'true'},[h('i')]),document.body.firstChild);
  var nav=h('nav',{class:'nav',id:'nav','aria-label':'الأقسام'},NAV.map(function(n){
    return h('a',{href:n[2],'aria-current':active===n[0]||(active==='roster'&&n[0]==='shield')||(active==='stage'&&n[0]==='film')?'page':null},[L.icon(n[0]),h('span',{'data-t':n[1],text:TMAP[n[1]]})])}));
  var burger=h('button',{class:'burger',type:'button','aria-label':'القائمة','aria-expanded':'false','aria-controls':'nav'},[L.icon('menu')]);
  burger.addEventListener('click',function(){var o=document.documentElement.classList.toggle('menu');burger.setAttribute('aria-expanded',String(o))});
  nav.addEventListener('click',function(e){if(e.target.closest('a')){document.documentElement.classList.remove('menu')}});
  var head=h('header',{class:'hd'},[h('div',{class:'in'},[
    h('a',{class:'brandlink',href:'index.html','aria-label':'MT TIMES'},[h('img',{class:'logo',src:'logo.png',alt:'',width:'42',height:'42'}),h('span',{class:'bname',text:'MT TIMES'})]),
    nav,
    h('a',{class:'xbtn',href:L.X_URL,target:'_blank',rel:'noopener','aria-label':'حساب MT TIMES على X'},[L.icon('x'),h('span',{class:'xh',text:L.X_HANDLE})]),burger])]);
  var app=L.$('#app');app.insertBefore(head,app.firstChild);
  var top=h('button',{class:'totop',type:'button','aria-label':'للأعلى',onclick:function(){window.scrollTo({top:0,behavior:'smooth'})}},[L.icon('up')]);
  document.body.append(top);
  var tick=false;function onS(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;
    var y=window.scrollY,mx=document.documentElement.scrollHeight-window.innerHeight;
    var b=L.$('#pgbar i');if(b)b.style.transform='scaleX('+(mx>0?Math.min(1,y/mx):0)+')';
    head.classList.toggle('sm',y>30);top.classList.toggle('on',y>700)})}
  window.addEventListener('scroll',onS,{passive:true});onS();
};
L.applyBrand=function(st){
  st=st||{};
  if(st.xurl&&L.safeUrl(st.xurl))L.X_URL=L.safeUrl(st.xurl);if(st.xhandle)L.X_HANDLE=st.xhandle;
  Array.prototype.forEach.call(document.querySelectorAll('.xbtn'),function(a){a.href=L.X_URL;var s=a.querySelector('.xh');if(s)s.textContent=L.X_HANDLE});
  Array.prototype.forEach.call(document.querySelectorAll('[data-t]'),function(e){e.textContent=L.T(st,e.getAttribute('data-t'))});
  Array.prototype.forEach.call(document.querySelectorAll('.bname'),function(e){e.textContent=st.name||'MT TIMES'});
  var lg=L.safeUrl(st.logo);if(lg){Array.prototype.forEach.call(document.querySelectorAll('img.logo'),function(e){e.src=lg});
    var fv=document.querySelector('link[rel~=icon]');if(!fv){fv=document.createElement('link');fv.rel='icon';document.head.appendChild(fv)}fv.href=lg}
  var tu=L.tipUrl(st),xb=document.querySelector('.xbtn'),old=document.querySelector('.tipbtn');
  if(tu&&xb&&!old){var ta=h('a',{class:'btn sm primary tipbtn',href:tu,target:'_blank',rel:'noopener noreferrer'},[L.icon('heart'),L.T(st,'tip_btn')]);xb.parentNode.insertBefore(ta,xb)}
  else if(old){if(tu)old.href=tu;else old.remove()}
  var bg=L.safeUrl(st.bg),im=document.querySelector('#bg .img');
  if(im){if(bg)im.style.backgroundImage='url("'+bg.replace(/"/g,'%22')+'")';
    if(st.bgop!=null&&st.bgop!==''&&!isNaN(+st.bgop))im.style.opacity=Math.max(0,Math.min(100,+st.bgop))/100;
    if(st.bgcolor)im.style.filter='brightness(.85) contrast(1.05)'}
  if(/^#[0-9a-f]{6}$/i.test(st.accent||'')){var c=st.accent,n=parseInt(c.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,m=function(x){return Math.round(x+(255-x)*.4)},rs=document.documentElement.style;
    rs.setProperty('--o',c);rs.setProperty('--o2','rgb('+m(r)+','+m(g)+','+m(b)+')');rs.setProperty('--og','rgba('+r+','+g+','+b+',.13)')}
};
/* المشاهد: الجاهزة + اللي عدّلها المالك + اللي أضافها */
L.convScene=function(b){return{id:b.id,builtin:true,lang:b.lang,series:b.series,title:b.title,desc:b.desc,
  roles:b.roles.map(function(r){return{id:r[0],name:r[1],actor:r[2]||'',hero:!!r[3]}}),
  segs:b.lines.map(function(x,i){return{id:'l'+i,role:x[0],line:x[1],tr:x[2]||''}})}};
L.isScript=function(sc){return !(L.safeUrl(sc.video)&&(sc.segs||[]).length&&(sc.segs||[]).every(function(s){return s.s!=null&&s.e!=null&&Number(s.e)>Number(s.s)}))};
L.allScenes=function(raw){raw=Array.isArray(raw)?raw:[];var ov={},ids={};raw.forEach(function(x){ov[x.id]=x});
  var out=(window.MT_SCENES||[]).map(function(b){ids[b.id]=1;return ov[b.id]?Object.assign({builtin:true},ov[b.id]):L.convScene(b)});
  raw.forEach(function(x){if(!ids[x.id])out.push(x)});return out};
L.wordmark=function(name){
  var p=(name||'MT TIMES').trim().split(/\s+/),first=p.shift()||'MT';
  return h('h1',{class:'wm','aria-label':name||'MT TIMES'},[h('b',{text:first}),p.length?h('span',{text:p.join(' ')}):null]);
};

/* ===== تأثيرات التفاعل ===== */
L.reveal=function(root){
  var els=(root||document).querySelectorAll('.rv:not(.vis)');
  if(!('IntersectionObserver' in window)){Array.prototype.forEach.call(els,function(e){e.classList.add('vis')});return}
  if(!L._io)L._io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('vis');L._io.unobserve(en.target)}})},{threshold:.08,rootMargin:'0px 0px -6% 0px'});
  Array.prototype.forEach.call(els,function(e){L._io.observe(e)});
};
L.fx=function(){
  document.addEventListener('pointermove',function(e){var t=e.target&&e.target.closest&&e.target.closest('.sp');if(!t)return;
    var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
};
L.count=function(el,n){
  n=Number(n)||0;if(L.$('html').classList.contains('rm')||n<2){el.textContent=String(n);return}
  var t0=performance.now(),d=900;(function f(t){var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=String(Math.round(n*e));if(k<1)requestAnimationFrame(f)})(t0)};
L.modal=function(node,onclose){
  var box=h('div',{class:'md',role:'dialog','aria-modal':'true'}),done=false;
  function key(e){if(e.key==='Escape')shut()}
  function shut(){if(done)return;done=true;box.classList.remove('on');document.removeEventListener('keydown',key);document.documentElement.classList.remove('vwopen');setTimeout(function(){box.remove()},200);if(onclose)onclose()}
  box.addEventListener('click',function(e){if(e.target===box)shut()});
  box.append(h('div',{class:'mdc'},[h('button',{class:'mdx',type:'button','aria-label':'إغلاق',onclick:shut},[L.icon('close')]),node]));
  document.body.append(box);document.documentElement.classList.add('vwopen');document.addEventListener('keydown',key);requestAnimationFrame(function(){box.classList.add('on')});
  return shut};

/* ===== بطاقة المبدع ===== */
L.card=function(c){
  var x=L.xLink(c.x),shot=h('div',{class:'shot'});
  function ini(){return h('b',{class:'ini',text:L.initials(c.name)})}
  var u=L.safeUrl(c.photo);
  if(u){var im=h('img',{src:u,alt:c.name,loading:'lazy',decoding:'async',referrerpolicy:'no-referrer'});
    im.addEventListener('error',function(){im.remove();shot.prepend(ini())});shot.append(im)}else shot.append(ini());
  if(c.live)shot.append(h('span',{class:'rec'},[h('i'),'مباشر']));
  var go=h('div',{class:'go'});
  if(c.live)go.append(h('button',{class:'w',type:'button',onclick:function(){L.viewer({type:'iframe',src:'https://player.kick.com/'+c.slug,title:c.name})}},[L.icon('play'),h('span',{text:'شاهد'})]));
  go.append(h('a',{class:'k',href:c.url,target:'_blank',rel:'noopener','aria-label':'قناة '+c.name+' على كيك'},[L.icon('kick'),h('span',{text:'Kick'})]));
  go.append(h('a',{class:'xx'+(x?'':' off'),href:x||null,target:x?'_blank':null,rel:x?'noopener':null,'aria-label':'حساب '+c.name+' على X','aria-disabled':x?null:'true'},[L.icon('x')]));
  return h('article',{class:'cc sp'+(c.live?' on':'')},[shot,h('div',{class:'plate'},[h('h3',{text:c.name}),h('span',{class:'sl',text:'kick.com/'+c.slug})]),go]);
};
L.stats=function(D){
  var vis=D.creators.filter(function(c){return !c.hide}),live=vis.filter(function(c){return c.live});
  return{creators:vis,live:live}};
L.importantNews=function(D,max){
  var a=D.news.filter(function(n){return n.imp}).sort(function(a,b){return (b.date||'').localeCompare(a.date||'')||(b.created_at||'').localeCompare(a.created_at||'')});
  return max?a.slice(0,max):a};

/* ===== الأطراف والأعضاء ===== */
L.FACTION_COLORS=['#4aa3ff','#3b5bff','#8b95a7','#ff4d5e','#ff8a1f','#2fbf8f','#a66bff','#e8b923'];
L.DEFAULT_FACTIONS=[
 {id:'iaa',name:'IAA',color:'#4aa3ff',desc:''},
 {id:'lspd',name:'LSPD',color:'#3b5bff',desc:''},
 {id:'swat',name:'SWAT',color:'#8b95a7',desc:''},
 {id:'gangs',name:'العصابات',color:'#ff4d5e',desc:''}];
L.factionOf=function(D,id){return D.factions.filter(function(f){return f.id===id})[0]};
L.membersOf=function(D,fid){return D.members.filter(function(m){return m.fid===fid}).sort(function(a,b){return (a.ord||0)-(b.ord||0)||String(a.name).localeCompare(String(b.name),'ar')})};
L.portrait=function(m,cls){
  var box=h('div',{class:'por'+(cls?' '+cls:'')}),u=L.safeUrl(m.photo);
  function fb(){box.textContent='';box.append(h('b',{text:L.initials(m.name)}))}
  if(u){var im=h('img',{src:u,alt:m.name||'',loading:'lazy',decoding:'async'});im.addEventListener('error',fb);box.append(im)}else fb();
  return box};
L.memberCard=function(D,m,onOpen){
  var f=L.factionOf(D,m.fid)||{name:'',color:'#8b95a7'};
  var c=h('button',{class:'mc sp',type:'button','aria-label':m.name,style:'--c:'+(f.color||'#8b95a7')},[
    L.portrait(m),h('span',{class:'mfade'}),
    h('span',{class:'mtag',text:f.name}),
    h('span',{class:'minfo'},[h('b',{text:m.name}),m.role?h('small',{text:m.role}):null])]);
  c.addEventListener('click',function(){onOpen(m)});return c};
L.memberModal=function(D,m){
  var f=L.factionOf(D,m.fid)||{name:'',color:'#8b95a7'};
  var n=h('div',{class:'mdm',style:'--c:'+(f.color||'#8b95a7')},[
    L.portrait(m,'big'),
    h('div',{class:'mdinfo'},[h('span',{class:'chip',text:f.name}),h('h2',{text:m.name}),m.role?h('p',{class:'role',text:m.role}):null,m.bio?h('p',{class:'bio',text:m.bio}):null])]);
  var pic=n.querySelector('img');if(pic)pic.setAttribute('data-zoom','1');
  return L.modal(n)};

/* ===== البيانات ===== */
L.shape=function(rows){
  var D={settings:{},news:[],streamers:[],photos:[],links:[],creators:[],factions:[],members:[],scenes:[]};
  rows.forEach(function(r){
    var it=Object.assign({},r.data||{},{id:r.id,created_at:r.created_at});
    if(r.kind==='settings')D.settings=it;else if(r.kind==='news')D.news.push(it);else if(r.kind==='streamer')D.streamers.push(it);
    else if(r.kind==='photo')D.photos.push(it);else if(r.kind==='link')D.links.push(it)});
  D.creators=L.mergeCreators(D.streamers);
  var st=D.settings;
  D.factions=Array.isArray(st.factions)&&st.factions.length?st.factions:L.DEFAULT_FACTIONS;
  D.members=Array.isArray(st.members)?st.members:[];
  D.scenes=Array.isArray(st.scenes)?st.scenes:[];
  return D};
L.demo=function(){var D=L.shape([{id:'s',kind:'settings',data:{name:'MT TIMES'}},
  {id:'d1',kind:'news',data:{title:'هذا خبر تجريبي',date:L.today(),body:'الموقع يعمل بوضع تجريبي لأن قاعدة البيانات غير مربوطة بعد.',imp:true,media:''},created_at:new Date().toISOString()}]);D.demo=true;return D};
L.loadAll=function(){
  if(!L.sb)return Promise.resolve(L.demo());
  return L.sb.from('items').select('id,kind,data,created_at,updated_at').order('created_at',{ascending:false}).then(function(r){if(r.error)throw r.error;return L.shape(r.data||[])});
};
L.tipUrl=function(st){return L.safeUrl(st&&st.tipurl)};
L.tipBlock=function(st){var u=L.tipUrl(st);if(!u)return null;var T=function(k){return L.T(st,k)};
  return h('section',{class:'sec tight'},[h('div',{class:'in'},[h('div',{class:'tipc rv'},[h('span',{class:'tico'},[L.icon('heart')]),h('div',{class:'tt'},[h('h2',{text:T('tip_title')}),h('p',{text:T('tip_desc')})]),h('a',{class:'btn primary',href:u,target:'_blank',rel:'noopener noreferrer'},[L.icon('heart'),T('tip_btn')])])])])};
L.footer=function(st,links){
  var T=function(k){return L.T(st,k)};
  links=(links||[]).filter(function(l){return l.name&&L.safeUrl(l.url)});
  return h('footer',{class:'ft'},[h('div',{class:'in'},[
    h('div',{class:'fbrand'},[h('img',{class:'logo',src:'logo.png',alt:'',width:'44',height:'44'}),h('div',{},[h('b',{class:'bname',text:st&&st.name||'MT TIMES'}),h('span',{text:T('footer_tag')})])]),
    h('nav',{class:'fnav','aria-label':'روابط'},NAV.map(function(n){return h('a',{href:n[2],text:TMAP[n[1]]})})),
    h('div',{class:'flinks'},[L.tipUrl(st)?h('a',{class:'btn sm primary',href:L.tipUrl(st),target:'_blank',rel:'noopener noreferrer'},[L.icon('heart'),L.T(st,'tip_btn')]):null,h('a',{class:'btn sm xb',href:L.X_URL,target:'_blank',rel:'noopener'},[L.icon('x'),L.X_HANDLE])].concat(links.map(function(l){return h('a',{class:'btn sm ghost',href:L.safeUrl(l.url),target:'_blank',rel:'noopener',text:l.name})}))),
    h('div',{class:'fcopy'},[h('b',{text:T('footer_copy')})])])]);
};
L.newsCard=function(n,lead){
  var m=n.media?L.media(n.media):null,rel=n.date?L.rel(n.date):'';
  var body=[n.date?h('span',{class:'dt'+(rel?'':' old')},[L.icon('clock'),(rel?rel+' · ':'')+L.fdate(n.date)]):null,h('h3',{text:n.title||''}),n.body?h('p',{text:n.body}):null];
  if(lead)return h('article',{class:'nlead sp'+(m?'':' nomedia')},[m?h('div',{class:'nm'},[h('div',{class:'media'},[m])]):null,h('div',{class:'nb'},body)]);
  return h('article',{class:'ncard sp'},[m?h('div',{class:'nm'},[h('div',{class:'media'},[m])]):null].concat(body));
};
L.fmtTime=function(s){s=Math.max(0,Math.round(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rm');
})();
