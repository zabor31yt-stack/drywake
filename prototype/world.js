/* ================= Ground ================= */
const road=(pts,w)=>{for(let n=0;n<COLS*ROWS;n++){const p=cen(n);for(let i=0;i<pts.length-1;i++)if(segD(p[0],p[1],I(...pts[i]),I(...pts[i+1]))<w+rnd()*14){roads.add(n);break}}};
const roads=new Set(),paved=new Set();
const hexOn=(c,n,k=1)=>{const[x,y]=cen(n);[[0,-8],[16,-4],[16,4],[0,8],[-16,4],[-16,-4]].forEach(([a,b],i)=>i?c.lineTo(x+a*k,y+b*k):c.moveTo(x+a*k,y+b*k));c.closePath()};
{ G.fillStyle='#9a8668';G.fillRect(0,0,W,H);
  for(let i=0;i<420;i++){const x=rnd()*W,y=rnd()*H,r=50+rnd()*190,k=['60,45,34','178,162,132','96,70,48','70,74,66'][rnd()*4|0],q=G.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,`rgba(${k},.26)`);q.addColorStop(1,`rgba(${k},0)`);G.save();G.translate(x,y);G.scale(1,.5);G.fillStyle=q;G.fillRect(-r,-r,r*2,r*2);G.restore()}
  // short dry cracks and pebbles; no big closed shapes, so nothing competes with the hexes
  for(let i=0;i<1500;i++){let x=rnd()*W,y=rnd()*H,a=rnd()*6.3;G.beginPath();G.moveTo(x,y);for(let j=0;j<4;j++){a+=(rnd()-.5)*1.5;x+=Math.cos(a)*(5+rnd()*9);y+=Math.sin(a)*(3+rnd()*4);G.lineTo(x,y)}G.strokeStyle=`rgba(40,28,20,${.12+rnd()*.22})`;G.lineWidth=.6+rnd()*.9;G.stroke()}
  for(let i=0;i<5200;i++){const x=rnd()*W,y=rnd()*H,r=.7+rnd()*1.7;G.fillStyle='rgba(35,25,18,.4)';G.fillRect(x+.8,y+.6,r*1.5,r*.8);G.fillStyle=['#a99a7e','#6f614e','#c2b595','#7c5a43'][i%4];G.fillRect(x,y,r*1.4,r*.9)}
}
road([[31,38],[31,51],[31,60],[37,72]],34);road([[31,38],[50,34.5],[63,35],[72,40]],34);road([[12,33],[31,33],[49,34]],26);road([[24,31],[24,49]],26);road([[37,72],[60,66],[72,40]],14);road([[31,60],[24,75],[17,80]],16);
for(const n of roads){G.beginPath();hexOn(G,n,1.02);G.fillStyle=`rgba(${rnd()<.5?'58,44,34':'84,66,50'},${.22+rnd()*.16})`;G.fill()}
for(let n=0;n<COLS*ROWS;n++){const[u,v]=UV(...cen(n)),d=Math.hypot(u-32,v-38.4);if(d<7.6&&rnd()>(d-4.5)*.22){paved.add(n);G.beginPath();hexOn(G,n,.95);G.fillStyle=sh(['#86817a','#7a756d','#8f877a','#6f6b66'][rnd()*4|0],.8+rnd()*.18);G.fill();G.strokeStyle='rgba(30,24,20,.55)';G.lineWidth=1.1;G.stroke();if(rnd()<.2){const p=cen(n);line(G,[p[0]-9,p[1]-3],[p[0]+7,p[1]+4],'rgba(25,20,18,.5)',.9)}}}

