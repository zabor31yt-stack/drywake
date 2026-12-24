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
enum{SKIN,HAIR,COAT,PANTS,BOOT,HATM,SCARF,PACK,METAL,SUIT,YOKE,BRASS,STRAP,LEATHER,BONE,WOOD,WRAP,GLOVE,NM};
typedef struct{int t,m;V a,b;float r1,r2,k;}P; // 0 round cone, 1 ellipsoid (a centre, b radii), 2 box (a centre, b half, r1 round) in torso frame
static P pr[80];static int np;
static V T0,TX,TY,TZ; // torso frame
static V HD,HX,HZ;    // head
static void cone(int m,V a,V b,float r1,float r2,float k){P p={0,m,a,b,r1,r2,k};pr[np++]=p;}
static void ell(int m,V c,V r,float k){P p={1,m,c,r,0,0,k};pr[np++]=p;}
static void box(int m,V c,V h,float r,float k){P p={2,m,c,h,r,0,k};pr[np++]=p;}
static V tor(float x,float y,float z){return add(T0,add(mul(TX,x),add(mul(TY,y),mul(TZ,z))));}
static V toT(V p){V q=sub(p,T0);return v(dot(q,TX),dot(q,TY),dot(q,TZ));}
static float sd(const P*p,V q){
 if(p->t==0){V ba=sub(p->b,p->a),pa=sub(q,p->a);float h=CL(dot(pa,ba)/dot(ba,ba),0,1);return len(sub(pa,mul(ba,h)))-(p->r1+(p->r2-p->r1)*h);}
 V l=sub(toT(q),p->a);
 if(p->t==1){V e=v(l.x/p->b.x,l.y/p->b.y,l.z/p->b.z);float k0=len(e);V e2=v(l.x/(p->b.x*p->b.x),l.y/(p->b.y*p->b.y),l.z/(p->b.z*p->b.z));float k1=len(e2);return k1<1e-6f?-1:k0*(k0-1)/k1;}
 V d=v(fabsf(l.x)-p->b.x+p->r1,fabsf(l.y)-p->b.y+p->r1,fabsf(l.z)-p->b.z+p->r1);V o=v(fmaxf(d.x,0),fmaxf(d.y,0),fmaxf(d.z,0));return len(o)+fminf(fmaxf(d.x,fmaxf(d.y,d.z)),0)-p->r1;}
