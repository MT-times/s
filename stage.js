/* لعبة التمثيل: اختيار مشهد، توزيع أدوار، تسجيل صوت كل لاعب، مشاهدة بأصواتهم، تصويت، نتائج.
   كل شي يصير على نفس الجهاز (يسلّمون الجهاز لبعض). التسجيلات تبقى في الذاكرة فقط ولا تُرفع لأي مكان. */
(function(){
'use strict';
var M=window.MT,h=M.h,$=M.$,main=$('#main'),D=null,G=null,AC=null,screen='pick';
M.chrome('stage');M.fx();

var STEPS=[['pick','المشهد'],['cast','الأدوار'],['record','التسجيل'],['watch','المشاهدة'],['vote','التصويت'],['result','النتائج']];
var MUTED=false;
var EMOJI=['🔥','👏','😂','💀','❤️'];

/* ---------- أدوات ---------- */
function ac(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==='suspended'){try{AC.resume()}catch(e){}}return AC}
function decode(blob){return blob.arrayBuffer().then(function(ab){var c=ac();if(!c)throw new Error('no audio');return new Promise(function(res,rej){c.decodeAudioData(ab,res,rej)})})}
function whenMeta(v){return new Promise(function(res){if(v.readyState>=1)res();else v.addEventListener('loadedmetadata',function f(){v.removeEventListener('loadedmetadata',f);res()})})}
function initials(n){return (String(n||'').trim().slice(0,2)||'؟').toUpperCase()}
function validScene(sc){
  if(sc&&sc.script)return !!(sc.roles&&sc.roles.length&&sc.segs&&sc.segs.length);
  if(!sc||!M.safeUrl(sc.video)||!(sc.roles||[]).length)return false;
  var ids={};sc.roles.forEach(function(r){ids[r.id]=1});
  return (sc.segs||[]).some(function(s){return ids[s.role]&&Number(s.e)>Number(s.s)})}
function segsOf(sc){
  if(sc.script){var rid={};sc.roles.forEach(function(r){rid[r.id]=1});return sc.segs.filter(function(x){return rid[x.role]}).map(function(x,i){return{id:x.id||('l'+i),role:x.role,line:x.line||'',tr:x.tr||'',s:0,e:0}})}
  var ids={};sc.roles.forEach(function(r){ids[r.id]=r});
  return (sc.segs||[]).filter(function(s){return ids[s.role]&&Number(s.e)>Number(s.s)}).map(function(s,i){return{id:s.id||('s'+i),role:s.role,s:Number(s.s),e:Number(s.e),line:s.line||''}}).sort(function(a,b){return a.s-b.s})}
function roleOf(id){return G.scene.roles.filter(function(r){return r.id===id})[0]}
function playerOf(seg){var id=G.assign[seg.role];return G.players.filter(function(p){return p.id===id})[0]}
function secsOf(roleId){if(G.scene.script)return G.segs.filter(function(s){return s.role===roleId}).length;return G.segs.filter(function(s){return s.role===roleId}).reduce(function(a,s){return a+(s.e-s.s)},0)}
function U(v){return G&&G.scene&&G.scene.script?v+' سطر':M.fmtTime(v)}
function master(){var c=ac();if(!c)return null;if(!G.gain||G.gainCtx!==c){G.gain=c.createGain();G.gain.connect(c.destination);G.gainCtx=c}G.gain.gain.value=MUTED?0:1;return G.gain}
function muteBtn(){
  var b=h('button',{class:'btn sm mutebtn',type:'button','aria-pressed':String(MUTED)});
  function paint(){b.textContent='';b.setAttribute('aria-pressed',String(MUTED));b.append(M.icon('volume'),MUTED?'الصوت مكتوم (اضغط للتشغيل)':'ميوت')}
  paint();b.addEventListener('click',function(){MUTED=!MUTED;if(G&&G.gain)G.gain.gain.value=MUTED?0:1;if(MUTED&&G&&G.v)G.v.muted=true;paint()});return b}
function note(msg,bad){var el=$('#snote');if(!el)return;el.className='note'+(bad?' bad':'');el.textContent=msg;el.hidden=!msg}
function stopMedia(){
  if(G&&G.stopFn){try{G.stopFn()}catch(e){}G.stopFn=null}
  if(G&&G.src){try{G.src.stop()}catch(e){}G.src=null}
  if(G&&G.finish){G.finish=null}
  if(G&&G.tok)G.tok++;
  if(G&&G.v){try{G.v.pause()}catch(e){}}
  G&&(G.busy=false)}
function releaseMic(){if(G&&G.stream){G.stream.getTracks().forEach(function(t){t.stop()});G.stream=null;G.analyser=null}}
window.addEventListener('beforeunload',function(e){if(G&&Object.keys(G.takes).some(function(k){return G.takes[k].length})){e.preventDefault();e.returnValue=''}});

/* تشغيل جزء من الفيديو (من s إلى e) */
function playRange(v,s,e,muted,done){
  var live=true,iv=null;
  function stop(){live=false;clearInterval(iv);try{v.pause()}catch(x){}}
  G.stopFn=stop;
  function go(){if(!live)return;v.muted=muted||MUTED;var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
    iv=setInterval(function(){if(!live)return;if(v.currentTime>=e-0.03||v.ended){stop();G.stopFn=null;if(done)done()}},40)}
  whenMeta(v).then(function(){
    if(!live)return;
    if(Math.abs(v.currentTime-s)<0.05&&!v.seeking){go();return}
    var to=setTimeout(go,1500);
    v.addEventListener('seeked',function f(){v.removeEventListener('seeked',f);clearTimeout(to);go()});
    v.currentTime=s})}

function newVideo(){
  var v=h('video',{src:G.scene.video,playsinline:true,preload:'auto','webkit-playsinline':'true'});
  v.setAttribute('playsinline','');
  v.addEventListener('error',function(){note('تعذر تشغيل الفيديو. إذا كان مرفوع بصيغة MOV من الآيفون، ارفعه بصيغة MP4.',true)});
  return v}

/* ---------- الهيكل العام ---------- */
function stepsBar(){
  var idx=STEPS.map(function(s){return s[0]}).indexOf(screen);
  return h('div',{class:'steps2','aria-label':'مراحل اللعبة'},STEPS.map(function(s,i){return h('span',{class:i===idx?'on':(i<idx?'done':'')},[(i<idx?'✓ ':'')+s[1]])}))}
function shell(kids){
  var p=h('div',{},[
    h('section',{class:'pgh'},[h('div',{class:'in'},[h('h1',{text:M.T(D.settings,'stage_title')}),h('p',{text:M.T(D.settings,'stage_sub')})])]),
    h('section',{class:'in'},[h('div',{class:'stg'},[stepsBar(),(G&&(screen==='record'||screen==='watch'))?h('div',{class:'tools'},[muteBtn()]):null,h('div',{id:'snote',class:'note',hidden:true})].concat(kids))]),
    M.footer(D.settings,D.links)]);
  main.textContent='';main.append(p);window.scrollTo({top:0})}
function go(s){stopMedia();screen=s;render()}

/* ---------- 1) اختيار المشهد ---------- */
function pick(){
  var list=D.scenes.filter(validScene),box;
  if(!list.length)box=h('div',{class:'empty',text:'ما فيه مشاهد جاهزة بعد. المالك يضيف المشاهد من لوحة الإدارة (تبويب المشاهد).'});
  else box=h('div',{class:'scenes'},list.map(function(sc){
    var segs=segsOf(sc),tot=segs.reduce(function(a,s){return a+(s.e-s.s)},0);
    var cv=h('div',{class:'cv'}),cover=M.safeUrl(sc.cover);
    if(cover)cv.append(h('img',{src:cover,alt:'',loading:'lazy'}),h('span',{class:'lng',text:sc.lang==='en'?'EN · مترجم':'عربي'}));
    else if(sc.script){cv.className='cv gr g'+(Math.abs(String(sc.id).split('').reduce(function(a,c){return a+c.charCodeAt(0)},0))%6);cv.append(h('span',{class:'lng',text:sc.lang==='en'?'EN · مترجم':'عربي'}),h('b',{class:'big',text:sc.series||''}))}
    else{var pv=h('video',{src:M.safeUrl(sc.video)+'#t=0.6',preload:'metadata',muted:true,playsinline:true});pv.muted=true;cv.append(pv)}
    cv.append(h('span',{class:'pl'},[M.icon('play')]));
    var b=h('button',{class:'scn sp',type:'button'},[cv,h('div',{class:'bd'},[
      sc.series?h('span',{class:'se',text:sc.series}):null,h('h3',{text:sc.title||'مشهد'}),sc.desc?h('p',{text:sc.desc}):null,
      h('div',{class:'metas'},[h('span',{},[M.icon('users'),sc.roles.length+' أدوار']),h('span',{},[M.icon('mic'),segs.length+(sc.script?' سطر':' مقاطع')]),sc.script?null:h('span',{},[M.icon('clock'),'تمثيل '+M.fmtTime(tot)])])])]);
    b.addEventListener('click',function(){start(sc)});return b}));
  shell([h('div',{class:'panel'},[h('h2',{text:M.T(D.settings,'stage_pick_h')}),h('p',{class:'muted',text:'كل مشهد من مسلسل أو فيلم، وله أدوار. كل لاعب ياخذ دور أو أكثر ويقلّد صوت الشخصية، ويقدر يعيد المحاولة لين يطلع أحسن تمثيل.'})]),box])}
function start(sc){
  G={tok:0,scene:sc,segs:segsOf(sc),players:[],assign:{},takes:{},pick:{},rx:{},stars:{},qi:0,busy:false};
  var n=Math.max(1,Math.min(8,sc.roles.length));
  for(var i=0;i<n;i++)G.players.push({id:'p'+(i+1),name:'لاعب '+(i+1)});
  autoAssign();go('cast')}
function autoAssign(){
  var ids=G.players.map(function(p){return p.id});
  G.scene.roles.forEach(function(r,i){if(ids.indexOf(G.assign[r.id])<0)G.assign[r.id]=ids[i%ids.length]})}

/* ---------- 2) توزيع الأدوار ---------- */
function cast(){
  var pv;
  var clip=null;if(G.scene.script&&M.safeUrl(G.scene.video)){clip=h('video',{src:M.safeUrl(G.scene.video),controls:true,playsinline:true,preload:'metadata'});clip.setAttribute('playsinline','');clip=h('div',{class:'vprev',style:'max-width:100%'},[clip])}
  if(G.scene.script){pv=h('details',{class:'scr'},[h('summary',{text:'اقرأ نص المشهد كامل'})].concat(G.segs.map(function(sg){var r=roleOf(sg.role);return h('div',{class:'sl'},[h('b',{text:r.name}),h('span',{dir:'auto',text:sg.line}),sg.tr?h('small',{text:sg.tr}):null])})))}
  else{pv=h('video',{src:G.scene.video,controls:true,playsinline:true,preload:'metadata'});pv.setAttribute('playsinline','')}
  var plBox=h('div',{class:'pls'}),roleBox=h('div',{class:'roles'});
  function fillPlayers(){
    plBox.textContent='';
    G.players.forEach(function(p,i){
      var inp=h('input',{type:'text',value:p.name,maxlength:'18','aria-label':'اسم اللاعب '+(i+1),dir:'auto'});
      inp.addEventListener('input',function(){p.name=inp.value.trim()||('لاعب '+(i+1));fillRoles()});
      var del=h('button',{type:'button','aria-label':'حذف اللاعب',onclick:function(){if(G.players.length<2)return;G.players.splice(i,1);autoAssign();fillPlayers();fillRoles()}},[M.icon('close')]);
      plBox.append(h('div',{class:'pl2'},[inp,G.players.length>1?del:null]))});
    if(G.players.length<8)plBox.append(h('button',{class:'btn sm',type:'button',onclick:function(){var n=G.players.length+1;G.players.push({id:'p'+Date.now().toString(36),name:'لاعب '+n});fillPlayers();fillRoles()}},[M.icon('users'),'+ لاعب']))}
  function fillRoles(){
    roleBox.textContent='';
    var maxS=Math.max.apply(null,G.scene.roles.map(function(r){return secsOf(r.id)}));
    G.scene.roles.forEach(function(r){
      var sel=h('select',{'aria-label':'اللاعب اللي ياخذ دور '+r.name},G.players.map(function(p){return h('option',{value:p.id,text:p.name,selected:G.assign[r.id]===p.id})}));
      sel.addEventListener('change',function(){G.assign[r.id]=sel.value;fillLoad()});
      var secs=secsOf(r.id),cnt=G.segs.filter(function(s){return s.role===r.id}).length;
      roleBox.append(h('div',{class:'role'},[M.safeUrl(r.photo)?h('img',{class:'rph',src:M.safeUrl(r.photo),alt:r.actor||r.name,loading:'lazy'}):null,h('div',{class:'rn'},[h('b',{text:r.name}),(r.hero||secs>=maxS&&secs>0)?h('span',{class:'hero2',text:'دور بطولي'}):null]),
        h('small',{text:(r.actor?r.actor+' · ':'')+cnt+(G.scene.script?' سطر':' مقاطع · '+M.fmtTime(secs))}),sel]))});
    fillLoad()}
  var load=h('div',{class:'muted2'});
  function fillLoad(){var t=G.players.map(function(p){var s=G.scene.roles.filter(function(r){return G.assign[r.id]===p.id}).reduce(function(a,r){return a+secsOf(r.id)},0);return p.name+': '+(s?U(s):'بدون دور')});load.textContent='توزيع الوقت: '+t.join(' · ')}
  fillPlayers();fillRoles();
  var go2=h('button',{class:'btn primary',type:'button',onclick:function(){
    var used={};G.scene.roles.forEach(function(r){used[G.assign[r.id]]=1});
    G.players=G.players.filter(function(p){return used[p.id]});if(!G.players.length){note('وزّع دور على لاعب واحد على الأقل.',true);return}
    G.queue=[];G.players.forEach(function(p){G.segs.forEach(function(s){if(G.assign[s.role]===p.id)G.queue.push(s)})});
    G.qi=0;G.ready=null;go('record')}},[M.icon('mic'),'ابدأ التسجيل']);
  shell([
    h('div',{class:'panel'},[h('h2',{text:G.scene.title||'المشهد'}),G.scene.desc?h('p',{class:'muted',text:G.scene.desc}):null,G.scene.script?h('div',{class:'rows'},[clip,pv]):h('div',{class:'vprev',style:'max-width:100%'},[pv])]),
    h('div',{class:'panel'},[h('h2',{text:'اللاعبين'}),h('p',{class:'muted2',text:'من 1 إلى 8 لاعبين. تقدر تعطي لاعب أكثر من دور.'}),plBox]),
    h('div',{class:'panel'},[h('h2',{text:'الأدوار'}),roleBox,load]),
    h('div',{class:'ctl'},[go2,h('button',{class:'btn ghost',type:'button',onclick:function(){go('pick')}},[M.icon('arrow'),'مشهد ثاني'])])])}

/* ---------- 3) التسجيل ---------- */
function ensureMic(){
  if(G.stream&&G.stream.active)return Promise.resolve();
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==='undefined')return Promise.reject(new Error('unsupported'));
  return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}).then(function(st){
    G.stream=st;var c=ac();if(c){var src=c.createMediaStreamSource(st),an=c.createAnalyser();an.fftSize=512;src.connect(an);G.analyser=an}})}