/* ================= Buildings and props ================= */
const at=(u,v)=>I(u,v);
// scrap fence or broken concrete: thin slabs with uneven tops
const SCRAP=['#6d4a38','#5d625f','#7a6248','#4f5a58','#805338','#6a6052'];
function fence(a,b,h0,h1,cols,o={}){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(L/1.5),al=a[1]===b[1];
  for(let i=0;i<n;i++){const p=mix(a,b,i/n),q=mix(a,b,(i+1)/n),h=h0+rnd()*(h1-h0),t=.13,base=al?[[p[0],p[1]-t],[q[0],q[1]-t],[q[0],q[1]+t],[p[0],p[1]+t]]:[[p[0]-t,p[1]],[p[0]+t,p[1]],[q[0]+t,q[1]],[q[0]-t,q[1]]],col=cols[rnd()*cols.length|0];
    sprite(base,h+10,c=>{if(o.ruin){prism(c,base,0,h,col,{deco:(c,q)=>{for(let k=0;k<3;k++){const m=mix(mix(q[0],q[1],rnd()),mix(q[3],q[2],rnd()),rnd());line(c,m,[m[0]+rnd()*16-8,m[1]+rnd()*16],'rgba(25,20,18,.45)',1)}}});for(let k=0;k<2;k++){const m=I(...mix(p,q,.2+rnd()*.6),h-2);line(c,m,[m[0]+rnd()*8-4,m[1]-6-rnd()*6],'#5b3524',1.5)}}
      else{const m=mix(p,q,.5);line(c,I(...p,0),I(...p,h+8),'#2f2620',4);prism(c,base,0,h,col,{deco:(c,q)=>{(i%3?ribs(6,.3):planks(5,.38))(c,q);rust(c,q,4);if(rnd()<.35){const s=rnd()*.5,A=(x,y)=>mix(mix(q[0],q[1],x),mix(q[3],q[2],x),y);poly(c,[A(s,.2),A(s+.4,.25),A(s+.4,.6),A(s,.55)],sh(cols[rnd()*cols.length|0],.85),'rgba(20,14,10,.6)',1)}}})}},{pad:8,fade:true})}
  walls.push([I(...a),I(...b)])}
function scrap(u,v,k=1){const b=ring(u,v,1*k,9);solid(b,3);sprite(b,34*k,c=>{for(let i=0;i<12*k;i++){const a=rnd()*6.3,r=rnd()*.75*k,x=u+Math.cos(a)*r,y=v+Math.sin(a)*r,z=(1-r/k)*14*k*rnd(),s=.18+rnd()*.35;prism(c,box(x,y,s*1.6,s),z,z+5+rnd()*9,SCRAP[rnd()*6|0])}const p=I(u,v,10);line(c,p,[p[0]+14*k,p[1]-20*k],'#51433a',3);line(c,[p[0]-6,p[1]],[p[0]-15*k,p[1]-15*k],'#70462f',2.5)},{fade:false})}
function boat(u,v,k,col,dir=1){const f=p=>dir>0?[u+p[0]*k,v+p[1]*k]:[u+p[1]*k,v+p[0]*k],b=[[-2,-.55],[1,-.6],[2.4,0],[1,.6],[-2,.55]].map(f),t=[[-2.3,-1],[1.2,-1.05],[3.1,0],[1.2,1.05],[-2.3,1]].map(f);solid(b,10,k>1.4);sprite(b,60*k,c=>{prism(c,b,0,34*k,col,{top:t,tc:'#3a2d25',deco:(c,q)=>{planks(5,.4)(c,q);rust(c,q,7)}});for(let i=0;i<5;i++)line(c,I(...t[i],34*k),I(...t[(i+1)%5],34*k),'#a08a6c',2.2);const m=I(...f([-1,0]),30*k);prism(c,[[-1.7,-.6],[-.4,-.6],[-.4,.6],[-1.7,.6]].map(f),26*k,50*k,'#8c8371',{deco:planks(3)})},{pad:34*k,fade:false})}
function fire(u,v){const b=ring(u,v,.5,9);solid(b,3);const p=I(u,v);light(p[0],p[1],8,190,'255,140,60');fires.push(p);sprite(b,12,c=>{for(const q of ring(u,v,.5,8)){prism(c,ring(q[0],q[1],.17,5),0,6,'#6b6258')}line(c,[p[0]-9,p[1]+2],[p[0]+9,p[1]-3],'#2c1d15',4);line(c,[p[0]-8,p[1]-3],[p[0]+8,p[1]+3],'#3b271b',4)},{noshadow:1,fade:false})}
function tent(u,v,col){const b=box(u,v,2.8,2.2);solid(b,4);sprite(b,48,c=>{const A=I(u-1.4,v-1.1),B=I(u+1.4,v-1.1),C=I(u+1.4,v+1.1),D=I(u-1.4,v+1.1),R1=I(u-1.4,v,44),R2=I(u+1.4,v,44);poly(c,[A,B,R2,R1],sh(col,.6));poly(c,[B,C,R2],sh(col,.5),'rgba(20,14,10,.5)',1);poly(c,[mix(B,C,.3),mix(B,C,.75),mix(mix(B,C,.5),R2,.75)],'#15100d');poly(c,[D,C,R2,R1],sh(col,.95),'rgba(20,14,10,.5)',1);for(let i=1;i<5;i++)line(c,mix(D,C,i/5),mix(R1,R2,i/5),'rgba(20,14,10,.2)',1);poly(c,[mix(D,C,.55),mix(D,C,.8),mix(mix(D,C,.8),mix(R1,R2,.8),.45),mix(mix(D,C,.55),mix(R1,R2,.55),.4)],'rgba(150,130,95,.55)','rgba(20,14,10,.5)',1)},{fade:false})}
const fires=[];