static V bc[80];static float br[80];
static void bounds(void){for(int i=0;i<np;i++){P*p=&pr[i];if(p->t==0){bc[i]=mul(add(p->a,p->b),.5f);br[i]=len(sub(p->a,p->b))*.5f+fmaxf(p->r1,p->r2);}else{bc[i]=tor(p->a.x,p->a.y,p->a.z);br[i]=.5f+(p->t==1?fmaxf(p->b.x,fmaxf(p->b.y,p->b.z)):len(p->b));}}}
static float map(V p,int*mat){float d=1e9f,bd=1e9f;int bm=0;for(int i=0;i<np;i++){{V q=sub(p,bc[i]);float lim=fmaxf(d+pr[i].k,mat?bd:-1e9f)+br[i];if(lim<1e8f&&lim>0&&dot(q,q)>lim*lim)continue;}float e=sd(&pr[i],p);if(e<bd){bd=e;bm=pr[i].m;}float k=pr[i].k;if(k>0){float h=CL(.5f+.5f*(d-e)/k,0,1);d=d+(e-d)*h-k*h*(1-h);}else d=fminf(d,e);}if(mat)*mat=bm;return d;}
// whole body tilt for falls
static float tilt,liftz;static V un(V p){p.x-=30*sinf(tilt);p.z-=liftz;float c=cosf(tilt),s=sinf(tilt);return v(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);} // inverse of the backward tilt
static V fw(V p){float c=cosf(tilt),s=sinf(tilt);return v(p.x*c-p.z*s,p.y,p.x*s+p.z*c);}
static float hash(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;n=(n^(n>>13))*1274126177u;return((n^(n>>16))&0xffff)/65535.f;}
static float ns(V p){int x=floorf(p.x),y=floorf(p.y),z=floorf(p.z);float a=p.x-x,b=p.y-y,c=p.z-z,r=0;for(int i=0;i<8;i++){int u=i&1,w=i>>1&1,t=i>>2&1;r+=hash(x+u,y+w,z+t)*(u?a:1-a)*(w?b:1-b)*(t?c:1-c);}return r;}
static float fbm(V p){return ns(p)*.55f+ns(mul(p,2.1f))*.3f+ns(mul(p,4.3f))*.15f;}
static V rgb(int h){V c=v((h>>16&255)/255.f,(h>>8&255)/255.f,(h&255)/255.f);return v(powf(c.x,2.2f),powf(c.y,2.2f),powf(c.z,2.2f));}
static int COLS[NM]={0xb5805c,0x2b1d15,0x74492f,0x453e33,0x2c2219,0x7a6343,0x7d7a63,0x4b3a28,0x55575a,0x9c927a,0x8a4524,0xb08a3c,0x3a2c1f,0x6e4a2d,0xc9bd9c,0x6b4a2c,0x8f7f62,0x3d3025};
static const char*DIG[10]={"111101101101111","010110010010111","111001111100111","111001011001111","101101111001001","111100111001111","111100111101111","111001010010010","111101111101111","111101111001111"};
static int who,var;static int isS;
static V shade(V p,int m){ // p in body space
 V c=rgb(COLS[m]);V t=toT(p);float d=fbm(mul(p,.55f)),f=ns(mul(p,1.7f));
 c=mul(c,.62f+.62f*d+.16f*(f-.5f));
 if(m==SKIN&&who==2){c=mul(c,.86f); // painted bands
  if(t.z>9&&t.z<16&&fabsf(sinf(t.z*1.25f+fabsf(t.y)*.45f))>.86f&&fabsf(t.y)<7)c=mix(c,rgb(0xd9cfb4),.75f);}
 if(m==SUIT&&!isS){ if(t.z<-1.5f)c=mul(c,.78f+.2f*d); // seams, grime, number on the back
  if(fabsf(t.y)<.28f&&t.x>0)c=mul(c,.45f);
  if(t.x<-1&&t.z>4.2f&&t.z<13.2f){float cw=1.62f;float gx=(4.1f*cw-t.y-.4f)/cw,gz=(13.2f-t.z)/1.8f;/* two digits read from behind */
   gx=(5.6f-t.y)/cw;int ix=floorf(gx),iz=floorf(gz);int dg=ix<3?4:(ix>=4?1:-1),cx=ix<3?ix:ix-4;if(ix>=0&&ix<7&&dg>=0&&iz>=0&&iz<5&&DIG[dg][iz*3+cx]=='1')c=mix(c,rgb(0x3a1c10),.9f*(.75f+.25f*f));}}
 if(m==COAT){float fold=sinf(atan2f(p.y,p.x)*9+p.z*.12f);if(t.z<0)c=mul(c,.86f+.2f*fold);float hem=CL((22-p.z)/12,0,1);c=mix(c,rgb(0x4d3a28),hem*.55f*d*1.4f);}
 if(m==LEATHER){float fold=ns(v(p.x*.5f,p.y*.5f,p.z*1.1f));c=mul(c,.75f+.5f*fold);if(fabsf(fabsf(p.y)-7.2f)<1.1f&&sinf(p.z*3.4f)>0)c=mix(c,rgb(0xc7a26c),.55f);}
 if(m==PANTS||m==SUIT){float fold=ns(v(p.x*.4f,p.y*.4f,p.z*.9f));c=mul(c,.8f+.4f*fold);}
 if(m==WRAP)c=mul(c,.75f+.35f*(sinf(p.z*2.6f)>0));
 c=mix(c,mul(rgb(0x6a5638),.8f),CL((9-p.z)/9,0,1)*.45f);return c;}
