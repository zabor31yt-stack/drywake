import {createRequire} from 'module';const r=createRequire('/usr/lib/node_modules/');let pw;for(const p of ['playwright',process.env.PWM])try{pw=r(p);break}catch{}
import fs from 'fs';
const b=await pw.chromium.launch();const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file:///home/claude/port/bake.html');await p.waitForFunction(()=>window.__b,{timeout:60000});await p.waitForTimeout(1500);
const save=(n,u)=>fs.writeFileSync('raw/'+n,Buffer.from(u.split(',')[1],'base64'));
const meta=await p.evaluate(()=>{const B=__b;const K=1.5;
 const out={objs:[],strips:[]};B.objs.forEach((o,i)=>{o.idx=i;out.objs.push({x:o.x,y:o.y,w:o.w,h:o.h,house:o.house?B.houses.indexOf(o.house):-1,front:o.front?1:0,roof:o.roof?B.houses.indexOf(o.roof):-1,fade:o.fade?1:0})});
 for(const s of B.strips)out.strips.push([s.o.idx,s.sx,s.sw,s.key]);
 out.houses=B.houses.map(h=>[h.u0,h.v0,h.u1,h.v1,h.name]);
 out.block=Array.from(B.block);out.edge=Array.from(B.edge);out.SEG=B.SEG;
 out.npcs=B.NPCS.map(m=>({n:m.n,name:m.name,a:m.a}));out.foes=B.foes.map(f=>({n:f.n,name:f.name,kind:f.kind,size:f.size||1,max:f.max,dm:f.dm}));out.loots=B.loots.map(l=>[l.x,l.y,l.nm]);
 out.reach=B.reach;out.spawn=B.uvHex(31,46.5);out.clinic=B.uvHex(B.houses[4].u0+5,B.houses[4].v0+4);out.fires=B.fires;out.lights=B.lights;out.T=B.T;out.TANK=B.TANK;out.POOL=B.POOL;out.W=B.W;out.H=B.H;out.COLS=B.COLS;out.ROWS=B.ROWS;out.cen=[...Array(B.N).keys()].map(n=>B.cen(n));return out});
fs.writeFileSync('raw/meta.json',JSON.stringify(meta));
save('ground.png',await p.evaluate(()=>{const c=document.createElement('canvas');c.width=__b.W;c.height=__b.H;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(__b.ground,0,0,c.width,c.height);return c.toDataURL()}));
for(let i=0;i<meta.objs.length;i++)save(`o${i}.png`,await p.evaluate(i=>{const o=__b.objs[i],K=1.5,c=document.createElement('canvas');c.width=Math.ceil(o.w*K);c.height=Math.ceil(o.h*K);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(o.im,0,0,c.width,c.height);return c.toDataURL()},i));
// people
const looks=await p.evaluate(()=>{const B=__b;const L=B.COL.map(col=>({col,hat:0,gun:0}));L.push({col:'#4d3b30',hat:3,scarf:'#6b2f20',gun:0,nopack:false});return L});
const man=(m,NP,poses)=>p.evaluate(([m,W,H,ox,oy,poses,dirs])=>{const K=1.5,c=document.createElement('canvas');c.width=W*K*poses.length;c.height=H*K*dirs.length;const x=c.getContext('2d');
  dirs.forEach((a,j)=>poses.forEach((q,i)=>{x.save();x.beginPath();x.rect(i*W*K,j*H*K,W*K,H*K);x.clip();x.setTransform(K,0,0,K,i*W*K,j*H*K);(m.crab?__b.drawCrab:__b.drawMan)(x,ox,oy,{hat:0,gun:-1,...m,a:a*Math.PI/180,mv:0,rn:0,ph:0,aim:0,fall:0,...q},m.crab?0.9:1,0.9);x.restore()}));return c.toDataURL()},[m,NP[0],NP[1],NP[2],NP[3],poses,NP[4]]);
const D=[-60,0,60,120,180,240],cyc=(n,o)=>Array.from({length:n},(_,i)=>({...o,ph:i/n*Math.PI*2}));
const A=[{},...cyc(8,{mv:1}),...cyc(8,{mv:1,rn:1}),{aim:1}],F=[{fall:.35},{fall:.7},{fall:1}];
for(let i=0;i<looks.length;i++){save(`m${i}.png`,await man(looks[i],[60,84,30,70,D],A));save(`d${i}.png`,await man(looks[i],[128,84,64,58,D],F))}
const N=await p.evaluate(()=>__b.NPCS.map(m=>({col:m.col,hat:m.hat,skin:m.skin,hair:m.hair,scarf:m.scarf,nopack:true})));
for(let i=0;i<N.length;i++)save(`n${i}.png`,await man(N[i],[60,84,30,70,D],[{}]));
for(const[i,col]of[['0','#7a5b48'],['1','#6d3c2c']])save(`c${i}.png`,await man({crab:1,col},[96,72,48,50,D],[...cyc(6,{mv:1}),{aim:.17},{aim:.3},{fall:.5},{fall:1}]));
console.log('objs',meta.objs.length,'strips',meta.strips.length,'reach',meta.reach.length);await b.close();
