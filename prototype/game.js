// the hex grid is always there: painted once into the ground, only where you can stand
G.beginPath();for(let n=0;n<N;n++)if(!block[n])hexOn(G,n);G.strokeStyle='rgba(22,14,8,.3)';G.lineWidth=.9;G.stroke();

/* Line of sight: house walls, fences and tall props stop bullets, crates and barrels do not */
const SEG=[...walls.filter(([a,b])=>gd(...a,...b)>2)];for(const[P,,tall]of feet)if(tall)P.forEach((a,i)=>SEG.push([a,P[(i+1)%P.length]]));
const los=(a,b)=>{const p=cen(a),q=cen(b);return!SEG.some(([c,d])=>crossS(p,q,c,d))};

/* ================= Actors ================= */
const occ=new Map();
const taken=(n,who)=>{const o=occ.get(n);return!!o&&o!==who};
const PX=[[32,0],[16,27.7],[-16,27.7],[-32,0],[-16,-27.7],[16,-27.7]]; // six steps in true ground units
class Man{constructor(n,o={}){Object.assign(this,{n,path:[n],i:0,t:0,run:false,rn:0,ph:0,mv:0,a:1.2,face:1.2,col:'#a5502f',hat:0,name:'',say:'',sayT:0,sp:1,aim:0,fall:0,wait:0,jam:0,hp:1,max:1,claim:-1,...o});[this.x,this.y]=cen(n)}
  get moving(){return this.i<this.path.length-1}
  get dest(){return this.path[this.path.length-1]}
  put(n){this.n=n;this.path=[n];this.i=this.t=0;this.claim=-1;[this.x,this.y]=cen(n)}
  smooth(i){const p=this.path,b=cen(p[i]);if(!i||i===p.length-1)return b;const a=cen(p[i-1]),c=cen(p[i+1]);return[(a[0]+2*b[0]+c[0])/4,(a[1]+2*b[1]+c[1])/4]}
  go(to,goal){if(this.dead)return;if(!goal&&taken(to,this))to=around(to,this);const mid=this.claim>=0&&this.moving,s=mid?this.path[this.i+1]:this.n,r=find(s,to,goal,this.online?null:this);if(mid)this.path=[this.path[this.i],...r];else{this.path=r;this.t=0;this.claim=-1}this.i=0}
  halt(){this.path.length=Math.min(this.path.length,this.i+(this.claim>=0?2:1))}
  // a hex is claimed before stepping onto it, so two actors never share one
  enter(){const nx=this.path[this.i+1];if(!this.online&&taken(nx,this)){const to=this.dest;this.halt();this.t=0;if(nx!==to&&this.jam++<6){this.wait=this.me?0:.15+Math.random()*.35;this.again=to}return false}this.claim=nx;occ.set(nx,this);this.jam=0;return true}
  step(dt){const spd=(this.run?6:2.5)*this.sp;if(this.wait>0)this.wait-=dt;else if(this.again!==undefined){const g=this.again;this.again=undefined;if(!this.moving)this.go(g)}
    let L;if(this.moving&&this.claim<0)this.enter();
    if(this.moving&&this.claim>=0){this.t+=dt*spd;while(this.t>=1){this.t-=1;if(occ.get(this.n)===this)occ.delete(this.n);this.i++;this.n=this.path[this.i];this.claim=-1;occ.set(this.n,this);this.on?.();if(!this.moving||!this.enter()){this.t=0;break}}}
    if(this.claim>=0){const a=this.smooth(this.i),b=this.smooth(this.i+1);L=mix(a,b,this.t);if(this.aim<=0)this.face=Math.atan2((b[1]-a[1])*2.31,b[0]-a[0])}else L=cen(this.n);
    const go=this.claim>=0,k=1-Math.exp(-dt*15),ox=this.x,oy=this.y;this.x+=(L[0]-this.x)*k;this.y+=(L[1]-this.y)*k;const v=gd(ox,oy,this.x,this.y);this.rn+=((this.run&&go?1:0)-this.rn)*(1-Math.exp(-dt*9));this.ph+=v*(.19-.085*this.rn);this.mv+=((go?1:0)-this.mv)*(1-Math.exp(-dt*11));
    let d=this.face-this.a;d=Math.atan2(Math.sin(d),Math.cos(d));this.a+=d*(1-Math.exp(-dt*14));if(this.aim>0)this.aim-=dt;if(this.sayT>0&&(this.sayT-=dt)<=0)this.say='';this.fall+=((this.dead?1:0)-this.fall)*(1-Math.exp(-dt*8));if(this.dead&&this.fall<.02)this.fall=.02}
  speak(t){this.say=t;this.sayT=3.5+t.length*.06}}
function around(to,who){const q=[to],s=new Set(q);while(q.length){const n=q.shift();if(free(n)&&!taken(n,who))return n;for(let d=0;d<6;d++){const m=nb(n,d);if(m>=0&&!s.has(m)&&!(edge[n]>>d&1)){s.add(m);q.push(m)}}if(s.size>400)break}return to}

/* Figure built from 3D points (side, forward, up), so it turns smoothly.
   m.rn blends walk into run: lean, long stride, high knees, bent elbows, flying coat. */
