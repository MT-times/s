(function(){
'use strict';
var C=window.MT_CONFIG||{},L=window.MT={};
L.configured=!!(C.SUPABASE_URL&&C.SUPABASE_ANON_KEY&&window.supabase&&window.supabase.createClient);
L.sb=L.configured?window.supabase.createClient(C.SUPABASE_URL,C.SUPABASE_ANON_KEY):null;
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
/* مقطع أو صورة */
L.media=function(raw){
  var u=L.safeUrl(raw);if(!u)return null;
  var y=L.ytId(u);
  if(y)return h('iframe',{src:'https://www.youtube-nocookie.com/embed/'+y,allow:'accelerometer; encrypted-media; picture-in-picture',allowfullscreen:true,loading:'lazy',title:'مقطع'});
  if(/\.(png|jpe?g|webp|gif|avif)(\?|$)/i.test(u))return h('img',{src:u,alt:'',loading:'lazy','data-zoom':'1'});
  if(/\.(mp4|webm|mov|m4v|ogv)(\?|$)/i.test(u)||u.indexOf('/storage/v1/object/public/')>-1)
    return h('video',{src:u,controls:true,playsinline:true,preload:'metadata'});
  return h('a',{class:'btn primary',href:u,target:'_blank',rel:'noopener',text:'شاهد المقطع'});
};

/* ===== الأيقونات (SVG ثابتة، لا تدخل فيها بيانات) ===== */
var IC={
 x:'<path fill="currentColor" stroke="none" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
 kick:'<path fill="currentColor" stroke="none" d="M4 3h5.2v6h1.9l3.2-6H20l-4.6 8.2L20.4 21h-5.8l-3.4-6.4h-2V21H4z"/>',
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
 users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.2c3 .2 5 2.2 5 5.3"/>',
 game:'<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11.5" r=".9" fill="currentColor"/><circle cx="18" cy="14" r=".9" fill="currentColor"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
 flame:'<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.2 1.6 1 2.4 2 2.7C11 9 11 6 12 3z"/>',
 trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/><path d="M12 14v4M8 20h8"/>',
 live:'<circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M4.7 4.7a10.4 10.4 0 0 0 0 14.6M19.3 4.7a10.4 10.4 0 0 1 0 14.6"/>',
 photo:'<rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>',
 play:'<path d="M8 5v14l11-7z" fill="currentColor"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
 bolt:'<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
 out:'<path d="M7 17L17 7M9 7h8v8"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
 puzzle:'<path d="M10 4h4v3a2 2 0 1 0 0 4v0h3v3a2 2 0 1 1 0 4v3H7v-3a2 2 0 1 0 0-4V11h3V4z"/>'
};
L.icon=function(name,cls){var s=h('span',{class:'ico'+(cls?' '+cls:''),'aria-hidden':'true'});
  s.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false">'+(IC[name]||'')+'</svg>';return s};

/* ===== ساعة مكة المكرمة ===== */
var FMT=null;
function fmts(){
  if(FMT)return FMT;
  try{FMT={
    t:new Intl.DateTimeFormat('ar-SA-u-nu-latn',{timeZone:'Asia/Riyadh',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}),
    g:new Intl.DateTimeFormat('ar-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',year:'numeric'}),
    h:new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn',{timeZone:'Asia/Riyadh',day:'numeric',month:'long',year:'numeric'}),
    u:new Intl.DateTimeFormat('ar-u-ca-gregory-nu-latn',{timeZone:'Asia/Riyadh',weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit',hour12:true})}}catch(e){FMT={}}
  return FMT}
L.tick=function(){
  var f=fmts(),a=L.$('#clk');if(!a||!f.t)return;
  var d=new Date(),s=f.t.format(d).replace(/[\u00a0\u202f]/g,' '),i=s.lastIndexOf(' ');
  a.textContent=i>0?s.slice(0,i):s;L.$('#ampm').textContent=i>0?s.slice(i+1):'';
  L.$('#gdate').textContent=f.g.format(d);L.$('#hdate').textContent=f.h.format(d).replace(/\s*هـ\s*هـ/,' هـ');
};
L.updText=function(iso){var f=fmts();try{return f.u.format(new Date(iso)).replace(/[\u00a0\u202f]/g,' ')+' بتوقيت مكة'}catch(e){return ''}};

/* ===== الهيكل المشترك: خلفية + شريط علوي + شريط التنقل ===== */
var NAV=[['home','الرئيسية','index.html'],['news','الأخبار','index.html#news'],['users','المبدعين','creators.html'],['game','اللعبة','game.html']];
L.chrome=function(active){
  document.body.insertBefore(h('div',{id:'bg','aria-hidden':'true'},[h('div',{class:'img'}),h('div',{class:'shade'})]),document.body.firstChild);
  var top=h('header',{class:'topbar'},[h('div',{class:'in'},[
    h('a',{class:'brandlink',href:'index.html','aria-label':'MT TIMES'},[h('img',{src:'logo.png',alt:'',width:'38',height:'38'}),h('span',{class:'bname',text:'MT TIMES'})]),
    h('nav',{class:'dnav','aria-label':'الأقسام'},NAV.map(function(n){return h('a',{href:n[2],'aria-current':active===n[0]?'page':null,text:n[1]})})),
    h('a',{class:'xbtn',href:L.X_URL,target:'_blank',rel:'noopener','aria-label':'حساب MT TIMES على X'},[L.icon('x'),h('span',{text:L.X_HANDLE})])])]);
  var app=L.$('#app');app.insertBefore(top,app.firstChild);
  var bar=h('nav',{class:'tabbar','aria-label':'التنقل'},NAV.map(function(n){
    return h('a',{href:n[2],'aria-current':active===n[0]?'page':null},[L.icon(n[0]),h('span',{text:n[1]})])}));
  document.body.append(bar);
};
L.lightbox=function(){document.addEventListener('click',function(e){
  var t=e.target;if(t&&t.tagName==='IMG'&&t.getAttribute('data-zoom')){
    var o=h('div',{id:'lb',onclick:function(){o.remove()}},[h('img',{src:t.src,alt:''})]);document.body.append(o)}})};

/* ===== المبدعين ===== */
var NAMES=['Shongxbong','Abuswe7l','Jaser','Darkalo','Sopfx','Osamah','Tmnaa','Firas','Xlxwi','Azz','BRG','Majah92','Abukayan','OFLAG','EAGLE','ABS','WELLY','Mody','Lirx','Muvxn','Brof','Frl','Abdulrhman','Ysmo','7soo','Azeez','Ab2dy','Vilon','Xeid','Xtroet','IMLKq','Nq','Drfx','Rpwy','Ckiv','Fahad','Iabdullahh','1Rwi','Zeyadx','Alneratzory','iiklus','Sult','Sda7','S6mito','7omah','Stafks','Saad','fawaz','alfhdyq8','Hnody','Q_fhd','99ar','Ymt3b','Fighter','Botangy','Otnnx'];
var SLUG={azz:'azzz'};
L.DEFAULTS=NAMES.map(function(n){var s=n.toLowerCase();return{name:n,slug:SLUG[s]||s}});
function pick(o,k){return o[k]!==undefined&&o[k]!==null&&o[k]!==''}
/* يدمج القائمة الجاهزة مع ما حفظته في قاعدة البيانات (المفتاح: اسم قناة كيك) */
L.mergeCreators=function(rows){
  var map={},order=[];
  L.DEFAULTS.forEach(function(d){map[d.slug]={key:d.slug,defSlug:d.slug,id:null,name:d.name,slug:d.slug,url:'https://kick.com/'+d.slug,x:'',photo:'',live:false,hours:0,hide:false,isDefault:true};order.push(d.slug)});
  (rows||[]).forEach(function(r){
    var slug=(L.kickSlug(r.url)||(r.slug||'')||(r.name||'')).toString().toLowerCase().replace(/[^a-z0-9_-]/g,'');
    if(!slug)return;
    var rp=(r.replaces||'').toString().toLowerCase();
    if(rp&&rp!==slug&&map[rp]&&map[rp].isDefault&&!map[rp].id){delete map[rp];order=order.filter(function(k){return k!==rp})}
    var c=map[slug];if(!c){c=map[slug]={key:slug,id:null,name:r.name||slug,slug:slug,url:'https://kick.com/'+slug,x:'',photo:'',live:false,hours:0,hide:false,isDefault:false};order.push(slug)}
    c.id=r.id;if(pick(r,'name'))c.name=r.name;if(L.kickSlug(r.url))c.url=r.url;
    if(pick(r,'x'))c.x=r.x;if(pick(r,'photo'))c.photo=r.photo;
    c.live=!!r.live;c.hours=Number(r.hours)||0;c.hide=!!r.hide});
  return order.map(function(k){return map[k]});
};
L.initials=function(n){var s=(n||'').replace(/[^A-Za-z0-9؀-ۿ]/g,'');return (s.slice(0,2)||'MT').toUpperCase()};
L.avatar=function(c,cls){
  var box=h('span',{class:'av'+(cls?' '+cls:'')+(c.live?' on':'')});
  function fb(){box.textContent='';box.append(h('b',{text:L.initials(c.name)}))}
  var u=L.safeUrl(c.photo);
  if(u){var im=h('img',{src:u,alt:'',loading:'lazy'});im.addEventListener('error',fb);box.append(im)}else fb();
  return box};
L.fmtHours=function(n){n=Number(n)||0;return (Math.round(n*10)/10).toLocaleString('ar-u-nu-latn')};
/* إحصائيات الصفحة الرئيسية: تُحسب تلقائياً من البيانات */
L.stats=function(D){
  var vis=D.creators.filter(function(c){return !c.hide}),live=vis.filter(function(c){return c.live});
  var top=null;vis.forEach(function(c){if(c.hours>0&&(!top||c.hours>top.hours))top=c});
  var hot=D.news.filter(function(n){return n.hot}).sort(function(a,b){return (b.date||'').localeCompare(a.date||'')||(b.created_at||'').localeCompare(a.created_at||'')})[0]||null;
  return{creators:vis,live:live,top:top,hot:hot}};

/* ===== البيانات ===== */
L.shape=function(rows){
  var D={settings:{},news:[],streamers:[],photos:[],links:[],creators:[],updated:''};
  rows.forEach(function(r){
    var it=Object.assign({},r.data||{},{id:r.id,created_at:r.created_at});
    if(r.kind==='settings')D.settings=it;else if(r.kind==='news')D.news.push(it);else if(r.kind==='streamer')D.streamers.push(it);
    else if(r.kind==='photo')D.photos.push(it);else if(r.kind==='link')D.links.push(it);
    if(r.updated_at&&r.updated_at>D.updated)D.updated=r.updated_at});
  D.creators=L.mergeCreators(D.streamers);
  return D};
L.demo=function(){var D={demo:true,settings:{name:'MT TIMES',tag:'أخبار سيرفر MT السعودي على مدار الساعة.',alert:''},updated:'',
  news:[{id:'d1',title:'هذا خبر تجريبي',tag:'عام',date:L.today(),body:'الموقع يعمل بوضع تجريبي لأن قاعدة البيانات غير مربوطة بعد.',pin:true,media:''}],
  streamers:[],photos:[],links:[]};D.creators=L.mergeCreators([]);return D};
L.loadAll=function(){
  if(!L.sb)return Promise.resolve(L.demo());
  return L.sb.from('items').select('id,kind,data,created_at,updated_at').order('created_at',{ascending:false}).then(function(r){if(r.error)throw r.error;return L.shape(r.data||[])});
};
})();