function mime(){var a=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/aac'];for(var i=0;i<a.length;i++){try{if(MediaRecorder.isTypeSupported(a[i]))return a[i]}catch(e){}}return ''}
function record(){
  var seg=G.queue[G.qi];if(G.scriptRec){if(G.finish)G.finish();return}if(G.busy)return;
  var ui={cd:$('#cd'),meter:$('#lvl i'),bar:$('#bar i'),badge:$('#recb')};
  note('');G.busy=true;disableCtl(true);
  ensureMic().then(function(){
    var n=3;ui.cd.hidden=false;ui.cd.textContent=n;
    var t=setInterval(function(){n--;if(n>0){ui.cd.textContent=n;return}clearInterval(t);ui.cd.hidden=true;begin()},800);
    G.stopFn=function(){clearInterval(t);ui.cd.hidden=true};
  }).catch(function(e){G.busy=false;disableCtl(false);note(e&&e.message==='unsupported'?'متصفحك ما يدعم تسجيل الصوت. جرّب Safari أو Chrome حديث.':'ما قدرنا نفتح المايك. اسمح للموقع باستخدام المايك من إعدادات المتصفح ثم جرّب مرة ثانية.',true)});
  function begin(){
    var chunks=[],mt=mime(),rec;
    try{rec=new MediaRecorder(G.stream,mt?{mimeType:mt}:undefined)}catch(e){G.busy=false;disableCtl(false);note('تعذر بدء التسجيل على هذا الجهاز.',true);return}
    rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
    var t0=performance.now(),raf=0,stopped=false;
    rec.onstop=function(){
      cancelAnimationFrame(raf);var blob=new Blob(chunks,{type:rec.mimeType||mt||'audio/webm'}),dur=(performance.now()-t0)/1000;
      if(!blob.size){G.busy=false;note('ما انسمع صوت. تأكد من المايك وجرّب مرة ثانية.',true);renderRecord();return}
      decode(blob).then(function(buf){
        var tk={blob:blob,buf:buf,dur:dur,url:URL.createObjectURL(blob)};
        (G.takes[seg.id]=G.takes[seg.id]||[]).push(tk);G.pick[seg.id]=G.takes[seg.id].length-1;G.busy=false;renderRecord()
      }).catch(function(){G.busy=false;note('تعذر قراءة التسجيل على هذا الجهاز.',true);renderRecord()})};
    rec.start();ui.badge.hidden=false;
    var total=Math.max(0.1,seg.e-seg.s);
    (function loop(){
      if(G.analyser&&ui.meter){var d=new Uint8Array(G.analyser.fftSize);G.analyser.getByteTimeDomainData(d);var s=0;for(var i=0;i<d.length;i++){var x=(d[i]-128)/128;s+=x*x}ui.meter.style.width=Math.min(100,Math.sqrt(s/d.length)*320)+'%'}
      if(ui.bar)ui.bar.style.width=Math.min(100,((performance.now()-t0)/1000/total)*100)+'%';
      if(!stopped)raf=requestAnimationFrame(loop)})();
    if(G.scene.script){
      var rb=document.querySelector('.recbtn');if(rb){rb.disabled=false;rb.textContent='';rb.append(M.icon('stop'),'خلّصت')}
      G.scriptRec=true;
      var fin=function(){if(stopped)return;stopped=true;G.scriptRec=false;ui.badge.hidden=true;clearTimeout(lim);setTimeout(function(){if(rec.state!=='inactive')rec.stop()},250)};
      var lim=setTimeout(fin,45000);G.finish=fin;
      G.stopFn=function(){stopped=true;G.scriptRec=false;clearTimeout(lim);try{if(rec.state!=='inactive'){rec.onstop=null;rec.stop()}}catch(e){}};
      return}
    G.v.currentTime=seg.s;
    playRange(G.v,seg.s,seg.e,true,function(){stopped=true;ui.badge.hidden=true;setTimeout(function(){if(rec.state!=='inactive')rec.stop()},350)});
    var prevStop=G.stopFn;G.stopFn=function(){stopped=true;if(prevStop)prevStop();try{if(rec.state!=='inactive'){rec.onstop=null;rec.stop()}}catch(e){}};
  }}
function disableCtl(on){Array.prototype.forEach.call(document.querySelectorAll('.stg button.lockable'),function(b){b.disabled=on})}
function playOriginal(seg){if(G.busy||G.scene.script)return;G.busy=true;disableCtl(true);playRange(G.v,seg.s,seg.e,false,function(){G.busy=false;disableCtl(false)})}
function playSource(buf,offset){var c=ac();if(!c)return null;var s=c.createBufferSource();s.buffer=buf;s.connect(master()||c.destination);s.start(0,offset||0);return s}
function playTake(seg,tk){
  if(G.busy)return;G.busy=true;disableCtl(true);
  var src=playSource(tk.buf,0),finished=false;
  function fin(){if(finished)return;finished=true;try{src&&src.stop()}catch(e){}G.busy=false;disableCtl(false)}
  if(G.scene.script){setTimeout(fin,tk.buf.duration*1000+250);return}
  playRange(G.v,seg.s,seg.e,true,function(){setTimeout(fin,Math.max(0,(tk.buf.duration-(seg.e-seg.s))*1000)+200)})}

function renderRecord(){
  var seg=G.queue[G.qi],role=roleOf(seg.role),pl=playerOf(seg),prev=G.queue[G.qi-1];
  if(!G.v&&!G.scene.script)G.v=newVideo();
  var needHand=G.ready!==pl.id&&(!prev||playerOf(prev).id!==pl.id);
  var chips=h('div',{class:'segs'},G.queue.map(function(s,i){var p=playerOf(s),b=h('button',{type:'button',class:(i===G.qi?'cur ':'')+((G.takes[s.id]||[]).length?'ok':'')+' lockable',onclick:function(){if(G.busy)return;G.qi=i;G.ready=null;renderRecord()}},[p.name+' · '+roleOf(s.role).name]);return b}));
  if(needHand){
    shell([chips,h('div',{class:'panel',style:'text-align:center;justify-items:center;padding-block:44px'},[
      h('div',{class:'who2'},[h('span',{class:'av2',text:initials(pl.name)}),h('div',{},[h('b',{text:'الدور على '+pl.name}),h('small',{text:'سلّم الجهاز له، وخله يجهّز نفسه'})])]),
      h('p',{class:'muted',text:'بيقلّد: '+G.queue.filter(function(s){return playerOf(s).id===pl.id}).map(function(s){return roleOf(s.role).name}).filter(function(n,i,a){return a.indexOf(n)===i}).join('، ')}),
      h('div',{class:'waitrow','aria-label':'اللاعبين اللي ينتظرون'},G.players.filter(function(p){return p.id!==pl.id}).map(function(p){return h('span',{class:'wt'},[h('i',{text:initials(p.name)}),h('small',{text:'ينتظر...'}),h('em',{},[h('u'),h('u'),h('u')])])})),
      h('button',{class:'btn primary',type:'button',onclick:function(){G.ready=pl.id;ac();renderRecord()}},[M.icon('mic'),'أنا جاهز'])])]);
    return}
  var tks=G.takes[seg.id]||[],sel=G.pick[seg.id];
  var sc=G.scene,vs;
  if(sc.script){
    vs=h('div',{class:'vstage tele'},[h('div',{class:'cd',id:'cd',hidden:true}),h('span',{class:'badge2',id:'recb',hidden:true},[h('i'),'يسجّل...']),
      M.safeUrl(role.photo)?h('img',{class:'tl-ph',src:M.safeUrl(role.photo),alt:role.actor||role.name}):null,
      h('div',{class:'tl-role',text:role.name+(role.actor?' · '+role.actor:'')}),
      h('p',{class:'tl-line',dir:'auto',text:seg.line}),seg.tr?h('p',{class:'tl-tr',text:seg.tr}):null])}
  else vs=h('div',{class:'vstage'},[G.v,h('div',{class:'cd',id:'cd',hidden:true}),h('span',{class:'badge2',id:'recb',hidden:true},[h('i'),'يسجّل...']),
    h('div',{class:'sub',text:seg.line||''}),h('div',{class:'meter',id:'bar'},[h('i')])]);
  if(!sc.script){if(!seg.line)vs.querySelector('.sub').hidden=true;G.v.muted=true}
  var takesBox=h('div',{class:'takes'},tks.map(function(tk,i){
    return h('div',{class:'take'+(sel===i?' sel':'')},[h('b',{text:'المحاولة '+(i+1)}),h('span',{text:M.fmtTime(tk.dur)}),
      h('button',{class:'btn sm lockable',type:'button',onclick:function(){playTake(seg,tk)}},[M.icon('play'),'استمع']),
      h('button',{class:'btn sm lockable'+(sel===i?' primary':''),type:'button',onclick:function(){G.pick[seg.id]=i;renderRecord()}},[M.icon('check'),sel===i?'المختارة':'اختر'])])}));
  var last=G.qi===G.queue.length-1,hasTake=tks.length>0;
  shell([chips,
    h('div',{class:'panel'},[
      h('div',{class:'who2'},[h('span',{class:'av2',text:initials(pl.name)}),h('div',{},[h('b',{text:pl.name+' — '+role.name}),h('small',{text:(sc.script?'السطر ':'المقطع ')+(G.qi+1)+' من '+G.queue.length+(sc.script?'':' · '+M.fmtTime(seg.e-seg.s))})])]),
      vs,
      (sc.script&&M.safeUrl(sc.video))?h('details',{class:'scr'},[h('summary',{text:'شاهد المقطع الأصلي (بدون تسجيل)'}),h('video',{src:M.safeUrl(sc.video),controls:true,playsinline:true,preload:'none',style:'width:100%;border-radius:12px;margin-top:10px'})]):null,
      sc.script?null:h('div',{class:seg.line?'linebox':'linebox empty2',text:seg.line||'ما فيه نص مكتوب. قلّد اللي تسمعه بنفس الأداء.'}),
      h('div',{class:'ctl'},[
        sc.script?null:h('button',{class:'btn lockable',type:'button',onclick:function(){playOriginal(seg)}},[M.icon('volume'),'شاهد الأصل']),
        h('button',{class:'btn recbtn lockable',type:'button',onclick:record},[M.icon('mic'),hasTake?'أعد التسجيل':'سجّل صوتك'])]),
      h('div',{class:'lvlmeter',id:'lvl','aria-hidden':'true'},[h('i')]),
      h('p',{class:'muted2',text:sc.script?'اضغط «سجّل صوتك»، انتظر العد، اقرأ السطر بأداء الشخصية، وبعدها اضغط «خلّصت». تقدر تعيد كم مرة تبي. الشريط الأخضر يوريك إن صوتك واصل.':'تنبيه: الفيديو يشتغل بدون صوت أثناء التسجيل. تكلّم مع الحركة. تقدر تعيد المحاولة كم مرة تبي.'}),
      tks.length?takesBox:null]),
    h('div',{class:'ctl'},[
      G.qi>0?h('button',{class:'btn ghost lockable',type:'button',onclick:function(){G.qi--;G.ready=null;renderRecord()}},[M.icon('arrow'),'السابق']):null,
      h('button',{class:'btn primary lockable',type:'button',disabled:!hasTake,onclick:function(){if(last){releaseMic();go('watch')}else{G.qi++;renderRecord()}}},[last?'شاهد النتيجة':'التالي',M.icon('skip')]),
      h('button',{class:'btn ghost lockable',type:'button',onclick:function(){if(last){releaseMic();go('watch')}else{G.qi++;renderRecord()}}},[sc.script?'تخطي السطر':'تخطي (يبقى الصوت الأصلي)'])])])}


function watchScript(){
  var roleEl=h('div',{class:'tl-role',text:'المشهد جاهز'}),lineEl=h('p',{class:'tl-line',text:'الكل ينتظر بداية المشهد...'}),trEl=h('p',{class:'tl-tr',hidden:true}),bar=h('div',{class:'meter'},[h('i')]);
  var vs=h('div',{class:'vstage tele'},[roleEl,lineEl,trEl,bar]);
  var strip=h('div',{class:'cstrip','aria-label':'الممثلين'},G.players.map(function(p){
    var rs=G.scene.roles.filter(function(r){return G.assign[r.id]===p.id}).map(function(r){return r.name}).join('، ');
    return h('span',{class:'cp wait','data-p':p.id},[h('i',{text:initials(p.name)}),h('b',{text:p.name}),h('small',{text:rs}),h('em',{},[h('u'),h('u'),h('u')])])}));
  var idx=0,running=false,cur=null;
  function light(pid){Array.prototype.forEach.call(strip.children,function(c){var on=c.getAttribute('data-p')===pid;c.classList.toggle('talk',on);c.classList.toggle('wait',!on)})}
  function paint(t,ic){btn.textContent='';btn.append(M.icon(ic),t)}
  function show(seg){
    cur=seg;var pl=playerOf(seg),r=roleOf(seg.role);light(pl.id);
    roleEl.textContent=pl.name+' · '+r.name;lineEl.textContent=seg.line;lineEl.setAttribute('dir','auto');
    trEl.hidden=!seg.tr;trEl.textContent=seg.tr||'';
    bar.firstChild.style.width=Math.round((idx+1)/G.segs.length*100)+'%'}
  function end(){running=false;cur=null;light('');roleEl.textContent='انتهى المشهد';lineEl.textContent='شكراً لكل الممثلين 👏';trEl.hidden=true;idx=0;paint('شاهد مرة ثانية','refresh')}
  function run(i){
    ac();var my=++G.tok;running=true;paint('إيقاف مؤقت','pause');
    (function next(k){
      if(my!==G.tok)return;
      if(k>=G.segs.length){end();return}
      idx=k;var seg=G.segs[k];show(seg);
      var tks=G.takes[seg.id],tk=tks&&tks[G.pick[seg.id]],wait;
      if(tk&&tk.buf){G.src=playSource(tk.buf,0);wait=tk.buf.duration*1000+500}
      else wait=Math.max(2400,seg.line.split(/\s+/).length*400);
      setTimeout(function(){if(my===G.tok)next(k+1)},wait)})(i)}
  var btn=h('button',{class:'btn primary',type:'button'},[M.icon('play'),'ابدأ المشهد']);
  btn.addEventListener('click',function(){
    if(running){G.tok++;running=false;if(G.src){try{G.src.stop()}catch(e){}G.src=null}paint('كمّل','play');return}
    if(!cur&&idx===0){roleEl.textContent='الكل ينتظر...';lineEl.textContent='المشهد يبدأ بعد لحظات';var n=3,my=++G.tok;btn.disabled=true;
      (function c(){if(my!==G.tok)return;if(n===0){btn.disabled=false;run(0);return}trEl.hidden=false;trEl.textContent=String(n);n--;setTimeout(c,700)})();return}
    run(idx)});
  G.stopFn=function(){running=false};
  var rx=h('div',{class:'rx','aria-label':'تفاعلات'},EMOJI.map(function(e){return h('button',{type:'button','aria-label':e,text:e,onclick:function(){
    var f=h('span',{class:'fly',text:e,style:'left:'+(10+Math.random()*80)+'%;bottom:16%'});vs.append(f);setTimeout(function(){f.remove()},1500);
    if(cur){var pl=playerOf(cur);G.rx[pl.id]=(G.rx[pl.id]||0)+1}}})}));
  var cnt=Object.keys(G.takes).filter(function(k){return G.takes[k].length}).length;
  shell([h('div',{class:'panel'},[h('h2',{text:M.T(D.settings,'stage_watch_h')}),
    h('p',{class:'muted',text:cnt?'كل الممثلين ينتظرون، وبعدين يبدأ المشهد سطر سطر بأصواتكم. تفاعلوا بالإيموجي والتفاعل يروح للي يتكلم.':'ما سجّلتوا أي سطر. تقدرون ترجعون للتسجيل.'}),
    strip,vs,rx,h('div',{class:'ctl'},[btn,h('button',{class:'btn',type:'button',onclick:function(){go('vote')}},['التصويت',M.icon('skip')]),h('button',{class:'btn ghost',type:'button',onclick:function(){G.qi=0;G.ready=null;go('record')}},[M.icon('mic'),'أعد التسجيل'])])])])}

/* ---------- 4) المشاهدة ---------- */
function watch(){
  if(G.scene.script)return watchScript();
  if(!G.v)G.v=newVideo();
  var v=G.v,subEl=h('div',{class:'sub',hidden:true}),who=h('div',{class:'who',hidden:true}),bar=h('div',{class:'meter'},[h('i')]);
  var vs=h('div',{class:'vstage'},[v,subEl,who,bar]);
  var active=null,iv=null,ended=false;
  function setActive(seg){
    if(G.src){try{G.src.stop()}catch(e){}G.src=null}
    active=seg;G.active=seg;v.muted=MUTED;
    if(!seg){subEl.hidden=true;who.hidden=true;return}
    var pl=playerOf(seg),role=roleOf(seg.role);
    subEl.hidden=!seg.line;subEl.textContent=seg.line;who.hidden=false;who.textContent='';who.append(h('i',{text:initials(pl.name)}),pl.name+' · '+role.name);
    var tks=G.takes[seg.id],tk=tks&&tks[G.pick[seg.id]];
    if(tk&&tk.buf){v.muted=true;G.src=playSource(tk.buf,Math.max(0,v.currentTime-seg.s))}}
  function tick(){
    var t=v.currentTime,seg=null;
    for(var i=0;i<G.segs.length;i++){if(t>=G.segs[i].s&&t<G.segs[i].e){seg=G.segs[i];break}}
    if(seg!==active)setActive(seg);
    var d=v.duration||1;bar.firstChild.style.width=Math.min(100,t/d*100)+'%';
    if(v.ended&&!ended){ended=true;setActive(null);btnPlay.textContent='';btnPlay.append(M.icon('refresh'),'شاهد مرة ثانية')}}
  var btnPlay=h('button',{class:'btn primary',type:'button'},[M.icon('play'),'شغّل المشهد']);
  btnPlay.addEventListener('click',function(){
    ac();
    if(!v.paused&&!v.ended){v.pause();if(G.src){try{G.src.stop()}catch(e){}G.src=null}active=null;clearInterval(iv);btnPlay.textContent='';btnPlay.append(M.icon('play'),'كمّل');return}
    if(v.ended||ended){v.currentTime=0;ended=false}
    active=null;v.muted=MUTED;var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});
    clearInterval(iv);iv=setInterval(tick,40);btnPlay.textContent='';btnPlay.append(M.icon('pause'),'إيقاف مؤقت')});
  G.stopFn=function(){clearInterval(iv)};
  var rx=h('div',{class:'rx','aria-label':'تفاعلات'},EMOJI.map(function(e){return h('button',{type:'button','aria-label':e,text:e,onclick:function(ev){
    var f=h('span',{class:'fly',text:e,style:'left:'+(10+Math.random()*80)+'%;bottom:16%'});vs.append(f);setTimeout(function(){f.remove()},1500);
    if(active){var pl=playerOf(active);G.rx[pl.id]=(G.rx[pl.id]||0)+1}}})}));
  var cnt=Object.keys(G.takes).filter(function(k){return G.takes[k].length}).length;
  shell([h('div',{class:'panel'},[
      h('h2',{text:M.T(D.settings,'stage_watch_h')}),
      h('p',{class:'muted',text:cnt?'يشتغل المشهد، وكل مقطع مسجّل ينسمع بصوت اللاعب بدل صوت الممثل. تفاعلوا بالإيموجي، والتفاعل يروح للي يتكلم.':'ما سجّلتوا أي مقطع، فبيشتغل المشهد بصوته الأصلي.'}),
      vs,rx,h('div',{class:'ctl'},[btnPlay,h('button',{class:'btn',type:'button',onclick:function(){go('vote')}},['التصويت',M.icon('skip')]),h('button',{class:'btn ghost',type:'button',onclick:function(){G.qi=0;G.ready=null;go('record')}},[M.icon('mic'),'أعد التسجيل'])])])])}