function drawMan(c,x,y,m,k=1,time=0){
  if(m.fall>.03){c.save();c.translate(x,y);c.rotate(1.45*m.fall*(Math.cos(m.a)<0?-1:1));c.translate(-x,-y)}
  const F=[Math.cos(m.a),Math.sin(m.a)*.5],R=[-Math.sin(m.a),Math.cos(m.a)*.5],P=(s,f,z)=>[x+(R[0]*s+F[0]*f)*k,y+(R[1]*s+F[1]*f-z)*k],r=m.rn,mv=m.mv*(1-m.fall),w=v=>v*k;
  const A=(7.5+6.5*r)*mv,bob=(1-mv)*Math.sin(time*2+m.ph)*.35+mv*((1-r)*Math.abs(Math.cos(m.ph))*1.1+r*Math.abs(Math.sin(m.ph+.6))*4.4),ln=mv*(.8+7.5*r),hipz=23-2*r*mv,col=m.col;c.lineCap=c.lineJoin='round';
  const far=R[1]>0?-1:1,aim=m.aim>0;
  const leg=s=>{const q=m.ph+(s>0?0:Math.PI),f=Math.sin(q)*A,up=Math.max(0,Math.cos(q)),l=up*(3+8*r)*mv+r*mv*Math.max(0,-Math.sin(q))*8,h=P(s*3,0,hipz+bob),kn=P(s*3.4,f*.45+(2+6*r*up)*mv,12+l*.55+bob*.6+up*3*r),t=P(s*3.4,f-r*mv*Math.max(0,-Math.sin(q))*2,2.4+l),to=P(s*3.4,f+3.6,1.6+l-(r*Math.max(0,-Math.sin(q))*3));
    c.beginPath();c.moveTo(...h);c.lineTo(...kn);c.lineTo(...t);c.strokeStyle=s===far?'#231d19':'#3a3029';c.lineWidth=w(5.6);c.stroke();line(c,t,to,'#1c1512',w(4.8))};
  const gun=(h,f,z)=>{const L=m.gun===1?21:9,a=P(h,f-(m.gun?7:0),z),b=P(h,f+L,z+(aim?0:-6));line(c,a,b,'#15110f',w(m.gun?3.6:3.4));line(c,[a[0],a[1]-.8*k],[b[0],b[1]-.8*k],'#8d8678',w(1.1))};
  const arm=s=>{const q=m.ph+(s>0?Math.PI:0),f=Math.sin(q)*A*(.6+.25*r),S0=P(s*7,ln*.85,39+bob);let e,h;
    if(aim){e=P(s*7,6,35+bob);h=P(s*(s>0?3:2),s>0?12:(m.gun?17:12),36.5+bob)}else{e=P(s*9.2,ln*.6+f*.55-1.5-2*r,30+bob-r);h=P(s*(8.6-2.4*r),ln*.7+f*(.95-.1*r)+1+6*r,(21.5+11*r)+bob+(r*Math.sin(q)*4))}
    if(m.gun>=0&&s>0&&far===1)aim?gun(3,14,36.5+bob):0;c.beginPath();c.moveTo(...S0);c.lineTo(...e);c.lineTo(...h);c.strokeStyle=sh(col,s===far?.5:.82);c.lineWidth=w(5);c.stroke();c.fillStyle=m.skin||'#a9775a';c.beginPath();c.arc(...h,w(2.4),0,7);c.fill();
    if(m.gun>=0&&s>0&&(!aim||far!==1))aim?gun(3,14,36.5+bob):line(c,h,[h[0]+F[0]*8*k,h[1]+(F[1]*8+4)*k],'#15110f',w(3))};
  const pack=()=>poly(c,hull([[-4.6,-4,26],[4.6,-4,26],[-4.6,-4,39],[4.6,-4,39],[-4.2,-8.5,27],[4.2,-8.5,27],[-4.2,-8.5,37],[4.2,-8.5,37]].map(p=>P(p[0],p[1]+ln*.7,p[2]+bob))),'#4f4032','#1d1612',w(1));
  if(m.fall<.5){c.fillStyle='rgba(20,12,8,.4)';c.beginPath();c.ellipse(x+3*k,y,w(12-r*2),w(5.6-r),0,0,7);c.fill()}
  leg(far);arm(far);leg(-far);if(F[1]>0&&!m.nopack)pack();
  const sw=Math.sin(m.ph)*A*.2,tl=-7*r*mv,B=hull([[-6.6,-2.6,42],[6.6,-2.6,42],[-6.6,3,42],[6.6,3,42],[-7.6,-4.4-sw+tl,17+3*r],[7.6,-4.4+sw+tl,17+3*r],[-7.6,4.4+sw+tl*.3,17],[7.6,4.4-sw+tl*.3,17]].map(p=>P(p[0],p[1]+(p[2]>30?ln:0),p[2]+bob)));
  const g=c.createLinearGradient(x-9*k,0,x+10*k,0);g.addColorStop(0,sh(col,1.05));g.addColorStop(.55,sh(col,.82));g.addColorStop(1,sh(col,.48));poly(c,B,g,sh(col,.28),w(1));
  if(F[1]>-.1)line(c,P(0,3.4+ln,41+bob),P(0,4.6,18+bob),sh(col,.42),w(1.1));
  line(c,P(-7.2,2+ln*.3,26+bob),P(7.2,2+ln*.3,26+bob),'#1f1713',w(2.2));
  if(F[1]<=0&&!m.nopack)pack();arm(-far);
  const N0=P(0,ln*1.05,43.4+bob);c.fillStyle=m.scarf||'#8f8166';c.beginPath();c.ellipse(N0[0],N0[1],w(6),w(3.4),0,0,7);c.fill();c.strokeStyle='rgba(20,12,8,.6)';c.lineWidth=w(.8);c.stroke();
  const hd=P(0,ln*1.25+.6,50+bob-r*mv),q=w(5.2);c.fillStyle=m.hair||'#2b1f19';c.beginPath();c.arc(hd[0],hd[1],q,0,7);c.fill();
  if(F[1]>-.33){c.save();c.beginPath();c.arc(hd[0],hd[1],q,0,7);c.clip();c.fillStyle=m.skin||'#a9775a';c.beginPath();c.ellipse(hd[0]+F[0]*2.2*k,hd[1]+w(1.2+F[1]*1.6),w(4.6),w(5),0,0,7);c.fill();for(const s of[-1,1]){const e=P(s*2.1,5+ln*1.25,50.4+bob-r*mv);c.fillStyle='#150d0a';c.beginPath();c.arc(e[0],e[1],w(.85),0,7);c.fill()}if(m.hat===3){c.fillStyle='#3c3a36';c.fillRect(hd[0]-w(6),hd[1]+w(.8),w(12),w(6))}c.restore()}
  if(m.hat===0){const q=[hd[0],hd[1]-w(2.6)];c.fillStyle='#8a7350';c.strokeStyle='#2d2018';c.lineWidth=w(.9);c.beginPath();c.ellipse(q[0],q[1],w(9.6),w(4.4),0,0,7);c.fill();c.stroke();c.beginPath();c.ellipse(q[0],q[1]-w(3.4),w(5),w(4.2),0,Math.PI,0);c.lineTo(q[0]+w(5),q[1]-w(.4));c.ellipse(q[0],q[1]-w(.4),w(5),w(2),0,0,Math.PI);c.closePath();c.fillStyle='#99805a';c.fill();c.stroke()}
  else if(m.hat===1||m.hat===3){c.fillStyle=m.hat===3?'#5a2f22':sh(col,.7);c.beginPath();c.arc(hd[0],hd[1]-w(.8),w(6.1),Math.PI*.98,Math.PI*2.02);c.fill();c.strokeStyle='#1a120e';c.lineWidth=w(.9);c.stroke()}
  else if(m.hat===2)line(c,P(-5.2,2+ln*1.25,52.5+bob),P(5.2,2+ln*1.25,52.5+bob),'#4a6a66',w(2.6));
  if(m.fall>.03)c.restore()}

/* Reef scuttler: a dog-sized land crab with barnacles on its back */
function drawCrab(c,x,y,m,time){
  c.save();c.translate(x,y);if(m.fall>.03)c.scale(1,1-1.6*m.fall);const F=[Math.cos(m.a),Math.sin(m.a)*.5],R=[-Math.sin(m.a),Math.cos(m.a)*.5],k=m.size||1,P=(s,f,z)=>[(R[0]*s+F[0]*f)*k,(R[1]*s+F[1]*f-z)*k],b=Math.sin(m.ph*2)*1.2*m.mv+Math.sin(time*2+m.ph)*.4,hit=m.aim>0?Math.sin(Math.min(1,m.aim*3)*3.14)*7:0;c.lineCap=c.lineJoin='round';
  c.fillStyle='rgba(20,12,8,.42)';c.beginPath();c.ellipse(2,1,24*k,11*k,0,0,7);c.fill();
  const legs=[];for(const s of[-1,1])for(let i=0;i<4;i++){const q=m.ph*1.5+i*1.7+(s>0?1.5:0),f=(i-1.8)*6,l=Math.max(0,Math.sin(q))*5*m.mv;legs.push([P(s*10,f*.7,10+b),P(s*19,f+Math.cos(q)*3*m.mv,17+b+l),P(s*26,f*1.35+Math.cos(q)*5*m.mv,l)])}
  const seg=(p,w,col)=>{c.beginPath();c.moveTo(...p[0]);for(let i=1;i<p.length;i++)c.lineTo(...p[i]);c.strokeStyle='#17100d';c.lineWidth=(w+1.8)*k;c.stroke();c.strokeStyle=col;c.lineWidth=w*k;c.stroke()};
  for(const l of legs)seg(l,3.2,l[2][1]<0?'#4d3a31':'#6d5143');
  const claw=s=>{const e=P(s*17,14,12+b),h=P(s*11,23+hit*(s>0?1:.4),13+b+hit*.4);seg([P(s*11,8,11+b),e,h],4.6,'#7d5644');const a=P(s*13,33+hit,16+b),d=P(s*6,32+hit,11+b);seg([h,a],5,'#93644b');seg([h,d],3.6,'#7d5644')};
  const front=F[1]>0;if(!front){claw(-1);claw(1)}
  const O=(r,z,t)=>Array.from({length:16},(_,i)=>{const a=i/16*6.283;return P(Math.cos(a)*r*1.12,Math.sin(a)*r*.86-1,z+b)});
  poly(c,hull([...O(13,6),...O(15,11)]),'#54392d','#17100d',1.4);poly(c,hull([...O(15,11),...O(9.5,19)]),m.col,'#17100d',1.2);poly(c,O(9.5,19),sh(m.col,1.22));
  for(const[s,f,r]of[[-6,-3,3],[4,-6,2.4],[7,2,2],[-2,3,1.8]]){const p=P(s,f,19+b);c.fillStyle='#a79a80';c.beginPath();c.ellipse(p[0],p[1]-1,r*k,r*.8*k,0,0,7);c.fill();c.fillStyle='#241a15';c.beginPath();c.arc(p[0],p[1]-1.6,r*.35*k,0,7);c.fill()}
  for(const s of[-1,1]){const p=P(s*4,12,14+b),q=P(s*4.6,14.5,21+b);line(c,p,q,'#54392d',2*k);c.fillStyle='#e0b24e';c.beginPath();c.arc(q[0],q[1],2*k,0,7);c.fill();c.fillStyle='#120b08';c.beginPath();c.arc(q[0]+F[0],q[1]+.4,.9*k,0,7);c.fill()}
  if(front){claw(-1);claw(1)}c.restore()}