house({name:'The Anchor',sign:'THE ANCHOR',signL:5.3,signAt:4.5,...pos(19,27),w:10,d:7,col:'#7b5a44',roof:'#5e5148',floor:'#4f3f34',doors:[['v1',1],['u1',3]],in:[
  p=>{table(p(2.3,4.8));table(p(7.4,5.2));table(p(8,2.4))},p=>{const q=p(3,2.2),[u,v]=UV(...q),b=box(u,v,3.6,.8);solid(b,6);sprite(b,30,c=>prism(c,b,0,28,'#5f432f',{deco:planks(4),tc:'#93714d'}),{noshadow:1})},p=>shelf(p(3,.55),4,.6),p=>{const q=p(5,3.5);light(q[0],q[1],40,230,'255,175,95')}]});
house({name:'Workshop',sign:'WORKSHOP',signL:4.6,signAt:3.9,...pos(33,26.5),w:9,d:7,col:'#666b69',roof:'#77472f',floor:'#4a4845',metal:1,doors:[['v1',1]],in:[
  p=>{table(p(6.6,2.2),2.4,1.1);table(p(2,3.4))},p=>shelf(p(4.5,.55),5,.6,'#4b4f4e'),p=>barrel(...p(7.6,5.2),'#47605d'),p=>{const q=p(4.5,3.5);light(q[0],q[1],40,220,'200,215,225')}]});
house({name:'Bunkhouse',sign:'BUNKS',signL:3,signAt:5.4,...pos(17.5,38),w:9,d:6,col:'#63665a',roof:'#6b5a41',floor:'#4b4037',doors:[['v1',2],['u1',2]],in:[
  p=>{bed(p(1.6,1));bed(p(4.4,1));bed(p(7,1))},p=>table(p(6.3,4)),p=>{const q=p(4.5,3);light(q[0],q[1],40,200,'255,165,95')}]});
house({name:'Stores',sign:'STORES',signL:3.5,signAt:.4,...pos(44,27),w:9,d:7,col:'#836a49',roof:'#4d5555',floor:'#4c463f',metal:1,doors:[['v1',5]],in:[
  p=>shelf(p(2.4,.55),3.6,.6),p=>{for(const[a,b]of[[7.7,1.2],[7.7,2.5],[1.2,3]])crate(...p(a,b))},p=>{const q=p(4.5,3.5);light(q[0],q[1],40,200,'255,175,95')}]});
house({name:'Clinic',sign:'CLINIC',signL:3.3,signAt:2.6,...pos(17,46.6),w:7,d:5.8,col:'#8b8574',roof:'#6a3a2c',floor:'#5a564d',doors:[['u1',2]],in:[
  p=>{bed(p(1.6,1));bed(p(1.6,3.2))},p=>shelf(p(4.6,.55),2.6,.6,'#7c7a6c'),p=>{const q=p(3.5,3);light(q[0],q[1],40,190,'210,225,220')}]});

