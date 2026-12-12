(function(){
'use strict';
var C=window.MT_CONFIG||{},L=window.MT={};
L.configured=!!(C.SUPABASE_URL&&C.SUPABASE_ANON_KEY&&window.supabase&&window.supabase.createClient);
L.sb=L.configured?window.supabase.createClient(C.SUPABASE_URL,C.SUPABASE_ANON_KEY):null;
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
/* مقطع أو صورة: يوتيوب يُضمَّن، الملفات المرفوعة والروابط المباشرة تُعرض، وأي رابط ثاني (مثل كلبات كيك) يظهر كزر */
L.media=function(raw){
  var u=L.safeUrl(raw);if(!u)return null;
  var y=L.ytId(u);
  if(y)return h('iframe',{src:'https://www.youtube-nocookie.com/embed/'+y,allow:'accelerometer; encrypted-media; picture-in-picture',allowfullscreen:true,loading:'lazy',title:'مقطع'});
  if(/\.(png|jpe?g|webp|gif|avif)(\?|$)/i.test(u))return h('img',{src:u,alt:'',loading:'lazy','data-zoom':'1'});
  if(/\.(mp4|webm|mov|m4v|ogv)(\?|$)/i.test(u)||u.indexOf('/storage/v1/object/public/')>-1)
    return h('video',{src:u,controls:true,playsinline:true,preload:'metadata'});
  return h('a',{class:'btn primary',href:u,target:'_blank',rel:'noopener',text:'شاهد المقطع ↗'});
};
/* ساعة مكة المكرمة */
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
  var d=new Date(),s=f.t.format(d).replace(/[  ]/g,' '),i=s.lastIndexOf(' ');
  a.textContent=i>0?s.slice(0,i):s;L.$('#ampm').textContent=i>0?s.slice(i+1):'';
  L.$('#gdate').textContent=f.g.format(d);L.$('#hdate').textContent=f.h.format(d).replace(/\s*هـ\s*هـ/,' هـ');
};
L.updText=function(iso){var f=fmts();try{return f.u.format(new Date(iso)).replace(/[  ]/g,' ')+' بتوقيت مكة'}catch(e){return ''}};
L.bg=function(){var bg=h('div',{id:'bg','aria-hidden':'true'},[h('div',{class:'img'})]);document.body.insertBefore(bg,document.body.firstChild)};
/* البيانات */
L.shape=function(rows){
  var D={settings:{},news:[],streamers:[],photos:[],links:[],updated:''};
  rows.forEach(function(r){
    var it=Object.assign({},r.data||{},{id:r.id,created_at:r.created_at});
    if(r.kind==='settings')D.settings=it;else if(r.kind==='news')D.news.push(it);else if(r.kind==='streamer')D.streamers.push(it);
    else if(r.kind==='photo')D.photos.push(it);else if(r.kind==='link')D.links.push(it);
    if(r.updated_at&&r.updated_at>D.updated)D.updated=r.updated_at});
  return D};
L.demo=function(){return{demo:true,settings:{name:'MT TIMES',tag:'أخبار سيرفر MT السعودي على مدار الساعة.',alert:''},updated:'',
  news:[{id:'d1',title:'هذا خبر تجريبي',tag:'عام',date:L.today(),body:'الموقع يعمل بوضع تجريبي لأن قاعدة البيانات غير مربوطة بعد. اتبع ملف الخطوات.',pin:true,media:''}],
  streamers:[],photos:[],links:[]}};
L.loadAll=function(){
  if(!L.sb)return Promise.resolve(L.demo());
  return L.sb.from('items').select('id,kind,data,created_at,updated_at').order('created_at',{ascending:false}).then(function(r){if(r.error)throw r.error;return L.shape(r.data||[])});
};
})();
