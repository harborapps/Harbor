// Procedural geometry: animals, plants, weapons and track pictures.
const V=(x,y,z)=>new THREE.Vector3(x,y,z), C=h=>new THREE.Color(h), lerp=(a,b,t)=>a+(b-a)*t, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), DEG=Math.PI/180;
let seed=7; const srand=s=>{seed=s}; const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function vnoise(x,y){const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);
  return lerp(lerp(hash(i,j),hash(i+1,j),a),lerp(hash(i,j+1),hash(i+1,j+1),a),b)}
const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let i=0;i<o;i++){s+=a*vnoise(x,y);x=x*2.03+17;y=y*2.03+9;a*=.5}return s};

class Geo{
  constructor(){this.p=[];this.c=[]}
  tri(a,b,c,col){this.p.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
    if(typeof col==='function')for(const q of[a,b,c]){const k=col(q.x,q.y,q.z);this.c.push(k.r,k.g,k.b)}else for(let i=0;i<3;i++)this.c.push(col.r,col.g,col.b)}
  // rings: [[x,y,z,halfWidth,halfHeight],...] swept into a closed tube
  loft(rings,seg,col,steps=0){
    rings=rings.map(r=>r.length<5?[r[0],r[1],r[2],r[3],r[3]]:r);if(steps)rings=smooth(rings,steps);
    const n=rings.length,R=[];
    for(let i=0;i<n;i++){const a=rings[Math.max(0,i-1)],b=rings[Math.min(n-1,i+1)],r=rings[i];
      const T=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),ref=Math.abs(T.z)<.9?V(0,0,1):V(1,0,0);
      const S=ref.addScaledVector(T,-ref.dot(T)).normalize(),N=S.clone().cross(T),row=[];
      for(let j=0;j<seg;j++){const t=j/seg*6.2832;row.push(V(r[0],r[1],r[2]).addScaledVector(S,Math.cos(t)*r[3]).addScaledVector(N,Math.sin(t)*(r[4]??r[3])))}
      R.push(row)}
    for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const k=(j+1)%seg;this.tri(R[i][j],R[i+1][j],R[i+1][k],col);this.tri(R[i][j],R[i+1][k],R[i][k],col)}
    const s=V(...rings[0]),e=V(...rings[n-1]);
    for(let j=0;j<seg;j++){const k=(j+1)%seg;this.tri(s,R[0][j],R[0][k],col);this.tri(e,R[n-1][k],R[n-1][j],col)}
    return this}
  tube(pts,r0,r1,col,seg=7,steps=0){if(steps)pts=smooth(pts,steps+2);const n=pts.length-1;return this.loft(pts.map((p,i)=>[...p,lerp(r0,r1,i/n)]),seg,col)}
  add(g,m,col){g=g.index?g.toNonIndexed():g;const a=g.attributes.position,v=[V(),V(),V()];
    for(let i=0;i<a.count;i+=3){for(let k=0;k<3;k++){v[k].fromBufferAttribute(a,i+k);if(m)v[k].applyMatrix4(m)}this.tri(v[0],v[1],v[2],col)}return this}
  blob(x,y,z,rx,ry,rz,col,jit=0,det=1){const g=new THREE.IcosahedronGeometry(1,det),a=g.attributes.position;
    for(let i=0;i<a.count;i++){const px=a.getX(i),py=a.getY(i),pz=a.getZ(i),k=1+(hash(Math.round(px*50)+x*9,Math.round(py*50)+Math.round(pz*50)*3+z*7)-.5)*jit;a.setXYZ(i,x+px*rx*k,y+py*ry*k,z+pz*rz*k)}
    return this.add(g,null,col)}
  // flat plate drawn on both sides
  plate(pts,col){for(let i=1;i<pts.length-1;i++){this.tri(pts[0],pts[i],pts[i+1],col);this.tri(pts[0],pts[i+1],pts[i],col)}return this}
  build(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.computeVertexNormals();g.computeBoundingSphere();return g}
}
function smooth(r,steps){const o=[],n=r.length;for(let i=0;i<n-1;i++)for(let s=0;s<steps;s++){const t=s/steps,a=r[Math.max(0,i-1)],b=r[i],c=r[i+1],d=r[Math.min(n-1,i+2)];
  o.push(b.map((_,k)=>{const v=.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);return k>2?Math.max(v,.001):v}))}o.push(r[n-1].slice());return o}

