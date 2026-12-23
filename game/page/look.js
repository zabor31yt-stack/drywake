// Art switch. Pictures come only from files the player picks on this computer: they stay in this browser and are never sent anywhere.
(function () {
'use strict';
const PAL=Uint8Array.from(atob("AAAAAOzs7P/c3Nz/zMzM/7y8vP+wsLD/oKCg/5CQkP+AgID/dHR0/2RkZP9UVFT/SEhI/zg4OP8oKCj/ICAg//zs7P/s2Nj/3MTE/9CwsP/AoKD/sJCQ/6SAgP+UcHD/hGBg/3hUVP9oRET/WDg4/0wsLP88JCT/LBgY/yAQEP/s7Pz/2Njs/8TE3P+wsND/oKDA/5CQsP+AgKT/cHCU/2BghP9UVHj/RERo/zg4WP8sLEz/JCQ8/xgYLP8QECD//LDw/8RgqP9oJGD/TBRI/zgMNP8oECT/JAQk/xwMGP/8/Mj//Px8/+TYDP/MuBz/uJwo/6SIMP+QeCT/fGgY/2xYEP9YSAj/SDgE/zQoAP8gGAD/2Pyc/7TYhP+YuHD/eJhc/1x4SP9AWDT/KDgg/3BgUP9USDT/ODAg/2h4UP9weCD/cGgo/2BgJP9MRCT/ODAg/5ysnP94lHj/WHxY/0BoQP84WFj/MExI/yhEPP8gPCz/HDAk/xQoGP8QIBD/GDAY/xAkDP8IHAT/BBQA/wQMAP+MnJz/eJSY/2SIlP9QfJD/QGyM/zBYjP8sTHz/KERs/yA4XP8cMEz/GChA/5ykpP84SGj/UFhY/1hohP84QFD/vLy8/6ykmP+gkHz/lHxg/4hoTP98WDT/cEgk/2Q8FP9YMAj//MzM//ywsP/8mJj//Hx8//xkZP/8SEj//DAw//wAAP/gAAD/xAAA/6gAAP+QAAD/dAAA/1gAAP9AAAD//ODI//zElP/8uHj//Kxg//ycSP/8lCz//IgU//x8AP/cbAD/wGAA/6RQAP+ERAD/aDQA/0wkAP8wGAD/+NSk/9iweP/IoGT/vJBU/6yARP+cdDT/jGQo/3xYHP9wTBT/YEAI/1A0BP9AKAD/NCAA//zkuP/oyJj/1Kx8/8SQZP+wdEz/oFw4/5BMLP+EPCD/eCwY/2wgEP9cFAj/SAwE/zwEAP/86Nz/+NS8//TAoP/wsIT/8KBs//CUXP/YgFT/wHBI/6hgQP+QUDj/eEAw/2AwJP9IJBz/OBgU/2TkZP8UmBT/AKQA/1BQSP8AbAD/jIyE/xwcHP9oUDj/MCgg/4xwYP9IOCj/DAwM/zw8PP9sdGz/eIR4/4iUiP+UpJT/WGhg/2BwaP88+AD/ONQI/zS0EP8wlBT/KHQY//z8/P/w7ND/0LiI/5h8UP9oWDz/UEAk/zQoHP8YEAz/AwMD/wBsAP8Lcwf/G3sP/yuDG/9ra2//Y2d//1drj/8Ak6P/a7v///8AAP/XAAD/kysL//93AP//OwD/RwAA/3sAAP+zAAD/ewAA/0cAAP9TPyv/Szsr/0M3J/8/Myf/Ny8j/zMrI//8AAD//////w=="),c=>c.charCodeAt(0));
// who is drawn by which set of frames
const WHO={0:'hmlthr',1:'hmjmps',2:'hmwarr',3:'hmmetl',4:'hmcmbt',5:'hmbjmp',6:'hmmaxx',10:'nmvalt',11:'nmpeas',12:'nmgrch',13:'nmdocc',14:'nfprim',20:'mascp2',21:'mascrp'};
const ACTS=['aa','ab','at','ao','aq','ak','al','ba','ha','hb','hh','hj','hi'];
const THING={tree:['tree1','tree2','tree3'],rock:['rock07','rock06','rock08','rock03'],bush:['weed03','weed02','bush1'],barrel:['barrel2','barrel'],crate:['boxes3','boxes1'],well:['well1'],torch:['flamp4'],totem:['sklpole2','sklpole3'],table:['table2'],head:['head2'],stall:['table6'],counter:['ltable1'],ribs:['bone03']};
const LAND=['edg5000','edg5001','edg5002','edg5003','edg5004','edg5005','edg5006','edg5007','edg5008','edg6000','edg6008','edg3001'];
const need=n=>{let m=n.match(/critters[\\/]([a-z0-9]{6})([a-z]{2})\.frm$/);if(m)return Object.values(WHO).includes(m[1])&&ACTS.includes(m[2])?m[1]+m[2]:'';m=n.match(/art[\\/](?:scenery|tiles)[\\/]([a-z0-9]+)\.frm$/);return m&&(LAND.includes(m[1])||Object.values(THING).flat().includes(m[1]))?m[1]:''};
async function dat(file){const t=new DataView(await file.slice(file.size-8).arrayBuffer()),ts=t.getUint32(0,true);if(t.getUint32(4,true)!==file.size||ts>file.size)throw Error('Это не архив Fallout 2');
 const b=await file.slice(file.size-ts-8,file.size-8).arrayBuffer(),v=new DataView(b),n=v.getUint32(0,true),out=[];let p=4;for(let i=0;i<n;i++){const l=v.getUint32(p,true),name=new TextDecoder('latin1').decode(new Uint8Array(b,p+4,l)).toLowerCase();p+=4+l;out.push({name,z:v.getUint8(p),packed:v.getUint32(p+5,true),off:v.getUint32(p+9,true)});p+=13}return out}
async function zip(file){const n0=Math.max(0,file.size-66000),t=new DataView(await file.slice(n0).arrayBuffer());let i=t.byteLength-22;while(i>=0&&t.getUint32(i,true)!==0x06054b50)i--;if(i<0)throw Error('Это не архив ZIP');
 const n=t.getUint16(i+10,true),sz=t.getUint32(i+12,true),of=t.getUint32(i+16,true),b=await file.slice(of,of+sz).arrayBuffer(),v=new DataView(b),out=[];let p=0;for(let k=0;k<n;k++){const l=v.getUint16(p+28,true);out.push({zip:1,name:new TextDecoder('latin1').decode(new Uint8Array(b,p+46,l)).toLowerCase(),z:v.getUint16(p+10,true),packed:v.getUint32(p+20,true),head:v.getUint32(p+42,true)});p+=46+l+v.getUint16(p+30,true)+v.getUint16(p+32,true)}return out}
const read=async(f,e)=>{if(e.zip){const l=new DataView(await f.slice(e.head,e.head+30).arrayBuffer());e.off=e.head+30+l.getUint16(26,true)+l.getUint16(28,true)}const s=f.slice(e.off,e.off+e.packed);return e.z?await new Response(s.stream().pipeThrough(new DecompressionStream(e.zip?'deflate-raw':'deflate'))).arrayBuffer():await s.arrayBuffer()};

const db=()=>new Promise((r,j)=>{const q=indexedDB.open('dw-own',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
const tx=async(m,f)=>{const d=await db();return new Promise((r,j)=>{const t=d.transaction('f',m),q=f(t.objectStore('f'));t.oncomplete=()=>{d.close();r(q&&q.result)};t.onerror=()=>j(t.error)})};
const all=async()=>{const k=await tx('readonly',s=>s.getAllKeys()),v=await tx('readonly',s=>s.getAll());return new Map(k.map((x,i)=>[x,v[i]]))};
window.DWOwn={
 count:async()=>{try{return await tx('readonly',s=>s.count())}catch(e){return 0}},
 clear:()=>tx('readwrite',s=>s.clear()),
 async add(files){let n=0;const bad=[];for(const f of files){try{const L=await(/\.zip$/i.test(f.name)?zip(f):dat(f)),got=[];for(const e of L){const k=need(e.name);if(k)got.push([k,await read(f,e)])}
  if(got.length)await tx('readwrite',s=>{for(const[k,v]of got)s.put(v,k)});else bad.push(f.name);n+=got.length}catch(e){bad.push(f.name)}}return{n,bad}}};
if(!document.getElementById('canvas'))return;

function frm(buf){const v=new DataView(buf),n=v.getUint16(8),px=new Uint8Array(buf);return[...Array(6)].map((_,d)=>{let p=62+v.getUint32(34+d*4),ax=v.getInt16(10+d*2),ay=v.getInt16(22+d*2);const L=[];for(let i=0;i<n;i++){const w=v.getUint16(p),h=v.getUint16(p+2);ax+=v.getInt16(p+8);ay+=v.getInt16(p+10);L.push({w,h,x:ax,y:ay,p:p+12});p+=12+v.getUint32(p+4)}
 return L.map(f=>({...f,im(){if(!f.c){f.c=new OffscreenCanvas(f.w,f.h);const g=f.c.getContext('2d'),im=g.createImageData(f.w,f.h);for(let i=0;i<f.w*f.h;i++){const k=px[f.p+i];if(k){im.data.set(PAL.subarray(k*4,k*4+3),i*4);im.data[i*4+3]=255}}g.putImageData(im,0,0)}return f.c}}))})}
let own=null,table=null,on=false;const memo={},F=k=>memo[k]!==undefined?memo[k]:memo[k]=own.has(k)?frm(own.get(k)):null;
// our movement -> sets of frames, best first. Frame counts match, a set of another length is stretched
const MAN=[['ha','aa'],['hb','ab'],['at','ab'],['hh','aa'],['hj','aq'],['hi','aa'],['ao'],['ak'],['al','ak'],['ba']],BUG=[['aa'],['ab'],['aq'],['ao'],['ba']];
function figure(look,an,cols,w,h,ox,oy){const who=WHO[look],beast=look>19;if(!who||!own.has(who+'aa'))return null;const c=new OffscreenCanvas(cols*w,h*6),g=c.getContext('2d');g.imageSmoothingQuality='high';
 const acts=(beast?BUG:MAN)[an],a=acts.find(a=>own.has(who+a)),set=F(who+(a||'aa')),go=an===1||(an===2&&!beast);
 for(let d=0;d<6;d++){const L=set[d],n=L.length;for(let i=0;i<cols;i++){const k=Math.min(n-1,Math.floor(i*n/cols)),f=L[k];let x=f.x,y=f.y;
  if(go&&n>1){const e=L[n-1];x-=e.x*(k+1)/n;y-=e.y*(k+1)/n}
  g.save();g.beginPath();g.rect(i*w,d*h,w,h);g.clip();g.drawImage(f.im(),i*w+ox+(x-f.w/2)*1.5,d*h+oy+(y-f.h+5)*1.5,f.w*1.5,f.h*1.5);g.restore()}}return g}
function land(X,Y,w,h){const T=LAND.filter(k=>own.has(k));if(!T.length)return null;const c=new OffscreenCanvas(w,h),g=c.getContext('2d');g.fillStyle='#6f5a45';g.fillRect(0,0,w,h);
 for(let a=-60;a<130;a++)for(let b=-60;b<130;b++){const x=a*48+b*32-X-48,y=-a*12+b*24-Y;if(x<-80||y<-36||x>w||y>h)continue;const r=Math.imul(a*7919+b*104729+77,2654435761)>>>16;g.drawImage(F(T[r%T.length])[0][0].im(),x,y)}return g}
function thing(t,i,w,h,ax,ay){const L=(THING[t]||[]).filter(k=>own.has(k));if(!L.length)return null;const f=F(L[i%L.length])[0][0],c=new OffscreenCanvas(w,h),g=c.getContext('2d');g.imageSmoothingQuality='high';const k=Math.min(1.5,w/f.w,(ay+9)/f.h);
 g.drawImage(f.im(),Math.max(0,Math.min(w-f.w*k,ax-f.w*k/2)),Math.max(0,Math.min(h-f.h*k,ay+9-f.h*k)),f.w*k,f.h*k);return g}
const make=(r,w,h)=>r[0]==='f'?figure(...r.slice(1)):r[0]==='g'?land(r[1],r[2],w,h):thing(r[1],r[2],w,h,r[3],r[4]);

const P=WebGL2RenderingContext.prototype,sub=P.texSubImage2D,seen=[];let early=[],sizes=null,gl0=null;
const sum=b=>{let k=2166136261;for(let i=0;i<b.length;i+=388)if(b[i+3])for(let j=0;j<4;j++)k=Math.imul(k^b[i+j],16777619)>>>0;return k};
const ready=(async()=>{try{own=await all();if(own.size)table=await(await fetch('look.json')).json()}catch(e){own=null}sizes=table?new Map(table.map(r=>[r[0]+'x'+r[1]+'x'+r[2],r.slice(3)])):null;if(!table)early=null;return!!table})();
let kinds=null;
P.texSubImage2D=function(...a){sub.apply(this,a);
 if(early===null||a.length<9||!(a[8]instanceof Uint8Array)||a[4]<2||a[5]<2)return;
 const[, ,x,y,w,h,,,b,o]=a,d=(o?b.subarray(o,o+w*h*4):b.subarray(0,w*h*4)),r=sizes&&sizes.get(w+'x'+h+'x'+sum(d));if(sizes&&!r)return;
 gl0=this;const e={tex:this.getParameter(this.TEXTURE_BINDING_2D),x,y,w,h,r,k:sum(d),was:d.slice()};if(sizes)seen.push(e),plan(e);else early.push(e)};
const queue=[];let busy=false;function plan(e){if(on||e.dirty){queue.push(e);if(!busy){busy=true;setTimeout(work,0)}}}
function put(e,data){const g=gl0,{w,h}=e,W=w+2,b=new Uint8Array(W*(h+2)*4),s=new Uint32Array(data.buffer,data.byteOffset,w*h),t=new Uint32Array(b.buffer);for(let y=-1;y<=h;y++){const q=Math.min(h-1,Math.max(0,y))*w;t.set(s.subarray(q,q+w),(y+1)*W+1);t[(y+1)*W]=s[q];t[(y+1)*W+W-1]=s[q+w-1]}
 const ps=[g.UNPACK_ALIGNMENT,g.UNPACK_ROW_LENGTH,g.UNPACK_SKIP_ROWS,g.UNPACK_SKIP_PIXELS,g.UNPACK_FLIP_Y_WEBGL,g.UNPACK_PREMULTIPLY_ALPHA_WEBGL],old=ps.map(p=>g.getParameter(p)),bt=g.getParameter(g.TEXTURE_BINDING_2D),bb=g.getParameter(g.PIXEL_UNPACK_BUFFER_BINDING);
 g.bindBuffer(g.PIXEL_UNPACK_BUFFER,null);ps.forEach((p,i)=>g.pixelStorei(p,i?(i>3?false:0):4));g.bindTexture(g.TEXTURE_2D,e.tex);if(g.isTexture(e.tex))sub.call(g,g.TEXTURE_2D,0,e.x-1,e.y-1,W,h+2,g.RGBA,g.UNSIGNED_BYTE,b);
 g.bindTexture(g.TEXTURE_2D,bt);ps.forEach((p,i)=>g.pixelStorei(p,old[i]));g.bindBuffer(g.PIXEL_UNPACK_BUFFER,bb)}
function work(){const t=performance.now();while(queue.length&&performance.now()-t<12){const e=queue.shift();try{if(on){const g=make(e.r,e.w,e.h);if(g){put(e,g.getImageData(0,0,e.w,e.h).data);e.dirty=true}}else if(e.dirty){put(e,e.was);e.dirty=false}}catch(x){console.log('own art: '+x.message)}}
 if(queue.length)setTimeout(work,0);else{busy=false;for(const k in memo)delete memo[k]}}
function button(){const b=document.createElement('button');b.type='button';b.id='dw-art';b.style.cssText='position:fixed;right:10px;top:78px;z-index:8;padding:8px 14px;font:15px/1.2 sans-serif;color:#e9dfcd;background:rgba(24,19,15,.85);border:1px solid #6e543a;cursor:pointer';document.body.append(b);return b}
const canvasFocus=()=>document.getElementById('canvas').focus();
ready.then(ok=>{const b=button();
 if(!ok){b.textContent='Art: Drywake';b.title='Show my own art files instead';
  const box=document.createElement('div');box.hidden=true;box.style.cssText='position:fixed;right:10px;top:122px;z-index:8;width:290px;max-width:calc(100vw - 20px);box-sizing:border-box;padding:14px;font:15px/1.4 sans-serif;color:#e9dfcd;background:rgba(24,19,15,.95);border:1px solid #6e543a';
  box.innerHTML='<p style="margin:0 0 10px">Choose art files on this device: critter.dat, master.dat or fo_art .zip, several at once. They stay in this browser.</p><input type="file" multiple accept=".dat,.zip,.DAT,.ZIP" aria-label="Art files" style="max-width:100%;color:inherit"><p role="status" style="margin:10px 0 0"></p>';document.body.append(box);
  const st=box.querySelector('[role=status]');b.onclick=()=>{box.hidden=!box.hidden;canvasFocus()};
  box.querySelector('input').onchange=async e=>{st.textContent='Reading...';const r=await DWOwn.add(e.target.files);if(r.n){try{localStorage.setItem('dw.own','1')}catch(x){}location.reload()}else st.textContent='Nothing useful in: '+r.bad.join(', ')};return}
 for(const e of early){e.r=sizes.get(e.w+'x'+e.h+'x'+e.k);if(e.r)seen.push(e)}early=[];try{on=localStorage.getItem('dw.own')!=='0'}catch(e){on=true}
 const say=()=>b.textContent=on?'Art: original':'Art: Drywake';b.onclick=()=>{on=!on;try{localStorage.setItem('dw.own',on?'1':'0')}catch(e){}say();queue.length=0;seen.forEach(plan);canvasFocus()};say();seen.forEach(plan)});
window.DWSeen=seen;
})();