/* The Agatha: a stranded freighter that plugs the north side of the wall */
{const u=25,v=17.2,b=[[-11,-2],[6,-2.2],[9.5,-1.3],[11.5,0],[9.5,1.3],[6,2.2],[-11,2]].map(p=>[u+p[0],v+p[1]]),t=[[-11.6,-2.9],[6.5,-3.1],[10.8,-1.9],[13.4,0],[10.8,1.9],[6.5,3.1],[-11.6,2.9]].map(p=>[u+p[0],v+p[1]]),md=b.map((p,i)=>mix(p,t[i],.38));solid(b,14,1);
sprite(b,230,c=>{const seam=(c,q)=>{planks(4,.3)(c,q);ribs(Math.max(2,(q[1][0]-q[0][0])/30|0),.12)(c,q);rust(c,q,34)};
  prism(c,b,0,38,'#6f3526',{top:md,deco:seam,open:1});prism(c,md,38,98,'#3f5454',{top:t,deco:(c,q,s)=>{seam(c,q);if(s==='v'&&q[1][0]-q[0][0]>200){for(let i=0;i<8;i++){if(i>2&&i<7)continue;const m=mix(mix(q[0],q[1],.1+i*.115),mix(q[3],q[2],.1+i*.115),.52);c.fillStyle='#14100d';c.beginPath();c.ellipse(m[0],m[1],4.6,5.4,0,0,7);c.fill();if(i%3!==1){c.fillStyle='#e0a656';c.beginPath();c.ellipse(m[0],m[1],3,3.8,0,0,7);c.fill()}}
    const A=(x,y)=>mix(mix(q[0],q[1],x),mix(q[3],q[2],x),y);poly(c,[A(.86,.05),A(.97,.1),A(.98,.5),A(.93,.7),A(.88,.45)],'#120d0a','#8a4a2e',2)}},tc:'#5d4a39'});
  for(let i=0;i<t.length;i++)if(i!==3)line(c,I(...t[i],98),I(...t[(i+1)%t.length],98),'#8d7f68',3);
  const w=(q,n)=>{for(let i=0;i<n;i++){const A=(s,k)=>mix(mix(q[0],q[1],s),mix(q[3],q[2],s),k),s=(i+.2)/n;poly(c,[A(s,.45),A(s+.6/n,.45),A(s+.6/n,.8),A(s,.8)],i%3===1?'#e0a656':'#1a1512')}};
  prism(c,box(u-6.8,v,6.4,4),98,138,'#8f8673',{deco:(c,q,s)=>{rust(c,q,16);w(q,s==='v'?7:4)}});prism(c,box(u-7.4,v,4,3.2),138,168,'#847b69',{deco:(c,q,s)=>{rust(c,q,9);w(q,s==='v'?5:3)}});
  prism(c,ring(u-8.6,v,.8,14),168,204,'#6f3526',{deco:planks(3)});for(let i=0;i<5;i++)prism(c,box(u-1+i*1.5+rnd(),v+rnd()*2-1,1,.9),98,110+rnd()*16,SCRAP[i]);
  const m=I(u+4,v,98);line(c,m,[m[0]+16,m[1]-104],'#2f2620',6);line(c,[m[0]-20,m[1]-70],[m[0]+42,m[1]-70],'#2f2620',4);line(c,[m[0]+16,m[1]-102],I(...t[3],98),'rgba(25,18,14,.8)',1.2);
  const n=I(...mix(t[5],t[6],.24),78);c.save();c.transform(1,.5,0,1,n[0]-46,n[1]-16);c.font='400 23px "Saira Stencil One",sans-serif';c.fillStyle='#b9ab90';c.fillText('AGATHA',0,0);c.restore()},{pad:52});
 for(const k of[16,31]){const p=I(k,20.4);light(p[0],p[1],20,160,'255,175,100')}}

