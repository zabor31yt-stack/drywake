// Cursors of the game. The page shows them itself, so they never lag behind the hand.
// ids: 0 none, 1 arrow, 2 talk, 3 take, 4 look, 5 attack, 6 attack on a target, 7-14 map moves (up, then clockwise)
(function () {
'use strict';
const INK='#18130f',PAPER='#f3e6cc',AMBER='#f0b45a',RED='#e0482e';
const FILES={1:['stdarrow'],2:['stdarrow','talkn'],3:['stdarrow','usegetn'],4:['stdarrow','lookn'],5:['acttohit'],6:['acttohit'],7:['scrnorth'],8:['scrneast'],9:['screast'],10:['scrseast'],11:['scrsouth'],12:['scrswest'],13:['scrwest'],14:['scrnwest']};
const arrow=g=>{g.beginPath();[[2,2],[2,21],[6.6,17],[9.8,24],[13.4,22.4],[10.3,15.6],[16.4,15]].forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.lineJoin='round';g.fillStyle=PAPER;g.strokeStyle=INK;g.lineWidth=2.4;g.stroke();g.fill()};
const disc=g=>{g.beginPath();g.arc(32,32,13,0,7);g.fillStyle=INK;g.fill();g.lineWidth=1.6;g.strokeStyle=AMBER;g.stroke()};
const icons={
 2(g){g.fillStyle=PAPER;g.beginPath();g.ellipse(32,30.5,7.6,5.8,0,0,7);g.fill();g.beginPath();g.moveTo(27,33);g.lineTo(25.6,39.4);g.lineTo(32,35.6);g.fill();g.fillStyle=INK;for(const x of[28.4,32,35.6]){g.beginPath();g.arc(x,30.5,1.15,0,7);g.fill()}},
 3(g){g.strokeStyle=PAPER;g.lineCap='round';g.lineWidth=2.7;for(const[a,b,c,d]of[[28.4,32,27.6,26.4],[31,31,30.8,24],[33.8,31,34.2,24.4],[36.4,32,37.4,26.8],[28,36,24.4,32.2]]){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}g.fillStyle=PAPER;g.beginPath();g.roundRect?g.roundRect(26.9,30.4,11,9.4,3.4):g.rect(26.9,30.4,11,9.4);g.fill()},
 4(g){g.fillStyle=PAPER;g.beginPath();g.moveTo(23,32);g.quadraticCurveTo(32,22.6,41,32);g.quadraticCurveTo(32,41.4,23,32);g.fill();g.fillStyle=INK;g.beginPath();g.arc(32,32,3.8,0,7);g.fill();g.fillStyle=AMBER;g.beginPath();g.arc(32,32,1.7,0,7);g.fill()}};
const cross=(g,hot)=>{for(const[w,c]of[[5,INK],[2.2,hot?RED:PAPER]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();g.arc(16,16,8.6,0,7);g.stroke();const o=w>3?1.2:0;for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){g.beginPath();g.moveTo(16+x*(5.4-o),16+y*(5.4-o));g.lineTo(16+x*(13.6+o),16+y*(13.6+o));g.stroke()}}
 if(hot){g.fillStyle=RED;g.beginPath();g.arc(16,16,1.8,0,7);g.fill()}};
const way=(g,id)=>{g.translate(16,16);g.rotate((id-7)*Math.PI/4);g.beginPath();[[0,-13],[10,3],[4,3],[4,12],[-4,12],[-4,3],[-10,3]].forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.closePath();g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=3.4;g.stroke();g.fillStyle=AMBER;g.fill()};
const mk=(w,h,k)=>{const c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.scale(k,k);return[c,g]};
// our picture: canvas and the point that clicks
function ours(id,k){const big=id>1&&id<5,s=big?48:32,[c,g]=mk(s,s,k);
 if(id<5){arrow(g);if(big){disc(g);icons[id](g)}return{c,w:s,h:s,x:2,y:2}}
 if(id<7){cross(g,id===6);return{c,w:s,h:s,x:16,y:16}}
 way(g,id);const a=(id-7)*Math.PI/4;return{c,w:s,h:s,x:Math.round(16+Math.sin(a)*13),y:Math.round(16-Math.cos(a)*13)}}
// the original one, from the player's own files; pic(name) gives a canvas or null
function theirs(id,k,pic){const L=FILES[id].map(pic);if(!L[0])return null;const icon=L[1],mid=id===5||id===6,w=icon?20+32:mid?21:L[0].width,h=icon?20+32:L[0].height,[c,g]=mk(w,h,k);g.imageSmoothingEnabled=false;
 g.drawImage(L[0],0,0);if(icon){g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(icon,20,20,32,32)}
 const sx=id>6?Math.sin((id-7)*Math.PI/4):-1,sy=id>6?-Math.cos((id-7)*Math.PI/4):-1,at=(s,n)=>Math.round(s>.3?n-1:s<-.3?0:n/2);
 return{c,w,h,x:mid?w>>1:id<5?0:at(sx,w),y:mid?h>>1:id<5?0:at(sy,h)}}
let now=-1,pic=null,memo={};
function css(id){if(!id)return'none';if(memo[id])return memo[id];const make=k=>(pic&&theirs(id,k,pic))||ours(id,k),a=make(1),b=make(2),u=a.c.toDataURL(),v=b.c.toDataURL(),hot=` ${a.x} ${a.y}, ${id===5||id===6?'crosshair':'default'}`;
 const L=[`image-set(url("${u}") 1x, url("${v}") 2x)`,`-webkit-image-set(url("${u}") 1x, url("${v}") 2x)`,`url("${u}")`];return memo[id]=L.map(x=>x+hot).find(x=>!window.CSS||CSS.supports('cursor',x))||'default'}
// a rule of the page, not of the canvas: the engine writes its own cursor on the canvas each time the window changes
let rule=null;
function show(){if(now<0)return;if(!rule){rule=document.createElement('style');document.head.append(rule)}rule.textContent='#canvas{cursor:'+css(now)+'!important}'}
window.DWCur={FILES,ours,theirs,set(id){if(id!==now){now=id;show()}},get now(){return now},from(f){pic=f;memo={};show()}};
})();