/* ---------- 5) التصويت ---------- */
function vote(){
  var rows=G.players.map(function(p){
    var roles=G.scene.roles.filter(function(r){return G.assign[r.id]===p.id}).map(function(r){return r.name}).join('، ');
    var st=h('div',{class:'stars',role:'radiogroup','aria-label':'تقييم '+p.name}),cur=G.stars[p.id]||0;
    for(var i=1;i<=5;i++)(function(i){var b=h('button',{type:'button',class:i<=cur?'on':'','aria-label':i+' من 5'},[M.icon('star')]);
      b.addEventListener('click',function(){G.stars[p.id]=i;Array.prototype.forEach.call(st.children,function(x,k){x.classList.toggle('on',k<i)})});st.append(b)})(i);
    return h('div',{class:'vote'},[h('div',{class:'nm'},[h('b',{text:p.name}),h('small',{text:roles})]),st])});
  shell([h('div',{class:'panel'},[h('h2',{text:M.T(D.settings,'stage_vote_h')}),h('p',{class:'muted',text:'قيّموا كل لاعب من 5 نجوم حسب أدائه وتقليده للشخصية.'}),h('div',{class:'rows'},rows),
    h('div',{class:'ctl'},[h('button',{class:'btn primary',type:'button',onclick:function(){go('result')}},[M.icon('star'),'شف النتائج']),h('button',{class:'btn ghost',type:'button',onclick:function(){go('watch')}},[M.icon('arrow'),'رجوع للمشاهدة'])])])])}