/* ================= State ================= */
const GUNS=[{n:'Rivet pistol',ap:3,d:[7,13],r:13,mag:8,am:'riv',acc:92,fall:4},{n:'Harpoon rifle',ap:5,d:[19,31],r:21,mag:3,am:'har',acc:100,fall:2.4}];
const AP=10,HP=60,COL=['#a5502f','#4a7672','#a88443','#6e5c80','#66774a','#8d5a60'];
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem('kv.'+k);localStorage.setItem('kv.'+k,v)}catch{return null}};
const uvHex=(u,v)=>near(...I(u,v));
const me=new Man(uvHex(31,46.5),{me:true,col:COL[(+store('col')||0)%6],name:store('name')||'',hp:HP,max:HP,gun:0});
let playing=false,ap=AP,rest=0,winded=false,hurtT=99,want=null,room=null,runOn=false,runOnce=false,cost=[2,3,4].includes(+store('cost'))?+store('cost'):3,quest=0,wet=0,target=null,down=0,mute=store('mute')==='1';
const bag={riv:16,bnd:1},has=k=>bag[k]||0,add=(k,n=1)=>{bag[k]=has(k)+n;if(bag[k]<=0)delete bag[k]};
const mag=[8,0],own=[true,false];
const bots=[],others=new Map(),foes=[],drops=[],fx=[],shots=[],puffs=[];
const npc=(u,v,o)=>{const m=new Man(uvHex(u,v),{npc:true,nopack:true,...o});m.a=m.face=o.a??1.2;return m},hp=(i,a,b)=>[houses[i].u0+a,houses[i].v0+b];
const NPCS=[
 npc(27.6,40,{name:'Tobias, water warden',col:'#4c6670',hat:1,skin:'#b98a69',a:.6,talk:()=>quest===2?{t:'Hear that? Dripping. Best band in town.',o:[['Enjoy it, Tobias']]}:quest===1?(has('f')>=3?{t:'Three filters, barely chewed. Hand them over before I wake up.',o:[['Give three filters',water],['Not yet']]}:{t:`That's ${has('f')} of three. Try the ruin by the east wall, the whale bones past the east gate, and the wrecker camp down south. Bring rivets for the last one.`,o:[['On it']]}):{t:'The still is dead. Salt ate the filters. Find me three coral ones and the town drinks.',o:[["I'll find them",()=>{quest=1;goals();log('New job: find three coral filters.')}],['Not now']]}}),
 npc(...hp(0,3,1.35),{name:'Mara, the Anchor',col:'#7a3a44',hat:2,hair:'#4d2218',skin:'#c4987a',talk:()=>({t:quest===2?'Real water. The soup is almost a drink now.':'Soup with fish, or soup without. The second one is hot water and costs more.',o:[['What about the ship?',()=>say2("The Agatha? Twenty years waiting for the tide. We haven't told her."),1],['Later']]})}),
 npc(...hp(1,5,3.6),{name:'Lott, mechanic',col:'#8a6d3a',hat:1,skin:'#7d553e',talk:()=>has('riv')<10?{t:"You're light on rivets. Take a handful. Aim for the soft bits.",o:[['Take 16 rivets',()=>{add('riv',16);log('+16 rivets');hud()}]]}:{t:'I fix anything except people. People I can oil.',o:[['Any better guns?',()=>say2('Harpoon rifle, in the Stores locker. Five action points a shot. Worth all five.'),1],['Bye']]}}),
 npc(...hp(4,4.4,2.6),{name:'Doc Fenn',col:'#8f8a7a',hat:2,skin:'#94694e',talk:()=>({t:me.hp<HP?'You leak. Sit down.':'Nothing is falling off you. Rare day.',o:me.hp<HP?[['Patch me up',()=>{me.hp=HP;log('Doc Fenn patched you up.');hud()}],['It can wait']]:[['Bye, Doc']]})}),
 npc(35.6,49.4,{name:'Yuna, mapmaker',col:'#5b6a45',hat:0,skin:'#a9775a',a:2.2,talk:()=>({t:"I'm mapping the sea. Without the sea it's a hole with details. Good details, though.",o:[["What's outside?",()=>say2('Scuttlers east, by the whale. Wreckers south, by their fire. Neither wants to be on the map.'),1],['Good luck']]})})];
function water(){add('f',-3);quest=2;goals();log('The still wakes up. The square lights come on.');for(const o of[NPCS[0],...bots.slice(0,5)])o.speak(['Water!','It runs!','Tobias, you did it!','Get buckets!'][Math.random()*4|0])}

const crab=(u,v,big)=>({kind:'crab',u,v,o:{name:big?'Old scuttler':'Scuttler',col:big?'#6d3c2c':'#7a5b48',size:big?1.35:1,hp:big?46:24,max:big?46:24,sp:big?.72:.8,dm:big?[7,12]:[4,8]}});
const rogue=(u,v)=>({kind:'man',u,v,o:{name:'Wrecker',col:['#4d3b30','#57432f','#3f4038'][Math.random()*3|0],hat:3,scarf:'#6b2f20',gun:0,hp:34,max:34,sp:.82,dm:[3,7]}});
for(const s of[crab(59,57),crab(63,63),crab(67,57),crab(60,62,1),crab(58,38),crab(63,40),crab(66,36),crab(5,34),crab(6,42),rogue(23.6,72),rogue(20.4,75.6),rogue(24.4,75.6),rogue(27,71)]){const f=new Man(uvHex(s.u,s.v),{foe:true,kind:s.kind,cd:1,think:Math.random()*2,...s.o});f.home=f.n;foes.push(f)}

const NAMES=['Salt','Rusty','Buoy','Gull','Calm','Bitts','Bell','Pilot','Mate','Seal','Marlin','Tern','Deck','North','Hold','Bosun','Keel','Splice'],LINES=['Seen my boots?','Rope for soup, fair trade.','Salt in the tea again.','They say the tide is due Thursday.','Just walking.','Shut the gate behind you.'];
const reach=[];{const q=[me.n],s=new Set(q);while(q.length){const n=q.pop();reach.push(n);for(let d=0;d<6;d++){const m=nb(n,d);if(free(m)&&!(edge[n]>>d&1)&&!s.has(m)){s.add(m);q.push(m)}}}}
const town=reach.filter(n=>inTown(...cen(n))),anyTown=()=>town[Math.random()*town.length|0];
function occupy(){occ.clear();for(const m of all())if(!m.dead){occ.set(m.n,m);if(m.claim>=0)occ.set(m.claim,m)}}
const all=()=>[me,...NPCS,...foes,...bots,...others.values()];
function addBots(n){occupy();for(let i=0;i<n&&bots.length<60;i++){const b=new Man(around(anyTown()),{bot:true,name:NAMES[Math.random()*NAMES.length|0],col:COL[Math.random()*6|0],hat:Math.random()*3|0,think:Math.random()*3});bots.push(b);occ.set(b.n,b)}tests();status()}

/* ================= Online: send intent, every client walks the path itself ================= */
let sayN=0,sayTxt='',shotN=0,shotAt=0,myPeer='';
function net(){if(room&&playing)room.presence({n:me.name,c:COL.indexOf(me.col),at:me.n,to:me.dest,r:me.run?1:0,s:sayTxt,k:sayN,g:me.gun,f:shotN,ft:shotAt,x:me.dead?1:0}).catch(()=>{})}
const clean=s=>String(s??'').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,'').slice(0,90);
const okHex=n=>Number.isInteger(n)&&n>=0&&n<N&&!block[n];
function peers(ch){for(const p of ch.left)others.delete(p.peer);for(const p of ch.peers)if(p.sameTab)myPeer=p.peer;
  for(const p of[...ch.joined,...ch.updated]){if(p.sameTab||p.kind!=='viewer')continue;const d=p.presence;if(!okHex(d.at)||!okHex(d.to))continue;let m=others.get(p.peer);const first=!m;
    if(!m){m=new Man(d.at,{online:true,peer:p.peer});others.set(p.peer,m);log(`${clean(d.n).slice(0,14)||'Someone'} walks into town.`)}
    m.name=clean(d.n).slice(0,14)||'No name';m.col=COL[d.c]||COL[0];m.run=!!d.r;m.gun=d.g===1?1:0;m.dead=!!d.x;
    if(hdist(m.n,d.at)>8)m.put(d.at);if(m.dest!==d.to)m.go(d.to);m.sp=hdist(m.n,d.at)>2?1.35:1;
    if(d.f!==m.f){m.f=d.f;if(!first&&okHex(d.ft)){const t=cen(d.ft);m.aim=.8;m.face=Math.atan2((t[1]-m.y)*2,t[0]-m.x);tracer(m,[t[0],t[1]-20])}}
    if(d.k!==m.k){m.k=d.k;if(!first&&d.s){m.speak(clean(d.s));log(`${m.name}: ${clean(d.s)}`)}}}
  status()}