/* ---------- animals ---------- */
const HORN=C('#a98f6a'),HORND=C('#3a312b'),IVORY=C('#ece3cc'),DARK=C('#171310');
function horns(g,type,s,hr,hl){ // built in head space: +x to the nose, skull at the origin
  for(const m of[-1,1]){const P=(...a)=>a.map(q=>[q[0]*s,q[1]*s+hr*.75,q[2]*s*m+hr*.35*m]);const T=(pts,a,b,col=HORN,st=4)=>g.tube(P(...pts),a*s,b*s,col,7,st);
    if(type==='whitetail'){T([[0,0,0],[-.14,.16,.12],[-.06,.3,.25],[.16,.36,.24],[.3,.38,.13]],.018,.006);for(const[x,y,z,h]of[[-.09,.24,.2,.2],[.05,.33,.25,.2],[.18,.36,.23,.14]])T([[x,y,z],[x-.02,y+h,z]],.012,.003,HORN,0);T([[-.03,.05,.03],[.02,.13,.04]],.011,.003,HORN,0)}
    if(type==='muley'){T([[0,0,0],[-.1,.18,.1],[-.1,.32,.2]],.019,.014);T([[-.1,.32,.2],[.03,.46,.24],[.05,.62,.22]],.014,.004);T([[.0,.42,.23],[.14,.5,.26],[.17,.6,.26]],.011,.003);T([[-.1,.32,.2],[-.22,.46,.3],[-.2,.64,.3]],.014,.004);T([[-.18,.42,.27],[-.3,.52,.34],[-.31,.6,.35]],.011,.003)}
    if(type==='elk'){T([[0,0,0],[-.2,.3,.22],[-.48,.62,.42],[-.72,.98,.44],[-.7,1.2,.32]],.032,.01);for(const[x,y,z,a,b]of[[-.03,.07,.05,.32,.12],[-.1,.16,.12,.32,.22],[-.3,.42,.3,.28,.3],[-.52,.68,.42,.22,.32],[-.68,.92,.44,.1,.28]])T([[x,y,z],[x+a*.6,y+b*.3,z+.03],[x+a,y+b,z+.02]],.018,.004)}
    if(type==='caribou'){T([[0,0,0],[-.24,.24,.16],[-.42,.56,.32],[-.32,.92,.4],[-.06,1.12,.36]],.024,.008);for(const[x,y,z]of[[-.28,.98,.4],[-.18,1.06,.38],[-.06,1.12,.36]])T([[x,y,z],[x+.02,y+.2,z+.02]],.012,.003,HORN,0);T([[-.42,.58,.32],[-.56,.66,.34]],.012,.004,HORN,0);T([[-.05,.05,.04],[.18,.16,.09],[.3,.28,.12]],.016,.006);if(m>0)T([[-.02,.03,0],[.24,.06,-.05],[.34,.18,-.05]],.016,.01)}
    if(type==='moose'){const q=[[0,0,0],[-.04,.04,.28]];T(q,.035,.03,HORN,0);const pl=[[-.02,.02,.26],[.2,.12,.36],[.3,.32,.34],[.22,.26,.5],[.22,.5,.52],[.08,.42,.62],[.02,.66,.7],[-.1,.52,.72],[-.2,.72,.78],[-.27,.52,.72],[-.42,.62,.72],[-.38,.38,.58],[-.2,.1,.36]];g.plate(P([-.05,.3,.5],...pl,pl[0]).map(a=>V(...a)),HORN)}
    if(type==='ram')T([[-.02,0,0],[-.13,.1,.06],[-.26,.02,.13],[-.27,-.14,.18],[-.13,-.24,.22],[.03,-.17,.26],[.08,-.04,.31]],.058,.012,C('#b59a72'));
    if(type==='lyre')T([[0,0,0],[-.06,.14,.05],[-.22,.28,.17],[-.24,.44,.17],[-.14,.6,.11]],.02,.005,HORND);
    if(type==='kudu'){const q=[];for(let i=0;i<=26;i++){const t=i/26,a=t*13.5+2.4,r=.13*Math.sin(Math.min(1,t*1.6+.1)*1.5);q.push([-.95*t+Math.cos(a)*r*.8,.9*t,.05+.34*t+Math.sin(a)*r])}T(q,.036,.008,C('#5d4a39'),0)}
    if(type==='buffalo'){T([[0,.02,-.06],[-.02,.05,.12],[-.03,-.06,.34],[-.05,-.04,.5],[-.06,.16,.54],[-.04,.28,.44]],.085,.012,C('#4b443e'))}
    if(type==='gnu')T([[0,0,0],[.03,-.02,.16],[.03,.06,.27],[.0,.2,.2]],.036,.007,HORND);
    if(type==='bison')T([[0,-.06,.1],[0,-.04,.2],[0,.08,.25],[0,.16,.21]],.04,.007,HORND);
    if(type==='prong'){T([[0,0,.01],[.0,.16,.05],[-.0,.27,.08],[-.06,.31,.05]],.024,.005,HORND);T([[0,.14,.05],[.08,.19,.06]],.013,.004,HORND,0)}
    if(type==='ossi')T([[0,0,0],[-.03,.17,.02]],.026,.03,HORND,0);
    if(type==='tusk'){const x=hl*.82/s,y=-hr*.95/s;T([[x,y,.04],[x+.04,y+.02,.13],[x-.01,y+.13,.17],[x-.05,y+.17,.13]],.018,.004,IVORY)}
    if(type==='rhino'&&m>0){const x=hl/s,y=.02/s;g.loft([[x*.9,y-hr*.35/s,0,.1],[x*.93,y+.1,0,.085],[x*.99,y+.34,0,.055],[x*.96,y+.6,0,.006]].map(q=>[q[0]*s,q[1]*s,0,q[3]*s]),10,C('#5a5148'),5);g.loft([[x*.55,y,0,.09],[x*.56,y+.12,0,.07],[x*.55,y+.28,0,.008]].map(q=>[q[0]*s,q[1]*s,0,q[3]*s]),10,C('#5a5148'),4)}
    if(type==='oryx')T([[0,0,0],[-.32,.4,.05],[-.68,.78,.1]],.024,.004,HORND,5);
    if(type==='eland'){const q=[];for(let i=0;i<=22;i++){const t=i/22,a=t*15,r=.022*(1-t);q.push([-.42*t+Math.cos(a)*r,.55*t,.03+.1*t+Math.sin(a)*r])}T(q,.036,.006,C('#4a4038'),0)}
    if(type==='ibex')T([[.02,0,0],[.0,.3,.05],[-.2,.62,.12],[-.52,.76,.2],[-.78,.66,.24]],.046,.012,C('#6d5a44'),6);
    if(type==='goat')T([[0,0,0],[-.03,.12,.02],[-.09,.23,.03]],.02,.003,HORND);
    if(type==='wbuff')T([[0,0,.02],[-.1,.02,.3],[-.3,.12,.58],[-.55,.34,.62],[-.66,.5,.48]],.07,.01,C('#3f3a36'),5);
    if(type==='elephant'){const y=-hr*1.35/s;T([[.42,y,-.02],[.75,y-.22,.05],[1.12,y-.18,.09],[1.3,y+.02,.08]],.055,.018,IVORY)}
  }
}
/* ---------- plants and rocks ---------- */
function plantGeo(kind,season,snow){
  const g=new Geo(),P=new Plant(),bark=C('#6a5444'),W1=C('#f4f7f9');
  if(kind==='pine'||kind==='spruce'){const sp=kind==='spruce',h=sp?4.8:10.5,n=sp?11:15;g.loft([[0,-.3,0,h*.021],[0,h*.5,0,h*.012],[0,h*.97,0,.01]],8,C('#5d4a3b'),2);P.solid(g);
    for(let i=0;i<n;i++){const t=i/(n-1),y=h*(sp?.07:.15)+h*(sp?.88:.8)*t,l=h*(sp?.2:.25)*Math.pow(1-t,.85)+h*.035,q=Math.round(lerp(7,4,t));for(let j=0;j<q;j++){const a=j/q*6.283+i*1.7+rnd()*.4,d=V(Math.cos(a),0,Math.sin(a)),L=l*(.85+rnd()*.3),dr=lerp(-.42,.55,t)+rnd()*.12,u=V(d.x,dr,d.z).normalize().multiplyScalar(L),r=V(-d.z,.0,d.x).multiplyScalar(L*.92),c=V(0,y,0).addScaledVector(u,.5);const nn=V(d.x*.7,.75,d.z*.7).normalize(),v=(.6+t*.4)*(.85+rnd()*.3);
        P.card(c,r,u,nn,2,{r:v,g:v,b:v});const r2=V(-d.z*.25,.8,d.x*.25).multiplyScalar(L*.42);if(j%2)P.card(c,r2,u,nn,2,{r:v*.8,g:v*.8,b:v*.8})}}
    for(let j=0;j<3;j++){const a=j*1.05;P.card(V(0,h*.96,0),V(Math.cos(a),0,Math.sin(a)).multiplyScalar(h*.1),V(0,h*.15,0),V(0,1,0),2,{r:1,g:1,b:1})}return P.build()}
  if(['hardwood','cottonwood','aspen'].includes(kind)){const as=kind==='aspen',h=as?9:kind==='cottonwood'?8.5:10.5,bk=as?(x,y,z)=>vnoise(y*5,Math.atan2(z,x)*1.5+3)>.72?C('#4a4842'):C('#dedbce'):C('#6f5b49'),r=as?.14:.25,bare=season==='winter';
    g.loft([[0,-.3,0,r*1.7],[.02,.35,0,r*1.15],[.07,h*.3,.03,r*.92],[.02,h*.62,.08,r*.6],[0,h*.95,0,.03]],10,bk,4);
    const br=[],nb=as?8:11;for(let i=0;i<nb;i++){const a=i*2.4+rnd()*.4,y=h*(as?.42:.3)+i*h*(as?.055:.052),l=h*(as?.17:.33)*(1-i*.055)*(.68+rnd()*.62),e=[Math.cos(a)*l,y+l*(.55+rnd()*.3),Math.sin(a)*l];br.push(e);g.tube([[0,y,0],[e[0]*.5,y+l*.24,e[2]*.5],e],r*.34,.022,bk,6);
      for(const d of bare?[-.8,-.35,.3,.75]:[-.6,.6]){const s=.45+rnd()*.3;g.tube([[e[0]*s,lerp(y,e[1],s),e[2]*s],[Math.cos(a+d*.6)*l*.95,y+l*(.8+rnd()*.3),Math.sin(a+d*.6)*l*.95],[Math.cos(a+d)*l*1.15,y+l*(1+rnd()*.5),Math.sin(a+d)*l*1.15]],r*.13,.008,bk,3)}}
    P.solid(g);if(!bare){const mid=V(0,h*.62,0);br.forEach((e,i)=>P.cluster(e[0]*.88,e[1]+.15,e[2]*.88,h*(as?.1:.155),h*(as?.09:.11),as?8:12,h*(as?.14:.17),1,mid,.72+.34*i/nb));P.cluster(0,h*.93,0,h*(as?.1:.16),h*.11,as?9:14,h*(as?.14:.17),1,mid,1.05)}return P.build()}
  if(kind==='acacia'){const bk=C('#75593f');g.loft([[0,-.3,0,.26],[.06,.5,0,.18],[.15,1.6,0,.14],[.05,2.6,.05,.11]],9,bk,3);const mid=V(0,2.6,0),cl=[];for(let i=0;i<8;i++){const a=i*.785+rnd()*.4,l=1.7+rnd()*1.3,e=[Math.cos(a)*l,4.35+rnd()*.45,Math.sin(a)*l];g.tube([[.05,2.4,.05],[e[0]*.4,3.3,e[2]*.4],[e[0]*.8,4.0,e[2]*.8],e],.08,.015,bk,5);cl.push(e)}P.solid(g);
    for(const e of cl.concat([[0,4.85,0],[.9,4.8,.6],[-.8,4.85,-.5]]))for(let i=0;i<9;i++){const a=rnd()*6.28,r=rnd()*1.05,s=1.35+rnd()*.6,y=e[1]+.15+(rnd()-.5)*.4,t=rnd()*6.28;const flat=i<6,R=V(Math.cos(t),(rnd()-.5)*.4,Math.sin(t)).multiplyScalar(s),U=(flat?V(-Math.sin(t),(rnd()-.5)*.5,Math.cos(t)):V(0,.55,0)).multiplyScalar(s);P.card(V(e[0]+Math.cos(a)*r,y,e[2]+Math.sin(a)*r),R,U,V(Math.cos(a)*.3,1,Math.sin(a)*.3).normalize(),4,.75+rnd()*.35)}return P.build()}
  if(kind==='thorn'||kind==='sage'){const t=kind==='thorn';for(let i=0;i<(t?7:5);i++){const a=i*1.3;g.tube([[0,-.1,0],[Math.cos(a)*(t?.35:.12),t?.6:.2,Math.sin(a)*(t?.35:.12)],[Math.cos(a)*(t?.8:.3),t?1.2:.4,Math.sin(a)*(t?.8:.3)]],t?.045:.018,.008,bark,3)}P.solid(g);const mid=V(0,t?.2:0,0);for(let i=0;i<(t?5:3);i++){const a=i*2.1,r=t?.55:.2;P.cluster(Math.cos(a)*r,(t?.85:.3)+rnd()*.2,Math.sin(a)*r,t?.55:.28,t?.45:.2,t?9:7,t?.8:.42,t?4:1,mid,.95)}return P.build()}
  if(kind==='fern'){for(let i=0;i<9;i++){const a=i*.7+rnd()*.3,l=.75+rnd()*.35,d=V(Math.cos(a),0,Math.sin(a)),u=V(d.x*l,l*(.45+rnd()*.35),d.z*l);P.card(V(u.x*.5,u.y*.5,u.z*.5),V(-d.z*l*.5,0,d.x*l*.5),u,V(d.x*.3,1,d.z*.3).normalize(),5,.8+rnd()*.3)}return P.build()}
  if(kind==='bamboo'){const cards=[];for(let i=0;i<11;i++){const a=i*2.4,r=.15+rnd()*.6,lx=Math.cos(a)*(1+rnd()*1.3),lz=Math.sin(a)*(1+rnd()*1.3),h=5+rnd()*2.8,x=Math.cos(a)*r,z=Math.sin(a)*r;g.tube([[x,-.2,z],[x+lx*.25,h*.6,z+lz*.25],[x+lx,h,z+lz]],.05,.014,(X,Y)=>Math.sin(Y*14)>.9?C('#59662a'):C('#93a04a'),6,5);for(let q=0;q<7;q++){const t=.4+q*.1;cards.push([x+lx*t*t,h*t,z+lz*t*t])}}P.solid(g);const mid=V(0,2.5,0);for(const c of cards)P.cluster(...c,.4,.3,2,1.25,6,mid,1.05);return P.build()}
  if(kind==='gum'){const h=12,bk=(x,y,z)=>mixC(C('#d9cdbb'),C('#a5735a'),sst(.5,.75,vnoise(y*1.3,Math.atan2(z,x)*1.2+4)));g.loft([[0,-.3,0,.36],[.1,.6,0,.24],[.35,h*.3,.1,.2],[.2,h*.6,.2,.13],[.5,h*.92,.2,.03]],10,bk,5);const br=[];for(let i=0;i<9;i++){const a=i*2.4+rnd(),y=h*(.4+i*.055),l=h*.26*(1-i*.05),e=[.3+Math.cos(a)*l,y+l*(.8+rnd()*.4),Math.sin(a)*l];br.push(e);g.tube([[.28,y,.15],[e[0]*.6,y+l*.35,e[2]*.6],e],.09,.02,bk,5,2)}P.solid(g);const mid=V(.3,h*.6,0);br.forEach(e=>P.cluster(...e,h*.1,h*.07,10,h*.14,6,mid,.95));return P.build()}
  if(kind==='palm'){const h=9;g.loft([[0,-.3,0,.3],[.1,.5,0,.2],[.5,h*.5,.1,.16],[.6,h,.1,.13]],9,(x,y,z)=>C('#7d6d58').multiplyScalar(.8+.3*(Math.sin(y*16)>.3)),7);P.solid(g);for(let i=0;i<20;i++){const a=i*2.4,l=3+rnd()*.8,up=lerp(.95,-.5,i/19),d=V(Math.cos(a),0,Math.sin(a)),o=V(.6,h,.1),c1=o.clone().addScaledVector(d,l*.3).add(V(0,up*l*.35,0)),e=o.clone().addScaledVector(d,l*.85).add(V(0,up*l*.35-l*.42,0)),n=V(d.x*.4,.9,d.z*.4).normalize(),sd=V(-d.z,0,d.x).multiplyScalar(1.15);P.card(o.clone().add(c1).multiplyScalar(.5),sd,c1.clone().sub(o).multiplyScalar(1.1),n,5,.9);P.card(c1.clone().add(e).multiplyScalar(.5),sd,e.clone().sub(c1).multiplyScalar(1.1),n,5,.8)}return P.build()}
  if(kind==='cactus'){const rib=(pts,r)=>{const o=g.p.length/3;g.loft(pts.map((p,i)=>[...p,r*(i===pts.length-1?.45:1)]),22,(x,y,z)=>C('#5d7a4a').multiplyScalar(.85+vnoise(x*9,y*3)*.3),4)};const h=4+rnd()*1.6;rib([[0,-.2,0],[0,h*.3,0],[.02,h*.7,0],[0,h,0]],.24);const n=1+(rnd()*3|0);for(let i=0;i<n;i++){const a=i*2.3+rnd(),y=h*(.35+rnd()*.2),c=Math.cos(a),q=Math.sin(a);rib([[c*.15,y,q*.15],[c*.62,y+.12,q*.62],[c*.75,y+.6,q*.75],[c*.74,y+1.3+rnd(),q*.74]],.15)}const G=P.solid(g,3);return G.build()}
  if(kind==='rock'||kind==='ice'){const ice=kind==='ice',ic=new THREE.IcosahedronGeometry(1,4),a=ic.attributes.position,sd=ice?31:7;for(let i=0;i<a.count;i++){const v=V().fromBufferAttribute(a,i),n=fbm(v.x*1.5+sd,v.y*1.5+v.z*1.7+5,4),q=ice?.62+Math.round(n*7)/7*.8:.66+n*.72;v.multiplyScalar(q);v.y=Math.max(v.y,-.4);a.setXYZ(i,v.x*(ice?1.1:.9),v.y*(ice?.95:.66)+.16,v.z*.75)}
    const k=ice?C('#bcd9e6'):C('#918c82');g.add(ic,null,(x,y,z)=>snow&&!ice&&y>.42+vnoise(x*6,z*6)*.14?W1:ice?k.clone().lerp(W1,clamp(y*1.1,0,.9)):k.clone().multiplyScalar(.82+vnoise(x*5+9,y*5+z*5)*.35));return P.solid(g,2,ice?25:42).build()}
  if(kind==='mound'){g.loft([[0,-.2,0,.8],[.05,.6,0,.52],[0,1.3,.05,.32],[.1,1.9,0,.06]],14,(x,y,z)=>C('#a5673d').multiplyScalar(.75+vnoise(x*6+5,y*5+z*6)*.5),6);return P.solid(g,2).build()}
  if(kind==='log'){g.loft([[-1.9,.22,0,.24],[0,.2,.1,.23],[1.8,.18,-.05,.17]],14,(x,y,z)=>snow&&y>.32?W1:C('#6b5644').multiplyScalar(.8+vnoise(x*3+9,z*20)*.4),6);g.tube([[.6,.3,0],[.9,.8,.35]],.06,.02,bark,6);return P.solid(g,2).build()}
  return P.build()}