/* سماع أصوات المقلّدين بعد النهاية */
function voicesPanel(){
  var now=h('div',{class:'vnow',hidden:true}),btns=[];
  function takeOf(seg){var t=G.takes[seg.id];return t&&t[G.pick[seg.id]]}
  function stopAll(){G.tok++;if(G.src){try{G.src.stop()}catch(e){}G.src=null}now.hidden=true;btns.forEach(function(b){b.classList.remove('primary')})}
  function seq(list,btn){
    if(btn.classList.contains('primary')){stopAll();return}
    stopAll();var my=++G.tok;btn.classList.add('primary');ac();
    (function nx(i){
      if(my!==G.tok)return;
      while(i<list.length&&!takeOf(list[i]))i++;
      if(i>=list.length){stopAll();return}
      var sg=list[i],tk=takeOf(sg),pl=playerOf(sg);
      now.hidden=false;now.textContent=pl.name+' · '+roleOf(sg.role).name+(sg.line?': '+sg.line:'');
      G.src=playSource(tk.buf,0);setTimeout(function(){nx(i+1)},tk.buf.duration*1000+350)})(0)}
  var rows=G.players.map(function(p){
    var mine=G.segs.filter(function(sg){return G.assign[sg.role]===p.id&&takeOf(sg)});
    var b=h('button',{class:'btn sm',type:'button',disabled:!mine.length},[M.icon('play'),mine.length?'استمع ('+mine.length+')':'بدون تسجيل']);
    btns.push(b);b.addEventListener('click',function(){seq(mine,b)});
    return h('div',{class:'vrow'},[h('span',{class:'av2s',text:initials(p.name)}),h('b',{text:p.name}),b])});
  var all=G.segs.filter(takeOf),ba=h('button',{class:'btn',type:'button',disabled:!all.length},[M.icon('play'),'شغّل الكل بالترتيب']);
  btns.push(ba);ba.addEventListener('click',function(){seq(all,ba)});
  return h('div',{class:'panel'},[h('h2',{text:M.T(D.settings,'stage_voices_h')}),h('p',{class:'muted',text:'اسمعوا أصوات اللي قلّدوا بالترتيب، كل واحد وتمثيله.'}),h('div',{class:'vrows'},rows),h('div',{class:'ctl'},[ba]),now])}

