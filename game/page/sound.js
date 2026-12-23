// Sounds of the game. They come only from the player's own fo_sound.zip and stay in this browser.
(function () {
'use strict';
// what happens in the game -> file names, one of them at random
const FILES={shot:['waa1xxx1','waa1xxx2'],load:['wra1xxx1'],empty:['woa1xxx1'],hurtman:['hmxxxxao','hmxxxxap'],dieman:['hmxxxxba','hmxxxxbb'],
 punch:['hmxxxxaq'],sting20:['mascp2aq'],hurt20:['mascp2ao'],die20:['mascp2ba'],sting21:['mascrpaq'],hurt21:['mascrpao'],die21:['mascrpba'],
 open:['iocntnra'],close:['iccntnra'],take:['ipickup1'],beer:['beer'],button:['ib1p1xx1'],wind:['gntlwind','gntlwin1','gustwind','gustwin1']};
const NAMES=new Set(Object.values(FILES).flat());
// Interplay ACM: a packed sound of the nineties. Returns {rate, data}
function decode(buf){const src=new Uint8Array(buf);let pos=0,acc=0,have=0;
 const prep=n=>{while(n>have){acc|=(pos<src.length?src[pos++]:0)<<have;have+=8}},skip=n=>{have-=n;acc>>>=n},get=n=>{prep(n);const r=acc&((1<<n)-1);skip(n);return r};
 if(get(16)!==0x2897||get(8)!==3||get(8)!==1)throw Error('not ACM');
 const total=get(16)+get(16)*65536;get(16);const rate=get(16),lev=get(4),rows=get(12),cols=1<<lev,step=Math.max(0x800/cols-2|0,1);if(!rows||!rate||total<1||total>2e7)throw Error('bad ACM');
 const B=new Int32Array(cols*rows),amp=new Int16Array(65536),A=i=>amp[32768+i],d1=new Int16Array(cols),d2=new Int32Array(Math.max(1,cols-2)),out=new Float32Array(total);let done=0;
 const fill=(c,t)=>{let i=0;const put=v=>{if(i<rows)B[i++*cols+c]=v},pair=()=>{put(0);put(0)};
  if(t===0){while(i<rows)put(0);return}
  if(t>=3&&t<=16){const b=1<<t-1;while(i<rows)put(A(get(t)-b));return}
  const zero2=t===17||t===20||t===23||t===26,digits=(n,base,bits)=>{while(i<rows){let k=get(bits);if(k>=Math.pow(base,n))throw Error('bad code');const m=base>>1;for(let j=0;j<n;j++){put(A(k%base-m));k=k/base|0}}};
  if(t===19)return digits(3,3,5);if(t===22)return digits(3,5,7);if(t===29)return digits(2,11,7);
  if(![17,18,20,21,23,24,26,27].includes(t))throw Error('bad column');
  while(i<rows){prep(5);if(!(acc&1)){skip(1);if(zero2)pair();else put(0);continue}
   if(zero2){if(!(acc&2)){skip(2);put(0);continue}skip(2)}else skip(1);
   if(t<19)put(A(get(1)?1:-1));
   else if(t<22){const k=get(2);put(A([-2,-1,1,2][(k&1)|(k&2)]))}
   else if(t<25){if(!get(1))put(A(get(1)?1:-1));else{const k=get(2);put(A([-3,-2,2,3][k]))}}
   else{const k=get(3);put(A(k<4?k-4:k-3))}}};
 const juggle=(D,d0,s0,w,n)=>{for(let i=0;i<w;i++){const d=d0+i*2;let p=s0+i,a=D[d],b=D[d+1];for(let j=0;j<n;j+=2){const x=B[p],y=B[p+w];B[p]=a+2*b+x;B[p+w]=2*x-b-y;a=x;b=y;p+=2*w}D[d]=a;D[d+1]=b}};
 while(done<total){const pw=get(4),st=get(16);for(let i=0,v=0;i<1<<pw;i++,v+=st)amp[32768+i]=v;for(let i=0,v=-st;i<1<<pw;i++,v-=st)amp[32767-i]=v;
  for(let c=0;c<cols;c++)fill(c,get(5));
  if(lev)for(let left=rows,s=0;left>0;left-=step,s+=step*cols){let w=cols>>1,n=Math.min(step,left)*2;juggle(d1,0,s,w,n);for(let i=0;i<n;i++)B[s+i*w]++;let d=0;w>>=1;n*=2;while(w){juggle(d2,d,s,w,n);d+=w*2;w>>=1;n*=2}}
  for(let i=0;i<B.length&&done<total;i++)out[done++]=(B[i]>>lev<<16>>16)/32768}
 return{rate,data:out}}
let ctx=null,vol=.7,get=null,main=null,windy=0;const ready={};
try{const v=parseFloat(localStorage.getItem('dw.vol'));if(v>=0&&v<=1)vol=v}catch(e){}
function audio(){if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C;main=ctx.createGain();main.gain.value=vol;main.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume();return ctx}
function buffer(name,raw){if(ready[name]!==undefined)return ready[name];try{const a=decode(raw),b=ctx.createBuffer(1,a.data.length,a.rate);b.getChannelData(0).set(a.data);return ready[name]=b}catch(e){console.log('sound '+name+': '+e.message);return ready[name]=null}}
function start(b,loud,pan,wait){const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;g.gain.value=loud;s.connect(g);let last=g;if(pan&&ctx.createStereoPanner){last=ctx.createStereoPanner();last.pan.value=pan;g.connect(last)}last.connect(main);s.start(ctx.currentTime+(wait||0)/1000);return s}
function play(what,loud,pan,wait){if(!get||!vol||!ctx||ctx.state!=='running')return;const L=(FILES[what]||[]).filter(n=>ready[n]!==null&&get(n));if(!L.length)return;const n=L[Math.random()*L.length|0],b=buffer(n,get(n));if(b)start(b,loud,pan,wait)}
window.DWSnd={FILES,NAMES,decode,play,
 // one file by hand, for the library page
 one(raw,name){if(!audio())return null;const b=buffer(name,raw);return b&&start(b,1,0,0)},
 from(f){get=f;if(!f)return;const go=()=>audio();for(const n of['pointerdown','keydown','touchend'])addEventListener(n,go,{passive:true,capture:true});
  clearInterval(windy);windy=setInterval(()=>{if(!document.hidden&&Math.random()<.35)play('wind',.3,Math.random()-.5)},12000)},
 get on(){return!!get&&vol>0},get has(){return!!get},get vol(){return vol},
 set vol(v){vol=Math.max(0,Math.min(1,Math.round(v*10)/10));if(main)main.gain.value=vol;try{localStorage.setItem('dw.vol',vol)}catch(e){}}};
})();
