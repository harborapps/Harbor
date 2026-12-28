// Animals are sculpted from muscle shapes that melt together into one skin, then posed by a skeleton.
// The same shapes decide what a bullet touches, so what you see is what you hit.
// shape: {a,b endpoints, ra,rb radii, sz how flat it is side to side, bn bone, part}
const BN={root:0,hips:1,neck:2,neck2:3,tail:4,fl:5,fr:6,hl:7,hr:8,fl2:9,fr2:10,hl2:11,hr2:12};
const shp=(a,b,ra,rb,sz,bn,part)=>({a,b,ra,rb,sz,bn,part});
function segDist(s,x,y,z){const q=1/s.sz,ax=s.a[0],ay=s.a[1],az=s.a[2]*q;z*=q;const dx=s.b[0]-ax,dy=s.b[1]-ay,dz=s.b[2]*q-az,px=x-ax,py=y-ay,pz=z-az,l=dx*dx+dy*dy+dz*dz;let t=l?(px*dx+py*dy+pz*dz)/l:0;t=t<0?0:t>1?1:t;const u=px-dx*t,v=py-dy*t,w=pz-dz*t;return Math.sqrt(u*u+v*v+w*w)-(s.ra+(s.rb-s.ra)*t)}

function sculpt(S,k,cell,nb,floorY=-1e9){ // blend shapes on a grid, then pull a smooth skin over it
  let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];const m=2.6/k;for(const s of S)for(const[p,r]of[[s.a,s.ra],[s.b,s.rb]])for(let i=0;i<3;i++){const R=i===2?r*s.sz:r;lo[i]=Math.min(lo[i],p[i]-R-m);hi[i]=Math.max(hi[i],p[i]+R+m)}
  lo[1]=Math.max(lo[1],floorY);const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/cell)+2),[nx,ny,nz]=n,F=new Float32Array(nx*ny*nz),I=(i,j,l)=>i+nx*(j+ny*l);
  for(const s of S){const A=[],B=[],R=Math.max(s.ra,s.rb),mm=5/k;for(let i=0;i<3;i++){const q=i===2?Math.max(s.sz,1):1,r=(R+mm)*(i===2?s.sz:1)*(i===2&&s.sz<1?1:q/q);A[i]=clamp(Math.floor((Math.min(s.a[i],s.b[i])-r-lo[i])/cell),0,n[i]-1);B[i]=clamp(Math.ceil((Math.max(s.a[i],s.b[i])+r-lo[i])/cell),0,n[i]-1)}
    for(let l=A[2];l<=B[2];l++)for(let j=A[1];j<=B[1];j++)for(let i=A[0];i<=B[0];i++){const d=segDist(s,lo[0]+i*cell,lo[1]+j*cell,lo[2]+l*cell);if(d*k<5)F[I(i,j,l)]+=Math.exp(-k*d)}}
  const id=new Int32Array(F.length).fill(-1),P=[],ix=[],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],c=new Float32Array(8),lg=v=>v>1e-6?Math.log(v):-14;
  for(let l=0;l<nz-1;l++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let mask=0;for(let q=0;q<8;q++){c[q]=F[I(i+(q&1),j+(q>>1&1),l+(q>>2))];if(c[q]>1)mask|=1<<q}if(mask===0||mask===255)continue;let x=0,y=0,z=0,N=0;
    for(const[a,b]of E){if((mask>>a&1)===(mask>>b&1))continue;const u=lg(c[a]),v=lg(c[b]),t=u/(u-v);x+=(a&1)+t*((b&1)-(a&1));y+=(a>>1&1)+t*((b>>1&1)-(a>>1&1));z+=(a>>2)+t*((b>>2)-(a>>2));N++}
    id[I(i,j,l)]=P.length/3;P.push(lo[0]+(i+x/N)*cell,lo[1]+(j+y/N)*cell,lo[2]+(l+z/N)*cell)}
  const quad=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?ix.push(a,b,c,a,c,d):ix.push(a,c,b,a,d,c)};
  for(let l=1;l<nz-1;l++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=F[I(i,j,l)]>1;if(s!==F[I(i+1,j,l)]>1)quad(id[I(i,j-1,l-1)],id[I(i,j,l-1)],id[I(i,j,l)],id[I(i,j-1,l)],s);if(s!==F[I(i,j+1,l)]>1)quad(id[I(i-1,j,l-1)],id[I(i-1,j,l)],id[I(i,j,l)],id[I(i,j,l-1)],s);if(s!==F[I(i,j,l+1)]>1)quad(id[I(i-1,j-1,l)],id[I(i,j-1,l)],id[I(i,j,l)],id[I(i-1,j,l)],s)}
  const nv=P.length/3,Nn=new Float32Array(nv*3),si=new Uint16Array(nv*4),sw=new Float32Array(nv*4),W=new Float32Array(nb),e=cell*.35;
  const f=(x,y,z)=>{let q=0;for(const s of S){const d=segDist(s,x,y,z)*k;if(d<7)q+=Math.exp(-d)}return-lg(q)/k};
  for(let v=0;v<nv;v++){let x=P[v*3],y=P[v*3+1],z=P[v*3+2],a,b,cc;for(let it=0;it<2;it++){const d=f(x,y,z);a=f(x+e,y,z)-d;b=f(x,y+e,z)-d;cc=f(x,y,z+e)-d;const L=Math.hypot(a,b,cc)||1;a/=L;b/=L;cc/=L;if(!it){const g=Math.max(L/e,.6),st=clamp(d/g,-cell*.7,cell*.7);x-=a*st;y-=b*st;z-=cc*st}}
    P[v*3]=x;P[v*3+1]=y;P[v*3+2]=z;Nn.set([a,b,cc],v*3);W.fill(0);for(const s of S){const d=segDist(s,x,y,z)*k;if(d<6)W[s.bn]+=Math.exp(-d*1.5)}
    let T=0;for(let q=0;q<4;q++){let bi=0;for(let i=1;i<nb;i++)if(W[i]>W[bi])bi=i;si[v*4+q]=bi;sw[v*4+q]=W[bi];T+=W[bi];W[bi]=0}for(let q=0;q<4;q++)sw[v*4+q]/=T||1}
  return{P,N:Nn,ix,si,sw,nv}}

// Collects sculpted skin and swept details (legs, tails, manes) into one skinned geometry
class Skin{constructor(){this.p=[];this.n=[];this.c=[];this.f=[];this.l=[];this.g=[];this.si=[];this.sw=[];this.ix=[]}
  body(M,col,fur,leg){const o=this.p.length/3;for(let v=0;v<M.nv;v++){const x=M.P[v*3],y=M.P[v*3+1],z=M.P[v*3+2],nx=M.N[v*3],ny=M.N[v*3+1],nz=M.N[v*3+2];let lg=0,nk=0;for(let q=0;q<4;q++){const b=M.si[v*4+q],w=M.sw[v*4+q];if(b>=5)lg+=w;if(b===2||b===3)nk+=w;this.si.push(b);this.sw.push(w)}const k=col(x,y,z,ny,lg,nk,nz);this.p.push(x,y,z);this.n.push(nx,ny,nz);this.c.push(k.r,k.g,k.b);this.f.push(fur?fur(x,y,z,lg,nk):0);this.l.push(leg?leg(x,y,z,lg):lg);this.g.push(k.gl||0)}for(const i of M.ix)this.ix.push(i+o)}
  geo(G,bn,{crease=75,gloss=0,leg=0,fur=0,w}={}){const g=smoothNormals(G.build(),crease),p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array,o=this.p.length/3;for(let v=0;v<p.length/3;v++){this.p.push(p[v*3],p[v*3+1],p[v*3+2]);this.n.push(n[v*3],n[v*3+1],n[v*3+2]);this.c.push(c[v*3],c[v*3+1],c[v*3+2]);this.f.push(fur);this.l.push(leg);this.g.push(gloss);const q=w?w(p[v*3],p[v*3+1],p[v*3+2]):[bn,bn,0];this.si.push(q[0],q[1],0,0);this.sw.push(1-q[2],q[2],0,0);this.ix.push(o+v)}return this}
  build(){const g=new THREE.BufferGeometry(),A=(n,a,s)=>g.setAttribute(n,new THREE.Float32BufferAttribute(a,s));A('position',this.p,3);A('normal',this.n,3);A('color',this.c,3);A('aF',this.f,1);A('aL',this.l,1);A('aG',this.g,1);g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(this.si,4));A('skinWeight',this.sw,4);g.setIndex(this.ix);g.computeBoundingSphere();return g}}