let link='wait';
function status(){const n=others.size;$('net').textContent=(link==='on'?(n?`Online: you and ${n} more`:'Online: just you so far'):link==='wait'?'Connecting…':'Solo mode')}
(async()=>{try{room=await window.claude?.use?.('room')??null}catch{room=null}if(!room){link='off';status();return}
  const dead=()=>{room=null;link='off';others.clear();status()};room.onPeers(peers,dead);room.onConnection(c=>{link=c?'on':'wait';if(c)net();status()},dead)})();

/* ================= Combat ================= */
let AC=null;const wake=()=>{if(!mute&&!AC)try{AC=new AudioContext()}catch{}if(AC?.state==='suspended')AC.resume().catch(()=>{})};
function snd(f,len,vol,x,y){if(mute||!AC||AC.state!=='running')return;const d=gd(x,y,me.x,me.y),v=vol*clamp(1-d/900,0,1);if(v<.01)return;const n=AC.sampleRate*len|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n)**3;const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(AC.destination);s.start()}
const chance=(g,d,m)=>clamp(Math.round(g.acc-Math.max(0,d-3)*g.fall-(m.moving?12:0)),5,95);
const roll=([a,b])=>a+Math.round(Math.random()*(b-a));
const pop=(x,y,t,c='#f3e6cc')=>fx.push({x:x+(Math.random()-.5)*10,y:y-46,t,c,l:1.1});
const muzzle=m=>{const L=m.gun===1?36:24;return[m.x+Math.cos(m.face)*L,m.y+Math.sin(m.face)*L*.5-36.5]};
function tracer(m,to){const a=muzzle(m);shots.push({a,b:to,l:.13,h:m.gun===1});snd(m.gun===1?700:2400,m.gun===1?.32:.18,.5,m.x,m.y)}
const mid=t=>t.kind==='crab'?12:28;
function harm(t,n,from){t.hp-=n;pop(t.x,t.y,'-'+n,t===me?'#ff7a5c':'#ffd27a');for(let i=0;i<6;i++)puffs.push({x:t.x,y:t.y-mid(t),vx:(Math.random()-.5)*70,vy:-Math.random()*60,l:.45,c:t.kind==='crab'?'#8fa07a':'#8a2a1a',r:2.2});
  if(t===me){hurtT=0;$('hurt').style.opacity=.75;if(me.hp<=0)die()}else{t.mad=true;t.lost=0;for(const f of foes)if(!f.dead&&f.kind===t.kind&&hdist(f.n,t.n)<7)f.mad=true;if(t.hp<=0){t.dead=true;t.halt();t.claim=-1;t.back=50;if(target===t)target=null;log(`${t.name} is down.`);drops.push({n:t.n,items:t.kind==='man'?{riv:5+(Math.random()*6|0),...(Math.random()<.4?{bnd:1}:{})}:{riv:2+(Math.random()*4|0),...(Math.random()<.2?{bnd:1}:{})}})}}}
function die(){me.hp=0;me.dead=true;me.halt();me.claim=-1;me.path=[me.n];me.i=0;want=target=null;closeTalk();down=4;log('You go down. Someone drags you back to the clinic.');net()}
function ready(t){const g=GUNS[me.gun],d=hdist(me.n,t.n);return d<=g.r&&los(me.n,t.n)}
function reload(){const g=GUNS[me.gun],i=me.gun;if(me.dead||mag[i]>=g.mag)return false;if(!has(g.am)){log(`Out of ${ITEMS[g.am].toLowerCase()}.${i?'':' Lott has some.'}`);return false}if(ap<2){need=2;return false}spend(2);const n=Math.min(g.mag-mag[i],has(g.am));mag[i]+=n;add(g.am,-n);snd(1500,.09,.35,me.x,me.y);pop(me.x,me.y,'Reloaded');hud();goals();return true}
let need=0,gap=0;const spend=n=>{ap-=n;rest=.6};
function shoot(t){const g=GUNS[me.gun];if(me.dead||gap>0||!t||t.dead)return false;if(!mag[me.gun]){if(reload())gap=.5;else gap=.4;return false}if(ap<g.ap){need=g.ap;return false}
  const d=hdist(me.n,t.n),p=chance(g,d,me),hit=Math.random()*100<p;me.halt();spend(g.ap);mag[me.gun]--;gap=.35;me.aim=1.1;me.face=Math.atan2((t.y-me.y)*2,t.x-me.x);
  tracer(me,hit?[t.x,t.y-mid(t)]:[t.x+(Math.random()-.5)*50,t.y-Math.random()*10]);shotN++;shotAt=t.n;if(hit)harm(t,roll(g.d),me);else{pop(t.x,t.y,'Miss','#c9bda5');t.mad=true;t.lost=0}hud();net();return true}
// nearest enemy you can hit right now, preferring the marked one
function best(){if(target&&!target.dead&&ready(target))return target;let b=null,bd=1e9;for(const f of foes)if(!f.dead){const d=hdist(me.n,f.n)-(f.mad?3:0);if(d<bd&&ready(f)){bd=d;b=f}}return b}
let fireHeld=false,noT=0;
function fireNow(){const t=best();if(t){target=t;if(t!==want?.foe)want=null;shoot(t)}else if(noT<=0){noT=1.5;log('No target in sight.')}}
function brain(f,dt){if(f.dead){if((f.back-=dt)<0&&gd(...cen(f.home),me.x,me.y)>520){f.dead=false;f.fall=0;f.hp=f.max;f.mad=false;f.put(around(f.home,f))}return}
  f.cd-=dt;f.think-=dt;const d=hdist(f.n,me.n),safe=me.dead||!playing||inTown(me.x,me.y);
  if(!f.mad){f.run=false;if(f.think<0){f.think=.4+Math.random()*.3;if(!safe&&d<=(f.kind==='crab'?8:10)&&los(f.n,me.n)){f.mad=true;f.lost=0;pop(f.x,f.y,'!','#ff7a5c');return}
      if(!f.moving&&Math.random()<.18)f.go(reach[0]&&around(nbr(f.home,4),f))}return}
  if(safe||hdist(f.n,f.home)>26){f.mad=false;f.run=false;f.hp=Math.min(f.max,f.hp+6);f.go(f.home);return}
  const see=d<=(f.kind==='crab'?1:10)&&(d>1?los(f.n,me.n):stepOk(f.n,me.n));
  if(see){f.halt();if(f.claim<0){f.face=Math.atan2((me.y-f.y)*2,me.x-f.x);if(f.cd<=0){const hit=Math.random()*100<(f.kind==='crab'?72:clamp(70-d*4-(me.run&&me.moving?18:0),10,90));f.aim=f.kind==='crab'?.33:.9;
      if(f.kind==='crab'){f.cd=1.4;snd(500,.12,.4,f.x,f.y)}else{f.cd=2.6+Math.random()*1.4;tracer(f,hit?[me.x,me.y-28]:[me.x+(Math.random()-.5)*60,me.y-6])}if(hit)harm(me,roll(f.dm),f);else pop(me.x,me.y,'Miss','#c9bda5');hud()}}}
  else if(f.think<0){f.think=.45;f.run=true;f.go(me.n)}}
const nbr=(n,k)=>{for(let i=0;i<k;i++){const d=Math.random()*6|0,m=nb(n,d);if(free(m)&&!(edge[n]>>d&1))n=m}return n};
const stepOk=(a,b)=>{for(let d=0;d<6;d++)if(nb(a,d)===b)return!(edge[a]>>d&1);return a===b};