/* Town wall with two gates */
const T={u0:10,u1:50,v0:17,v1:51},inTown=(x,y)=>{const[u,v]=UV(x,y);return u>T.u0&&u<T.u1&&v>T.v0&&v<T.v1};
fence([10,17],[13.5,17],46,62,SCRAP);fence([37.5,17],[50,17],46,62,SCRAP);fence([10,17],[10,51],46,62,SCRAP);
fence([10,51],[28.5,51],36,50,SCRAP);fence([33.5,51],[50,51],36,50,SCRAP);fence([50,17],[50,32],36,50,SCRAP);fence([50,37],[50,51],36,50,SCRAP);
const tower=(u,v,txt)=>{const b=box(u,v,1.3,1.3);solid(b,3,1);const p=I(u,v);light(p[0],p[1]+14,88,210,'255,185,105');sprite(b,122,c=>{for(const[a,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])prism(c,box(u+a*.5,v+d*.5,.22,.22),0,74,'#4b3c30');line(c,I(u-.5,v+.5,8),I(u+.5,v+.5,66),'#3a2e25',3);line(c,I(u+.5,v+.5,8),I(u+.5,v-.5,66),'#2f251e',3);prism(c,box(u,v,1.7,1.7),74,96,'#6d5a43',{deco:(c,q)=>{planks(3,.4)(c,q);rust(c,q,3)}});prism(c,box(u,v,1.9,1.9),108,114,'#5f3a2a');const q=I(u+.7,v+.7,90);c.fillStyle='#ffe2a4';c.beginPath();c.arc(q[0],q[1],5,0,7);c.fill()},{fade:false,pad:10})};
tower(28,51);tower(34,51);tower(50,31.4);tower(50,37.6);

const TANK=I(30,36.4),POOL=I(33.4,39.8);
{const[u,v]=UV(...TANK),b=ring(u,v,1.7,18);solid(b,10,1);sprite(b,150,c=>{prism(c,ring(u,v,1.85,18),0,10,'#6a655d');for(const[a,d]of[[-1,-1],[1,-1],[-1,1],[1,1]])prism(c,box(u+a,v+d,.26,.26),10,62,'#3f352d');line(c,I(u-1,v+1,14),I(u+1,v+1,58),'#3f352d',2);line(c,I(u+1,v+1,14),I(u-1,v+1,58),'#5a4c40',2);prism(c,ring(u,v,.3,10),10,62,'#71402c');prism(c,ring(u,v,1.6,20),60,118,'#8c6d43',{deco:(c,q)=>{planks(4,.3)(c,q);rust(c,q,3)}});prism(c,ring(u,v,1.7,20),118,134,'#6b3b2a',{top:ring(u,v,.25,20)});const n=I(u+1.13,v+1.13,80);c.font='400 17px "Saira Stencil One",sans-serif';c.fillStyle='#e2d5b8';c.textAlign='center';c.fillText('WATER',n[0],n[1])})}
{const[u,v]=UV(...POOL),b=ring(u,v,1.7,20);solid(b,6);poly(G,b.map(p=>I(...p)),'#2a221c');sprite(b,10,c=>{const a=I(u,v);c.lineWidth=8;c.strokeStyle='#5f594f';c.beginPath();c.ellipse(a[0],a[1]-4,56,28,0,0,7);c.stroke();c.lineWidth=3;c.strokeStyle='#8f8778';c.beginPath();c.ellipse(a[0],a[1]-8,57,28.5,0,0,7);c.stroke()},{noshadow:1,key:POOL[1]-20,pad:12})}

const stall=(u,v,c1,c2)=>{const b=box(u,v,3.4,1.1);solid(b,8);sprite(box(u,v,3.6,1.6),86,c=>{prism(c,b,0,24,'#5f4836',{deco:planks(3,.4),tc:'#86694a'});for(let i=0;i<11;i++){const p=I(u-1.5+i*.3,v+(rnd()-.5)*.6,24);c.fillStyle=['#8a4a35','#a08243','#5d7a74','#a79a80'][i%4];c.fillRect(p[0]-3,p[1]-6,6,7)}
  for(const[a,d]of[[-1.7,-.7],[1.7,-.7],[-1.7,.7],[1.7,.7]])line(c,I(u+a,v+d,0),I(u+a,v+d,d<0?82:64),'#33291f',2.6);
  for(let i=0;i<8;i++){const j=rnd()*5;poly(c,[I(u-1.9+i*.475,v-.9,84),I(u-1.425+i*.475,v-.9,84),I(u-1.425+i*.475,v+1.1,62-j),I(u-1.9+i*.475,v+1.1,62-j)],i%2?c1:c2,'rgba(25,16,10,.4)',.8)}},{pad:10});const p=I(u,v+1.4);light(p[0],p[1],40,120,'255,170,95')};
