// Renders original Drywake figures from simple solid bodies into small flat frames (6 directions)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct{float x,y,z;}V;
static V v(float x,float y,float z){V r={x,y,z};return r;}
static V add(V a,V b){return v(a.x+b.x,a.y+b.y,a.z+b.z);} static V sub(V a,V b){return v(a.x-b.x,a.y-b.y,a.z-b.z);}
static V mul(V a,float k){return v(a.x*k,a.y*k,a.z*k);} static float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static float len(V a){return sqrtf(dot(a,a));} static V nrm(V a){return mul(a,1/(len(a)+1e-9f));} static V mix(V a,V b,float t){return add(mul(a,1-t),mul(b,t));}
#define CL(x,a,b) ((x)<(a)?(a):((x)>(b)?(b):(x)))
enum{SKIN,HAIR,COAT,PANTS,BOOT,HATM,SCARF,PACK,METAL,SUIT,YOKE,BRASS,STRAP,LEATHER,BONE,WOOD,WRAP,GLOVE,STONE,CONC,RUST,PLANK,THATCH,HIDE,DARK,CLR,CLW,LEAF,SAND,ROPE,GLOW,NM};
typedef struct{int t,m;V a,b;float r1,r2,k;}P; // 0 round cone, 1 ellipsoid (a centre, b radii), 2 box (a centre, b half, r1 round) in torso frame
static P pr[900];static int np;
static V T0,TX,TY,TZ; // torso frame
static V HD,HX,HZ;    // head
static void cone(int m,V a,V b,float r1,float r2,float k){P p={0,m,a,b,r1,r2,k};pr[np++]=p;}
static void ell(int m,V c,V r,float k){P p={1,m,c,r,0,0,k};pr[np++]=p;}
static void cyl(int m,V c,float r0,float r1,float h,float k){P p={3,m,c,v(r0,r1,h),0,0,k};pr[np++]=p;}
static void box(int m,V c,V h,float r,float k){P p={2,m,c,h,r,0,k};pr[np++]=p;}
static V tor(float x,float y,float z){return add(T0,add(mul(TX,x),add(mul(TY,y),mul(TZ,z))));}
static V toT(V p){V q=sub(p,T0);return v(dot(q,TX),dot(q,TY),dot(q,TZ));}
static float sd(const P*p,V q){
 if(p->t==0){V ba=sub(p->b,p->a),pa=sub(q,p->a);float h=CL(dot(pa,ba)/dot(ba,ba),0,1);return len(sub(pa,mul(ba,h)))-(p->r1+(p->r2-p->r1)*h);}
 V l=sub(toT(q),p->a);
 if(p->t==1){V e=v(l.x/p->b.x,l.y/p->b.y,l.z/p->b.z);float k0=len(e);V e2=v(l.x/(p->b.x*p->b.x),l.y/(p->b.y*p->b.y),l.z/(p->b.z*p->b.z));float k1=len(e2);return k1<1e-6f?-1:k0*(k0-1)/k1;}
 if(p->t==3){float h=CL(l.z/p->b.z,0,1),R=p->b.x+(p->b.y-p->b.x)*h,sl=(p->b.x-p->b.y)/p->b.z,cs=1/sqrtf(1+sl*sl);float dr=(sqrtf(l.x*l.x+l.y*l.y)-R)*cs,dz=fabsf(l.z-p->b.z*.5f)-p->b.z*.5f;return len(v(fmaxf(dr,0),fmaxf(dz,0),0))+fminf(fmaxf(dr,dz),0);}
 V d=v(fabsf(l.x)-p->b.x+p->r1,fabsf(l.y)-p->b.y+p->r1,fabsf(l.z)-p->b.z+p->r1);V o=v(fmaxf(d.x,0),fmaxf(d.y,0),fmaxf(d.z,0));return len(o)+fminf(fmaxf(d.x,fmaxf(d.y,d.z)),0)-p->r1;}