const mixC=(a,b,t)=>a.clone().lerp(b,clamp(t,0,1)),sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
function headSkin(s,id,male,w){ // head space: +x to the nose, skull at the origin
  const hl=s.hl,hr=s.hr,S=[],wc=w&&s.winter,face=C(wc||s.f),coat=C(wc||s.c),belly=C(wc||s.b),muz=s.muz?C(s.muz):null,black=C('#16120f'),white=C('#f1ece0'),sk=new Skin(),A=(...q)=>S.push(shp(...q,0,'head')),two=f=>{f(1);f(-1)},el=s.horn==='elephant';
  const wm=s.wm||(s.cat?.6:s.dog?.4:s.round?.42:s.horn==='tusk'?.62:id==='moose'?.62:.47);let nose=[1*hl,-.1*hl],eye=[.27*hl,hr*.3,hr*.72],big=0;
  if(el){A([-.2*hl,.05,0],[.2*hl,.1,0],hr*.82,hr*.8,.86);A([.25*hl,-.05,0],[.5*hl,-.28,0],hr*.62,hr*.4,.8);two(m=>A([-.05*hl,.42,m*.16],[.1*hl,.34,m*.18],hr*.3,hr*.26,1));two(m=>A([.2*hl,-.45,m*.2],[.5*hl,-.6,m*.21],hr*.24,hr*.17,1));A([.05*hl,-.42,0],[.35*hl,-.62,0],hr*.36,hr*.2,.7);const T=[[.5*hl,-.28],[.68*hl,-.7],[.72*hl,-1.2],[.74*hl,-1.7],[.9*hl,-1.98]];for(let i=0;i<4;i++)A([...T[i],0],[...T[i+1],0],hr*(.4-i*.07),hr*(.33-i*.07),1);eye=[.36*hl,hr*.1,hr*.66];nose=[9,0]}
  else if(s.beak){const r=hr;A([0,0,0],[r*.35,0,0],r*.95,r*.85,.84)}
  else if(s.croc){A([-.2*hl,0,0],[.18*hl,.0,0],hr*.85,hr*.8,1.35);A([.2*hl,-.02,0],[.96*hl,-.03,0],hr*.62,hr*.36,1.25);A([.0,-hr*.45,0],[.92*hl,-hr*.42,0],hr*.5,hr*.24,1.4);two(m=>A([.2*hl,hr*.6,m*hr*.5],[.25*hl,hr*.6,m*hr*.5],hr*.28,hr*.24,1));A([.95*hl,hr*.2,0],[1*hl,hr*.15,0],hr*.3,hr*.26,1.2);eye=[.23*hl,hr*.72,hr*.66];nose=[9,0]}
  else if(s.hippo){A([-.2*hl,0,0],[.25*hl,-.02,0],hr*.86,hr*.74,.95);A([.3*hl,-.08*hl,0],[.75*hl,-.16*hl,0],hr*.6,hr*.8,1.0);two(m=>A([.82*hl,-.12*hl,m*hr*.42],[.9*hl,-.2*hl,m*hr*.45],hr*.44,hr*.44,1));A([.1*hl,-hr*.6,0],[.75*hl,-hr*.75,0],hr*.5,hr*.55,1.15);two(m=>A([.2*hl,hr*.62,m*hr*.5],[.27*hl,hr*.62,m*hr*.5],hr*.2,hr*.18,1));eye=[.27*hl,hr*.7,hr*.64];nose=[9,0]}
  else if(s.stub){A([-.1*hl,0,0],[.22*hl,.03*hl,0],hr*.86,hr*.8,.82);A([.3*hl,-.04*hl,0],[.62*hl,-.13*hl,0],hr*.72,hr*.52,.78);two(m=>A([.6*hl,-.17*hl,m*hr*.2],[.72*hl,-.18*hl,m*hr*.16],hr*.36,hr*.28,.9));two(m=>A([.15*hl,-hr*.3,m*hr*.36],[.35*hl,-hr*.35,m*hr*.34],hr*.42,hr*.32,.8));two(m=>A([.22*hl,hr*.4,m*hr*.44],[.34*hl,hr*.3,m*hr*.46],hr*.2,hr*.16,.9));eye=[.3*hl,hr*.24,hr*.74];nose=[.86*hl,-.1*hl]}
  else{const cat=s.cat;A([-.12*hl,0,0],[.2*hl,.02*hl,0],hr*.84,hr*.74,cat?.96:.8);A([.22*hl,-.01*hl,0],[(cat?.62:.9)*hl,-.095*hl,0],hr*(cat?.66:.64),hr*wm*(cat?.86:.8),cat?.94:.74);A([.02*hl,-hr*.42,0],[(cat?.62:.78)*hl,-.09*hl-hr*wm*(cat?.62:.5),0],hr*.5,hr*wm*.5,.72);
    two(m=>A([.12*hl,-hr*.28,m*hr*.36],[.3*hl,-hr*.3,m*hr*.34],hr*(cat?.44:.38),hr*.24,.8));two(m=>A([.2*hl,hr*.42,m*hr*.44],[.32*hl,hr*.3,m*hr*.46],hr*.2,hr*.16,.9));
    if(cat){two(m=>A([.74*hl,-.12*hl,m*hr*.2],[.86*hl,-.13*hl,m*hr*.16],hr*.36,hr*.27,1));A([.72*hl,-.3*hl,0],[.82*hl,-.29*hl,0],hr*.26,hr*.2,1.1);A([.6*hl,.02*hl,0],[.95*hl,-.04*hl,0],hr*.3,hr*.2,.95);nose=[1.02*hl,-.05*hl]}
    else if(s.dog||s.round){A([.9*hl,-.06*hl,0],[.97*hl,-.075*hl,0],hr*wm*.5,hr*wm*.42,.95);nose=[1.0*hl,-.06*hl]}
    else{two(m=>A([.86*hl,-.085*hl,m*hr*wm*.3],[.95*hl,-.11*hl,m*hr*wm*.3],hr*wm*.55,hr*wm*.5,.8));nose=[1.02*hl,-.1*hl]}
    if(s.horn==='tusk'){A([.95*hl,-.1*hl,0],[1.02*hl,-.1*hl,0],hr*wm*.8,hr*wm*.72,.95);if(id==='warthog')two(m=>A([.42*hl,-hr*.05,m*hr*.7],[.46*hl,-hr*.02,m*hr*.95],hr*.17,hr*.1,1))}
    if(s.horn==='rhino'){A([.3*hl,.08*hl,0],[.8*hl,.06*hl,0],hr*.45,hr*.42,.8);A([.95*hl,-.12*hl,0],[1*hl,-.18*hl,0],hr*.4,hr*.3,1)}
    if(id==='moose'){A([.9*hl,-.12*hl,0],[1.0*hl,-.2*hl,0],hr*.55,hr*.5,.85)}}
  const ey=eye[1],hc=(x,y,z,ny)=>{const t=x/hl;let k=face.clone();
    if(el||s.croc||s.hippo||s.pach){k.multiplyScalar(.85+vnoise(x*9,y*9+z*7)*.3);if(s.hippo&&y<-hr*.5)k.lerp(C('#a87c70'),.6);if(s.croc&&ny<-.4)k.lerp(belly,.8);return k}
    k.lerp(coat,sst(.12,-.15,t)*.8);if(muz)k.lerp(muz,s.cat?sst(.58,.72,t)*sst(.12*hr,-.18*hr,y):sst(.42,.6,t));if(ny<-.35&&!s.mask)k.lerp(belly,s.dog||s.cat||s.throat?.85:.3);
    if(s.topstripe)k=mixC(black,white,sst(hr*.45,hr*.62,y)*(Math.abs(z)<hr*.4?1:0));if(s.badge){k=white.clone();const q=Math.abs(z)/hr;if(q>.28&&q<.62&&t<.85)k=black.clone();if(q>.75&&y<0)k=white.clone()}
    if(s.mask&&t>.1&&t<.5&&y>-hr*.35&&y<hr*.5&&Math.abs(z)>hr*.2)k=C('#1a1614');if(id==='whitetail'||id==='muley'||id==='redstag'){k.lerp(white,sst(.74,.8,t)*sst(.94,.88,t)*.8);if(id==='muley')k.lerp(C('#4f3d30'),sst(.32,.1,t)*sst(0,hr*.4,y))}
    if(s.throat)k.lerp(white,sst(-hr*.1,-hr*.35,y)*sst(.65,.5,t));if(s.stripes==='zebra'||id==='wildebeest')k.lerp(black,sst(.72,.84,t));if(id==='kudu'||id==='chital')k.lerp(white,sst(.03,.0,Math.abs(t-.4))*sst(0,hr*.2,y));
    if(id==='gemsbok'){k=white.clone();if(t>.32&&t<.7&&y>-hr*.1||Math.abs(t-.22)<.07&&y<hr*.5||t<.12&&y>0)k=black.clone()}if(id==='gazelle'||id==='impala'){k.lerp(white,sst(hr*.1,hr*.25,y)*sst(.12,.2,Math.abs(z)/hr)*sst(.75,.3,t)*.6)}
    if(id==='cheetah'&&Math.abs(Math.abs(z)-hr*lerp(.62,.3,(t-.3)/.45))<hr*.07&&t>.3&&t<.75&&y<hr*.25)k=black.clone();
    const d=Math.hypot(x-eye[0],y-eye[1],Math.abs(z)-eye[2]);if(!wc)k.lerp(black,sst(hr*.3,hr*.16,d)*.85);// dark rims, nose, mouth
    if(!s.beak){const my=-.1*hl-hr*wm*(s.cat?.42:.32)*lerp(1.2,1,t);if(t>.42&&t<.97&&Math.abs(y-my)<hr*.05&&Math.abs(z)>hr*.02)k.lerp(black,.75);const nd=Math.hypot(x-nose[0],(y-nose[1])*1.1,z*.8);const q=sst(hr*wm*(s.cat?.42:.95),hr*wm*(s.cat?.26:.6),nd);k.lerp(s.cat&&id!=='cheetah'?C('#3d2320'):s.rat?C('#d39a92'):C('#14100e'),q);k.gl=q*.6}return k};
  const span=el?2.6:s.croc?1.25*hl:1.35*hl+hr,cell=el?.05:Math.max(hl*1.25,hr*2.4)/(sculpt.fine||38),kk=el?14:s.beak?9/hr:7.5/hr;
  const fl=s.fur||0;sk.body(sculpt(S,kk,s.beak?hr/8:cell,1),(x,y,z,ny)=>s.beak?s.headCol?s.headCol(x/hr,y/hr,z/hr,male):face:hc(x,y,z,ny),(x)=>fl*.35*sst(.75,.2,x/hl)*(s.ruff&&male&&x<.02*hl?2.4:1));
  const G=()=>new Geo(),ex=eye[0],er=s.beak?hr*.2:clamp(hr*(s.cat||s.dog?.13:.15),.006,el?.035:.028);if(s.beak){eye=[hr*.55,hr*.2,hr*.66]}
  const eg=G();for(const m of[-1,1]){const E=[eye[0],eye[1],m*eye[2]];if(s.cat||id==='wolf'||s.owl){eg.blob(E[0],E[1],E[2],er,er,er*.8,C(s.cat?'#c99a35':'#b98a3a'),0,2);eg.blob(E[0]+er*.45,E[1],E[2]+m*er*.42,er*.55,er*.6,er*.45,DARK,0,1)}else eg.blob(E[0],E[1],E[2],er,er,er*.8,DARK,0,2)}sk.geo(eg,0,{gloss:1});
  if(s.beak){const r=hr,b=G();if(s.beak==='duck'){b.loft([[r*.7,-r*.05,0,r*.42,r*.36],[r*1.4,-r*.22,0,r*.42,r*.18],[r*2.2,-r*.3,0,r*.46,r*.1],[r*2.4,-r*.3,0,r*.2,r*.06]],8,C(s.bill||'#1a1a1a'),3)}else b.loft([[r*.7,0,0,r*.34],[r*1.2,-r*.08,0,r*.2],[r*1.62,-r*.34,0,r*.03]],7,C(s.bill||'#b89b5c'),3);
    if(s.wat){b.blob(r*.75,-r*.75,0,r*.28,r*.55,r*.2,C(s.wat),.0,1)}if(s.cheek&&male)for(const m of[-1,1])b.blob(r*.42,r*.05,m*r*.56,r*.5,r*.42,r*.28,C(s.cheek),0,2);if(s.crest)b.tube([[r*.2,r*.7,0],[r*.35,r*1.7,0],[r*.85,r*2.0,0]],r*.07,r*.24,DARK,5,3);sk.geo(b,0,{gloss:.4})}
  else{const eL=s.ear,ez=hr*.55,ec=wc?coat:s.rat?DARK:s.dog||s.hop||s.round||s.cat?coat:face,inner=s.rat?DARK:mixC(ec,C('#c9a08c'),.55).multiplyScalar(.8),dk=C('#1c1714');
    for(const m of[-1,1]){const E=G();
      if(el){const N=9,M=6,R=[];for(let i=0;i<=N;i++){const row=[];for(let j=0;j<=M;j++){const u=i/N,v=j/M,top=.42-.1*u+.22*Math.sin(u*2.4),bot=-.35-.62*Math.sin(u*2.6+.2)+.25*u*u,y=lerp(top,bot,v),x=.02-1.02*u*(1-.25*v)+Math.sin(v*3.14)*.05,z=.44+.42*Math.sin(u*1.5)+Math.sin(v*7+u*4)*.025*u;row.push(V(x,y,z*m))}R.push(row)}const ek=C('#6f6862'),eb=(x,y,z)=>ek.clone().multiplyScalar(.75+vnoise(x*7,y*7)*.45).lerp(C('#a07d72'),sst(-.4,-.9,x)*.3);for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=R[i][j],b=R[i+1][j],c=R[i+1][j+1],d=R[i][j+1];E.tri(a,b,c,eb);E.tri(a,c,d,eb);E.tri(a,c,b,eb);E.tri(a,d,c,eb)}}
      else if(s.croc){}
      else if(s.round||s.cat||s.hippo){const x0=-.06*hl,y0=hr*.72;E.loft([[x0+eL*.1,y0-eL*.25,m*ez*1.05,eL*.42,eL*.16],[x0,y0+eL*.35,m*ez*1.2,eL*.5,eL*.13],[x0-eL*.06,y0+eL*.72,m*ez*1.28,eL*.34,eL*.08],[x0-eL*.08,y0+eL*.86,m*ez*1.3,eL*.05]],10,(x,y,z)=>x>x0+eL*.03?inner:(id==='tiger'||id==='leopard'||id==='jaguar')&&y>y0+eL*.3?dk:ec,4);if(s.lynxear)E.tube([[x0-eL*.06,y0+eL*.7,m*ez*1.3],[x0-eL*.1,y0+eL*1.45,m*ez*1.35]],eL*.09,.001,dk,4)}
      else{const up=s.tall?1:s.dog?.95:.62,out=s.tall?.12:s.dog?.2:.78,bk=s.tall?.34:s.dog?.12:.2,x0=-.1*hl,y0=hr*.55,z0=m*ez*(s.tall?.55:.95),wd=eL*(s.tall?.13:s.dog?.27:.2),P=(t,g=1)=>[x0-bk*eL*t,y0+up*eL*t,z0+m*out*eL*t,wd*g,wd*g*.34];
        E.loft([P(-.08,.55),P(.2,.95),P(.5,1.12),P(.78,.72),P(1,.06)],10,(x,y,z)=>{const t=(y-y0)/(up*eL);if((s.tall||id==='fox'||s.tuftear)&&t>.82)return dk;return x>x0-bk*eL*t+wd*.06?inner:ec},4)}
      sk.geo(E,0,{fur:el?0:fl*.25})}
    if(s.horn&&(male||s.both)){const H=G();horns(H,s.horn,s.horn==='kudu'||s.horn==='elephant'?1:(male?1:.8)*(s.hs||1)*(s.horn==='whitetail'?.92:s.horn==='caribou'&&!male?.5:1),hr,hl);sk.geo(H,0,{gloss:.35})}
    if(s.whisk||s.cat){const wg=G();for(const m of[-1,1])for(let i=0;i<4;i++)wg.tube([[.82*hl,-.14*hl-i*hr*.06,m*hr*.3],[.78*hl,-.16*hl-i*hr*.09,m*hr*(1.05)]],hr*.012,hr*.004,white,3);sk.geo(wg,0)}
    if(s.horn==='rhino'){}
  }
  return{geo:sk.build(),S}}