/* ================= Interface ================= */
function log(t){const d=document.createElement('div');d.textContent=t;$('log').append(d);while($('log').children.length>4)$('log').firstChild.remove();setTimeout(()=>d.remove(),8000)}
function goals(){$('goal').textContent=!playing?'':quest===2?'The water runs. Roam as you like.':quest===1?(has('f')>=3?'Bring the filters to Tobias':`Coral filters: ${has('f')} of 3`):'Talk to Tobias by the water tank';
  const l=$('items');l.textContent='';const ks=Object.keys(bag);for(const k of ks){const e=document.createElement('li'),s=document.createElement('span');s.textContent=ITEMS[k]+(bag[k]>1?` × ${bag[k]}`:'');e.append(s);if(k==='bnd'){const b=document.createElement('button');b.textContent='Use';b.onclick=heal;e.append(b)}l.append(e)}if(!ks.length){const e=document.createElement('li');e.textContent='Empty';l.append(e)}}
function heal(){if(me.dead||me.hp>=HP){log('You are fine.');return}if(ap<3){log('Bandage needs 3 AP.');return}spend(3);add('bnd',-1);me.hp=Math.min(HP,me.hp+25);pop(me.x,me.y,'+25','#a9d18e');goals();hud()}
const hudS={};const put=(id,v)=>{if(hudS[id]!==v)$(id).textContent=hudS[id]=v};
for(let i=0;i<AP;i++)$('apb').append(document.createElement('i'));const apE=[...$('apb').children],apS=[];
function hud(){const g=GUNS[me.gun];put('hpn',`${Math.ceil(me.hp)}/${HP}`);$('hpb').firstChild.style.width=me.hp/HP*100+'%';put('apn',ap.toFixed(1));apE.forEach((e,i)=>{const f=clamp(ap-i,0,1).toFixed(2);if(apS[i]!==f)e.style.setProperty('--f',apS[i]=f)});put('gn',`${g.n}, ${g.ap} AP`);put('gm',`${mag[me.gun]} / ${has(g.am)}`)}
let talking=null;
function talk(m){talking=m;want=null;m.face=Math.atan2((me.y-m.y)*2,me.x-m.x);me.face=m.face+Math.PI;$('who').textContent=m.name;const c=$('face').getContext('2d');c.clearRect(0,0,176,220);drawMan(c,88,300,{...m,a:1.25,mv:0,rn:0,ph:0,fall:0,aim:0},4.6);$('talk').hidden=false;const d=m.talk();show(d.t,d.o)}
function show(t,o){$('line').textContent=t;const b=$('opts');b.textContent='';for(const[tx,f,keep]of o){const e=document.createElement('button');e.type='button';e.textContent=tx;e.onclick=()=>{f?.();if(!keep)closeTalk()};b.append(e)}if(!document.body.classList.contains('touch'))b.firstChild.focus({preventScroll:true})}
const say2=t=>show(t,[['Got it']]);
function closeTalk(){$('talk').hidden=true;talking=null;document.activeElement?.blur()}
const press=(b,v)=>$(b).setAttribute('aria-pressed',v);
const toggle=(b,w,o)=>{const h=!$(w).hidden;$(o[1]).hidden=true;press(o[0],false);$(w).hidden=h;press(b,!h);goals()};
$('bag').onclick=()=>toggle('bag','inv',['menu','test']);$('menu').onclick=()=>toggle('menu','test',['bag','inv']);
$('run').onclick=()=>press('run',runOn=!runOn);$('rel').onclick=()=>{if(!reload()&&need)log('Not enough AP to reload.');need=0};
const swap=()=>{if(!own[1]){log('You only have the pistol.');return}me.gun^=1;hud();net()};$('swap').onclick=swap;
function tests(){$('cost').textContent=`Running: 1 AP per ${cost} hexes`;$('crowd').textContent=bots.length>=60?'Remove bots':`Add 10 bots (now ${bots.length})`;$('snd').textContent=mute?'Sound: off':'Sound: on'}
$('cost').onclick=()=>{cost=cost===2?3:cost===3?4:2;store('cost',cost);tests()};$('crowd').onclick=()=>{if(bots.length>=60){bots.length=0;tests()}else addBots(10)};$('snd').onclick=()=>{mute=!mute;store('mute',mute?1:0);wake();tests()};
$('say').onclick=()=>{document.body.classList.toggle('nochat');if(!document.body.classList.contains('nochat'))$('msg').focus()};
$('chat').onsubmit=e=>{e.preventDefault();const t=clean($('msg').value).trim();if(t){me.speak(t);log(`You: ${t}`);sayTxt=t;sayN=Date.now()%1e9;net()}$('msg').value='';$('msg').blur();document.body.classList.add('nochat')};
{const b=$('fire');b.onpointerdown=e=>{e.preventDefault();wake();b.setPointerCapture?.(e.pointerId);fireHeld=true;fireNow()};for(const k of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(k,()=>fireHeld=false);b.onclick=e=>{if(e.detail===0)fireNow()};b.oncontextmenu=e=>e.preventDefault()}
COL.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.style.background=c;b.setAttribute('aria-label','Coat '+(i+1));b.setAttribute('aria-pressed',me.col===c);b.onclick=()=>{me.col=c;store('col',i);[...$('cols').children].forEach(x=>x.setAttribute('aria-pressed',x===b))};$('cols').append(b)});
$('nick').value=me.name;
const touch=()=>{if(document.body.classList.contains('touch'))return;document.body.classList.add('touch','nochat');$('help').textContent='Stick at bottom left: tilt to walk, push past the ring to run. Tap an enemy or hold Fire to shoot. Tapping the ground also works.'};
$('help').textContent='Click to walk, double click or Shift to run, WASD works too. Click an enemy or hold F to shoot, R reloads.';if(matchMedia('(pointer:coarse)').matches)touch();addEventListener('pointerdown',e=>{if(e.pointerType==='touch')touch()},true);
function enter(){me.name=clean($('nick').value).trim()||'Drifter';store('name',me.name);occupy();if(taken(me.n,me))me.put(around(me.n,me));playing=true;$('start').hidden=true;for(const k of['vit','acts','chat','stick'])$(k).hidden=false;document.activeElement?.blur();goals();hud();net()}
$('start').onsubmit=e=>{e.preventDefault();wake();enter()};

/* ================= Camera and input ================= */
const cv=$('g'),X=cv.getContext('2d',{alpha:false}),LM=document.createElement('canvas'),LX=LM.getContext('2d');let vw=1,vh=1,dpr=1,q=1,zoom=0,zt=0;const cam={x:me.x,y:me.y-30};
function size(){vw=innerWidth;vh=innerHeight;const d=Math.min(devicePixelRatio||1,2);dpr=Math.max(.75,Math.min(d,Math.sqrt(2.6e6/(vw*vh)))*q);cv.width=vw*dpr|0;cv.height=vh*dpr|0;LM.width=Math.ceil(vw/6);LM.height=Math.ceil(vh/6);zt=Math.max(zt||(Math.min(vw,vh)<560?1.12:clamp(vw/1000,1.25,1.8)),minZ());zoom=zoom||zt}
const minZ=()=>Math.max(vw/W,vh/H,.6);addEventListener('resize',size);size();
const world=(x,y)=>[(x-vw/2)/zoom+cam.x,(y-vh/2)/zoom+cam.y];let hover=null;
const houseAt=(x,y)=>{const[u,v]=UV(x,y);return houses.find(h=>u>h.u0&&u<h.u1&&v>h.v0&&v<h.v1)||null};
function pick(x,y,fat=0){const[wx,wy]=world(x,y),inside=houseAt(me.x,me.y),seen=o=>{const h=houseAt(o.x,o.y);return!h||h===inside};
  for(const m of foes)if(!m.dead&&seen(m)&&Math.abs(wx-m.x)<(m.kind==='crab'?26:15)+fat&&wy>m.y-(m.kind==='crab'?30:60)-fat&&wy<m.y+10+fat)return{foe:m};
  for(const m of NPCS)if(seen(m)&&Math.abs(wx-m.x)<15+fat&&wy>m.y-60&&wy<m.y+8)return{npc:m};
  for(const l of loots)if(!l.done&&seen(l)&&Math.abs(wx-l.x)<30&&wy>l.y-44&&wy<l.y+16)return{loot:l};
  return{hex:hexAt(wx,wy)}}
function act(h,run){if(!playing||me.dead)return;if(talking)closeTalk();runOnce=!!run;const t=h.npc||h.loot;if(h.foe){target=h.foe;want=h;if(ready(h.foe)){shoot(h.foe)||(gap>0||(want={foe:h.foe,once:1}));if(want===h)want=null}return}
  if(t){want=h;me.go(hexAt(t.x,t.y),n=>gd(...cen(n),t.x,t.y)<66&&houseAt(...cen(n))===houseAt(t.x,t.y)&&!taken(n,me))}else{want=null;me.go(h.hex)}net()}