static float map(V p,int*mat){float d=1e9f,bd=1e9f;int bm=0;for(int i=0;i<np;i++){float e=sd(&pr[i],p);if(pr[i].k<0){if(-e>d){d=-e;bm=pr[i].m;bd=-1e9f;}continue;}if(e<bd){bd=e;bm=pr[i].m;}float k=pr[i].k;if(k>0){float h=CL(.5f+.5f*(d-e)/k,0,1);d=d+(e-d)*h-k*h*(1-h);}else d=fminf(d,e);}if(mat)*mat=bm;return d;}
static float hash(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;n=(n^(n>>13))*1274126177u;return((n^(n>>16))&0xffff)/65535.f;}
static float ns(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float a=p.x-x,b=p.y-y,c=p.z-z,r=0;for(int i=0;i<8;i++){int u=i&1,w=i>>1&1,t=i>>2&1;r+=hash(x+u,y+w,z+t)*(u?a:1-a)*(w?b:1-b)*(t?c:1-c);}return r;}
static float fbm(V p){return ns(p)*.55f+ns(mul(p,2.1f))*.3f+ns(mul(p,4.3f))*.15f;}

static float rk=0;static V rgb(int h){V c=v((h>>16&255)/255.f,(h>>8&255)/255.f,(h&255)/255.f);return v(powf(c.x,2.2f),powf(c.y,2.2f),powf(c.z,2.2f));}
static int COLS[NM]={[SKIN]=0x98694b,[HAIR]=0x2b1d15,[PACK]=0x4b3a28,[METAL]=0x5c5e5e,[BRASS]=0x9c7a38,[STRAP]=0x3a2c1f,[LEATHER]=0x6e4a2d,[BONE]=0xb8ab8a,[WOOD]=0x6a4c30,[STONE]=0x857660,[CONC]=0x847d6e,[RUST]=0x7a4527,[PLANK]=0x77573a,[THATCH]=0x7b6841,[HIDE]=0x8a6a48,[DARK]=0x120d09,[CLR]=0x7c3b27,[CLW]=0x968a70,[LEAF]=0x5f5c36,[SAND]=0x8d7750,[ROPE]=0x9a8558,[GLOW]=0xffd79a};
static unsigned rs;static float R(){rs=rs*1664525u+1013904223u;return (rs>>8)/16777216.f;} static float RR(float a,float b){return a+(b-a)*R();}
static float field(V p,int*m){float d=map(p,m);if(rk>0)d+=(fbm(mul(p,.09f))-.5f)*rk+(fbm(mul(p,.35f))-.5f)*rk*.22f;return d;}
static const char*DIG[5]={"101101111001001","010110010010111"};
static V shade(V p,int m,V n){V c=rgb(COLS[m]);V t=toT(p);float d=fbm(mul(p,.16f)),f=fbm(mul(p,.9f)),g=ns(mul(p,2.2f));
 if(m==GLOW)return mul(c,1.6f);
 c=mul(c,.55f+.6f*d+.35f*f);
 if(m==STONE){float st=.5f+.5f*sinf(p.z*.34f+d*7);c=mul(c,.82f+.28f*st);c=mix(c,rgb(0x5d4a35),CL((d-.55f)*3,0,.5f));}
 if(m==CONC){c=mix(c,rgb(0x5a3a24),CL((fbm(v(p.x*.12f,p.y*.12f,p.z*.02f))-.52f)*4,0,.6f));if(fabsf(fmodf(p.z+100,17)-8)<.5f)c=mul(c,.7f);}
 if(m==PLANK||m==WOOD){float q=m==PLANK?(fabsf(n.z)>.7f?t.y:(fabsf(dot(n,TX))>.6f?t.y:t.x)):0;float w=5.2f;int id=floorf(q/w);float e=fabsf(q/w-id-.5f);if(m==PLANK){c=mul(c,.68f+.6f*hash(id,7,3));if(e>.43f)c=mul(c,.38f);}c=mul(c,.8f+.35f*ns(v(p.x*.5f,p.y*.5f,p.z*(m==PLANK?.12f:.2f))));}
 if(m==THATCH){float a=atan2f(t.y,t.x);c=mul(c,.55f+.75f*ns(v(a*34,p.z*.12f,1)));if(fmodf(p.z+d*6+200,13)<1.8f)c=mul(c,.55f);}
 if(m==HIDE){float a=atan2f(t.y,t.x);if(fabsf(fmodf(a*3+20,1.57f)-.78f)<.06f)c=mul(c,.45f);c=mix(c,rgb(0x5b4531),CL((d-.5f)*4,0,.8f));}
 if(m==RUST||m==METAL){c=mix(c,rgb(m==RUST?0x3c2a20:0x6b3c22),CL((f-.45f)*5,0,.8f));}
 if(m==CLR||m==CLW){c=mul(c,.75f+.4f*ns(v(t.x*.3f,t.y*.3f,p.z*.3f)));}
 c=mul(c,.92f+.16f*g);c=mix(c,rgb(0x7d6540),CL((7-p.z)/7,0,1)*.5f);return c;}