stall(38.5,36.5,'#8a4732','#a3977c');stall(27,42.5,'#4f6a66','#a3977c');stall(38,43.5,'#8f7440','#5b4a3c');

/* Roofless concrete ruin in the east corner */
{const g=[[40,40.5],[48,40.5],[48,47.5],[40,47.5]];poly(G,g.map(p=>I(...p)),'#6a655c');for(let i=0;i<30;i++){const p=I(40+rnd()*8,40.5+rnd()*7);G.fillStyle='rgba(40,34,28,.5)';G.fillRect(p[0],p[1],4+rnd()*9,2+rnd()*3)}
 const cc=['#807a6e','#767065','#8a8375'];fence([40,40.5],[48,40.5],34,72,cc,{ruin:1});fence([40,40.5],[40,43],24,60,cc,{ruin:1});fence([40,45.5],[40,47.5],20,44,cc,{ruin:1});fence([48,40.5],[48,47.5],14,40,cc,{ruin:1});fence([42.5,47.5],[48,47.5],14,34,cc,{ruin:1});scrap(46.6,42,1.1);scrap(41.3,46.6,.7)}

const C=(u,v,w,d,col)=>cont(...I(u,v),w,d,col);C(12.2,30.5,2.2,4,'#75442f');C(46.5,36.7-1.9-3.2,2.1,0.1,'#444444');C(24.5,47.8,4,2.2,'#4c605d');C(45.8,20,4.6,2.2,'#77633e');C(39.8,20,4,2.2,'#6b3b2a');
for(const[u,v,c]of[[24.8,29.7,'#75442f'],[25.2,30.5,'#77633e'],[28,31.2,'#47605d'],[39,31.6,'#75442f'],[22.8,40.5,'#77633e'],[36.4,47.6,'#47605d'],[37.1,48.3,'#75442f'],[12.4,42.4,'#75442f'],[48.6,39,'#47605d'],[26.2,50,'#75442f']])barrel(...I(u,v),c);
for(const[u,v]of[[25.7,25],[25.7,26.4],[38.3,24.4],[22.9,34.4],[35,48],[12,24],[21.8,49.4],[48.2,31.4]])crate(...I(u,v),1.1,'#7a5c40');
for(const[u,v,k]of[[12,21.5,1.2],[27,22.4,.8],[48,22,1.2],[11.8,49,1],[38.7,49.2,1],[23.2,44.5,.7],[39,39,.7]])scrap(u,v,k);
for(const[u,v]of[[25,33.4],[38,32.6],[25,45.6],[36.5,41],[22.8,37]])lamp(...I(u,v));for(const[u,v]of[[27.5,38],[33,34.4],[30.6,42.4]])lamp(...I(u,v),1);
fire(22.6,46.5);fire(41.8,37.6);tent(45.8,34.4+3.2+1.2-.2,'#6f6348');

