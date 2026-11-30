import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
import{join as J}from'node:path';
const R=(s,n,w,b)=>{const a=[];for(let i=0;i<n*w;i++){const q=(i/w)|0;if(!a[q])a[q]=[];a[q].push(b(s.charCodeAt(i)))}return a};
const BCP=R('301245674120756315230467012356740263415701374526',6,8,c=>c-48);
const BCO=R('000000002001100212002100000000000120021000120021',6,8,c=>c-48);
const BEP=R('3012456789ab8123b56749a00923486715ab0123567489ab01a34597826b012b456a8937',6,12,c=>c<=57?c-48:c-87);
const BEO=R('000000000000000000000000010001001100000000000000000000000000000100010011',6,12,c=>c-48);
const mul=(A,B)=>{const r=[[],[],[],[]];for(let i=0;i<8;i++){const f=B[0][i];r[0][i]=A[0][f];r[1][i]=(A[1][f]+B[1][i])%3}for(let i=0;i<12;i++){const f=B[2][i];r[2][i]=A[2][f];r[3][i]=(A[3][f]+B[3][i])%2}return r};
const ID=[[0,1,2,3,4,5,6,7],[0,0,0,0,0,0,0,0],[0,1,2,3,4,5,6,7,8,9,10,11],[0,0,0,0,0,0,0,0,0,0,0,0]];
const MV=[];for(let f=0;f<6;f++){const q=[BCP[f],BCO[f],BEP[f],BEO[f]];let cur=ID;for(let p=0;p<3;p++){cur=mul(cur,q);MV.push(cur)}}
const EPm=new Int8Array(216);for(let m=0;m<18;m++)for(let j=0;j<12;j++)EPm[m*12+j]=MV[m][2][j];
const DP=s=>[...s].map(ch=>ch.charCodeAt(0)-40);
const G=(a,w)=>{const r=[];for(let i=0;i<a.length;i+=w)r.push(a.slice(i,i+w));return r};
const CF=G(DP('01<.:N(LW*U3EB7CT@I]RK9['),3),EF=G(DP('-2/;+M)VH8DAFSJ\\?4=QZOX6'),2);
const CC='URF UFL ULB UBR DFR DLF DBL DRB'.split(' '),EC='UR UF UL UB DR DF DL DB FR FL BL BR'.split(' ');
const parse=s=>{const c=[[],[],[],[]];for(let i=0;i<8;i++){let o=0;while(s[CF[i][o]]!=='U'&&s[CF[i][o]]!=='D')o++;c[1][i]=o;c[0][i]=CC.indexOf(s[CF[i][o]]+s[CF[i][(o+1)%3]]+s[CF[i][(o+2)%3]])}for(let i=0;i<12;i++){const a=s[EF[i][0]],b=s[EF[i][1]];let j=EC.indexOf(a+b);if(j>=0){c[2][i]=j;c[3][i]=0}else{c[2][i]=EC.indexOf(b+a);c[3][i]=1}}return c};
const invert=c=>{const r=[[],[],[],[]];for(let i=0;i<8;i++){r[0][c[0][i]]=i;r[1][c[0][i]]=(3-c[1][i])%3}for(let i=0;i<12;i++){r[2][c[2][i]]=i;r[3][c[2][i]]=c[3][i]}return r};
const FA=[1,1,2,6,24,120,720,5040,40320];
const pr=p=>{let r=0;const n=p.length;for(let i=0;i<n;i++){let k=0;for(let j=i+1;j<n;j++)if(p[j]<p[i])k++;r+=k*FA[n-1-i]}return r};
const pu=(r,n)=>{const p=[],a=[...Array(n).keys()];for(let i=0;i<n;i++){const f=FA[n-1-i],x=(r/f)|0;r-=x*f;p.push(a.splice(x,1)[0])}return p};
const Cnk=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);return r};
const cr=pos=>{let r=0;for(let i=0;i<pos.length;i++)r+=Cnk(pos[i],i+1);return r};
const cu=(r,n,k)=>{const p=[];for(let i=k;i>=1;i--){let x=i-1;while(Cnk(x+1,i)<=r)x++;p.push(x);r-=Cnk(x,i)}return p.reverse()};
const coords=c=>{let t=0;for(let i=0;i<7;i++)t=t*3+c[1][i];let f=0;for(let i=0;i<11;i++)f=f*2+c[3][i];const sp=[];for(let i=0;i<12;i++)if(c[2][i]>=8)sp.push(i);return{t,f,s:cr(sp),c:pr(c[0]),e:c[2]}};
const twM=new Int32Array(39366),flM=new Int32Array(36864),slM=new Int32Array(8910),cpM=new Int32Array(725760);
for(let t=0;t<2187;t++){const co=[0,0,0,0,0,0,0,0];let x=t,sm=0;for(let i=6;i>=0;i--){co[i]=x%3;sm+=co[i];x=(x/3)|0}co[7]=(3-sm%3)%3;for(let m=0;m<18;m++){const M=MV[m];let n=0;for(let i=0;i<7;i++)n=n*3+(co[M[0][i]]+M[1][i])%3;twM[t*18+m]=n}}
for(let t=0;t<2048;t++){const eo=[0,0,0,0,0,0,0,0,0,0,0,0];let x=t,sm=0;for(let i=10;i>=0;i--){eo[i]=x%2;sm+=eo[i];x>>=1}eo[11]=sm%2;for(let m=0;m<18;m++){const M=MV[m];let n=0;for(let i=0;i<11;i++)n=n*2+(eo[M[2][i]]^M[3][i]);flM[t*18+m]=n}}
for(let t=0;t<495;t++){const pos=cu(t,12,4),ep=new Array(12).fill(-1);pos.forEach((p,k)=>ep[p]=8+k);let rs=0;const ot=[0,1,2,3,4,5,6,7];for(let i=0;i<12;i++)if(ep[i]<0)ep[i]=ot[rs++];for(let m=0;m<18;m++){const M=MV[m],np=[];for(let j=0;j<12;j++)if(ep[M[2][j]]>=8)np.push(j);slM[t*18+m]=cr(np)}}
for(let t=0;t<40320;t++){const cp=pu(t,8);for(let m=0;m<18;m++){const M=MV[m],np=[];for(let i=0;i<8;i++)np[i]=cp[M[0][i]];cpM[t*18+m]=pr(np)}}
const bfsP=(sa,sb,ta,tb,mv,a0,b0)=>{const z=sa*sb,d=new Int8Array(z).fill(-1),q=new Int32Array(z);let h=0,t=0;const st=a0*sb+b0;d[st]=0;q[t++]=st;while(h<t){const cur=q[h++],nd=d[cur]+1,a=(cur/sb)|0,b=cur%sb,ba=a*18,bb=b*18;for(const m of mv){const n=ta[ba+m]*sb+tb[bb+m];if(d[n]<0){d[n]=nd;q[t++]=n}}}return d};
const A18=[...Array(18).keys()];
const TS=bfsP(2187,495,twM,slM,A18,0,494),FS=bfsP(2048,495,flM,slM,A18,0,494),TF=bfsP(2187,2048,twM,flM,A18,0,0);
const P2=[0,1,2,4,7,9,10,11,13,16];
const spM=new Int32Array(432),euM=new Int32Array(725760);
for(let t=0;t<24;t++){const p=pu(t,4),ep=[0,1,2,3,4,5,6,7,8+p[0],8+p[1],8+p[2],8+p[3]];for(const m of P2){const M=MV[m];spM[t*18+m]=pr([ep[M[2][8]]-8,ep[M[2][9]]-8,ep[M[2][10]]-8,ep[M[2][11]]-8])}}
for(let t=0;t<40320;t++){const ep=[...pu(t,8),8,9,10,11];for(const m of P2){const M=MV[m],np=[];for(let i=0;i<8;i++)np[i]=ep[M[2][i]];euM[t*18+m]=pr(np)}}
const CSP=bfsP(40320,24,cpM,spM,P2,0,0),ESP=bfsP(40320,24,euM,spM,P2,0,0),CP2=bfsP(40320,1,cpM,new Int32Array(18),P2,0,0);
let ND=0,BG=0,AB=false,CU=99,SN=new Map(),F2=null;
const P1a=new Int8Array(24),P2a=new Int8Array(24),ES=new Int8Array(300);
function d2(cp,eu,sp,g,bd,pf){let h=CSP[cp*24+sp];if(g+h>bd)return g+h;const h2=ESP[eu*24+sp];if(h2>h){h=h2;if(g+h>bd)return g+h}if(h===0){F2=P2a.slice(0,g);return-1}if(++ND>BG)return-2;let mn=Infinity;const bc=cp*18,be=eu*18,bs=sp*18;for(const m of P2){const fc=(m/3)|0;if(fc===pf)continue;if(pf>=0&&fc%3===pf%3&&fc<pf)continue;P2a[g]=m;const t=d2(cpM[bc+m],euM[be+m],spM[bs+m],g+1,bd,fc);if(t===-1||t===-2)return t;if(t<mn)mn=t}return mn}
const p2s=(cp,eu,sp,mx)=>{let bd=Math.max(CSP[cp*24+sp],ESP[eu*24+sp]);F2=null;while(bd<=mx){const t=d2(cp,eu,sp,0,bd,-1);if(t===-1)return Array.from(F2);if(t===-2)return null;bd=t}return null};
function d1(tw,fl,sl,cpc,g,bd,pf){
if(tw===0&&fl===0&&sl===494&&g+CP2[cpc]<CU){const o=g*12;const eu=pr([ES[o],ES[o+1],ES[o+2],ES[o+3],ES[o+4],ES[o+5],ES[o+6],ES[o+7]]);const sp=pr([ES[o+8]-8,ES[o+9]-8,ES[o+10]-8,ES[o+11]-8]);const lb=Math.max(CSP[cpc*24+sp],ESP[eu*24+sp]);if(g+lb<CU){const k=(cpc*40320+eu)*24+sp,old=SN.get(k);if(!old||g<old.d)SN.set(k,{d:g,p:Array.from(P1a.slice(0,g)),c:cpc,e:eu,s:sp,l:lb,k:false})}}
if(++ND>BG){AB=true;return}
if(g===bd)return;
const bt=tw*18,bf=fl*18,bs=sl*18,bc=cpc*18,o=g*12,on=o+12,g1=g+1;
for(let m=0;m<18;m++){const fc=(m/3)|0;if(fc===pf)continue;if(pf>=0&&fc%3===pf%3&&fc<pf)continue;const nw=twM[bt+m],nf=flM[bf+m],ns=slM[bs+m];let h=TS[nw*495+ns];if(g1+h<=bd){const h2=FS[nf*495+ns];if(h2>h)h=h2}if(g1+h<=bd){const h3=TF[nw*2048+nf];if(h3>h)h=h3}if(g1+h>bd)continue;P1a[g]=m;const em=m*12;for(let j=0;j<12;j++)ES[on+j]=ES[o+EPm[em+j]];d1(nw,nf,ns,cpM[bc+m],g1,bd,fc);if(AB)return}}
const lb1of=cd=>Math.max(TS[cd.t*495+cd.s],FS[cd.f*495+cd.s],TF[cd.t*2048+cd.f]);
const mkV=cd=>{const l=lb1of(cd);return{cd,l1:l,p1:l,sn:new Map(),ub:99,b:null,dn:false,nu:0,p1u:0,c1:0}};
function stepV(v,cap,gu){
if(v.dn||cap<=0)return 0;
BG=cap+6000000;ND=0;AB=false;SN=v.sn;CU=Math.min(v.ub,gu);
for(let j=0;j<12;j++)ES[j]=v.cd.e[j];
const chk=()=>{const cd2=[];for(const e of v.sn.values())if(!e.k&&e.d+e.l<v.ub)cd2.push(e);cd2.sort((a,b)=>(a.d+a.l)-(b.d+b.l));for(const e of cd2){e.k=true;const s2=p2s(e.c,e.e,e.s,v.ub-1-e.d);if(s2){v.ub=e.d+s2.length;CU=v.ub;v.b=[...e.p,...s2]}if(ND>cap)return false;if(v.ub<=15)return false}return true};
let ok=chk();
while(ok&&!v.dn){
if(v.p1>=v.ub||v.p1>13){v.dn=true;break}
if(ND>=cap)break;
d1(v.cd.t,v.cd.f,v.cd.s,v.cd.c,0,v.p1,-1);
if(AB)break;
v.p1++;ok=chk();
if(v.p1>=v.ub){let pd=false;for(const e of v.sn.values())if(!e.k&&e.d+e.l<v.ub){pd=true;break}if(!pd)v.dn=true}
if(ND>=cap)break}
v.nu+=ND;return ND}
const vPot=v=>{let m=v.ub;for(const e of v.sn.values())if(!e.k&&e.d+e.l<m)m=e.d+e.l;return m};
const RXp=DP(']\\[ZYXWVU369258147()*+,-./0:;<=>?@ABROLSPMTQNKJIHGFEDC');
const RZp=DP('ROLSPMTQN.+(/,)0-*@=:A>;B?<741852963IFCJGDKHEWZ]VY\\UX[');
const RXf=[5,1,0,2,4,3],RZf=[4,0,2,1,3,5];
const rotS=(s,P,fm)=>{const F='URFDLB',o=new Array(54);for(let i=0;i<54;i++)o[P[i]]=F[fm[F.indexOf(s[i])]];return o.join('')};
const invM=fm=>{const v=[];for(let f=0;f<6;f++)v[fm[f]]=f;return v};
const RXi=invM(RXf),RZi=invM(RZf);
function mkC(s0){
const ss=[{s:s0,un:mv=>mv},{s:rotS(s0,RXp,RXf),un:mv=>mv.map(m=>RXi[(m/3)|0]*3+(m%3))},{s:rotS(s0,RZp,RZf),un:mv=>mv.map(m=>RZi[(m/3)|0]*3+(m%3))}];
const vs=[];
for(let vi=0;vi<3;vi++)for(const iv of[false,true]){let cb=parse(ss[vi].s);if(iv)cb=invert(cb);const v=mkV(coords(cb));v.vi=vi;v.iv=iv;v.un=ss[vi].un;v.c1=iv?250000:500000;vs.push(v)}
vs.sort((a,b)=>a.l1-b.l1);
return{vs,b:null,nd:0,p1d:false,lv:null,lbl:99}}
const adopt=(cs,v)=>{if(!v.b)return;let mv=v.b;if(v.iv)mv=mv.slice().reverse().map(m=>((m/3)|0)*3+(2-(m%3)));mv=v.un(mv);if(!cs.b||mv.length<cs.b.length)cs.b=mv};
const cPot=cs=>{let m=99;for(const v of cs.vs){const p=vPot(v);if(p<m)m=p}return m};
function stepC(cs,cap){
let used=0;const room=()=>cap-used;
if(!cs.p1d){
for(const v of cs.vs){
if(cs.b&&cs.b.length<=15){cs.p1d=true;break}
if(room()<=0)break;
const vc=Math.min(v.c1-v.p1u,room());
if(vc>0){const u=stepV(v,vc,cs.b?cs.b.length:99);v.p1u+=u;used+=u;cs.nd+=u;adopt(cs,v)}}
if(cs.vs.every(v=>v.dn||v.p1u>=v.c1))cs.p1d=true}
while(room()>0&&(!cs.b||cs.b.length>15)){
const open=cs.vs.filter(v=>!v.dn);
if(!open.length)break;
const bl=cs.b?cs.b.length:99;
if(open.every(v=>vPot(v)>=bl&&v.p1>=bl-7))break;
open.sort((a,b)=>(vPot(a)-vPot(b))||(a.nu-b.nu));
let pk=open[0];
if(cs.lv===pk&&cs.lbl===bl&&open.length>1)pk=open[1];
const u=stepV(pk,room(),cs.b?cs.b.length:99);
used+=u;cs.nd+=u;adopt(cs,pk);
cs.lv=pk;cs.lbl=cs.b?cs.b.length:99;
if(u===0)break}
return used}
const NM=m=>'URFDLB'[(m/3)|0]+['','2',"'"][m%3];
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const ids=rd(I).sort();
const cubes=ids.map(id=>{const s=rf(J(I,id,'cube.txt'),'utf8').trim();return{id,s,cs:mkC(s)}});
let rem=58000000;
for(let k=0;k<cubes.length;k++){const c=cubes[k];const u=stepC(c.cs,Math.min(2250000,rem-1500000*(cubes.length-1-k)));rem-=u}
while(rem>0){
const open=cubes.filter(c=>!c.cs.b||c.cs.b.length>15);
if(!open.length)break;
open.sort((a,b)=>(((b.cs.b?b.cs.b.length:99)-cPot(b.cs))-((a.cs.b?a.cs.b.length:99)-cPot(a.cs)))||((b.cs.b?b.cs.b.length:99)-(a.cs.b?a.cs.b.length:99)));
let prog=false;
for(const c of open){
if(rem<=0)break;
if(c.cs.b&&c.cs.b.length<=15)continue;
const u=stepC(c.cs,Math.min(2000000,rem));
rem-=u;if(u>0)prog=true}
if(!prog)break}
for(const c of cubes){
let mv=c.cs.b;
if(!mv){stepC(c.cs,8000000);mv=c.cs.b}
mk(J(O,c.id),{recursive:true});
wf(J(O,c.id,'solution.txt'),mv?mv.map(NM).join(' ')+'\n':'\n')}