static float DZ=0;static const float SE=.4337f,CE=.9011f;
static int march(V o,V d,float mx,float*tt){float t=0;for(int i=0;i<140&&t<mx;i++){float e=field(add(o,mul(d,t)),0);if(e<.05f){*tt=t;return 1;}t+=fmaxf(e*(rk>0?.6f:.85f),.08f);}return 0;}
static void frameT(float a){TX=v(cosf(a),sinf(a),0);TY=v(-sinf(a),cosf(a),0);TZ=v(0,0,1);T0=v(0,0,0);}
static void rcone(int m,float x0,float y0,float z0,float x1,float y1,float z1,float r0,float r1,float k){cone(m,tor(x0,y0,z0),tor(x1,y1,z1),r0,r1,k);}
static void build(const char*o,float z){ // z: size
 if(!strcmp(o,"rock")){rk=6*sqrtf(z);int n=2+R()*3;for(int i=0;i<n;i++){float r=z*RR(9,15);ell(STONE,v(RR(-9,9)*z*(i>0),RR(-7,7)*z*(i>0),r*.15f),v(r*RR(.9f,1.4f),r*RR(.8f,1.2f),r*RR(.7f,1.35f)),4*z);}}
 else if(!strcmp(o,"cliff")){rk=11;for(int i=0;i<7;i++){float x=-84+i*28+RR(-6,6);ell(STONE,v(x,RR(-6,6),0),v(RR(24,32),RR(24,32),RR(62,98)*z),14);}for(int i=0;i<5;i++)ell(STONE,v(RR(-80,80),-24+RR(-6,4),0),v(RR(12,20),RR(9,14),RR(14,34)),8);}
 else if(!strcmp(o,"shelter")){rk=0;box(CONC,v(0,16,40),v(52,22,42),2,0);box(CONC,v(0,-6,82),v(56,6,7),1.5f,0);for(int s=-1;s<2;s+=2){box(CONC,v(s*44,-10,34),v(9,8,36),1.5f,0);box(RUST,v(s*44,-18.6f,46),v(5,.8f,9),.4f,0);cone(METAL,tor(s*30,-8,72),tor(s*30,-15,70),1.4f,2.2f,0);ell(GLOW,v(s*30,-16,68.6f),v(2.6f,2.4f,2.6f),0);}
  ell(METAL,v(0,-6,33),v(30,4.5f,30),0);ell(RUST,v(0,-9.5f,33),v(23,5,23),0);
  for(int i=0;i<10;i++){float a=i*.6283f;ell(METAL,v(26*cosf(a),-10.6f,33+26*sinf(a)),v(1.8f,1.4f,1.8f),0);}
  for(int i=0;i<12;i++){float a=i*.5236f,b=a+.5236f;cone(BRASS,tor(10*cosf(a),-17.5f,33+10*sinf(a)),tor(10*cosf(b),-17.5f,33+10*sinf(b)),1.2f,1.2f,0);if(i%3==0)cone(BRASS,tor(0,-16,33),tor(10*cosf(a),-17.5f,33+10*sinf(a)),1.1f,1.1f,0);}
  box(CONC,v(0,-26,1.2f),v(38,12,1.8f),.6f,0);for(int i=0;i<4;i++)cone(METAL,tor(-20+i*4,8,80),tor(-20+i*4,8,104-i*5),1.6f,1.6f,0);}
 else if(!strcmp(o,"head")){rk=3.2f;ell(STONE,v(0,0,34),v(30,27,44),0);ell(STONE,v(24,0,20),v(13,17,20),9);box(STONE,v(28,0,34),v(9,5,13),3,5);ell(STONE,v(26,0,51),v(9,23,6),6);ell(STONE,v(34,0,14),v(6,10,3),2.5f);ell(STONE,v(34,0,8.6f),v(6,9,3),2.5f);ell(STONE,v(2,26,34),v(8,5,13),3);ell(STONE,v(2,-26,34),v(8,5,13),3);
  for(int s=-1;s<2;s+=2){ell(DARK,v(32,s*11.5f,41),v(9,6.5f,5.5f),-1);ell(STONE,v(25,s*11.5f,41),v(4.6f,4.8f,4.2f),.5f);}
  for(int i=0;i<16;i++){float a=i*.3927f,b=a+.3927f;cone(ROPE,tor(27.5f*cosf(a),25.5f*sinf(a),63+2*sinf(a*2)),tor(27.5f*cosf(b),25.5f*sinf(b),63+2*sinf(b*2)),4.2f,3.6f,1);}
  for(int i=0;i<9;i++)ell(STONE,v(RR(-44,46),RR(-40,40),0),v(RR(5,11),RR(5,10),RR(4,9)),2);}
 else if(!strcmp(o,"hut")){cyl(PLANK,v(0,0,0),27*z,26*z,24,0);cyl(DARK,v(0,0,-1),23*z,23*z,22,-1);box(DARK,v(26*z,0,9),v(9,7.5f,12),1,-1);cyl(THATCH,v(0,0,21),36*z,4,36,1);cyl(THATCH,v(0,0,17),38*z,34*z,6,1);for(int i=0;i<5;i++){float a=i*1.2566f;cone(WOOD,tor(6*cosf(a),6*sinf(a),50),tor(-6*cosf(a),-6*sinf(a),72),1.3f,.9f,0);}for(int s=-1;s<2;s+=2)cone(WOOD,tor(27*z,s*8.6f,0),tor(27*z,s*8.6f,24),1.6f,1.5f,0);for(int i=0;i<3;i++)ell(BONE,v(30*z,-4+i*4,21),v(1.2f,1.1f,2.2f),0);}
 else if(!strcmp(o,"tent")){cyl(HIDE,v(0,0,0),30*z,5,46*z,0);cyl(DARK,v(0,0,-1),27*z,3,42*z,-1);box(DARK,v(28*z,0,6),v(12,6,14),1,-1);for(int i=0;i<6;i++){float a=i*1.047f+.3f;cone(WOOD,tor(31*z*cosf(a),31*z*sinf(a),0),tor(-7*cosf(a),-7*sinf(a),60*z),1.2f,.9f,0);}for(int i=0;i<14;i++){float a=i*.4488f;ell(STONE,v(32*z*cosf(a),32*z*sinf(a),1),v(3.4f,3,2.4f),0);}}
 else if(!strcmp(o,"barrel")){cyl(RUST,v(0,0,0),8,8,25,0);cyl(DARK,v(0,0,23.5f),6.9f,6.9f,4,-1);for(int i=0;i<3;i++)cyl(RUST,v(0,0,1+i*10.6f),8.7f,8.7f,1.4f,0);COLS[RUST]=R()<.4f?0x4b5a50:0x7a4527;}
 else if(!strcmp(o,"crate")){box(PLANK,v(0,0,10*z),v(11*z,11*z,10*z),.8f,0);for(int s=-1;s<2;s+=2)for(int q=-1;q<2;q+=2){box(WOOD,v(s*10.6f*z,q*10.6f*z,10*z),v(1.5f,1.5f,10.4f*z),.3f,0);box(WOOD,v(s*10.8f*z,0,(10+q*8.6f)*z),v(.9f,11*z,1.5f),.3f,0);box(WOOD,v(0,s*10.8f*z,(10+q*8.6f)*z),v(11*z,.9f,1.5f),.3f,0);}}
 else if(!strcmp(o,"chest")){box(PLANK,v(0,0,8),v(9,14,8),.8f,0);cone(PLANK,tor(0,-12,15),tor(0,12,15),7.4f,7.4f,0);for(int s=-1;s<2;s++){box(METAL,v(0,s*10,9),v(9.6f,1.3f,9.2f),.3f,0);}box(BRASS,v(9.8f,0,13),v(.9f,2.4f,2.8f),.3f,0);}
 else if(!strcmp(o,"stall")){box(PLANK,v(0,0,10),v(10,32,10),.6f,0);box(WOOD,v(0,0,21),v(13,35,1.2f),.4f,0);for(int s=-1;s<2;s+=2)for(int q=-1;q<2;q+=2)cone(WOOD,tor(q*14,s*33,0),tor(q*14,s*33,q<0?66:54),1.6f,1.4f,0);
  for(int i=0;i<9;i++){box(i%2?CLR:CLW,v(0,-32+i*8,60.4f-fabsf(i-4)*.35f),v(1,1,1),.2f,0);np--;for(int j=0;j<6;j++){float x=-18+j*7.2f;cone(i%2?CLR:CLW,tor(x,-35+i*8.6f,67-j*2.4f-1.2f*sinf(j*.8f)),tor(x+7.2f,-35+i*8.6f,67-(j+1)*2.4f-1.2f*sinf((j+1)*.8f)),4.4f,4.4f,.4f);}}
  for(int i=0;i<9;i++){float y=-28+i*7;int k=R()*3;if(k==0)cyl(BRASS,v(RR(-5,6),y,22),2.4f,1.6f,RR(5,9),0);else if(k==1)ell(LEATHER,v(RR(-5,6),y,24),v(4,3.4f,3),0);else box(RUST,v(RR(-5,6),y,24),v(3,2.6f,2.4f),.4f,0);}}
 else if(!strcmp(o,"well")){for(int i=0;i<14;i++){float a=i*.4488f;ell(STONE,v(21*cosf(a),21*sinf(a),6),v(6,5.6f,7),1);}cyl(DARK,v(0,0,4),16,16,20,-1);cyl(DARK,v(0,0,0),17,17,3,0);for(int s=-1;s<2;s+=2)cone(WOOD,tor(0,s*24,0),tor(0,s*22,50),2.2f,1.8f,0);cone(WOOD,tor(0,-26,47),tor(0,26,47),2,2,0);cone(ROPE,tor(0,0,47),tor(0,0,22),.7f,.7f,0);cyl(RUST,v(0,0,15),4,4.8f,8,0);}
 else if(!strcmp(o,"fence")){float L=z;int n=L/6;for(int i=0;i<n;i++){float x=-L/2+(i+.5f)*L/n,h=RR(24,40);rcone(WOOD,x+RR(-1,1),RR(-1,1),0,x+RR(-2,2),RR(-1,1),h,2.6f,2.2f,0);rcone(WOOD,x,0,h-2,x+RR(-1,1),0,h+4,2.1f,.3f,0);}rcone(ROPE,-L/2,-2.6f,12,L/2,-2.6f,14,.9f,.9f,0);rcone(ROPE,-L/2,-2.6f,22,L/2,-2.6f,21,.9f,.9f,0);}
 else if(!strcmp(o,"bush")){int n=26*z;for(int i=0;i<n;i++){float a=RR(0,6.28f),t=RR(.25f,1.05f),l=RR(14,27)*z;V p=v(RR(-5,5)*z,RR(-5,5)*z,0),q=v(p.x+l*cosf(a)*sinf(t),p.y+l*sinf(a)*sinf(t),l*cosf(t));cone(WOOD,tor(p.x,p.y,0),tor(q.x,q.y,q.z),1,.4f,0);for(int j=0;j<3;j++){float b=RR(.45f,1);ell(LEAF,v(p.x+(q.x-p.x)*b+RR(-2,2),p.y+(q.y-p.y)*b+RR(-2,2),q.z*b+RR(-1,2)),v(RR(2,4),RR(2,4),RR(1.3f,2.6f)),.8f);}}}
 else if(!strcmp(o,"tree")){V p=v(0,0,0);cone(WOOD,tor(0,0,0),tor(3,1,26*z),5*z,3.4f*z,2);for(int i=0;i<7;i++){float a=RR(0,6.28f),l=RR(18,34)*z;V b=v(3,1,RR(18,27)*z),q=v(b.x+l*.7f*cosf(a),b.y+l*.7f*sinf(a),b.z+l*.7f);cone(WOOD,tor(b.x,b.y,b.z),tor(q.x,q.y,q.z),2.3f*z,1.1f*z,2);for(int j=0;j<2;j++){float c=a+RR(-1,1),m=RR(8,17)*z;cone(WOOD,tor(q.x,q.y,q.z),tor(q.x+m*cosf(c)*.8f,q.y+m*sinf(c)*.8f,q.z+m*.6f),1.1f*z,.35f*z,.8f);}}(void)p;}
 else if(!strcmp(o,"totem")){cone(WOOD,tor(0,0,0),tor(0,0,64),5,4,0);for(int i=0;i<3;i++){float h=16+i*18;ell(WOOD,v(2,0,h),v(7,7,7.5f),1);ell(DARK,v(8,2.6f,h+2),v(2,1.5f,1.6f),0);ell(DARK,v(8,-2.6f,h+2),v(2,1.5f,1.6f),0);box(BONE,v(8.4f,0,h-3.4f),v(1.2f,3.4f,1),.3f,0);}rcone(WOOD,0,-18,56,0,18,56,1.8f,1.8f,0);for(int s=-1;s<2;s+=2){cone(ROPE,tor(0,s*15,56),tor(0,s*15,44),.5f,.5f,0);ell(BONE,v(0,s*15,42),v(2.6f,2.2f,3),0);}}
 else if(!strcmp(o,"torch")){cone(WOOD,tor(0,0,0),tor(0,0,40),2,1.6f,0);cyl(RUST,v(0,0,38),3,5.4f,7,0);ell(GLOW,v(0,0,47),v(3.4f,3.4f,5.5f),0);}
 else if(!strcmp(o,"ribs")){for(int i=0;i<6;i++){float k=1-fabsf(i-2.4f)/4.6f,x=-50+i*20;for(int s=-1;s<2;s+=2){V a=v(x,s*26*k,0),b=v(x+3,s*30*k,34*k),c=v(x+6,s*13*k,60*k);cone(BONE,tor(a.x,a.y,a.z),tor(b.x,b.y,b.z),3,2.8f,1.5f);cone(BONE,tor(b.x,b.y,b.z),tor(c.x,c.y,c.z),2.8f,1,1.5f);}}for(int i=0;i<9;i++)ell(BONE,v(-54+i*13,0,3),v(6,5,4.5f),1);}
 else if(!strcmp(o,"wall")){float L=z;box(PLANK,v(0,0,24),v(L/2,2.2f,24),.4f,0);box(WOOD,v(0,0,47),v(L/2+1,3,1.6f),.4f,0);for(int s=-1;s<2;s+=2)cone(WOOD,tor(s*(L/2-1),0,0),tor(s*(L/2-1),0,49),2.8f,2.6f,0);if(L>60)box(RUST,v(RR(-L/4,L/4),-2.6f,28),v(9,.6f,11),.3f,0);}
 else if(!strcmp(o,"roof")){box(PLANK,v(0,0,53),v(z*.5f+6,z*.36f+6,2.4f),.6f,0);for(int i=0;i<5;i++)box(RUST,v(RR(-z*.36f,z*.36f),RR(-z*.24f,z*.24f),56),v(RR(12,20),RR(9,15),1),.4f,0);for(int i=0;i<4;i++)ell(STONE,v(RR(-z*.4f,z*.4f),RR(-z*.3f,z*.3f),58),v(4,3.6f,3),0);}
 else if(!strcmp(o,"sign")){for(int s=-1;s<2;s+=2)cone(WOOD,tor(0,s*22,0),tor(0,s*22,50),2,1.8f,0);box(PLANK,v(0,0,44),v(1.6f,27,8),.5f,0);}
 else if(!strcmp(o,"counter")){box(PLANK,v(0,0,10),v(7,z/2,10),.6f,0);box(WOOD,v(0,0,20.6f),v(9,z/2+2,1.2f),.4f,0);for(int i=0;i<4;i++)cyl(i%2?BRASS:LEAF,v(RR(-4,4),-z/2+(i+.6f)*z/4,21.5f),1.8f,1.3f,RR(5,8),0);}
 else if(!strcmp(o,"table")){cyl(PLANK,v(0,0,13),13,13,2,0);cone(WOOD,tor(0,0,0),tor(0,0,13),3,2.2f,0);cyl(BRASS,v(4,2,15),1.7f,1.7f,4,0);for(int i=0;i<3;i++){float a=i*2.1f+.6f;cyl(PLANK,v(20*cosf(a),20*sinf(a),0),4.6f,4.8f,9,0);}}
 else if(!strcmp(o,"bed")){box(HIDE,v(0,0,4),v(20,10,3.4f),2,0);ell(CLW,v(-15,0,9),v(5,8,3),0);}
 else if(!strcmp(o,"i_tail")){V p=v(-16,0,6);float an=.2f;for(int i=0;i<6;i++){an+=.42f;V n=add(p,v(9*cosf(an),0,9*sinf(an)));cone(i%2?LEATHER:RUST,tor(p.x,0,p.z),tor(n.x,0,n.z),6-i*.45f,5.4f-i*.45f,.6f);p=n;}ell(LEATHER,v(p.x-3,0,p.z+1),v(7,5.5f,5.5f),.6f);cone(DARK,tor(p.x-7,0,p.z),tor(p.x-17,0,p.z-9),2.8f,.3f,.5f);}
 else if(!strcmp(o,"i_jacket")){COLS[LEATHER]=0x4a3322;ell(LEATHER,v(0,0,18),v(14,6,17),0);ell(LEATHER,v(0,0,32),v(16,6,7),3);for(int q=-1;q<2;q+=2){cone(LEATHER,tor(q*14,0,32),tor(q*22,0,10),6,4.4f,2);cone(STRAP,tor(q*4,-6,37),tor(q*7,-6.5f,26),2.6f,1.4f,0);}cone(BRASS,tor(0,-6.8f,31),tor(0,-6.4f,4),.8f,.8f,0);ell(DARK,v(0,0,40),v(6,4,3),-1);}
 else if(!strcmp(o,"i_rivets")){for(int i=0;i<13;i++){float x=RR(-16,16),y=RR(-14,14),a=RR(0,6.28f),e=RR(.1f,.6f),zz=2+fmaxf(0,9-hypotf(x,y)*.55f);cone(METAL,tor(x,y,zz),tor(x+9*cosf(a),y+9*sinf(a),zz+9*e),2,1.7f,0);ell(BRASS,v(x,y,zz),v(3.6f,3.6f,3),0);}}
 else if(!strcmp(o,"i_beer")){cyl(LEAF,v(0,0,0),9,9,24,0);cyl(LEAF,v(0,0,24),9,3.6f,8,1);cyl(LEAF,v(0,0,31),3.4f,3.2f,8,0);cyl(BRASS,v(0,0,38),3.8f,3.8f,2.6f,0);cyl(CLW,v(0,0,7),9.5f,9.5f,11,0);cyl(CLR,v(0,0,10.5f),9.8f,9.8f,4,0);}
 else if(!strcmp(o,"i_rag")){cone(CLW,tor(-11,0,9),tor(11,0,9),9,9,0);for(int i=0;i<3;i++)cone(CLR,tor(-1+i*0,-9.4f,9),tor(-1,-9.4f,9),1,1,0);cone(ROPE,tor(5,-6.4f,3.4f),tor(5,-6.4f,15),1.1f,1.1f,0);box(CLW,v(19,-3,1),v(12,7,1),.4f,1);}
 else {fprintf(stderr,"unknown %s\n",o);exit(1);}
}
int main(int c,char**a){char name[32],out[64];float ang,z;int seed;
 while(scanf("%31s %f %f %d %63s",name,&z,&ang,&seed,out)==5){np=0;rk=0;rs=seed*7919u+13;for(int i=0;i<5;i++)R();COLS[RUST]=0x7a4527;frameT(ang);build(name,z);
  float x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,zm=0;for(int i=0;i<np;i++){P*p=&pr[i];if(p->k<0)continue;V q[2];float r;int n=1;if(p->t==0){q[0]=p->a;q[1]=p->b;n=2;r=fmaxf(p->r1,p->r2);}else if(p->t==3){q[0]=tor(p->a.x,p->a.y,p->a.z);q[1]=tor(p->a.x,p->a.y,p->a.z+p->b.z);n=2;r=fmaxf(p->b.x,p->b.y);}else{q[0]=tor(p->a.x,p->a.y,p->a.z);r=p->t==1?fmaxf(p->b.x,fmaxf(p->b.y,p->b.z)):len(p->b);}
   r+=rk*.6f+1;for(int j=0;j<n;j++){float sx=q[j].x,sy=-(q[j].y*SE+q[j].z*CE);x0=fminf(x0,sx-r);x1=fmaxf(x1,sx+r);y0=fminf(y0,sy-r);y1=fmaxf(y1,sy+r);zm=fmaxf(zm,q[j].z+r);}}
  y1+=4;x1+=zm*.46f;y0-=zm*.02f;const float K=1.5f;int W=ceilf((x1-x0)*K),H=ceilf((y1-y0)*K),S=W*H>90000?2:3;unsigned char*im=calloc(W*H,8),*sm=im+W*H*4;
  V d=v(0,CE,-SE),up=v(0,SE,CE),L=nrm(v(-.55f,-.42f,1.25f));float far=400;
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){V acc=v(0,0,0);int hit=0;float sh=0;for(int j=0;j<S*S;j++){float u=(x+(j%S+.5f)/S)/K+x0,w=-((y+(j/S+.5f)/S)/K+y0);V o=add(add(v(u,0,0),mul(up,w)),mul(d,-far));float t;V g=add(o,mul(d,o.z/SE));
    if(march(o,d,far*2,&t)&&o.z-t*SE>-.6f){V p=add(o,mul(d,t));int m;field(p,&m);float e=rk>0?.5f:.2f;V n=nrm(v(field(add(p,v(e,0,0)),0)-field(add(p,v(-e,0,0)),0),field(add(p,v(0,e,0)),0)-field(add(p,v(0,-e,0)),0),field(add(p,v(0,0,e)),0)-field(add(p,v(0,0,-e)),0)));
     float ao=0;for(int i=1;i<5;i++){float h=i*2.f;ao+=(h-field(add(p,mul(n,h)),0))/(1<<i);}ao=CL(1-ao*.3f,.2f,1);ao*=CL(.45f+p.z/18,.45f,1);float df=fmaxf(dot(n,L),0),s=1,q;if(df>0&&march(add(p,mul(n,.6f)),L,200,&q))s=.1f;
     V cc=shade(p,m,n);if(m==GLOW){acc=add(acc,cc);hit++;continue;}V li=add(mul(v(1.55f,1.4f,1.12f),df*s),mul(v(.34f,.36f,.4f),ao*(.45f+.7f*(.5f+.5f*n.z))));acc=add(acc,v(cc.x*li.x*1.08f,cc.y*li.y*1.08f,cc.z*li.z*1.08f));hit++;}
    {float q;if(march(add(g,v(0,0,.2f)),L,260,&q))sh+=1;}}
   unsigned char*o=im+(y*W+x)*4;int n=S*S;if(hit){V q=mul(acc,1.f/hit);o[0]=CL(powf(q.x,.4545f),0,1)*255;o[1]=CL(powf(q.y,.4545f),0,1)*255;o[2]=CL(powf(q.z,.4545f),0,1)*255;o[3]=255*hit/n;}sm[(y*W+x)]=sh/n*255;}
  FILE*F=fopen(out,"wb");int hd[4]={W,H,(int)roundf(x0*100),(int)roundf(y0*100)};fwrite(hd,4,4,F);fwrite(im,1,W*H*4,F);fwrite(sm,1,W*H,F);fclose(F);free(im);printf("%s %d %d\n",out,W,H);fflush(stdout);}
 return 0;}