const parts2={};
function animalParts(id,male,season){
  const w=season==='winter',s=SPECIES[id],key=id+(male?1:0)+(w&&s.winter?1:0);if(parts2[key])return parts2[key];
  const{H,L,D,W}=s,wc=w&&s.winter,coat=C(wc||s.c),belly=C(wc||s.b),legc=C(wc||s.l),face=C(wc||s.f),rump=s.r&&C(s.r),mane=s.m&&C(s.m),black=C('#1a1613'),white=C('#f1ece0'),out={},S=[],A=(...q)=>S.push(shp(...q)),sk=new Skin(),lr=s.lr,bird=s.bird,el=s.horn==='elephant',pach=el||s.pach||s.hippo,paw=s.round||s.dog||s.cat||s.hop||s.croc;
  const J={};let ls=[];const two=f=>{f(1,'l');f(-1,'r')},fl=s.fur=s.fur??(pach||s.croc?0:bird?0:s.size==='small'?.05*H+.004:s.round?.034*H:s.cat?.018*H:.014*H);
  if(bird){
    const cy=H-D*.5,nl=s.nl,g=s.beak==='duck',nt=[.4*L+nl*(g?.35:.22),cy+D*.15+nl];s.hr=s.hr||D*.155;s.hl=s.hr*2;s.headCol??=BIRDHEAD[id];
    A([.2*L,cy-.02*D,0],[-.06*L,cy,0],D*.42,D*.43,W/(D*.44),0,'body');A([-.06*L,cy,0],[-.42*L,cy+D*.12,0],D*.38,D*.13,W/(D*.44),0,'body');A([.3*L,cy+.02*D,0],[.4*L,cy+D*.14,0],D*.3,D*.2,.85,0,'body');
    two(m=>A([.14*L,cy+D*.1,m*W*.62],[-.36*L,cy+D*.12,m*W*.42],D*.24,D*.07,.62,0,'body'));
    const nb=[.38*L,cy+D*.14],q=t=>[lerp(nb[0],nt[0],t)+Math.sin(t*3.14)*nl*(g?-.1:.02),lerp(nb[1],nt[1],t)];A([...q(0),0],[...q(.5),0],s.hr*1.5,s.hr*(g?.92:.72),.9,2,'neck');A([...q(.5),0],[...q(1),0],s.hr*(g?.9:.7),s.hr*.75,.9,3,'neck');
    J.neck=nb;J.neck2=q(.5);J.head=nt;J.hips=[-.1*L,cy];J.tail=[-.4*L,cy+D*.1];const lh=H-D*.8,hip=[-.02*L,lh];two((m,n)=>{A([-.02*L,lh+D*.1,m*W*.4],[0,lh-lh*.18,m*W*.42],D*.14,s.lr*1.8,.9,BN['h'+n],'leg');J['h'+n]=[-.02*L,lh,m*W*.42];J['h'+n+'2']=[-.0*L,lh*.55,m*W*.42];
      const G=new Geo(),z=m*W*.42;G.loft([[0,lh*.85,z,s.lr*1.6],[-.03*lh,lh*.55,z,s.lr*1.25],[0,.02,z,s.lr]],7,legc,3);if(g)G.plate([V(-.02,.006,z),V(D*.3,.004,z-D*.14),V(D*.36,.004,z),V(D*.3,.004,z+D*.14)],legc);else for(const a of[-.55,0,.55,3.14])G.loft([[0,.01,z,s.lr*.85],[Math.cos(a)*lh*(a>3?.18:.36),.006,z+Math.sin(a)*lh*.36,s.lr*.4]],5,legc);sk.geo(G,0,{gloss:.2,w:(x,y)=>y>lh*.55?[BN['h'+n],BN['h'+n],0]:[BN['h'+n+'2'],0,0]})});
    const bc=BIRDBODY[id];sk.body(sculpt(S,11/D,D/(16),13),(x,y,z,ny,lg,nk)=>bc?bc(x/L,(y-(H-D))/D,Math.abs(z)/W,nk,male,ny):(y-(H-D))/D<.3?belly:coat,null,(x,y,z,l)=>0);
    const T=new Geo(),n=9,tc=s.tcol?C(s.tcol):coat,long=male&&s.tailm?s.tailm:s.tail;for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*(s.tailm?.32:1.35),l=long*(1-Math.abs(i-(n-1)/2)*(s.tailm?.17:.04)),c=Math.cos(a),z=Math.sin(a),ww=long*(s.tailm?.035:.12),p=t=>V(-.36*L-c*l*t,cy+D*.14-l*t*(s.tailm?.1:.16)+Math.abs(z)*-.02,z*l*t*.8);const a0=p(0),a1=p(.7),a2=p(1);T.plate([a0,a1.clone().add(V(0,0,-ww)),a2.clone().add(V(0,0,-ww*.6)),a2.clone().add(V(0,0,ww*.6)),a1.clone().add(V(0,0,ww))],(x)=>{const t=(-.36*L-x)/l;return Math.sin(t*(s.tailm?38:22))>.45?tc.clone().multiplyScalar(.45):t>.88&&!s.tailm?belly:tc})}sk.geo(T,4);
    const wg=new Geo(),N=11;for(let i=0;i<N;i++){const t=i/(N-1),z0=W*.15+t*W*2.1,x0=.2*L-t*t*.12*L,len=lerp(.5,.62,t)*L,sw=t*t*W*2.4;wg.plate([V(x0,0,z0-W*.16),V(x0-len*.9,.0,z0+sw-W*.15),V(x0-len,.0,z0+sw+W*.1),V(x0+.02*L,0,z0+W*.2)],(x,y,z)=>x<x0-len*.55?(s.wingtip?C(s.wingtip):coat.clone().multiplyScalar(.6)):coat)}out.wing=smoothNormals(wg.build());out.wingAt=cy+D*.24;out.fx=0;out.lz=W*.42;out.legLen=lh;
    out.heart={c:V(.12*L,cy-.04*D,0),r:V(D*.22,D*.22,W*.6)};out.lung={c:V(.05*L,cy,0),r:V(L*.28,D*.34,W*.9)};out.headTilt=0}
  else{
    const rh=H*(s.rump||1),hump=s.hump||0,tuck=s.tuck??(s.cat?.31:s.dog?.3:pach?.46:s.round||s.hop?.4:s.heavy?.42:.345),cd=s.croc?.5:1,yb=t=>lerp(rh,H,clamp((t+.5)/.8,0,1));let nx=.37*L,ny=yb(.37)-D*(el?.42:.36),na=s.na*DEG,nl=s.nl,nr=s.nr;const e=[nx+Math.cos(na)*nl,ny+Math.sin(na)*nl];
    if(s.roo){A([-.1,.66,0],[.05,.8,0],.2,.17,.85,1,'body');A([.05,.8,0],[.26,1.02,0],.165,.125,.85,0,'body');A([-.24,.6,0],[-.55,.34,0],.13,.075,.9,4,'body');A([-.55,.34,0],[-1.05,.05,0],.075,.03,.9,4,'body');A([.24,1.02,0],[.32,1.18,0],.09,.06,.85,2,'neck');A([.32,1.18,0],[.36,1.32,0],.06,.055,.85,3,'neck');
      two((m,n)=>{A([-.08,.62,m*.09],[.14,.44,m*.15],.15,.09,.75,BN['h'+n],'leg');A([.14,.44,m*.15],[-.2,.13,m*.14],.08,.034,.85,BN['h'+n],'leg');A([.24,.98,m*.09],[.28,.82,m*.13],.055,.034,.85,BN['f'+n],'leg');J['h'+n]=[-.08,.62,m*.12];J['h'+n+'2']=[-.2,.13,m*.14];J['f'+n]=[.24,.96,m*.1];J['f'+n+'2']=[.28,.8,m*.13];const G=new Geo();G.loft([[-.22,.13,m*.14,.035],[-.2,.045,m*.14,.04,.035],[.0,.03,m*.14,.036,.026],[.16,.02,m*.14,.026,.018],[.24,.014,m*.14,.01]],9,(x)=>x>.12?DARK:legc,3);sk.geo(G,BN['h'+n+'2'],{leg:1});const F=new Geo();F.loft([[.28,.83,m*.13,.034],[.34,.7,m*.13,.024],[.4,.64,m*.12,.022],[.44,.6,m*.12,.008]],8,(x)=>x>.38?DARK:legc,3);sk.geo(F,BN['f'+n+'2'],{leg:1})});
      J.neck=[.24,1.04];J.neck2=[.32,1.18];J.head=[.36,1.33];J.hips=[-.08,.66];J.tail=[-.24,.6];out.legLen=.6;out.heart={c:V(.16,.88,0),r:V(.06,.06,.06)};out.lung={c:V(.12,.93,0),r:V(.13,.11,.1)}}
    else{
      const sq=W/(.47*D),q=.95,ti=1-.03;
      A([.25*L,H-.49*D,0],[.02*L,yb(.02)-.47*D,0],D*.455*q,D*.435*q,sq,0,'body');A([.02*L,yb(.02)-.47*D,0],[-.24*L,rh-D*(tuck+.03),0],D*.425*q,D*tuck*1.02*q,sq*.98,1,'body');A([-.24*L,rh-D*(tuck+.04),0],[-.42*L,rh-D*.37,0],D*tuck*q,D*.23*q,sq*1.02,1,'body');A([.36*L,H-.52*D,0],[.45*L,H-.56*D,0],D*.3,D*.2,sq*.86,0,'body');
      if(hump)A([.3*L,H-.05*D+hump*.35,0],[.05*L,H-.1*D+hump*.12,0],D*.26,D*.2,sq*.55,0,'body');
      const lz=s.croc?W*1.0:W*.56,fk=(H-D*.55)*(pach?.5:.47),y0=rh-D*.4,hk=y0*(pach?.46:s.round?.36:.47),sh=[.31*L,H-.58*D],ft=.29*L,hx=-.34*L,hf=s.round||pach?-.36*L:-.37*L,hkx=pach||s.round?-.37*L:-.43*L,mus=pach?.8:s.lean?.85:1;out.legLen=(H-D*.5);
      two((m,n)=>{if(!s.croc){A([.28*L,H-.18*D,m*W*.42],[.335*L,H-.6*D,m*W*.6],D*.15,D*.17*mus,.7,0,'body');A([.345*L,H-.6*D,m*W*.6],[.265*L,H-.93*D,m*lz],D*.155*mus,Math.max(D*.095*mus,lr*1.35),.78,BN['f'+n],'leg');
          A([.265*L,Math.min(H-.93*D,fk*1.6),m*lz],[ft,fk,m*lz*.95],Math.max(D*.085*mus,lr*1.5),lr*(pach?.86:1.12),.9,BN['f'+n],'leg');A([-.33*L,rh-.32*D,m*W*.42],[-.24*L,rh-.76*D,m*W*.6],D*.25*mus,D*.165*mus,.72,BN['h'+n],'leg');A([-.38*L,rh-.4*D,m*W*.4],[-.36*L,rh-.8*D,m*W*.52],D*.19*mus,D*.1*mus,.7,BN['h'+n],'leg');A([-.24*L,rh-.76*D,m*W*.6],[hkx,hk,m*lz*.95],Math.max(D*.135*mus,lr*1.6),lr*(pach?.88:1.18),.82,BN['h'+n],'leg')}
        else{A([.28*L,H-.55*D,m*W*.8],[.24*L,H*.38,m*W*1.45],D*.2,lr*1.2,.9,BN['f'+n],'leg');A([-.34*L,rh-.5*D,m*W*.8],[-.28*L,H*.38,m*W*1.5],D*.24,lr*1.3,.9,BN['h'+n],'leg')}
        const fz=s.croc?W*1.5*m:lz*.95*m;J['f'+n]=s.croc?[.28*L,H-.55*D,m*W*.8]:[.335*L,H-.58*D,m*lz];J['f'+n+'2']=s.croc?[.24*L,H*.38,fz]:[ft,fk,fz];J['h'+n]=s.croc?[-.34*L,rh-.5*D,m*W*.8]:[-.32*L,rh-.38*D,m*lz];J['h'+n+'2']=s.croc?[-.28*L,H*.38,fz]:[hkx,hk,fz];
        for(const hind of[0,1]){const G=new Geo(),kx=s.croc?(hind?-.28*L:.24*L):hind?hkx:ft,ky=s.croc?H*.38:hind?hk:fk,fx=s.croc?(hind?-.26*L:.27*L):hind?hf:ft,b=BN[(hind?'h':'f')+n+'2'],lc=(x,y,z)=>{let k=legc;if(s.sock&&y<H*.2)k=C(s.sock);return k};
          if(pach){G.loft([[kx,ky*1.25,fz,lr*1.05],[kx,ky*.95,fz,lr*1.12],[lerp(kx,fx,.5),ky*.55,fz,lr*.96],[fx,ky*.16,fz,lr*1.0],[fx+lr*.05,.02,fz,lr*1.12],[fx+lr*.05,0,fz,lr*1.04]],14,(x,y,z)=>y<lr*.35&&x>fx+lr*.5?C('#a39a8e'):lc(x,y,z).clone().multiplyScalar(.8+vnoise(y*14,z*9+x*9)*.35),4)}
          else if(paw){const f=s.hop&&hind?5.2:s.croc?2.6:s.round||s.cat?1.9:1.7,fh=lr*(s.cat?.62:.55),heel=s.round&&hind?1.5:.8;G.loft([[kx,ky*1.1,fz,lr*1.02],[lerp(kx,fx,.45),ky*.6,fz,lr*.8],[fx-lr*.1,lerp(0,ky,.24)+fh*.6,fz,lr*.82],[fx-lr*.05,fh*.8,fz,lr*.6]],11,lc,4);G.loft([[fx-lr*heel,fh*.8,fz,lr*.6,fh*.75],[fx,fh,fz,lr*1.0,fh*1.05],[fx+lr*(f-.75),fh*.8,fz,lr*1.12,fh*.85],[fx+lr*(f-.1),fh*.55,fz,lr*.75,fh*.5],[fx+lr*f,fh*.4,fz,lr*.3,fh*.25]],11,lc,3);
            for(let i=0;i<4;i++){const tz=fz+(i-1.5)*lr*.5,tx=fx+lr*(f-.25-Math.abs(i-1.5)*.16);G.blob(tx,fh*.62,tz,lr*.42,fh*.62,lr*.27,lc(tx,0,0),0,1);if(s.round||s.croc||s.claw)G.loft([[tx+lr*.25,fh*.6,tz,lr*.09],[tx+lr*(s.size==='tough'?.95:.65),fh*.12,tz,.001]],4,C(s.size==='tough'?'#4a4038':'#2a241f'),2)}}
          else{const pz=lr*.93,ho=C(s.hoof||'#231d19');G.loft([[kx,ky*1.13,fz,lr*1.0],[kx,ky,fz,lr*1.08,lr*1.16],[lerp(kx,fx,.45),ky*.62,fz,lr*.7,lr*.8],[fx-lr*.12,ky*.26+lr,fz,lr*.72,lr*.82],[fx-lr*.05,lr*2.5,fz,lr*.95,lr*1.08],[fx+lr*.32,lr*1.45,fz,lr*.78,lr*.88]],12,(x,y,z)=>s.sock&&y>lr*2?C(s.sock):lc(x,y,z),4);// cloven or single hoof
            const toe=(o,wd)=>G.loft([[fx+lr*.3,lr*1.55,fz+o,wd*.86,lr*.86],[fx+lr*.55,lr*.75,fz+o,wd,lr*1.08],[fx+lr*.62,0,fz+o,wd*1.06,lr*1.25],[fx+lr*.62,-.001,fz+o,wd*.2,lr*.2]],9,ho,2);if(id==='zebra')toe(0,lr*1.0);else{toe(-lr*.47,lr*.47);toe(lr*.47,lr*.47)}}
          sk.geo(G,b,{leg:1,fur:pach||s.croc?0:fl*.2,crease:62});S.push(Object.assign(shp([kx,ky,fz],[fx,lr,fz],lr*1.15,lr*1.1,1,b,'leg'),{ext:1}))}
      });
      const mid=[lerp(nx,e[0],.5),lerp(ny,e[1],.5)-nr*.04],nz=s.heavy||pach?.72:s.round?.86:.68;if(s.croc){A([.4*L,H-.5*D,0],[.52*L,H-.5*D,0],D*.42,D*.36,W/(D*.5),2,'neck');A([.52*L,H-.5*D,0],[e[0],e[1],0],D*.36,s.hr*.9,W/(D*.5),3,'neck')}
      else{A([nx-nr*.35,ny-nr*.22,0],[...mid,0],nr*1.18,nr*.84,nz,2,'neck');A([...mid,0],[e[0]-Math.cos(na)*s.hr*.1,e[1]-Math.sin(na)*s.hr*.1-s.hr*.06,0],nr*.82,Math.min(nr*.66,s.hr*.88),nz,3,'neck');if(!s.dog&&!s.cat&&!pach&&!s.hop&&nl>.3)A([.42*L,H-.62*D,0],[mid[0],mid[1]-nr*.35,0],nr*.62,nr*.42,.7,2,'neck')}
      if(s.ruff&&male){A([mid[0]-.04,mid[1]-nr*.1,0],[e[0],e[1],0],nr*1.6,nr*.95,.95,3,'neck');A([.4*L,H-.62*D,0],[mid[0],mid[1]-nr*.8,0],nr*1.0,nr*.85,.85,2,'neck')}
      if(s.beard)A([mid[0],mid[1]-nr*.7,0],[e[0]+s.hl*.15,e[1]-s.hr*1.55,0],nr*.5,nr*.16,.5,3,'neck');if(s.dewlap)A([.4*L,H-.75*D,0],[e[0]-nl*.1,e[1]-nr*.95,0],nr*.38,nr*.2,.35,2,'neck');if(s.fore)A([.33*L,H-.35*D,0],[.12*L,H-.5*D,0],D*.52,D*.46,sq*1.03,0,'body');
      if(s.skirt)A([.22*L,H-.78*D,0],[-.3*L,rh-.76*D,0],D*.3,D*.27,sq*1.15,0,'body');
      // tail
      const ty=rh-D*.2,tl=s.tail,tx=-.47*L;J.tail=[tx,ty];if(s.croc){A([-.42*L,rh-D*.45,0],[-.75*L,H*.42,0],D*.36,D*.24,W/(D*.55),4,'body');A([-.75*L,H*.42,0],[-.5*L-tl,H*.22,0],D*.24,D*.05,.55,4,'body');const G=new Geo();for(let i=0;i<34;i++){const t=i/33,x=lerp(.3*L,-.48*L-tl*.95,t),y=x>-.42*L?H-D*.02:lerp(H-D*.08,H*.26,(-.42*L-x)/tl);for(const m of x>-.6*L?[-.5,-.18,.18,.5]:[0])G.plate([V(x+.05,y-.02,m*W),V(x-.015,y+.045+(m?0:.05),m*W),V(x-.05,y-.02,m*W)],C('#3f412f'))}sk.geo(G,0,{w:x=>x<-.45*L?[4,4,0]:[0,0,0]})}
      else{const G=new Geo(),tk=s.tailc?C(s.tailc):coat,tw=s.dog?tl*.15:clamp(tl*.05,.012,.05);let P,fn=()=>tk;
        if(s.flat){P=[[tx+.03,ty-D*.1,0,.05,.05],[tx-tl*.2,ty-D*.25,0,.05,.035],[tx-tl*.6,ty-D*.42,0,tl*.23,.014],[tx-tl,ty-D*.5,0,tl*.13,.01]];fn=()=>C('#2b2320')}
        else if(s.plume){P=[[tx+.02,ty,0,tl*.05],[tx-tl*.12,ty+tl*.2,0,tl*.14],[tx-tl*.1,ty+tl*.62,0,tl*.18],[tx-tl*.28,ty+tl*.95,0,tl*.12],[tx-tl*.42,ty+tl*.92,0,tl*.03]];fn=(x,y)=>s.topstripe?(y>ty+tl*.45?white:black):tk.clone().lerp(white,Math.abs(vnoise(x*60,y*60)-.5)*.5)}
        else if(s.cat){P=[[tx+.02,ty,0,.05*D+.013],[tx-tl*.18,ty-tl*.32,0,.05*D+.009],[tx-tl*.4,ty-tl*.58,0,.05*D+.007],[tx-tl*.68,ty-tl*.6,0,.05*D+.006],[tx-tl*.9,ty-tl*.46,0,s.tuft?.034:.05*D+.004],[tx-tl,ty-tl*.36,0,.004]];if(tl<.25)P=[[tx+.02,ty,0,.03],[tx-tl*.6,ty-tl*.3,0,.026],[tx-tl,ty-tl*.4,0,.01]];fn=x=>{const t=(tx-x)/tl;return s.tuft&&t>.82||s.lynxear&&t>.55?black:s.pat&&Math.sin(t*(s.pat==='tiger'?34:46))>(t>.8?-.2:.45)?black:tk}}
        else if(s.rat){P=[[tx+.02,ty,0,.022],[tx-tl*.5,ty-tl*.3,0,.013],[tx-tl,ty-tl*.28,0,.004]];fn=()=>C('#c9a49a')}
        else if(s.uptail){P=[[tx,ty,0,.018],[tx-.03*L,ty-tl*.4,0,.013],[tx-.05*L,ty-tl*.8,0,.012],[tx-.06*L,ty-tl,0,.02]];fn=(x,y)=>y<ty-tl*.8?DARK:tk}
        else if(s.dog||s.ringtail){P=[[tx+.02,ty,0,tw*.55],[tx-tl*.22,ty-tl*.24,0,tw*.95],[tx-tl*.5,ty-tl*.5,0,tw*1.05],[tx-tl*.78,ty-tl*.72,0,tw*.8],[tx-tl*.95,ty-tl*.8,0,tw*.12]];fn=x=>{const t=(tx-x)/tl;return s.ringtail?(Math.sin(t*28)>.1?black:tk):s.tip&&t>.76?C(s.tip):t>.86?mixC(tk,black,.75):tk}}
        else if(s.hop){P=[[tx+.01,ty,0,tl*.5],[tx-tl*.35,ty+tl*.12,0,tl*.55],[tx-tl*.75,ty+tl*.2,0,tl*.2]];fn=()=>white}
        else{const wt=id==='whitetail';P=[[tx+.02,ty,0,tw*(wt?1.8:1)],[tx-tl*.2,ty-tl*.3,0,tw*(wt?2.1:.85),tw*(wt?1:.85)],[tx-tl*.2,ty-tl*.75,0,tw*(wt?1.7:tl>.3?1.0:.9),tw],[tx-tl*.14,ty-tl,0,tw*.4]];fn=(x,y,z)=>wt?(x<tx-tl*.12?coat:white):tl>.33&&y<ty-tl*.6?DARK:id==='zebra'&&Math.sin(y*70)>0?black:rump&&tl<.3?mixC(rump,coat,.3):tk;if(tl>.33&&!s.dog){P[2][3]=tw*1.5;P[2][4]=tw*1.5}}
        G.loft(P,10,fn,4);sk.geo(G,4,{fur:s.plume||s.dog||s.ringtail||s.hop?fl*1.4:fl*.3})}
      if(s.mane){const G=new Geo(),k=s.patches?70:54,col=id==='zebra'?null:C(s.patches?'#7a4526':id==='boar'||s.horn==='tusk'?'#2a221c':'#1c1816'),h0=(s.maneh||(s.patches?.08:nr*.62));for(let i=0;i<k;i++){const t=(i+rnd()*.5)/k,on=t<.72,u=t/.72,v=(t-.72)/.28;let x,y;if(on){x=lerp(e[0],nx-.02*L,u)-Math.sin(na)*lerp(nr*.62,nr*.95,u);y=lerp(e[1],ny,u)+Math.cos(na)*lerp(nr*.68,nr*1.0,u)}else{x=lerp(nx-.06*L-Math.sin(na)*nr*.9,(s.horn==='tusk'||s.mane>1?-.3:.0)*L,v);y=lerp(ny+Math.cos(na)*nr*1.0,yb(x/L)-D*.03,sst(0,.6,v))}
          const h=h0*(on?1:1-v*.6)*(.75+rnd()*.5),dx=-Math.cos(na)*.35-.2,c=col||(Math.sin((x+y*.6)*42/H)>0?black:white);const b=.022*H;G.plate([V(x-b,y-.03*H,(rnd()-.5)*.02),V(x+dx*h,y+h*.95,(rnd()-.5)*.045),V(x+b,y-.03*H,0)],c)}sk.geo(G,2,{w:(x,y)=>{const u=clamp(((x-nx)*Math.cos(na)+(y-ny)*Math.sin(na))/nl,0,1);return u>.55?[3,3,0]:u>.02?[2,2,0]:[0,0,0]}})}
      if(s.quill){const G=new Geo();for(let i=0;i<620;i++){const u=lerp(.26,-.5,Math.sqrt(rnd())),a=(rnd()-.5)*2.7,x=u*L,y=H-D*.45+Math.cos(a)*D*.42,z=Math.sin(a)*W*.92,l=D*(.55+rnd()*.5)*(u<-.1?1.15:.8),dx=-.75-rnd()*.5;const t=V(x+dx*l*.75,y+Math.cos(a)*l*.62,z+Math.sin(a)*l*.6);G.tube([[x,y,z],[t.x,t.y,t.z]],.0042,.0008,(X,Y,Z)=>Math.hypot(X-t.x,Y-t.y,Z-t.z)<l*.42?C('#1d1712'):C('#e4d9be'),3)}sk.geo(G,0,{gloss:.2})}
      J.neck=[nx,ny];J.neck2=mid;J.head=e;J.hips=[-.12*L,rh-.4*D];
      const hmin=s.hop||s.size==='small'?.03:0;out.heart={c:V(.25*L,H-D*.66,0),r:V(Math.max(D*.19,hmin),Math.max(D*.19,hmin),W*.55)};out.lung={c:V(.16*L,H-D*.46,0),r:V(L*.2,D*.3,W)}}
    // coat colours, with soft edges and lighter undersides
    const cm=s.croc,bc=(x,y,z,ny2,lg,nk,nz)=>{const u=x/L,v=(y-(H-D))/D,n=(vnoise(x*14/H,y*14/H+z*9)-.5);let k=coat.clone();
      if(s.roo){k.lerp(belly,sst(.55,.8,(x-y*.6)*1.4+.75+n*.1)*sst(-.1,.4,.3)*.9);if(ny2<-.5)k.lerp(belly,.4);return k}
      if(pach){k.multiplyScalar(.86+vnoise(x*3,y*3+z*3)*.28);k.lerp(belly,sst(-.2,-.8,ny2)*.6);k.lerp(C('#8c7355'),sst(.35,0,y/H)*.35);return k}
      if(cm){k.multiplyScalar(.75+vnoise(x*11,z*11+y*7)*.5);k.lerp(belly,sst(-.15,-.6,ny2));return k}
      k.multiplyScalar(1+sst(.55,1,ny2)*-.14);
      const bl=sst(.34,.16,v+n*.16)*(1-lg);if(!s.patches)k.lerp(belly,Math.max(bl,sst(-.35,-.75,ny2)*(1-lg*.6)*(1-nk*.7)));
      if(s.mid)k.lerp(C(s.mid),sst(.56,.48,v)*(1-lg)*(1-nk)*.8*(1-bl));if(s.side)k.lerp(black,sst(.045,.02,Math.abs(v-(s.sidey||.34)-n*.03))*sst(.33,.28,u)*sst(-.42,-.36,u)*(1-lg*.8));
      if(s.saddle)k.lerp(C(s.saddle),sst(.62,.8,v+n*.2)*sst(.35,.2,u)*.7);if(s.fore)k.lerp(C(s.fore),sst(.0,.12,u+n*.12));
      if(rump)k.lerp(rump,sst(-.405,-.445,u+n*.03)*sst(.3,.45,v));if(mane)k.lerp(mane,sst(.3,.42,u+n*.09)*(1-lg));
      if(s.topstripe)k=mixC(black,white,sst(.8,.88,v)*sst(.12,.3,Math.abs(z)/W)*(1-lg)*(nk>.5?1:1));if(s.badge){k.multiplyScalar(.85+vnoise(x*90,y*40)*.4);k.lerp(black,sst(.35,.15,v));if(v>.85&&Math.abs(z)<W*.13)k.lerp(white,.8)}
      if(s.vee)k.lerp(C(s.vee),sst(.06,.0,Math.abs(v-.62-(u<-.1?-.25*(u+.1):0)))*sst(-.5,-.35,u)*sst(.42,.3,u)*.75);
      k.lerp(legc,sst(H-D*.92,H-D*1.15,y+n*.1*H)*lg);if(s.patches){k=coat.clone();k.lerp(legc,sst(.55,.42,y/H))}
      if(s.throat&&nk>.4){const q=(x-nx)*-Math.sin(na)+(y-ny)*Math.cos(na);k.lerp(Math.sin(x*24)>.4?coat:white,sst(-nr*.15,-nr*.4,q)*.95)}if(s.ruff&&male){const q=clamp((x-nx)/(e[0]-nx),-1,1);k.lerp(mixC(C(s.ruff),C('#9c6a33'),sst(.35,1,q)),sst(.27,.36,u+n*.1)*(1-lg)*sst(-.5,.2,v+.6))}return k};
    const fw=(x,y,z,lg,nk)=>fl*(1-lg*.5)*(s.ruff&&male&&x>.3*L&&y>H-D?4.5:s.beard&&nk>.3?2.2:1);
    sk.body(sculpt(S.filter(q=>!q.ext),(s.croc?11:pach?9:10.5)/D,s.roo?.024:Math.max(L*1.15,(H-D)*.8+D+nl)/(sculpt.grid||54),13,s.roo?0:s.croc?.0:Math.min(...S.filter(q=>q.ext).map(q=>q.a[1]))-lr*1.2),bc,fl?fw:null);
    out.headTilt=s.croc||s.hippo?0:el?0:s.roo?-12*DEG:(s.na>40?-24:s.na<0?-4:-14)*DEG}
  const h=headSkin(s,id,male,w);out.geo=sk.build();out.headGeo=h.geo;out.J=J;out.S=S;out.HS=h.S;out.bird=!!bird;return parts2[key]=out}