typedef struct{float hl,hr,kl,kr,sl,sr,el,er,lean,twist,drop,air,til,ab;int aim;float head;}Pose;
static void body(Pose q){np=0;tilt=q.til;liftz=q.til>0?sinf(q.til)*4.5f:0;
 float hi=4.1f,L1=16,L2=15.2f;float a[2]={q.hl,q.hr},k[2]={q.kl,q.kr};float P0=0;
 for(int i=0;i<2;i++){float h=L1*cosf(a[i])+L2*cosf(a[i]-k[i])+2.6f;if(h>P0)P0=h;}P0=P0-q.drop+q.air;
 float ln=q.lean,tw=q.twist;TZ=v(sinf(ln),0,cosf(ln));V X=v(cosf(ln),0,-sinf(ln)),Y=v(0,1,0);T0=v(0,0,P0);
 // legs hang from an untwisted pelvis
 for(int i=0;i<2;i++){float s=i?-1:1;V hip=v(0,s*hi,P0),kn=add(hip,v(L1*sinf(a[i]),s*.5f,-L1*cosf(a[i]))),an=add(kn,v(L2*sinf(a[i]-k[i]),0,-L2*cosf(a[i]-k[i])));
  float fa=(a[i]-k[i])*.75f;V toe=add(an,v(6.2f*cosf(fa),s*.6f,6.2f*sinf(fa)-1));V heel=add(an,v(-1.4f,0,-.6f));
  int lm=(who==0||who==3)?PANTS:who==1?SUIT:LEATHER,bm=who==2?WRAP:BOOT;float w=who==1?1.12f:1;
  cone(lm,hip,kn,4.5f*w,3.3f*w,1.2f);cone(lm,kn,an,3.2f*w,2.2f*w,1.f);
  V mid=mix(kn,an,who==2?.62f:.45f);cone(bm,mid,an,who==1?3.4f:who==2?2.7f:2.9f,2.5f,.3f);cone(bm,heel,toe,2.3f,1.7f,.8f);
  if(who==0)cone(COAT,add(hip,v(0,s*.8f,0)),add(kn,v(-.8f,s*.6f,1)),5.2f,4.9f,5.f);
  if(who==0&&i==1){V m0=v(0,0,P0),kl=v(L1*sinf(a[0]),0,-L1*cosf(a[0])),kr=v(L1*sinf(a[1]),0,-L1*cosf(a[1])),md=add(m0,mul(add(kl,kr),.52f));cone(COAT,add(m0,v(-1.2f,1.5f,0)),add(md,v(-1.5f,3,-1.5f)),5.2f,5.6f,4);cone(COAT,add(m0,v(-1.2f,-1.5f,0)),add(md,v(-1.5f,-3,-1.5f)),5.2f,5.6f,4);}
  if(who==2)cone(LEATHER,add(hip,v(0,0,2)),mix(hip,kn,.35f),4.9f,4.6f,1.5f);}
 TX=add(mul(X,cosf(tw)),mul(Y,sinf(tw)));TY=add(mul(X,-sinf(tw)),mul(Y,cosf(tw)));
 int tm=(who==0||who==3)?COAT:who==1?SUIT:SKIN;
 cone(who==2?LEATHER:tm,tor(0,2.2f,0),tor(0,-2.2f,0),4.9f,4.9f,1.5f);
 ell(tm,v(0,0,6),v(4.3f,6.4f,8),2);ell(tm,v(.4f,0,13.5f),v(5,8,6.5f),2.5f);ell(tm,v(0,0,18),v(3.6f,8.2f,3),2);
 if(who==2){ell(SKIN,v(3.4f,2.9f,14.6f),v(2,3.1f,2.3f),1);ell(SKIN,v(3.4f,-2.9f,14.6f),v(2,3.1f,2.3f),1);}
 // belt
 ell(who==1||who==3?STRAP:who==0?PACK:LEATHER,v(0,0,.8f),v(5.4f,7.1f,1.7f),.2f);
 // head
 float hz=23.5f+4.4f;cone(SKIN,tor(0,0,19),tor(.6f,0,24),2.5f,2.3f,.6f);
 ell(SKIN,v(.9f,0,hz),v(4,3.4f,4.7f),.4f);ell(SKIN,v(2.2f,0,hz-2.6f),v(2.3f,2.4f,2.2f),.8f);ell(SKIN,v(5,0,hz-.4f),v(.9f,.7f,1.2f),.4f);
 if(who==1||who==2)ell(HAIR,v(-.5f,0,hz+1.4f),v(4.2f,3.8f,4.1f),.2f);
 if(who==0){ell(HAIR,v(-.8f,0,hz+.2f),v(3.8f,3.6f,3.6f),.2f);ell(HATM,v(.2f,0,hz+2.6f),v(8.6f,7.6f,.95f),.2f);ell(HATM,v(0,0,hz+4.6f),v(4.4f,4,3.7f),.6f);ell(STRAP,v(0,0,hz+3.4f),v(4.6f,4.2f,.8f),0);
  ell(SCARF,v(.6f,0,20.8f),v(4.6f,5,2.4f),.6f);ell(SCARF,v(4.3f,1.2f,17),v(1.2f,1.6f,3.6f),.6f);
  box(PACK,v(-7,0,11.5f),v(2.9f,5,6),1.2f,.2f);box(STRAP,v(-7,0,14.5f),v(3.2f,5.2f,.8f),.4f,0);cone(SCARF,tor(-7,-5,18.8f),tor(-7,5,18.8f),2,2,.2f);}
 if(who==3){for(int i=0;i<5;i++)ell(HAIR,v(3.f-i*1.9f,0,hz+4.4f-(i>2?(i-2)*1.7f:0)),v(1.6f,.8f,2.5f),.3f);if(!var){ell(SCARF,v(1.6f,0,hz-2.4f),v(3.6f,3.6f,2.7f),.3f);ell(SCARF,v(0,0,20.4f),v(4,4.4f,2),.5f);}
  ell(BOOT,v(0,9.2f,18.2f),v(4.4f,3.4f,3.2f),.3f);for(int i=-1;i<2;i++)cone(METAL,tor(i*2.6f,10,20.4f),tor(i*3.4f,12.2f,23),.9f,.15f,0);cone(STRAP,tor(5.2f,4.6f,17),tor(4.8f,-5,3),1,1,0);cone(STRAP,tor(-5,4.6f,17),tor(-4.8f,-5,3),1,1,0);}
 if(who==1){ell(BRASS,v(.2f,0,20),v(5.6f,6.2f,1.5f),.2f);ell(YOKE,v(0,0,17.6f),v(4.4f,9,2.5f),.4f);
  for(int s=-1;s<2;s+=2){cone(STRAP,tor(4.6f,s*4.2f,16),tor(4.9f,s*3.4f,1.5f),.9f,.9f,0);box(METAL,v(3.4f,s*4.8f,.6f),v(2,1.5f,1.7f),.5f,0);}
  box(METAL,v(-4.6f,0,.6f),v(1.5f,3,1.8f),.5f,0);}
 if(who==2){cone(HAIR,tor(-3.6f,0,hz+1),tor(-6,0,hz-9),1.9f,1.1f,.4f);ell(BONE,v(-5.4f,0,hz-6),v(1.5f,1.6f,.8f),0);
  for(int i=-3;i<=3;i++){float g=i*.42f;ell(BONE,v(4.2f*cosf(g)+.9f,5.6f*sinf(g),18.4f-2.6f*cosf(g)),v(.8f,.8f,1.1f),0);}
  cone(STRAP,tor(5,5,17),tor(4.4f,-5.6f,3),.8f,.8f,0);cone(STRAP,tor(-4.8f,5,17),tor(-4.8f,-5.6f,3),.8f,.8f,0);box(LEATHER,v(1,-7.2f,1),v(2.4f,1.5f,2.6f),.8f,.2f);
  box(LEATHER,v(4.8f,0,-4.6f),v(.8f,2.8f,5),.4f,.4f);}
 // arms
 float s_[2]={q.sl,q.sr},e_[2]={q.el,q.er};V hand[2],fd[2];
 for(int i=0;i<2;i++){float s=i?-1:1;V sh=tor(0,s*8.2f,17);float ab=q.ab+.12f;
  V ud=add(add(mul(TX,sinf(s_[i])),mul(TZ,-cosf(s_[i])*cosf(ab))),mul(TY,s*sinf(ab)));V el=add(sh,mul(nrm(ud),11.6f));float fa=s_[i]+e_[i];
  V d2=add(add(mul(TX,sinf(fa)),mul(TZ,-cosf(fa))),mul(TY,(q.aim&&i==0)?-.55f:(q.aim?.16f:-s*.05f)));d2=nrm(d2);V h=add(el,mul(d2,10.4f));hand[i]=h;fd[i]=d2;
  int am=(who==0||who==3)?COAT:who==1?SUIT:SKIN;ell(am,v(0,s*8.2f,16.8f),v(3.2f,3,3.3f),1.6f);cone(am,sh,el,who==2?2.6f:3.1f,who==2?2.2f:2.6f,1);cone(am,el,mix(el,h,.86f),who==2?2.2f:2.7f,who==2?1.6f:2.1f,.8f);
  if(who==2)cone(WRAP,mix(el,h,.45f),mix(el,h,.85f),2.3f,2,0);if(who==1)cone(GLOVE,mix(el,h,.68f),h,2.5f,2.2f,.2f);
  ell(who!=2?GLOVE:SKIN,toT(add(h,mul(d2,1))),v(2,1.9f,2.1f),.5f);}
 if(who!=2){V f=q.aim==1?fd[1]:nrm(add(mul(fd[1],.75f),mul(TX,.65f)));V g=add(hand[1],mul(f,1.5f));cone(METAL,g,add(g,mul(f,7)),1.05f,.8f,0);cone(WOOD,g,add(g,v(0,0,-2)),1,.9f,0);}
 else {V f=q.aim==1?nrm(add(mul(TX,1),v(0,0,.02f))):nrm(add(mul(TX,.32f),v(0,-.05f,1)));if(q.til>.2f)f=nrm(add(mul(TY,-.7f),mul(TZ,.7f)));V a0=add(hand[1],mul(f,-17)),b0=add(hand[1],mul(f,23));cone(WOOD,a0,b0,.75f,.7f,0);cone(BONE,b0,add(b0,mul(f,6)),1.5f,.2f,0);cone(BONE,add(b0,mul(f,2)),add(add(b0,mul(f,-1)),mul(TY,1.8f)),.7f,.2f,0);cone(STRAP,add(b0,mul(f,-3)),b0,1.15f,1.15f,0);}
}
#define K 1.5f
#define W 288
#define H 264
#define BASE 3
#define S 3
static const float SE=.4337f,CE=.9011f;static float th;
static V toLocal(V w){float s=sinf(th),c=cosf(th);return v(w.x*s+w.y*c,-w.x*c+w.y*s,w.z);}
static V dirLocal(V w){return toLocal(w);}
static float field(V w,int*m,V*b){V p=un(toLocal(w));if(b)*b=p;return map(p,m);}
static int march(V o,V d,float mx,float*tt){float t=0;for(int i=0;i<140&&t<mx;i++){float e=field(add(o,mul(d,t)),0,0);if(e<.04f){*tt=t;return 1;}t+=fmaxf(e*.85f,.05f);}return 0;}
static int X0,X1,Y0,Y1;static void bbox(void){X0=W;X1=0;Y0=H;Y1=0;V L=nrm(v(-.55f,-.42f,1.25f));float s=sinf(th),c=cosf(th);
 for(int i=0;i<np;i++){V p=fw(bc[i]);p.x+=30*sinf(tilt);p.z+=liftz;V w=v(p.x*s-p.y*c,p.x*c+p.y*s,p.z);float r=br[i]+1;V g=sub(w,mul(L,w.z/L.z));
  for(int k=0;k<2;k++){V q=k?g:w;float R=k?r*1.7f:r,x=q.x*K+W/2.f,y=(H-24*BASE)-(q.y*SE+q.z*CE)*K;R*=K;X0=fminf(X0,x-R);X1=fmaxf(X1,x+R+1);Y0=fminf(Y0,y-R);Y1=fmaxf(Y1,y+R+1);}}
 X0=CL(X0,0,W);X1=CL(X1,0,W);Y0=CL(Y0,0,H);Y1=CL(Y1,0,H);}