/* ---------- 6) النتائج ---------- */
function result(){
  var list=G.players.map(function(p){
    var secs=G.scene.roles.filter(function(r){return G.assign[r.id]===p.id}).reduce(function(a,r){return a+secsOf(r.id)},0),
      st=G.stars[p.id]||0,rx=G.rx[p.id]||0;
    return{p:p,secs:secs,st:st,rx:rx,score:st*10+rx}}).sort(function(a,b){return b.score-a.score||b.secs-a.secs});
  var win=list[0];
  shell([voicesPanel(),h('div',{class:'panel'},[h('h2',{text:M.T(D.settings,'stage_result_h')}),
    win&&win.score>0?h('div',{class:'note',text:'نجم المشهد: '+win.p.name+' 🏆'}):null,
    h('div',{class:'podium'},list.map(function(r,i){return h('div',{class:'pod'},[h('span',{class:'rk',text:String(i+1)}),
      h('div',{class:'nm'},[h('b',{text:r.p.name}),h('small',{text:r.st+' نجوم · '+r.rx+' تفاعل · '+U(r.secs)+' تمثيل'})]),h('div',{class:'sc'},[String(r.score),h('small',{text:'نقطة'})])])})),
    h('p',{class:'muted2',text:'النقاط = (النجوم × 10) + التفاعلات.'}),
    h('div',{class:'ctl'},[
      h('button',{class:'btn primary',type:'button',onclick:function(){go('watch')}},[M.icon('play'),'شاهد المشهد مرة ثانية']),
      h('button',{class:'btn',type:'button',onclick:function(){var sc=G.scene;releaseMic();start(sc)}},[M.icon('refresh'),'نفس المشهد من جديد']),
      h('button',{class:'btn ghost',type:'button',onclick:function(){releaseMic();G=null;screen='pick';render()}},['مشهد ثاني'])])])])}

function render(){
  if(!D)return;
  M.applyBrand(D.settings||{});
  if(screen==='pick'||!G){screen='pick';pick();return}
  if(screen==='cast')cast();else if(screen==='record')renderRecord();else if(screen==='watch')watch();else if(screen==='vote')vote();else if(screen==='result')result();else pick();
}
function ready(x){D=x;D.scenes=M.allScenes(D.scenes).filter(function(sc){return !sc.hide}).map(function(sc){return Object.assign({},sc,{script:M.isScript(sc)})});render()}
M.loadAll().then(ready).catch(function(){ready(M.demo())});
})();