function makeAnimal(id,male,season){
  const s=SPECIES[id],p=animalParts(id,male,season),g=new THREE.Group(),rig=new THREE.Group();g.add(rig);g.rotation.order='YZX';const J=p.J,B=[],mk=(n,at,par)=>{const b=new THREE.Bone();b.at=at;const q=par?par.at:[0,0,0];b.position.set(at[0]-q[0],at[1]-q[1],(at[2]||0)-(q[2]||0));(par||rig).add(b);B[BN[n]]=b;return b};
  const root=mk('root',[0,0,0]),hips=mk('hips',J.hips,root),neck=mk('neck',J.neck,root),neck2=mk('neck2',J.neck2,neck),tail=mk('tail',J.tail,hips),z=[0,0,0],legs=[];
  for(const[f,hind]of[['f',0],['h',1]])for(const[n,side]of[['l',1],['r',-1]]){const a=J[f+n],par=hind?hips:root;if(!a){mk(f+n,z,root);mk(f+n+'2',z,root);continue}const up=mk(f+n,a,par),lo=mk(f+n+'2',J[f+n+'2'],up);legs.push({up,lo,hind,side})}
  const mesh=new THREE.SkinnedMesh(p.geo,coatMat(id));mesh.castShadow=true;mesh.receiveShadow=s.H>.5;rig.add(mesh);const head=new THREE.Group();head.position.set(J.head[0]-J.neck2[0],J.head[1]-J.neck2[1],0);head.rotation.z=p.headTilt;neck2.add(head);const hm=new THREE.Mesh(p.headGeo,coatMat(id,'head'));hm.castShadow=true;head.add(hm);
  rig.updateMatrixWorld(true);const sk=new THREE.Skeleton(B);mesh.bind(sk,mesh.matrixWorld);const R=(s.H+s.L+s.nl+(s.tail||0))*.95;mesh.boundingSphere=new THREE.Sphere(V(0,s.H*.6,0),R);
  const o={g,rig,p,legs,s,neck,neck2,head,hips,tail,mesh,hm,B,wings:[],shells:null};
  if(p.bird)for(const m of[-1,1]){const w=new THREE.Group();w.position.set(.02*s.L,p.wingAt,m*s.W*.6);const q=new THREE.Mesh(p.wing,coatMat(id,'wing'));q.scale.z=m;q.castShadow=true;w.add(q);w.visible=false;rig.add(w);o.wings.push({w,m})}
  return o}