static void frame(unsigned char*out,int stride){bbox();V d=v(0,CE,-SE),up=v(0,SE,CE);V L=nrm(v(-.55f,-.42f,1.25f));
 for(int y=Y0;y<Y1;y++)for(int x=X0;x<X1;x++){V acc=v(0,0,0);int hit=0;float sh=0;
  for(int j=0;j<S*S;j++){float u=(x+(j%S+.5f)/S-W/2.f)/K,w=((H-24*BASE)-(y+(j/S+.5f)/S))/K;V o=add(add(v(u,0,0),mul(up,w)),mul(d,-170));float t;
   V g=add(o,mul(d,o.z/SE));
   if(march(o,d,340,&t)&&o.z-t*SE>-1.5f){V p=add(o,mul(d,t));int m;V b;field(p,&m,&b);float e=.12f;V n=nrm(v(field(add(p,v(e,0,0)),0,0)-field(add(p,v(-e,0,0)),0,0),field(add(p,v(0,e,0)),0,0)-field(add(p,v(0,-e,0)),0,0),field(add(p,v(0,0,e)),0,0)-field(add(p,v(0,0,-e)),0,0)));
    float ao=0;for(int i=1;i<4;i++){float h=i*1.3f;ao+=(h-field(add(p,mul(n,h)),0,0))/(1<<i);}ao=CL(1-ao*.42f,.25f,1);
    float df=fmaxf(dot(n,L),0),s=1;float q;if(df>0&&march(add(p,mul(n,.35f)),L,60,&q))s=.12f;
    float sk=.5f+.5f*n.z,rim=powf(1-fabsf(dot(n,d)),3)*.10f;V c=shade(b,m);float sp=0;if(m==METAL||m==BRASS||m==STRAP||m==BOOT||isS){V hh=nrm(sub(L,d));sp=powf(fmaxf(dot(n,hh),0),22)*(m==BRASS||m==METAL?.7f:.16f)*s;}
    V li=add(mul(v(1.55f,1.4f,1.12f),df*s),mul(v(.34f,.37f,.42f),ao*(.45f+.75f*sk)));c=v(c.x*li.x*1.12f+sp+rim*c.x,c.y*li.y*1.12f+sp*.95f+rim*c.y,c.z*li.z*1.12f+sp*.85f+rim*c.z);acc=add(acc,c);hit++;}
   else {float q;if(march(add(g,v(0,0,.1f)),L,150,&q))sh+=1;}}
  unsigned char*o=out+y*stride+x*4;int n=S*S;if(hit*2>=n){V c=mul(acc,1.f/hit);o[0]=CL(powf(c.x,.4545f),0,1)*255;o[1]=CL(powf(c.y,.4545f),0,1)*255;o[2]=CL(powf(c.z,.4545f),0,1)*255;o[3]=255;}
  else {o[0]=26;o[1]=19;o[2]=12;o[3]=(sh+hit)/n*105;}}}