const TRUNK={pine:.24,spruce:.14,hardwood:.3,aspen:.16,cottonwood:.28,acacia:.24,rock:.6,gum:.28,palm:.2,cactus:.26,ice:.8,bamboo:.45,mound:.6,thorn:0,sage:0,fern:0,log:0};
const LEAF={autumn:['#c8511f','#d98324','#b7391f','#dba532','#8f5a2a'],spring:['#8fb04a','#9dbb55','#7fa544'],summer:['#4d7a34','#5a8639','#456f33'],winter:['#ffffff'],dry:['#8a8a4a','#9b8d4c','#7c8045'],wet:['#5c8a38','#6a963e','#527c35']};

/* ---------- weapons in hand ---------- */
function weaponModel(look){const g=new Geo(),fine=g.loft.bind(g);g.loft=(r,seg,col,st=0)=>fine(r,seg*2,col,st?st*2:0);const o=new THREE.Group(),wood=(x,y,z)=>C('#6e4527').multiplyScalar(.85+vnoise(z*30,y*90)*.4),steel=C('#2b2d30'),brass=C('#b08a3e');
  const stock=()=>g.loft([[0,-.1,.34,.022,.06],[0,-.085,.12,.02,.038],[0,-.045,-.02,.022,.028],[0,-.02,-.2,.024,.028],[0,-.012,-.52,.016,.018]],8,wood,3);
  if(look==='rifle'){stock();g.loft([[0,.018,.0,.016],[0,.018,-.3,.013],[0,.02,-.95,.009]],8,steel);g.loft([[0,.07,.07,.026],[0,.07,.0,.018],[0,.07,-.2,.018],[0,.07,-.27,.028],[0,.07,-.33,.028]],10,DARK);
    for(const z of[-.02,-.16])g.loft([[0,.04,z,.008],[0,.065,z,.008]],5,steel);g.loft([[.01,.015,.0,.006],[.055,-.01,.02,.006],[.06,-.018,.022,.012]],6,steel)}
  if(look==='shotgun'){stock();g.loft([[0,.02,.02,.02,.026],[0,.02,-.2,.02,.026]],8,steel);g.loft([[0,.03,-.2,.014],[0,.03,-.95,.013]],9,steel);g.loft([[0,.0,-.2,.012],[0,.0,-.75,.012]],8,steel);g.loft([[0,.0,-.38,.022],[0,.0,-.58,.022]],8,wood);g.blob(0,.047,-.93,.005,.005,.005,brass,0,0)}
  if(look==='flint'){g.loft([[0,-.13,.36,.02,.052],[0,-.09,.12,.018,.03],[0,-.03,-.05,.02,.026],[0,-.008,-.4,.018,.02],[0,-.002,-1.0,.013,.014]],8,wood,3);g.loft([[0,.022,.0,.015],[0,.022,-1.08,.013]],8,steel);g.loft([[.02,.0,.06,.006,.02],[.022,.0,-.06,.006,.02]],6,brass);g.loft([[.026,.02,.03,.005],[.028,.065,.02,.006],[.028,.075,-.005,.008]],5,steel);g.loft([[.026,.012,-.03,.004,.012],[.026,.045,-.035,.004,.012]],5,steel)}
  if(look==='pistol'||look==='revolver'){const r=look==='revolver';g.loft([[0,-.02,.03,.013,.018],[0,-.075,.055,.015,.024],[0,-.125,.075,.016,.024]],8,r?wood:C('#26272a'),3);
    if(r){g.loft([[0,.012,.03,.013,.024],[0,.012,-.08,.013,.026]],8,steel);g.loft([[0,.008,-.005,.023],[0,.008,-.065,.023]],6,C('#3a3d41'));g.loft([[0,.022,-.08,.0125],[0,.022,-.27,.0115]],9,steel);g.plate([V(0,.034,-.255),V(0,.05,-.25),V(0,.034,-.225)],DARK);g.loft([[0,.02,.03,.005],[0,.045,.045,.006]],5,steel)}
    else{g.loft([[0,.018,.05,.013,.017],[0,.018,-.14,.013,.017]],4,steel);g.loft([[0,-.006,.03,.012,.012],[0,-.006,-.12,.011,.01]],6,C('#26272a'));g.plate([V(0,.03,-.13),V(0,.041,-.125),V(0,.03,-.11)],C('#eee'))}}
  if(look==='bow'){const riser=C('#3d4a36'),limb=C('#22241f');g.loft([[0,-.22,0,.014,.02],[0,-.08,.02,.014,.02],[0,.0,.035,.017,.022],[0,.1,.015,.014,.02],[0,.24,0,.014,.02]],7,riser,3);
    for(const m of[-1,1]){g.loft([[0,.23*m,0,.02,.006],[0,.4*m,.05,.018,.005],[0,.5*m,.13,.014,.004]],5,limb,3);g.add(new THREE.TorusGeometry(.03,.007,6,12),new THREE.Matrix4().makeRotationY(Math.PI/2).setPosition(0,.5*m,.14),DARK)}
    g.loft([[0,.5,.17,.0018],[0,-.5,.17,.0018]],4,C('#d8d2c0'))}
  if(look==='xbow'){stock();g.loft([[0,.012,.05,.012,.014],[0,.012,-.5,.012,.014]],6,DARK);for(const m of[-1,1]){g.loft([[0,.0,-.5,.008,.02],[.16*m,.0,-.46,.007,.018],[.28*m,.0,-.34,.005,.012]],5,DARK,3);g.loft([[.28*m,.012,-.34,.0018],[0,.03,-.12,.0018]],4,C('#d8d2c0'))}g.loft([[0,.075,.06,.022],[0,.075,-.12,.022]],10,DARK);g.loft([[0,.03,-.03,.008],[0,.06,-.03,.008]],5,steel)}
  o.add(new THREE.Mesh(smoothNormals(g.build(),44),new THREE.MeshPhongMaterial({vertexColors:true,side:THREE.DoubleSide,specular:'#6a6a68',shininess:46})));
  // gloved hands and sleeves
  const hd=new Geo(),glove=C('#4a3a2a'),cloth=(x,y,z)=>vnoise(x*22+3,y*22+z*26)>.55?C('#4b4a30'):vnoise(x*30+9,y*30+z*18+4)>.5?C('#6b6442'):C('#32341f'),hand=(x,y,z,to,m)=>{hd.blob(x,y,z,.034,.03,.048,glove,.0,2);for(let i=0;i<4;i++)hd.loft([[x+m*.018,y-.012,z-.036+i*.022,.0115],[x-m*.022,y+.012,z-.04+i*.022,.0115],[x-m*.03,y+.036,z-.038+i*.022,.0095]],7,glove,3);hd.loft([[x,y,z+.02,.028,.026],[lerp(x,to[0],.18),lerp(y,to[1],.18),lerp(z,to[2],.18),.03]],10,glove,3);hd.loft([[lerp(x,to[0],.14),lerp(y,to[1],.14),lerp(z,to[2],.14),.038],[lerp(x,to[0],.5),lerp(y,to[1],.5),lerp(z,to[2],.5),.048],[...to,.058]],14,cloth,5)};
  if(look==='bow')hand(0,.0,.045,[-.1,-.32,.62],1);else if(look==='pistol'||look==='revolver'){hand(.004,-.075,.05,[.16,-.3,.5],1);hand(-.022,-.09,.035,[-.3,-.32,.42],-1)}
  else{hand(.0,-.055,look==='xbow'?-.3:-.4,[-.28,-.42,.2],-1);hand(.006,-.085,.1,[.16,-.36,.42],1)}
  o.add(new THREE.Mesh(smoothNormals(hd.build(),80),new THREE.MeshLambertMaterial({vertexColors:true})));
  if(look==='bow'||look==='xbow'){o.arrow=new THREE.Mesh(arrowGeo(),new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));o.arrow.position.set(0,look==='bow'?.02:.032,look==='bow'?-.15:-.35);if(look==='xbow')o.arrow.scale.setScalar(.66);o.add(o.arrow)}
  return o}