// Close-up fur: thin see-through layers grown out from the skin. Only the nearest animals get them.
function setFur(o,on){if(!o.s.fur)return;if(on&&!o.shells){o.shells=[];for(let i=1;i<=7;i++){const a=new THREE.SkinnedMesh(o.p.geo,coatMat(o.id||o.s.id,'',i));a.bind(o.mesh.skeleton,o.mesh.bindMatrix);a.boundingSphere=o.mesh.boundingSphere;o.rig.add(a);const b=new THREE.Mesh(o.p.headGeo,coatMat(o.s.id,'head',i));o.head.add(b);o.shells.push(a,b)}}if(o.shells)for(const m of o.shells)m.visible=on}
for(const k in SPECIES){SPECIES[k].id=k;if(SPECIES[k].bird)SPECIES[k].beak??='point'}

// Where a ray enters the animal. Returns {dist,part,point} or null.
const _im=new THREE.Matrix4(),_ro=new THREE.Vector3(),_rd=new THREE.Vector3();
function rayAnimal(o,ro,rd,max){let best=max,part=null;const run=(S,M)=>{for(const s of S){_im.copy(M(s)).invert();_ro.copy(ro).applyMatrix4(_im);_rd.copy(rd).transformDirection(_im);const sc=o.g.scale.x||1,q=1/s.sz,ox=_ro.x,oy=_ro.y,oz=_ro.z*q,dx=_rd.x,dy=_rd.y,dz=_rd.z*q,ax=s.a[0],ay=s.a[1],az=s.a[2]*q,ex=s.b[0]-ax,ey=s.b[1]-ay,ez=s.b[2]*q-az,wx=ox-ax,wy=oy-ay,wz=oz-az,a=dx*dx+dy*dy+dz*dz,b=dx*ex+dy*ey+dz*ez,c=ex*ex+ey*ey+ez*ez,d=dx*wx+dy*wy+dz*wz,e=ex*wx+ey*wy+ez*wz,den=a*c-b*b;let t=c<1e-9?0:den>1e-9?clamp((a*e-b*d)/den,0,1):.5;const h=Math.max(0,(b*t-d)/a),X=wx+dx*h-ex*t,Y=wy+dy*h-ey*t,Z=wz+dz*h-ez*t,m=X*X+Y*Y+Z*Z,r=(s.ra+(s.rb-s.ra)*t)*1.03;if(m>r*r)continue;const di=Math.max(0,h-Math.sqrt((r*r-m)/a))*sc;if(di<best){best=di;part=s.part}}};
  const T=o.p._t??=B0();run(o.p.S,s=>T.multiplyMatrices(o.B[s.bn].matrixWorld,o.mesh.skeleton.boneInverses[s.bn]));run(o.p.HS,()=>o.head.matrixWorld);return part?{distance:best,part,point:ro.clone().addScaledVector(rd,best)}:null}