const ptr=new Map();let pinch=0,lastTap=0;
function tap(x,y,e){document.activeElement?.blur();wake();const now=performance.now(),d=now-lastTap<320;lastTap=now;act(pick(x,y,e.pointerType==='touch'?10:0),e.shiftKey||d)}
cv.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const[a,b]=[...ptr.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1]);return}if(!e.button)tap(e.clientX,e.clientY,e)});
cv.addEventListener('pointermove',e=>{if(ptr.has(e.pointerId))ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zt=clamp(zt*d/pinch,minZ(),2.6);pinch=d}else if(e.pointerType==='mouse')hover=[e.clientX,e.clientY]});
for(const k of['pointerup','pointercancel','pointerleave'])cv.addEventListener(k,e=>{ptr.delete(e.pointerId);if(k==='pointerleave')hover=null});
cv.addEventListener('wheel',e=>{e.preventDefault();zt=clamp(zt*Math.exp(-e.deltaY*.0012),minZ(),2.6)},{passive:false});cv.addEventListener('contextmenu',e=>e.preventDefault());

/* Football-style stick: appears under the thumb, past the ring means run */
new ResizeObserver(()=>document.body.style.setProperty('--pb',$('plate').getBoundingClientRect().bottom+'px')).observe($('plate'));
const stick={x:0,y:0,on:false,run:false};{const z=$('stick'),b=$('base'),k=$('knob');let id=null,o=[0,0],t0=0,far=0;const set=(e,x,y)=>{e.style.left=x+'px';e.style.top=y+'px'},home=()=>{const h=z.clientHeight||280;set(b,92,h-96);set(k,92,h-96)};
  const loc=e=>{const r=z.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};home();addEventListener('resize',home);new ResizeObserver(home).observe(z);
  z.addEventListener('pointerdown',e=>{if(id!==null)return;e.preventDefault();wake();id=e.pointerId;z.setPointerCapture(id);o=loc(e);t0=performance.now();far=0;z.classList.add('on');set(b,...o);set(k,...o)});
  z.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const p=loc(e);let x=p[0]-o[0],y=p[1]-o[1];const d=Math.hypot(x,y);far=Math.max(far,d);const m=Math.min(1,74/(d||1));set(k,o[0]+x*m,o[1]+y*m);stick.on=d>14;stick.x=x/(d||1);stick.y=y/(d||1);stick.run=d>54;z.classList.toggle('run',stick.run)});
  const end=e=>{if(e.pointerId!==id)return;id=null;stick.on=stick.run=false;z.classList.remove('on','run');home();if(e.type==='pointerup'&&far<10&&performance.now()-t0<260)tap(e.clientX,e.clientY,e)};z.addEventListener('pointerup',end);z.addEventListener('pointercancel',end);z.addEventListener('contextmenu',e=>e.preventDefault())}