let _ag;function arrowGeo(){if(_ag)return _ag;const g=new Geo();g.loft([[0,0,.34,.0035],[0,0,-.36,.0035]],5,C('#2a2c28'));g.loft([[0,0,-.36,.009],[0,0,-.42,.001]],4,C('#b8bcc0'));for(let i=0;i<3;i++){const a=i*2.094;g.plate([V(0,0,.24),V(Math.cos(a)*.02,Math.sin(a)*.02,.32),V(0,0,.33)],C('#ff6a13'))}return _ag=g.build()}

/* ---------- track and blood pictures: white shapes, forward is up ---------- */
function trackTexture(kind){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';
  const E=(a,b,rx,ry,r=0)=>{x.beginPath();x.ellipse(a,b,rx,ry,r,0,7);x.fill()},toe=(m,w,h,r)=>{x.save();x.translate(32+m*w,32);x.rotate(m*r);x.beginPath();x.moveTo(-m*1,-h);x.bezierCurveTo(m*w*1.5,-h*.5,m*w*1.5,h,0,h);x.bezierCurveTo(-m*w*.75,h,-m*w*.8,0,-m*1,-h);x.fill();x.restore()};
  if(kind==='cloven')for(const m of[-1,1])toe(m,9,25,-.06);
  if(kind==='caribou')for(const m of[-1,1]){x.beginPath();x.ellipse(32+m*12,30,9,21,-m*.12,0,7);x.fill();E(32+m*14,57,4,4)}
  if(kind==='round2')for(const m of[-1,1]){x.beginPath();x.ellipse(32+m*12,32,10.5,25,m*.06,0,7);x.fill()}
  if(kind==='equid'){E(32,32,22,26);x.globalCompositeOperation='destination-out';E(32,42,9,18);x.globalCompositeOperation='source-over';x.beginPath();x.moveTo(32,34);x.lineTo(38,56);x.lineTo(26,56);x.fill()}
  if(kind==='pad'){const g=x.createRadialGradient(32,32,8,32,32,30);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.75,'rgba(255,255,255,.5)');g.addColorStop(.92,'rgba(255,255,255,.85)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;E(32,32,28,30);x.fillStyle='#fff';for(let i=0;i<4;i++)E(17+i*10,7+Math.abs(i-1.5)*2.4,3.6,2.4)}
  if(kind==='canine'){E(32,44,11,9);E(17,31,5.5,8,-.35);E(47,31,5.5,8,.35);E(25,17,5.5,8.5,-.08);E(39,17,5.5,8.5,.08);E(25,5,1.5,3);E(39,5,1.5,3)}
  if(kind==='cat'){E(32,44,14,11);for(const[a,b,r]of[[13,30,-.4],[25,18,-.1],[40,17,.1],[51,29,.4]])E(a,b,6.5,8.5,r)}
  if(kind==='bear'){E(32,42,21,14);E(32,54,13,8);for(let i=0;i<5;i++){const a=(i-2)*.38;E(32+Math.sin(a)*27,38-Math.cos(a)*22,4.6,5.6,a);E(32+Math.sin(a)*34,37-Math.cos(a)*32,1.4,4,a)}}
  if(kind==='hand'){E(32,45,11,9);for(let i=0;i<5;i++){const a=(i-2)*.45;x.save();x.translate(32,44);x.rotate(a);E(0,-23,3.2,13);x.restore()}}
  if(kind==='bird'){x.lineCap='round';x.strokeStyle='#fff';x.lineWidth=6;for(const a of[-.75,0,.75]){x.beginPath();x.moveTo(32,42);x.lineTo(32+Math.sin(a)*32,42-Math.cos(a)*34);x.stroke()}x.beginPath();x.moveTo(32,42);x.lineTo(35,54);x.stroke()}
  if(kind==='hare'){E(18,16,6.5,14,.1);E(46,16,6.5,14,-.1);E(28,46,5,6);E(35,57,5,6)}
  if(kind==='blood'){srand(5);E(30,33,11,9);for(let i=0;i<13;i++){const a=rnd()*6.28,d=10+rnd()*18,r=1.5+rnd()*4.5;E(32+Math.cos(a)*d,32+Math.sin(a)*d,r,r*(.7+rnd()*.5),a)}}
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