const B0=()=>new THREE.Matrix4();

/* ---------- feather colours: u along the body, v height, w side, nk how much neck ---------- */
const bar=(a,b,x)=>Math.sin(x)>.35?C(a):C(b);
const BIRDBODY={
  turkey:(u,v,w,nk,m)=>nk>.55?C(m?'#9a5a52':'#7d7a78'):mixC(bar('#7a4a22','#2c1d14',u*62+v*9),C('#6e5a2c'),vnoise(u*9,v*9)*.5),
  grouse:(u,v,w,nk,m,ny)=>v<.34&&nk<.4?(vnoise(u*50,v*40)>.62?C('#7a5f3c'):C('#e2d6ba')):bar('#6d5030','#b3925f',u*70+Math.sin(v*30)),
  guinea:(u,v,w,nk)=>nk>.7?C('#3f7fb0'):C('#33363d'),
  pheasant:(u,v,w,nk,m)=>!m?bar('#6d5030','#b79a6a',u*66+v*14):nk>.5?C(v<1.12?'#efe9da':'#12463c'):u>.12?mixC(C('#8e3a1c'),C('#c4692a'),vnoise(u*40,v*30)):v>.62?bar('#6b4a2c','#c79a55',u*70+v*20):mixC(C('#b8702c'),C('#5a2a16'),vnoise(u*44,v*44)*.9),
  quail:(u,v,w,nk,m)=>nk>.4?C('#6f7a86'):v<.4?(Math.sin(v*50+u*30)>.4?C('#6e4a34'):C('#d9c7a4')):u>.15?C('#6f7a86'):bar('#6d5a46','#8f7d66',u*60),
  duck:(u,v,w,nk,m)=>!m?bar('#5c4430','#a98a62',u*60+v*20):nk>.35?C(v<1.0?'#f4f1e8':'#0f4a33'):u>.2?C('#5b2c1a'):u<-.4?C('#191716'):v>.68?C('#6e675f'):mixC(C('#b9b5ac'),C('#928d84'),vnoise(u*70,v*70)),
  goose:(u,v,w,nk)=>nk>.42?C('#15130f'):v<.24||u<-.4?C('#ece4d4'):u>.2?C('#b3a28a'):bar('#5a4938','#8d7961',u*54+v*8)};
const BIRDHEAD={turkey:(x,y,z,m)=>y>.25?C('#d5d8da'):C(m?'#7fa3b5':'#8b8f92'),grouse:()=>C('#a98c62'),guinea:(x,y)=>y>.45?C('#8a5a3a'):C('#3f7fb0'),pheasant:(x,y,z,m)=>C(m?'#113f38':'#a98a5f'),quail:(x,y,z,m)=>m&&y<.1&&x>.1?C('#1c1a18'):m&&y<.35?C('#efeade'):C('#7a4a2e'),duck:(x,y,z,m)=>m?C('#0f4a33'):y>.1&&y<.3?C('#4a3626'):C('#b3966c'),goose:(x,y,z)=>y<.05&&x>-.5&&x<.35&&Math.abs(z)>.25?C('#f2efe6'):C('#15130f')};