const keys=new Set(),KM={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};let shift=false;
addEventListener('keydown',e=>{if(e.key==='Shift')shift=true;if(!playing||/INPUT/.test(e.target.tagName))return;const c=e.code;if(c==='Escape'){closeTalk();for(const[b,w]of[['bag','inv'],['menu','test']]){$(w).hidden=true;press(b,false)}}if(e.metaKey||e.ctrlKey||e.repeat&&!KM[c])return;if(c==='Enter'&&!talking&&e.target===document.body){e.preventDefault();$('msg').focus()}if(c==='KeyI')$('bag').click();if(c==='KeyR')$('rel').click();if(c==='KeyQ')swap();if(c==='KeyF'){wake();fireHeld=true;fireNow()}if(KM[c]){keys.add(KM[c]);e.preventDefault();if(talking)closeTalk()}});
addEventListener('keyup',e=>{if(e.key==='Shift')shift=false;if(e.code==='KeyF')fireHeld=false;keys.delete(KM[e.code])});addEventListener('blur',()=>{keys.clear();shift=fireHeld=false});
let held=false,err=[0,0],hd=[0,0];
// free direction on hexes: take the step closest to the heading and carry the leftover error forward
function steer(){let x=0,y=0;if(stick.on){x=stick.x;y=stick.y}else{x=(keys.has('r')?1:0)-(keys.has('l')?1:0);y=((keys.has('d')?1:0)-(keys.has('u')?1:0))*(x?.6:1)}
  if(!x&&!y||me.dead||!playing){if(held){held=false;me.halt();net()}return}if(talking)closeTalk();y/=.433;const L=Math.hypot(x,y);x/=L;y/=L;
  if(!held){held=true;want=null;me.again=undefined;me.halt();err=[0,0];hd=[x,y]}if(hd[0]*x+hd[1]*y<.94){me.halt();err=[0,0];hd=[x,y]}
  let add=false;while(me.path.length-1-me.i<2){const e=me.dest,vx=x*32+err[0],vy=y*32+err[1],o=[0,1,2,3,4,5].map(d=>[PX[d][0]*vx+PX[d][1]*vy,d]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(a=>a[1]).find(d=>{const n=nb(e,d);return PX[d][0]*x+PX[d][1]*y>3&&free(n)&&!(edge[e]>>d&1)&&!taken(n,me)});if(o===undefined)break;err=[clamp(vx-PX[o][0],-24,24),clamp(vy-PX[o][1],-24,24)];me.path.push(nb(e,o));add=true}
  if(add)net()}
me.on=()=>{if(me.run){spend(1/cost);if(ap<=.01){ap=0;winded=true}for(let i=0;i<3;i++)puffs.push({x:me.x+(Math.random()-.5)*10,y:me.y,vx:(Math.random()-.5)*16,vy:-8-Math.random()*10,l:.6,c:'#a8967a',r:3})}net()};

/* ================= Frame ================= */
const glows={};function gl(col){if(glows[col])return glows[col];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,`rgba(${col},.95)`);g.addColorStop(.35,`rgba(${col},.42)`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(0,0,128,128);return glows[col]=c}
const dust=Array.from({length:calm?0:30},()=>[Math.random(),Math.random(),.3+Math.random()]);
// shared clock: a day lasts 12 minutes and is the same for every player
const SKY=[[255,246,228],[255,228,192],[214,160,124],[118,116,146],[122,124,160],[236,204,172]];
function sky(){const t=(Date.now()/720000%1)*6,i=t|0,k=t-i,a=SKY[i],b=SKY[(i+1)%6];return a.map((v,j)=>v+(b[j]-v)*k)}
function label(t,x,y,o={}){X.font=`700 ${o.s||13}px "Saira Semi Condensed",sans-serif`;X.textAlign='center';X.lineWidth=3.5;X.strokeStyle='rgba(18,13,10,.88)';X.lineJoin='round';X.strokeText(t,x,y);X.fillStyle=o.c||'#e9dfcd';X.fillText(t,x,y)}
function bubble(t,x,y){X.font='500 14px "Saira Semi Condensed",sans-serif';const L=[''];for(const w of t.split(' ')){const c=L[L.length-1];if(c&&X.measureText(c+' '+w).width>190)L.push(w);else L[L.length-1]=c?c+' '+w:w}const w=Math.min(230,Math.max(...L.map(s=>X.measureText(s).width))+18),h=L.length*18+10;x=clamp(x,w/2+4,vw-w/2-4);X.fillStyle='#e9dfcd';X.beginPath();X.roundRect(x-w/2,y-h,w,h,3);X.moveTo(x-6,y-1);X.lineTo(x,y+7);X.lineTo(x+6,y-1);X.fill();X.fillStyle='#1b1815';X.textAlign='center';L.forEach((s,i)=>X.fillText(s,x,y-h+19+i*18,w-10))}
let last=performance.now(),time=0;
function tick(dt){time+=dt;occupy();gap-=dt;noT-=dt;hurtT+=dt;
  if(winded&&ap>=3)winded=false;const wantRun=runOn||shift||(held?stick.run:runOnce);const r=wantRun&&!winded&&ap>0;if(r!==me.run){me.run=r;net()}if(!me.moving&&!held)runOnce=false;
  steer();me.step(dt);if(rest>0)rest-=dt;else ap=Math.min(AP,ap+AP/7*dt);
  if(!me.dead&&me.hp<HP&&hurtT>8)me.hp=Math.min(HP,me.hp+dt*1.2);
  if(me.dead&&(down-=dt)<0){me.dead=false;me.fall=0;me.hp=HP;ap=AP;me.put(around(uvHex(...hp(4,5,4)),me));cam.x=me.x;cam.y=me.y;for(const f of foes)f.mad=false;net()}
  for(const b of bots){b.step(dt);if(!b.moving&&(b.think-=dt)<0){b.think=1+Math.random()*6;b.run=Math.random()<.25;if(Math.random()<.12)b.speak(LINES[Math.random()*LINES.length|0]);else b.go(anyTown())}}
  for(const o of others.values())o.step(dt);for(const n of NPCS)n.step(dt);for(const f of foes){brain(f,dt);f.step(dt)}
  // two players who arrived on one hex at once: one of them steps aside
  if(!me.moving&&!held&&!me.dead)for(const o of others.values())if(!o.moving&&!o.dead&&o.n===me.n&&myPeer>o.peer){me.go(me.n);break}
  if(fireHeld&&gap<=0)fireNow();
  if(want?.foe){const f=want.foe;if(f.dead)want=null;else if(ready(f)){me.halt();if(shoot(f))want=null}else if(!me.moving||hdist(me.dest,f.n)>6)me.go(f.n)}
  else if(want&&!me.moving&&me.again===undefined){const t=want.npc||want.loot;if(gd(...cen(me.n),t.x,t.y)<72){me.face=Math.atan2((t.y-me.y)*2,t.x-me.x);
      if(want.npc)talk(want.npc);else if(ap>=4){const l=want.loot;spend(4);l.done=true;want=null;const got=[];for(const[k,n]of Object.entries(l.items)){if(k==='gun'){own[1]=true;mag[1]=3;me.gun=1;got.push('harpoon rifle')}else{add(k,n);got.push(ITEMS[k].toLowerCase()+(n>1?` × ${n}`:''))}}log(`${l.nm}: ${got.join(', ')}.`);goals();hud()}}
    else{want=null;log("Can't get there.")}}
  if(!me.dead)for(let i=drops.length;i--;)if(hdist(me.n,drops[i].n)<=1){const it=drops[i].items;for(const k in it)add(k,it[k]);log('Picked up '+Object.entries(it).map(([k,n])=>`${ITEMS[k].toLowerCase()} × ${n}`).join(', ')+'.');drops.splice(i,1);goals();hud()}
  for(const a of[fx,shots,puffs])for(let i=a.length;i--;)if((a[i].l-=dt)<=0)a.splice(i,1);for(const p of puffs){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt}for(const f of fx)f.y-=24*dt;
  if(hurtT<1)$('hurt').style.opacity=.75*(1-hurtT);else if(hurtT<1.2)$('hurt').style.opacity=0;
  wet+=((quest===2?1:0)-wet)*(1-Math.exp(-dt*.8));
  const ins=houseAt(me.x,me.y);for(const o of objs){let t=1;if(o.roof)t=o.roof===ins?0:1;else if(o.house&&o.front&&o.house===ins)t=.2;
    if(t===1&&(o.fade||o.roof||(o.house&&o.front))&&me.x>o.x-2&&me.x<o.x+o.w+2&&me.y-26>o.y&&me.y-26<o.y+o.h&&behind(o))t=.34;if(o.a!==t)o.a=Math.abs(o.a-t)<.01?t:o.a+(t-o.a)*(1-Math.exp(-dt*9))}
  zoom+=(zt-zoom)*(1-Math.exp(-dt*10));const k=1-Math.exp(-dt*6);cam.x+=(me.x-cam.x)*k;cam.y+=(me.y-20-cam.y)*k;const hw=vw/2/zoom,hh=vh/2/zoom;cam.x=clamp(cam.x,Math.min(hw,W/2),Math.max(W-hw,W/2));cam.y=clamp(cam.y,Math.min(hh,H/2),Math.max(H-hh,H/2));if(playing)hud()}
function behind(o){if(o.roof){const[u,v]=UV(me.x,me.y);return!(u>o.roof.u1||v>o.roof.v1)}for(const s of o.st)if(me.x>=o.x+s.sx-2&&me.x<=o.x+s.sx+s.sw+2)return s.key>me.y+1;return false}
for(const s of strips)(s.o.st||(s.o.st=[])).push(s);
const ell=(x,y,a,b)=>{X.beginPath();X.ellipse(x,y,a,b,0,0,7)};
function draw(){const z=zoom*dpr,x0=cam.x-vw/2/zoom,y0=cam.y-vh/2/zoom,x1=x0+vw/zoom,y1=y0+vh/zoom,ox=-x0*z,oy=-y0*z;
  X.setTransform(1,0,0,1,0,0);X.fillStyle='#5d5040';X.fillRect(0,0,cv.width,cv.height);X.setTransform(z,0,0,z,ox,oy);
  {const a=Math.max(0,x0|0),b=Math.max(0,y0|0),w=Math.min(W,Math.ceil(x1)+1)-a,h=Math.min(H,Math.ceil(y1)+1)-b;X.drawImage(ground,a*GS,b*GS,w*GS,h*GS,a,b,w,h)}
  if(wet>.01){const[a,b]=POOL;X.globalAlpha=wet;X.fillStyle='#3e7377';ell(a,b-2,53,26);X.fill();for(let i=0;i<3;i++){const t=(time*.45+i/3)%1;X.strokeStyle=`rgba(210,232,226,${.6*(1-t)})`;X.lineWidth=1.5;ell(a,b-4,50*t,24*t);X.stroke()}X.globalAlpha=1}
  const hv=playing&&hover?pick(...hover):null,ins=houseAt(me.x,me.y);
  if(hv?.hex!==undefined){X.beginPath();hexOn(X,hv.hex);const ok=free(hv.hex)&&!taken(hv.hex,me);X.strokeStyle=ok?'#f3e6cc':'#c9442a';X.lineWidth=1.7;X.stroke()}
  if(me.moving&&!held){X.fillStyle='rgba(233,223,205,.6)';for(let i=me.i+1;i<me.path.length-1;i++){const q=me.smooth(i);ell(q[0],q[1],2.4,1.4);X.fill()}X.beginPath();hexOn(X,me.dest);X.strokeStyle='#e08a4e';X.lineWidth=2;X.stroke()}
  if(target&&!target.dead){X.beginPath();hexOn(X,target.n,1.15);X.strokeStyle='#d8482b';X.lineWidth=2.4;X.stroke()}
  const L=[];for(const s of strips){const o=s.o;if(o.a>.01&&o.x+s.sx<x1&&o.x+s.sx+s.sw>x0&&o.y<y1&&o.y+o.h>y0)L.push(s)}
  const men=all().filter(m=>m.x>x0-40&&m.x<x1+40&&m.y>y0-20&&m.y<y1+80&&(m!==me||playing));
  for(const m of men)L.push({m,key:m.dead?m.y-8:m.y});for(const d of drops){const p=cen(d.n);L.push({d:p,key:p[1]-1})}for(const f of fires)if(f[0]>x0-60&&f[0]<x1+60&&f[1]>y0&&f[1]<y1+80)L.push({f,key:f[1]+3});L.sort((a,b)=>a.key-b.key);
  for(const s of L){if(s.m){s.m.kind==='crab'?drawCrab(X,s.m.x,s.m.y,s.m,time):drawMan(X,s.m.x,s.m.y,s.m,1,time);continue}
    if(s.d){X.fillStyle='#6d5337';ell(s.d[0],s.d[1]-4,7,5.5);X.fill();X.strokeStyle='#e0a747';X.lineWidth=1.4;X.stroke();continue}
    if(s.f){for(const[c,k]of[['#a3381a',1],['#df7a2c',.68],['#f6cf6b',.36]]){X.fillStyle=c;X.beginPath();const[a,b]=s.f,t=time*9+a;X.moveTo(a-9*k,b);X.quadraticCurveTo(a-8*k,b-14*k,a+Math.sin(t)*4*k,b-(30+Math.sin(t*1.3)*5)*k);X.quadraticCurveTo(a+9*k,b-12*k,a+9*k,b);X.fill()}continue}
    const o=s.o;if(o.a<1)X.globalAlpha=o.a;const e=o.a<1?0:Math.min(.6,o.w-s.sx-s.sw);X.drawImage(o.im,s.sx*S,0,(s.sw+e)*S,o.h*S,o.x+s.sx,o.y,s.sw+e,o.h);X.globalAlpha=1}
  for(const l of loots)if(l.done){const h=houseAt(l.x,l.y);if(!h||h.roof.a<.5)poly(X,[[l.x-22,l.y-28],[l.x,l.y-39],[l.x+22,l.y-28],[l.x,l.y-17]],'#17100c')}
  if(wet>.01){X.strokeStyle=`rgba(170,212,210,${.85*wet})`;X.lineWidth=3.4;X.beginPath();X.moveTo(TANK[0],TANK[1]+16);X.quadraticCurveTo(TANK[0]+2,TANK[1]+36,POOL[0],POOL[1]-8);X.stroke()}
  for(const p of puffs){X.globalAlpha=clamp(p.l*1.6,0,.7);X.fillStyle=p.c;ell(p.x,p.y,p.r,p.r*.8);X.fill()}X.globalAlpha=1;
  // light map at one sixth of the size, multiplied over the picture
  const sk=sky(),lz=zoom/6,night=clamp((235-sk[1])/110,.1,1);LX.setTransform(1,0,0,1,0,0);LX.globalCompositeOperation='source-over';LX.fillStyle=`rgb(${sk.map(v=>v|0)})`;LX.fillRect(0,0,LM.width,LM.height);LX.globalCompositeOperation='lighter';
  const vis=[];for(const l of lights){const r=l.r;if(l.x+r<x0||l.x-r>x1||l.y+r<y0||l.y-r-90>y1)continue;const on=l.need?wet:1;if(on<.02)continue;const h=houseAt(l.x,l.y);if(h&&h!==ins)continue;const f=calm?1:.94+Math.sin(time*7+l.p*9)*.03+Math.sin(time*13+l.p)*.03;if(l.z>50)vis.push(l);LX.globalAlpha=night*on*f*.8;const cx=(l.x-x0)*lz,cy=(l.y-y0-l.z*.3)*lz;LX.drawImage(gl(l.col),cx-r*lz,cy-r*lz*.72,r*2*lz,r*1.44*lz)}
  for(const s of shots){LX.globalAlpha=night;LX.drawImage(gl('255,200,120'),(s.a[0]-x0-110)*lz,(s.a[1]-y0-70)*lz,220*lz,160*lz)}LX.globalAlpha=1;
  X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='multiply';X.drawImage(LM,0,0,LM.width,LM.height,0,0,LM.width*6*dpr,LM.height*6*dpr);
  X.setTransform(z,0,0,z,ox,oy);X.globalCompositeOperation='lighter';for(const l of vis){const y=l.y-l.z-(l.z>80?0:17);X.globalAlpha=.55*night*(l.need?wet:1);X.drawImage(gl(l.col),l.x-24,y-24,48,48)}
  for(const s of shots){const k=s.l/.13;X.globalAlpha=k;line(X,mix(s.a,s.b,(1-k)*.6),s.b,s.h?'#ffe9c0':'#ffc36b',s.h?2.4:1.6);X.drawImage(gl('255,200,110'),s.a[0]-18,s.a[1]-18,36,36);X.drawImage(gl('255,170,90'),s.b[0]-9,s.b[1]-9,18,18)}X.globalAlpha=1;X.globalCompositeOperation='source-over';
  X.setTransform(dpr,0,0,dpr,0,0);X.fillStyle='rgba(214,196,164,.4)';for(const d of dust){const x=((d[0]+time*.02*d[2])*vw*1.3-cam.x*zoom*.4)%vw,y=(d[1]*vh+Math.sin(time*d[2]+d[0]*9)*14-cam.y*zoom*.4)%vh;X.fillRect((x+vw)%vw,(y+vh)%vh,1.6*d[2]+.6,1.2)}
  const sc=(x,y)=>[(x-x0)*zoom,(y-y0)*zoom],bar=(p,f,c)=>{X.fillStyle='#120d0acc';X.fillRect(p[0]-18,p[1],36,5);X.fillStyle=c;X.fillRect(p[0]-17,p[1]+1,34*clamp(f,0,1),3)};
  if(playing)for(const m of men){if(m.dead&&m!==me)continue;const h=houseAt(m.x,m.y);if(h&&h!==ins)continue;const p=sc(m.x,m.y-(m.kind==='crab'?34:64));
    if(m===me||m.online)label(m.name,p[0],p[1],{c:m===me?'#f0c98a':'#9fd0c8'});else if(m.foe){const on=hv?.foe===m||target===m;if(on||m.mad||m.hp<m.max)bar([p[0],p[1]+4],m.hp/m.max,'#c9442a');if(on){const g=GUNS[me.gun],d=hdist(me.n,m.n),r=ready(m);label(r?`${m.name} ${chance(g,d,me)}%`:`${m.name}, ${d>g.r?'too far':'no clear shot'}`,p[0],p[1],{c:'#ff9a78'})}}
    else if(m.npc){if(hv?.npc===m||gd(m.x,m.y,me.x,me.y)<150)label(m.name,p[0],p[1]);if(m===NPCS[0]&&(quest===0||quest===1&&has('f')>=3))label('!',p[0],p[1]-18,{s:26,c:'#f0b45a'})}else if(bots.length<=20&&gd(m.x,m.y,me.x,me.y)<260)label(m.name,p[0],p[1],{s:12,c:'#b5a68f'})}
  for(const l of loots)if(!l.done){const h=houseAt(l.x,l.y);if(h&&h!==ins)continue;const on=hv?.loot===l;if(on||gd(l.x,l.y,me.x,me.y)<170){const p=sc(l.x,l.y-44);label(on?l.nm+' (4 AP)':'Search',p[0],p[1],{c:'#f0b45a'})}}
  for(const m of men)if(m.say){const h=houseAt(m.x,m.y);if(h&&h!==ins)continue;const p=sc(m.x,m.y-80);bubble(m.say,p[0],p[1])}
  for(const f of fx){const p=sc(f.x,f.y);X.globalAlpha=clamp(f.l*2,0,1);label(f.t,p[0],p[1],{s:17,c:f.c})}X.globalAlpha=1;
  if(me.dead)label(`Back on your feet in ${Math.max(1,Math.ceil(down))}`,vw/2,vh*.42,{s:24});
  cv.style.cursor=hv?.foe?'crosshair':hv?.npc||hv?.loot?'pointer':hv&&!free(hv.hex)?'not-allowed':'default'}
// if frames run long, lower the picture resolution step by step
let avg=16,since=0;
function frame(t){const raw=t-last;last=t;if(raw<250){avg+=(raw-avg)*.04;since+=raw}const dt=Math.min(.05,raw/1000);tick(dt);draw();if(since>2500){since=0;if(avg>22&&dpr>.8){q*=.85;size();avg=16}if(!$('test').hidden)$('perf').textContent=`${Math.round(1000/avg)} fps, picture scale ${dpr.toFixed(2)}`}requestAnimationFrame(frame)}
addBots(8);goals();tests();
function boot(d){if(d&&d.on){$('nick').value=d.name;quest=d.quest|0;for(const k in bag)delete bag[k];for(const k in d.bag||{})if(ITEMS[k])bag[k]=d.bag[k]|0;(d.done||[]).forEach(i=>loots[i]&&(loots[i].done=true));if(d.gun2){own[1]=true}if(d.mag){mag[0]=d.mag[0]|0;mag[1]=d.mag[1]|0}if(d.hp>0)me.hp=Math.min(HP,+d.hp||HP);if(okHex(d.n)){me.put(d.n);cam.x=me.x;cam.y=me.y}enter()}requestAnimationFrame(frame)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({v:2,on:playing,name:me.name,n:me.n,quest,bag:{...bag},mag:[...mag],gun2:own[1],hp:me.hp,done:loots.map((l,i)=>l.done?i:-1).filter(i=>i>=0)}));
const start=d=>boot(d&&d.v===2?d:null);hot?.ready?hot.ready(start):start(hot?.data);
// for debugging from the console
window.__game={me,NPCS,loots,houses,foes,bots,others,occ,all,bag,find,cen,hexAt,near,gd,hdist,UV,I,uvHex,houseAt,inTown,act,shoot,ready,reach,town,tick,draw,addBots,los,get ap(){return ap},set ap(v){ap=v},get quest(){return quest},get cost(){return cost},stick,mag,own};
}
</script></body></html>
