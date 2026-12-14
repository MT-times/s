/* رسومات أسئلة اللعبة (SVG مرسومة يدوياً، بدون أي صور خارجية) */
(function(){
var BONE='#ffb067',SAND='#e0873a',SAND2='#b8651c',GOLD='#ff9a3d',GOLD2='#c8660f',GREEN='#ff7a00',BLUE='#b8540a',ORG='#ff6b1a',CY='#ffb067',DK='#0b0705',D2='#22150b',D3='#3a2412';
function svg(label,inner){return '<svg viewBox="0 0 320 200" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>'}
function crescent(cx,cy,r,col){return '<g><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+col+'"/><circle cx="'+(cx+r*.45)+'" cy="'+(cy-r*.18)+'" r="'+(r*.86)+'" fill="#1d120a"/></g>'}
function stars(arr){return arr.map(function(s){return '<circle cx="'+s[0]+'" cy="'+s[1]+'" r="'+(s[2]||1.6)+'" fill="'+BONE+'" opacity=".8"/>'}).join('')}
var A={};

A.kaaba=function(){return svg('الكعبة المشرفة',
 '<ellipse cx="160" cy="182" rx="146" ry="13" fill="#2c1b0e"/><ellipse cx="160" cy="182" rx="112" ry="9" fill="none" stroke="#5a3a1f" stroke-width="2"/>'+
 '<polygon points="70,64 190,64 250,80 130,80" fill="#2b1d12" stroke="#5a4330" stroke-width="2"/>'+
 '<polygon points="70,64 190,64 190,172 70,172" fill="#14161b" stroke="#5a4330" stroke-width="2"/>'+
 '<polygon points="190,64 250,80 250,178 190,172" fill="#0c0d11" stroke="#5a4330" stroke-width="2"/>'+
 '<polygon points="70,86 190,86 190,102 70,102" fill="'+GOLD+'"/><polygon points="190,86 250,100 250,116 190,102" fill="'+GOLD2+'"/>'+
 '<g fill="'+GOLD2+'" opacity=".7">'+[78,94,110,126,142,158,174].map(function(x){return '<rect x="'+x+'" y="91" width="8" height="6"/>'}).join('')+'</g>'+
 '<rect x="122" y="120" width="38" height="52" fill="'+GOLD+'"/><rect x="127" y="125" width="28" height="47" fill="#7a3a00"/><rect x="140" y="125" width="2" height="47" fill="'+GOLD+'"/>'+
 '<circle cx="136" cy="150" r="2" fill="'+GOLD+'"/><circle cx="146" cy="150" r="2" fill="'+GOLD+'"/>')};

A.greendome=function(){return svg('قبة خضراء بين مئذنتين',
 stars([[30,30],[70,18,1.2],[250,26],[290,52,1.2],[210,14,1.2]])+
 '<rect x="0" y="170" width="320" height="30" fill="#26170b"/>'+
 '<rect x="64" y="132" width="192" height="40" fill="'+SAND+'"/><g fill="'+SAND2+'">'+[78,104,196,222].map(function(x){return '<path d="M'+x+' 172v-22a9 9 0 0 1 18 0v22z"/>'}).join('')+'</g>'+
 '<rect x="128" y="124" width="64" height="14" fill="'+SAND2+'"/>'+
 '<path d="M124 124a36 36 0 0 1 72 0z" fill="'+GREEN+'"/><path d="M142 124a18 36 0 0 1 36 0" fill="none" stroke="#c25f00" stroke-width="2"/>'+
 '<line x1="160" y1="88" x2="160" y2="72" stroke="'+GOLD+'" stroke-width="3"/>'+crescent(160,66,7,GOLD)+
 [[40,'l'],[258,'r']].map(function(m){var x=m[0];return '<rect x="'+x+'" y="52" width="22" height="120" fill="'+SAND+'"/><rect x="'+(x-4)+'" y="84" width="30" height="7" fill="'+SAND2+'"/><rect x="'+(x-4)+'" y="116" width="30" height="7" fill="'+SAND2+'"/><path d="M'+x+' 52l11-26 11 26z" fill="'+GREEN+'"/><circle cx="'+(x+11)+'" cy="22" r="3" fill="'+GOLD+'"/>'}).join(''))};

A.rockdome=function(){return svg('قبة ذهبية فوق مبنى مثمّن',
 stars([[40,28],[96,16,1.2],[270,34],[300,70,1.2]])+
 '<rect x="0" y="176" width="320" height="24" fill="#26170b"/><rect x="60" y="164" width="200" height="12" fill="#3a2412"/>'+
 '<rect x="84" y="112" width="152" height="54" fill="'+BLUE+'"/><rect x="84" y="112" width="152" height="8" fill="#d46a0f"/>'+
 '<g fill="'+BONE+'" opacity=".92">'+[0,1,2,3,4,5,6,7].map(function(i){var x=94+i*18;return '<path d="M'+x+' 160v-24a6 6 0 0 1 12 0v24z"/>'}).join('')+'</g>'+
 '<rect x="120" y="98" width="80" height="16" fill="#8a3f06"/>'+
 '<path d="M110 100a50 50 0 0 1 100 0z" fill="'+GOLD+'"/><path d="M132 100a28 50 0 0 1 28-50" fill="none" stroke="#ffc27a" stroke-width="3" opacity=".8"/>'+
 '<line x1="160" y1="50" x2="160" y2="38" stroke="'+GOLD+'" stroke-width="3"/>'+crescent(160,32,6,GOLD))};

A.crescent=function(){return svg('هلال فوق أفق المدينة',
 stars([[40,30],[88,60,1.2],[130,24],[200,70,1.2],[286,28],[62,100,1.2],[250,96]])+
 crescent(236,62,32,'#ffb067')+
 '<rect x="0" y="150" width="320" height="50" fill="#26170b"/><rect x="0" y="146" width="320" height="4" fill="'+ORG+'"/>'+
 '<g fill="#33200f"><path d="M96 150v-30a26 26 0 0 1 52 0v30z"/><rect x="152" y="96" width="10" height="54"/><path d="M152 96l5-16 5 16z"/><rect x="60" y="112" width="8" height="38"/><path d="M60 112l4-12 4 12z"/><rect x="200" y="124" width="60" height="26"/></g>')};

A.tasbih=function(){
  var s='',n=33,cx=160,cy=84,r=58;
  for(var i=0;i<n;i++){var a=Math.PI/2+i/n*2*Math.PI;if(i===0)continue;var x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);var big=(i===11||i===22);
    s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(big?8.5:6.5)+'" fill="'+(big?ORG:BONE)+'" stroke="'+DK+'" stroke-width="1.5"/>'}
  var tx=cx,ty=cy+r;
  return svg('مسبحة',
   '<g>'+s+'</g>'+
   '<circle cx="'+tx+'" cy="'+ty+'" r="9" fill="'+GOLD+'" stroke="'+DK+'" stroke-width="1.5"/><circle cx="'+tx+'" cy="'+(ty+17)+'" r="6.5" fill="'+BONE+'" stroke="'+DK+'" stroke-width="1.5"/>'+
   '<path d="M'+(tx-8)+' '+(ty+24)+'h16l5 36h-26z" fill="'+ORG+'"/><g stroke="#ffc27a" stroke-width="1.5">'+[-6,-2,2,6].map(function(d){return '<line x1="'+(tx+d)+'" y1="'+(ty+30)+'" x2="'+(tx+d*1.5)+'" y2="'+(ty+58)+'"/>'}).join('')+'</g>')};

A.compass=function(){
  var t='';for(var i=0;i<36;i++){var a=i*10*Math.PI/180,l=i%9===0?12:6,x1=160+72*Math.sin(a),y1=100-72*Math.cos(a),x2=160+(72-l)*Math.sin(a),y2=100-(72-l)*Math.cos(a);
    t+='<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="'+BONE+'" stroke-width="'+(i%9===0?3:1.5)+'"/>'}
  return svg('بوصلة اتجاه',
   '<circle cx="160" cy="100" r="86" fill="#2c1b0e" stroke="'+BONE+'" stroke-width="4"/><circle cx="160" cy="100" r="78" fill="'+DK+'"/>'+t+
   '<g transform="rotate(38 160 100)"><polygon points="160,34 171,100 149,100" fill="'+ORG+'"/><polygon points="160,166 171,100 149,100" fill="'+CY+'"/><circle cx="160" cy="100" r="7" fill="'+BONE+'" stroke="'+DK+'" stroke-width="2"/>'+
   '<g transform="translate(160 31)"><rect x="-11" y="-11" width="22" height="22" fill="#14161b" stroke="'+GOLD+'" stroke-width="2"/><rect x="-11" y="-3" width="22" height="5" fill="'+GOLD+'"/></g></g>')};

A.dates=function(){
  var d=function(x,y,rot){return '<g transform="rotate('+rot+' '+x+' '+y+')"><ellipse cx="'+x+'" cy="'+y+'" rx="17" ry="10.5" fill="#6b2f17"/><ellipse cx="'+(x-4)+'" cy="'+(y-3)+'" rx="8" ry="2.6" fill="#a45a33" opacity=".8"/><path d="M'+(x+14)+' '+(y-4)+'q6-4 9-1" stroke="#4a2010" stroke-width="2" fill="none"/></g>'};
  return svg('تمر في إناء',
   d(132,104,-20)+d(184,100,24)+d(158,86,6)+d(114,128,12)+d(206,126,-14)+d(160,116,-8)+
   '<path d="M84 124q76 80 152 0z" fill="'+BONE+'"/><path d="M84 124h152" stroke="#d08a4c" stroke-width="4"/><path d="M130 164q30 12 60 0" stroke="#e0873a" stroke-width="3" fill="none"/>'+
   '<rect x="132" y="176" width="56" height="8" fill="#e0873a"/>')};

A.mihrab=function(){return svg('تجويف في جدار المسجد',
 '<rect x="40" y="10" width="240" height="190" fill="'+D2+'"/><g stroke="#3a2412" stroke-width="2">'+[40,70,100,130,160,190,220,250].map(function(x){return '<line x1="'+x+'" y1="10" x2="'+x+'" y2="170"/>'}).join('')+'</g>'+
 '<path d="M104 182V92a56 56 0 0 1 112 0v90z" fill="'+DK+'" stroke="'+GOLD+'" stroke-width="6"/><path d="M118 182V94a42 42 0 0 1 84 0v88z" fill="#150d07" stroke="'+BONE+'" stroke-width="2" opacity=".9"/>'+
 '<path d="M146 60l14-12 14 12" fill="none" stroke="'+GOLD+'" stroke-width="3"/>'+
 '<line x1="160" y1="10" x2="160" y2="82" stroke="'+GOLD+'" stroke-width="2"/><path d="M148 82h24l-4 20h-16z" fill="'+ORG+'"/><ellipse cx="160" cy="106" rx="10" ry="3" fill="#ffc27a" opacity=".7"/>'+
 '<rect x="0" y="172" width="320" height="28" fill="#2c1b0e"/><g stroke="#5a3a1f" stroke-width="2"><line x1="0" y1="184" x2="320" y2="184"/><line x1="0" y1="194" x2="320" y2="194"/></g>')};

A.minaret=function(){return svg('برج عالٍ بجانب مسجد',
 stars([[36,26],[90,52,1.2],[260,30],[292,70,1.2],[230,14,1.2]])+
 '<rect x="0" y="172" width="320" height="28" fill="#26170b"/>'+
 '<rect x="40" y="132" width="76" height="40" fill="'+SAND+'"/><path d="M52 132a26 26 0 0 1 52 0z" fill="'+GREEN+'"/>'+
 '<rect x="204" y="144" width="70" height="28" fill="'+SAND2+'"/>'+
 '<rect x="146" y="70" width="28" height="104" fill="'+SAND+'"/><rect x="136" y="64" width="48" height="9" fill="'+SAND2+'"/><rect x="152" y="30" width="16" height="36" fill="'+SAND+'"/>'+
 '<rect x="146" y="112" width="28" height="6" fill="'+SAND2+'"/>'+
 '<g fill="'+DK+'"><path d="M156 108v-12a4 4 0 0 1 8 0v12z"/><path d="M156 150v-12a4 4 0 0 1 8 0v12z"/><path d="M157 56v-8a3 3 0 0 1 6 0v8z"/></g>'+
 '<path d="M152 30l8-20 8 20z" fill="'+GREEN+'"/><line x1="160" y1="10" x2="160" y2="3" stroke="'+GOLD+'" stroke-width="2"/>')};

A.book=function(){return svg('كتاب مفتوح على حامل',
 '<g stroke="#7a3a00" stroke-width="7" stroke-linecap="round"><line x1="110" y1="150" x2="210" y2="188"/><line x1="210" y1="150" x2="110" y2="188"/></g>'+
 '<path d="M160 52Q108 34 56 50V140Q108 124 160 142Z" fill="'+BONE+'" stroke="'+GOLD+'" stroke-width="3"/>'+
 '<path d="M160 52Q212 34 264 50V140Q212 124 160 142Z" fill="#ffa458" stroke="'+GOLD+'" stroke-width="3"/>'+
 '<line x1="160" y1="52" x2="160" y2="142" stroke="'+GOLD2+'" stroke-width="3"/>'+
 '<g stroke="#a8602a" stroke-width="2.4" stroke-linecap="round">'+[0,1,2,3,4,5].map(function(i){var y=66+i*13;return '<line x1="'+(72+i%2*6)+'" y1="'+y+'" x2="144" y2="'+(y+3)+'"/><line x1="176" y1="'+(y+3)+'" x2="'+(248-i%2*6)+'" y2="'+y+'"/>'}).join('')+'</g>'+
 '<g fill="'+ORG+'"><circle cx="70" cy="62" r="3.5"/><circle cx="250" cy="62" r="3.5"/></g>')};

window.MT_ART=A;
window.MT_ART_HTML=function(key){return A[key]?A[key]():''};
})();