static float lerp(float a,float b,float t){return a+(b-a)*t;}

static float SZ=1;
static const int CNT[5]={11,8,11,6,8};
static void scorp(int act,int i){np=0;tilt=0;liftz=0;float pi=3.14159f,claw=0,tail=0,dead=0,back=0,roll=0,sway=0;float w=-1;
 if(act==0){float t=i/11.f*2*pi;sway=sinf(t);claw=.22f*fmaxf(0,sinf(t*2));}
 if(act==1)w=i/8.f*2*pi;
 if(act==2){float u[11]={-.15f,-.32f,-.38f,.1f,.7f,1,1,.75f,.45f,.2f,.05f};tail=u[i];claw=.6f*fabsf(tail);}
 if(act==3){float u[6]={.6f,1,.85f,.55f,.3f,.1f};back=u[i];}
 if(act==4){float u[8]={.12f,.3f,.52f,.75f,.92f,1,1,1};dead=u[i];}
 (void)roll;TX=v(1,0,0);TY=v(0,1,0);TZ=v(0,0,1);float bz=(8.5f-back*1.5f)*(1-dead)+4.2f*dead;if(w>=0)bz+=.5f*sinf(w*2);T0=v((tail>0?tail*3:0)-back*3+dead*9,0,bz);
 ell(SUIT,v(6,0,.6f),v(9,8,5.8f),1.5f);ell(SUIT,v(-3,0,.9f),v(9,9,6.6f),1.5f);ell(SUIT,v(-11,0,.6f),v(7,6.8f,5.2f),1.5f);
 for(int i=0;i<4;i++)ell(YOKE,v(3.5f-i*5,0,1.6f),v(1.1f,8.9f-(i==3)*1.9f,6.2f),.4f);
 ell(BONE,v(12.6f,1.6f,2.6f),v(.9f,.8f,.8f),0);ell(BONE,v(12.6f,-1.6f,2.6f),v(.9f,.8f,.8f),0);cone(YOKE,tor(13,1.6f,-1),tor(16.4f,1,-2),1.5f,.6f,.3f);cone(YOKE,tor(13,-1.6f,-1),tor(16.4f,-1,-2),1.5f,.6f,.3f);
 for(int s=-1;s<2;s+=2){for(int i=0;i<4;i++){float ph=w<0?0:w+(i%2)*pi+(s>0?pi:0);float sw=w<0?0:5.6f*sinf(ph),up=w<0?0:fmaxf(0,cosf(ph))*3;
   float x=7-i*4.8f,fx=x+(1.5f-i)*3.6f+sw;V a=tor(x,s*5.5f,0),k=v(T0.x+x+(1.5f-i)*2+sw*.5f,s*(12.5f+2*dead),(bz+6.5f+up)*(1-dead)+3*dead),e=v(T0.x+fx,s*(20-7*dead),.9f+up+4.5f*dead);cone(YOKE,a,k,1.6f,1.25f,.5f);cone(SUIT,k,e,1.3f,.55f,.3f);}
  float o=claw*3;V a=tor(9,s*5,1),k=tor(13+claw*3,s*(13-dead*2),2.5f*(1-dead)-1.5f*dead),h=tor(21+claw*5,s*(10.5f-o),1.8f*(1-dead)-2*dead);cone(SUIT,a,k,2.3f,2,.6f);cone(SUIT,k,h,2,2.7f,.6f);
  cone(SUIT,h,add(h,v(4.5f,-s*.4f,0)),3.6f,3,.8f);cone(YOKE,add(h,v(5,s*1.6f,0)),add(h,v(12,s*.2f-s*1.2f,.4f)),2,.5f,.4f);cone(YOKE,add(h,v(5,-s*2.2f,0)),add(h,v(11,-s*2.6f,0)),1.5f,.4f,.4f);}
 V p=tor(-15,0,1.5f);float an=2.75f-tail*.1f;if(w>=0)an+=.05f*sinf(w);
 for(int i=0;i<6;i++){float st=5.6f*(1-dead*.3f);an-= (tail<0?.38f:.44f+tail*.0f)*(1-dead)+dead*.02f;float A=an+dead*0;V d=v(cosf(A)*1.f,(dead>0?.35f*dead*sinf(i*.6f):.10f*sinf(w>=0?w:0)+.13f*sway),sinf(A));if(dead>0){d=nrm(v(d.x*(1-dead)-dead,.3f*dead,d.z*(1-dead)-.05f*dead));}
  if(tail>0&&i>1){d=nrm(add(d,v(tail*1.3f,0,-tail*.25f*(i-1))));}
  V n=add(p,mul(d,st));if(n.z<2.5f)n.z=2.5f;cone(i%2?SUIT:YOKE,p,n,3-i*.12f,2.7f-i*.12f,.5f);p=n;}
 V d=dead>0?v(-.8f,.6f,0):nrm(v(1,0,-.55f-.5f*fmaxf(tail,0)));V e=add(p,mul(d,2.5f));cone(SUIT,p,e,3.1f,2.7f,.6f);cone(BOOT,e,add(e,mul(nrm(add(d,v(0,0,dead>0?0:-.7f))),6)),1.7f,.15f,.3f);
 for(int i=0;i<np;i++){P*q=&pr[i];if(q->t==1){q->a=add(mul(sub(add(T0,q->a),v(0,0,0)),SZ),mul(T0,-1));q->b=mul(q->b,SZ);}else{q->a=mul(q->a,SZ);q->b=mul(q->b,SZ);q->r1*=SZ;q->r2*=SZ;}q->k*=SZ;}
}
int main(int c,char**a){isS=1;who=9;SZ=atof(a[1]);int NF=44;COLS[SUIT]=atoi(a[2])?0x4a3626:0x6b4a2a;COLS[YOKE]=atoi(a[2])?0x2f2219:0x4c3420;COLS[BONE]=0x120c08;COLS[BOOT]=0x1a120c;int only=c>4?atoi(a[4]):-1;
 unsigned char*o=calloc((size_t)W*NF*H*6,4);
 int f=0;for(int an=0;an<5;an++)for(int i=0;i<CNT[an];i++,f++){if(only>=0&&f%only)continue;scorp(an,i);bounds();for(int r=0;r<6;r++){th=(30+60*r)*3.14159265f/180;frame(o+((size_t)r*H*W*NF+f*W)*4,W*NF*4);}}
 char n[32];sprintf(n,"s%s.raw",a[3]);FILE*F=fopen(n,"wb");fwrite(o,4,(size_t)W*NF*H*6,F);fclose(F);return 0;}