/* Wastes */
boat(56,24,1.5,'#6a4431');boat(66,48,1.2,'#4c5f5c',-1);boat(4,38,1.4,'#75603c',-1);boat(44,60,1.5,'#5c4a3b');boat(22,62,1.1,'#6a4431',-1);boat(20,8,1.2,'#4c5f5c');
{const[cx,cy]=I(63,60);for(let i=0;i<8;i++){const x=cx-170+i*48,y=cy-34+i*12,k=1-Math.abs(i-3.2)/7,h=92*k,hw=46*k+8;for(const s of[-1,1]){const p=[x+s*hw*.8,y-s*hw*.42],[u,v]=UV(...p),b=ring(u,v,.2,6);solid(b,3);sprite(b,h+8,c=>{for(const[w,q]of[[9,'#5f5546'],[6,'#b5a88d']]){c.strokeStyle=q;c.lineWidth=w*(.6+.4*k);c.beginPath();c.moveTo(...p);c.quadraticCurveTo(p[0]+s*12,p[1]-h*.9,p[0]-s*hw*.62,p[1]-h);c.stroke()}},{pad:52,fade:false})}}}
// wrecker camp
{const u=22,v=74;fire(u,v);tent(u-3.4,v-2,'#5f4a3a');tent(u+1.2,v-4,'#6f6348');tent(u-3,v+3,'#54564a');scrap(u+4,v-1.5,1.1);scrap(u+3.4,v+3.6,.9);barrel(...I(u-1.5,v-3.4),'#75442f');fence([u+5.5,v-5],[u+5.5,v-.6],24,40,SCRAP);fence([u+5.5,v+2],[u+5.5,v+5],24,40,SCRAP);crate(...I(u+1.7,v+2.8),1.1,'#7a5c40')}
for(const[u,v,k]of[[54,42,1],[58,30,.8],[70,56,1.1],[36,66,1],[14,58,.9],[5,26,.9],[38,8,1]])scrap(u,v,k);
for(const[u,v,k,c]of[[57,44,1.1],[60,34,.9,'#7d6a4c'],[50,66,1.2],[30,69,1,'#6b4a52'],[12,64,1.1,'#7d6a4c'],[4,30,1],[3,46,1.2,'#6b4a52'],[44,10,1,'#7d6a4c'],[30,6,1.1],[72,48,1],[56,14,1.1,'#6b4a52'],[69,64,1.2]])coral(...I(u,v),k,c||'#80503d');

/* Crates to search */
const ITEMS={f:'Coral filter',riv:'Rivets',har:'Harpoons',bnd:'Bandage',com:'Compass with no needle',let:"Sailor's letter"};
const loot=(u,v,nm,items)=>{const[x,y]=I(u,v),o=crate(x,y,1.2,'#a04a2c',28);loots.push({x,y,nm,items,o,done:false})};
loot(22.9,24.7,'Anchor strongbox',{riv:12,bnd:1});loot(47.3,29.4,'Stores locker',{gun:1,har:9});loot(20.9,38.9+1,'Bunk trunk',{com:1,bnd:1});
loot(43.6,42.4,'Crate in the ruin',{f:1,riv:8});loot(66,60.2,'Crate under the whale',{f:1,let:1,bnd:1});loot(20.2,71.4,'Wrecker stash',{f:1,riv:14,har:4});

const made=feet.slice(),clear=(x,y)=>made.every(([P])=>P.every(p=>gd(x,y,...p)>74))&&!roads.has(hexAt(x,y));
for(let i=0;i<210;i++){const a=i/210*6.283,x=1600+Math.cos(a)*(1500+rnd()*90),y=900+Math.sin(a)*(780+rnd()*60);if(y>70&&y<H-10&&x>20&&x<W-20&&clear(x,y))rock(x,y,.7+rnd()*1.8,18+rnd()*62,['#7d705d','#6c6152','#8b7c65'][rnd()*3|0])}
for(let i=0;i<150;i++){const a=rnd()*6.28,k=Math.sqrt(rnd())*.93,x=1600+Math.cos(a)*1450*k,y=900+Math.sin(a)*750*k;if(!inTown(x,y)&&!inTown(x,y+40)&&clear(x,y))rock(x,y,.3+rnd()*.9,7+rnd()*30,['#7d705d','#6c6152','#8b7c65'][rnd()*3|0])}

for(const[P,h]of shadows){const q=P.map(p=>[p[0]+h*.8,p[1]-h*.08]);poly(G,hull([...P,...q]),'rgba(26,17,12,.36)')}
G.globalAlpha=.75;G.fillStyle=G.createPattern(NOISE,'repeat');G.fillRect(0,0,W,H);G.globalAlpha=1;
