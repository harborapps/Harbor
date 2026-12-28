// Surface detail: smooth shading, fur and coat patterns, leaf and grass pictures, ground texture, water.
// Average the normals of touching faces unless they meet at a sharp edge.
function smoothNormals(g,crease=62){const p=g.attributes.position,n=p.count,map=new Map(),F=new Float32Array(n),cos=Math.cos(crease*DEG),a=V(),b=V(),c=V(),fn=[];
  for(let i=0;i<n;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);b.sub(a);c.sub(a);const f=b.clone().cross(c);const l=f.length();fn.push(f);f.u=l>1e-12?f.clone().multiplyScalar(1/l):V(0,1,0);
    for(let k=0;k<3;k++){const q=i+k,key=Math.round(p.getX(q)*4e3)+'_'+Math.round(p.getY(q)*4e3)+'_'+Math.round(p.getZ(q)*4e3);(map.get(key)||map.set(key,[]).get(key)).push(i/3)}}
  const N=new Float32Array(n*3);for(let i=0;i<n;i++){const f=fn[i/3|0],key=Math.round(p.getX(i)*4e3)+'_'+Math.round(p.getY(i)*4e3)+'_'+Math.round(p.getZ(i)*4e3);a.set(0,0,0);for(const j of map.get(key))if(fn[j].u.dot(f.u)>cos)a.add(fn[j]);a.normalize();if(!a.lengthSq())a.copy(f.u);N.set([a.x,a.y,a.z],i*3)}
  g.setAttribute('normal',new THREE.BufferAttribute(N,3));return g}

const NOISE=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 h33(vec3 p){return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))))*43758.5453);}
vec2 wor(vec3 x){vec3 i=floor(x),f=fract(x);float a=9.,b=9.;for(int u=-1;u<2;u++)for(int v=-1;v<2;v++)for(int w=-1;w<2;w++){vec3 g=vec3(u,v,w),r=g+h33(i+g)*.8+.1-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(vec2(a,b));}
`;
// Coat patterns, drawn per pixel. q is the position on that body part in metres.
const COAT={
  zebra:s=>`float nz=n3(q*4.)*3.2,z1=smoothstep(-.12,.12,sin(q.x*${(36/s.H).toFixed(1)}+nz)),z2=smoothstep(-.12,.12,sin(q.y*40.+q.x*9.+nz)),zm=max(smoothstep(.45,.6,vL),smoothstep(-.42,-.52,q.x+(q.y-.9)*-.25));c=mix(c,vec3(.018,.015,.014),mix(z1,z2,zm)*(1.-smoothstep(.0,.5,dark))*(1.-step(q.y,.1)*step(.9,vL)));`,
  tiger:()=>`float tz=n3(q*vec3(4.,7.,7.))*6.5,t3=n3(q*vec3(9.,3.,9.)+3.)*.9,t1=smoothstep(.98,1.16,sin(q.x*27.+tz)+t3),t2=smoothstep(1.02,1.2,sin(q.y*31.+tz)+t3);c=mix(c,vec3(.02,.014,.01),mix(t1,t2,smoothstep(.5,.62,vL))*(1.-dark));`,
  jaguar:()=>`vec2 w=wor(q*vec3(9.,10.,10.)+n3(q*24.)*.35);float r=smoothstep(.24,.31,w.x)*(1.-smoothstep(.41,.49,w.x))*step(.25,n3(q*30.)+.1),dt=1.-smoothstep(.05,.1,w.x);c=mix(c,c*vec3(.72,.55,.4),1.-smoothstep(.28,.34,w.x));c=mix(c,vec3(.02,.015,.012),max(r,dt)*(1.-dark));`,
  bobcat:()=>`vec2 w=wor(q*vec3(22.,26.,26.));c=mix(c,vec3(.09,.06,.04),(1.-smoothstep(.18,.32,w.x))*.6*(1.-dark));`,
  cheetah:()=>`vec2 w=wor(q*19.);c=mix(c,vec3(.022,.016,.012),(1.-smoothstep(.27,.36,w.x))*(1.-dark));`,
  leopard:()=>`vec2 w=wor(q*vec3(13.,14.,14.)+n3(q*30.)*.35);float r=smoothstep(.2,.29,w.x)*(1.-smoothstep(.4,.49,w.x))*step(.28,n3(q*38.)+.12);c=mix(c,c*vec3(.72,.58,.42),1.-smoothstep(.24,.3,w.x));c=mix(c,vec3(.022,.016,.012),r*(1.-dark));`,
  hyena:()=>`vec2 w=wor(q*vec3(10.,12.,12.));c=mix(c,vec3(.05,.036,.026),(1.-smoothstep(.24,.36,w.x))*.85*(1.-dark));`,
  giraffe:()=>`vec2 w=wor(q*vec3(4.1,4.6,4.6)+n3(q*9.)*.22);c=mix(c*(.8+.35*n3(q*3.)),vec3(.72,.55,.33),1.-smoothstep(.07,.13,w.y-w.x));`,
  chital:()=>`vec2 w=wor(q*vec3(13.,15.,15.));c=mix(c,vec3(.86,.78,.66),(1.-smoothstep(.17,.25,w.x))*(1.-pale));`,
  guinea:()=>`vec2 w=wor(q*62.);c=mix(c,vec3(.8,.82,.86),1.-smoothstep(.2,.3,w.x));`,
  kudu:()=>`float w=sin(q.x*25.+n3(q*4.)*1.2);c=mix(c,vec3(.68,.6,.5),smoothstep(.9,.97,w)*.8);`,
  gnu:()=>`float w=sin(q.x*38.+n3(q*5.)*3.);c=mix(c,vec3(.03,.028,.03),smoothstep(.45,.8,w)*smoothstep(-.1,.25,q.x)*.8);`,
  raccoon:()=>``};
const coatMats={};
function coatMat(id,part='',shell=0){const s=SPECIES[id],names={zebra:'zebra',tiger:'tiger',cheetah:'cheetah',leopard:'leopard',jaguar:'jaguar',bobcat:'bobcat',lynx:'bobcat',hyena:'hyena',giraffe:'giraffe',chital:'chital',guinea:'guinea',kudu:'kudu',eland:'kudu',wildebeest:'gnu'};let k=names[id]||'';
  if(part==='head'&&['kudu','chital','gnu','giraffe','guinea'].includes(k))k='';if(part==='wing')k='';
  const bare=s.pach||s.croc||s.hippo||s.horn==='elephant',key=[k?id:s.bird?'b':bare?'p':'f',part==='head'?1:part==='wing'?2:0,shell,s.H>.7?1:0,bare?id:''].join();if(coatMats[key])return coatMats[key];const m=new THREE.MeshLambertMaterial({vertexColors:true,side:part==='wing'?THREE.DoubleSide:THREE.FrontSide}),f=clamp(1.0/s.H,.5,s.H>.7?1.3:4);
  m.onBeforeCompile=q=>{q.vertexShader='attribute float aF,aL,aG;varying float vF,vL,vG;varying vec3 vQ;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
vQ=position;vF=aF;vL=aL;vG=aG;transformed+=objectNormal*aF*${(shell/7).toFixed(3)};transformed.y-=aF*${(shell*shell/70).toFixed(3)};`);
    q.fragmentShader='varying float vF,vL,vG;varying vec3 vQ;\n'+NOISE+q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec3 bmp=vec3(0.);{vec3 q=vQ,c=diffuseColor.rgb;float lum=dot(c,vec3(.3,.6,.1)),dark=1.-smoothstep(.012,.04,lum),pale=smoothstep(.55,.75,lum);${k?COAT[k](s):''}
${shell?`if(vF<.0008)discard;vec3 cq=q*${(210*f**.5).toFixed(1)};vec3 ci=floor(cq);float hr=h3(ci);vec3 fr=fract(cq)-.5-(h33(ci)-.5)*.3;if(hr<${(shell/7*.82).toFixed(3)}||dot(fr,fr)>${(.26*(1-shell/9)).toFixed(3)})discard;c*=${(.8+shell*.035).toFixed(3)}+hr*.12;`:''}
vec3 st=mix(vec3(16.,88.,88.),vec3(88.,16.,88.),vL)*${f.toFixed(2)};
${bare?`float fdt=1.-smoothstep(7.,26.,length(vViewPosition));float n1=n3(q*4.),n2=n3(q*vec3(22.,30.,22.)),n4=n3(q*vec3(70.,95.,70.));vec2 cr=wor(q*vec3(16.,21.,16.));float cw=smoothstep(.0,.16,cr.y-cr.x);c*=.72+n1*.34+(n2*.2+n4*.06-.13)*fdt;c*=mix(1.,mix(.72,1.,cw),fdt);bmp=vec3(n2-.5,(cw-.8)*.5,n1-.5)*.6;`
:s.bird?`vec2 fe=wor(q*vec3(46.,60.,60.)*${Math.min(f,2.6).toFixed(2)});c*=.74+.4*smoothstep(.0,.55,fe.x)+.12*n3(q*200.);bmp=vec3(fe.x-.4,.2-fe.x*.5,0.)*.5;`
:`c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.8);float a1=n3(q*st),a2=n3(q*st*2.6+7.),cl=n3(q*vec3(9.,13.,13.)*${f.toFixed(2)});c*=.6+a1*.36+a2*.26+cl*.2;bmp=vec3(a1-.5,cl-.5,a2-.5)*vec3(.35,.5,.35);`}
diffuseColor.rgb=mix(c,diffuseColor.rgb,step(.9,vG));}`)
    .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(normal+bmp*(1.-smoothstep(12.,45.,length(vViewPosition)))*(1.-vG));')
    .replace('#include <opaque_fragment>',`vec3 vv=normalize(vViewPosition);float rim=pow(1.-abs(dot(vv,normal)),3.);outgoingLight+=diffuseColor.rgb*rim*${bare?'.15':'.5'}*(ambientLightColor+.4);
#if NUM_DIR_LIGHTS>0
{vec3 hv=normalize(directionalLights[0].direction+vv);outgoingLight+=directionalLights[0].color*(pow(max(dot(normal,hv),0.),70.)*vG*.35+pow(max(dot(normal,hv),0.),14.)*${bare?'.035':s.bird?'.03':'.012'}*(1.-vG));}
#endif
#include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>key+f.toFixed(2);return coatMats[key]=m}

/* ---------- picture atlas: 4 x 2 cells of leaves, needles, grass ---------- */
const CELL_W=256;let atlases={};
function atlas(snow){if(atlases[snow])return atlases[snow];const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');srand(11);
  const at=(i,fn)=>{x.save();x.translate(i%4*256,(i>>2)*256);x.beginPath();x.rect(3,3,250,250);x.clip();fn();x.restore()},g=(v,r=v,b=v)=>`rgb(${r*255|0},${v*255|0},${b*255|0})`;
  const leaf=(X,Y,a,l,w,v)=>{x.save();x.translate(X,Y);x.rotate(a);x.fillStyle=g(v,v*1.02,v*.94);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l*.45,-w,l,0);x.quadraticCurveTo(l*.45,w,0,0);x.fill();x.strokeStyle=g(v*.75);x.lineWidth=1;x.beginPath();x.moveTo(0,0);x.lineTo(l*.9,0);x.stroke();x.restore()};
  at(0,()=>{x.fillStyle='#fff';x.fillRect(0,0,256,256)});
  at(1,()=>{for(let i=0;i<150;i++){const a=rnd()*6.28,r=Math.pow(rnd(),.6)*98,v=.48+i/150*.5;leaf(128+Math.cos(a)*r,128+Math.sin(a)*r,a+(rnd()-.5)*2.4,20+rnd()*16,7+rnd()*5,v)}if(snow)for(let i=0;i<30;i++){x.fillStyle='#fff';x.beginPath();x.ellipse(40+rnd()*176,40+rnd()*170,9+rnd()*12,4+rnd()*4,0,0,7);x.fill()}});
  at(2,()=>{ // conifer branch, stem at the bottom centre, tip up
    x.strokeStyle='#5a4634';x.lineWidth=5;x.beginPath();x.moveTo(128,254);x.lineTo(128,20);x.stroke();const twig=(X,Y,a,l)=>{for(let t=0;t<l;t+=3.2){const px=X+Math.cos(a)*t,py=Y+Math.sin(a)*t;for(const m of[-1,1]){const v=.42+rnd()*.55;x.strokeStyle=snow?`rgb(${v*92|0},${v*128|0},${v*104|0})`:g(v,v*.93,v*.9);x.lineWidth=1.7;const b=a+m*(.75+rnd()*.3),q=(11+rnd()*7)*(1-t/l*.45);x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(b)*q,py+Math.sin(b)*q);x.stroke()}}};
    for(let i=0;i<10;i++){const y=240-i*21,l=(112-i*8);for(const m of[-1,1])twig(128,y,-Math.PI/2+m*(1.02-i*.02),l)}twig(128,60,-Math.PI/2,48);
    if(snow){x.globalCompositeOperation='source-atop';for(let i=0;i<64;i++){x.fillStyle=`rgba(244,249,255,${.7+rnd()*.3})`;const Y=rnd()*250,X=128+(rnd()-.5)*220*(Y/256+.1);x.beginPath();x.ellipse(X,Y,5+rnd()*12,2+rnd()*3.4,(X<128?-.5:.5),0,7);x.fill()}}});
  at(3,()=>{for(let b=0;b<30;b++){const X=128+(rnd()-.5)*96,lean=(X-128)*1.1+(rnd()-.5)*70,h=110+rnd()*132,w=3+rnd()*3.4,v=.55+rnd()*.45,q=x.createLinearGradient(0,256,0,256-h);q.addColorStop(0,g(v*.5));q.addColorStop(.55,g(v*.9));q.addColorStop(1,g(v,v*1.04,v*.85));x.fillStyle=q;x.beginPath();x.moveTo(X-w,256);x.quadraticCurveTo(X-w+lean*.2,256-h*.6,X+lean,256-h);x.quadraticCurveTo(X+w+lean*.35,256-h*.55,X+w,256);x.fill()}});
  at(4,()=>{for(let i=0;i<46;i++){const X=22+rnd()*212,Y=70+rnd()*120,a=rnd()*6.28,v=.5+rnd()*.5;for(let t=-5;t<6;t++)for(const m of[-1,1]){x.fillStyle=g(v*(.9+rnd()*.2));x.beginPath();x.ellipse(X+Math.cos(a)*t*4,Y+Math.sin(a)*t*4+m*3,3.4,1.9,a+m,0,7);x.fill()}}});
  at(5,()=>{x.strokeStyle=g(.6);x.lineWidth=3;x.beginPath();x.moveTo(128,254);x.lineTo(128,14);x.stroke();for(let i=0;i<24;i++){const y=236-i*9.4,l=Math.sin((i+2.5)/27*3.14)*100;for(const m of[-1,1])leaf(128,y,m>0?-.42:Math.PI+.42,l,6.5,.55+rnd()*.4)}});
  at(6,()=>{for(let i=0;i<34;i++){const a=rnd()*6.28,r=rnd()*70;leaf(128+Math.cos(a)*r,120+Math.sin(a)*r,.6+rnd()*2,56+rnd()*40,5+rnd()*3,.5+rnd()*.5)}});
  at(7,()=>{for(let b=0;b<20;b++){const X=128+(rnd()-.5)*70,lean=(X-128)*1.4+(rnd()-.5)*50,h=140+rnd()*100,v=.6+rnd()*.4;x.strokeStyle=g(v*.85);x.lineWidth=2.4;x.beginPath();x.moveTo(X,256);x.quadraticCurveTo(X+lean*.2,256-h*.6,X+lean,256-h);x.stroke();for(let t=0;t<9;t++){x.fillStyle=g(v,v*1.03,v*.85);x.beginPath();x.ellipse(X+lean-lean*.05*t+(t%2?3:-3),256-h+t*5,2.6,4.6,lean*.006,0,7);x.fill()}}});
  // spread colour into the clear pixels so edges don't go black when small
  const im=x.getImageData(0,0,1024,512),d=im.data;for(let cy=0;cy<2;cy++)for(let cx=0;cx<4;cx++){let r=0,gg=0,b=0,n=0;for(let y=cy*256;y<cy*256+256;y+=3)for(let X=cx*256;X<cx*256+256;X+=3){const i=(y*1024+X)*4;if(d[i+3]>200){r+=d[i];gg+=d[i+1];b+=d[i+2];n++}}r/=n||1;gg/=n||1;b/=n||1;for(let y=cy*256;y<cy*256+256;y++)for(let X=cx*256;X<cx*256+256;X++){const i=(y*1024+X)*4,a=d[i+3];if(a<8){d[i]=r;d[i+1]=gg;d[i+2]=b;d[i+3]=0}}}
  const t=new THREE.DataTexture(new Uint8Array(d.buffer),1024,512,THREE.RGBAFormat);t.flipY=false;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return atlases[snow]=t}
const cellUV=(i,u,v)=>[(i%4+.02+u*.96)/4,((i>>2)+.02+(1-v)*.96)/2];

// Plant builder: solid parts plus picture cards with rounded lighting. aK: 0 bark, 1 leaf, 2 stone
class Plant{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.k=[]}
  solid(geo,k=0,crease=70){const g=smoothNormals(geo.build(),crease),p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array,w=cellUV(0,.5,.5);for(let i=0;i<p.length;i++){this.p.push(p[i]);this.n.push(n[i]);this.c.push(c[i])}for(let i=0;i<p.length/3;i++){this.u.push(...w);this.k.push(k)}return this}
  // card centred at c, spanned by right r and up u (full size vectors), lit as if facing n
  card(c,r,u,n,cell,col,uv0=0){const q=[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,-.5,0,0],[.5,.5,1,1],[-.5,.5,0,1]];for(const[a,b,s,t]of q){this.p.push(c.x+r.x*a+u.x*b,c.y+r.y*a+u.y*b,c.z+r.z*a+u.z*b);this.n.push(n.x,n.y,n.z);this.u.push(...cellUV(cell,s,t));this.c.push(col.r??col,col.g??col,col.b??col);this.k.push(1)}}
  cluster(cx,cy,cz,rx,ry,num,size,cell,mid,shade=1){for(let i=0;i<num;i++){const t=Math.acos(1-2*(i+.5)/num),f=i*2.4+rnd()*.6,d=V(Math.sin(t)*Math.cos(f),Math.cos(t),Math.sin(t)*Math.sin(f)),k=.55+rnd()*.45,c=V(cx+d.x*rx*k,cy+d.y*ry*k,cz+d.z*rx*k);const face=V(rnd()-.5,(rnd()-.5)*.9,rnd()-.5).add(d).normalize(),r=V(-face.z,0,face.x).normalize(),u=face.clone().cross(r);const roll=rnd()*6.28,R1=r.clone().multiplyScalar(Math.cos(roll)).addScaledVector(u,Math.sin(roll)),U1=u.clone().multiplyScalar(Math.cos(roll)).addScaledVector(r,-Math.sin(roll)),s=size*(.8+rnd()*.45);const n=c.clone().sub(mid).normalize();n.y+=.35;n.normalize();
      const v=shade*(.62+.42*clamp((d.y+1)/2,0,1))*(.88+rnd()*.24);this.card(c,R1.multiplyScalar(s),U1.multiplyScalar(s),n,cell,v)}return this}
  build(){const g=new THREE.BufferGeometry(),f=(n,a,s)=>g.setAttribute(n,new THREE.Float32BufferAttribute(a,s));f('position',this.p,3);f('normal',this.n,3);f('uv',this.u,2);f('color',this.c,3);f('aK',this.k,1);g.computeBoundingSphere();return g}}
function plantMat(snow,windU,amp){const m=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide,map:atlas(snow),alphaTest:.42});
  m.onBeforeCompile=s=>{s.uniforms.uT=windU;s.vertexShader='attribute float aK;varying float vK;varying vec3 vQ;uniform float uT;\n'+s.vertexShader.replace('#include <color_vertex>',`vColor=color;
#ifdef USE_INSTANCING_COLOR
if(aK>.5&&aK<1.5)vColor*=instanceColor;
#endif`).replace('#include <begin_vertex>',`#include <begin_vertex>
vK=aK;vQ=position;
#ifdef USE_INSTANCING
if(aK>.5&&aK<1.5){float ph=instanceMatrix[3].x*.3+instanceMatrix[3].z*.2+position.x*1.3+position.z;transformed.x+=sin(uT*1.6+ph)*${amp}*min(1.,position.y*.2);transformed.y+=sin(uT*2.3+ph*1.7)*${amp}*.5*min(1.,position.y*.2);}
#endif`);
    s.fragmentShader='varying float vK;varying vec3 vQ;\n'+NOISE+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
if(vK>2.5){float a=atan(vQ.z,vQ.x);diffuseColor.rgb*=.72+.38*n3(vQ*vec3(9.,3.,9.))+.12*step(.86,n3(vQ*46.));}else if(vK<.5){float b=n3(vQ*vec3(16.,2.2,16.))*.6+n3(vQ*vec3(42.,7.,42.))*.4;diffuseColor.rgb*=.5+b*.95;}else if(vK>1.5&&vK<2.5){float b=n3(vQ*5.)*.5+n3(vQ*17.)*.3+n3(vQ*48.)*.2;diffuseColor.rgb*=.5+b*.95;}`)
    .replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nif(vK>.5&&vK<1.5)normal=normalize(vNormal);')};return m}

/* ---------- ground texture with a matching bump map ---------- */
const groundTex={};
function groundTextures(kind){if(groundTex[kind])return groundTex[kind];const S=512,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d',{willReadFrequently:true});srand(23);
  const im0=x.createImageData(S,S);for(let j=0;j<S;j++)for(let i=0;i<S;i++){let v=0,a=.5,f=8;for(let o=0;o<5;o++){const u=i/S*f,w=j/S*f,X=Math.floor(u),Y=Math.floor(w),fx=u-X,fy=w-Y,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),H=(p,q)=>hash((p%f)+o*7,(q%f)+o*13);v+=a*lerp(lerp(H(X,Y),H(X+1,Y),sx),lerp(H(X,Y+1),H(X+1,Y+1),sx),sy);a*=.5;f*=2}const q=(kind==='snow'?.8+v*.16:.32+v*.55)*255,k=(j*S+i)*4;im0.data[k]=im0.data[k+1]=im0.data[k+2]=q;im0.data[k+3]=255}x.putImageData(im0,0,0);
  const wrap=(X,Y,m,fn)=>{for(const a of X<m?[0,S]:X>S-m?[0,-S]:[0])for(const b of Y<m?[0,S]:Y>S-m?[0,-S]:[0]){x.save();x.translate(X+a,Y+b);fn();x.restore()}};
  const stone=n=>{for(let i=0;i<n;i++){const r=1.5+rnd()*rnd()*8,v=90+rnd()*120|0,a=rnd()*3;wrap(rnd()*S,rnd()*S,20,()=>{x.rotate(a);x.fillStyle='rgba(20,15,10,.45)';x.beginPath();x.ellipse(1.5,2,r*1.1,r*.8,0,0,7);x.fill();x.fillStyle=`rgb(${v},${v*.96|0},${v*.9|0})`;x.beginPath();x.ellipse(0,0,r,r*.72,0,0,7);x.fill()})}};
  const straw=(n,l)=>{for(let i=0;i<n;i++){const a=rnd()*6.28,q=l*(.5+rnd()),v=70+rnd()*170|0,b=(rnd()-.5)*10,X=rnd()*S,Y=rnd()*S;wrap(X,Y,40,()=>{x.rotate(a);x.strokeStyle=`rgba(${v},${v*.98|0},${v*.85|0},.8)`;x.lineWidth=.8+(i%5)*.3;x.beginPath();x.moveTo(-q/2,0);x.quadraticCurveTo(0,b,q/2,0);x.stroke()})}};
  if(kind==='grass'){straw(5200,26);stone(26)}if(kind==='dirt'){straw(1100,22);stone(170)}
  if(kind==='litter'){straw(900,22);for(let i=0;i<1500;i++){const X=rnd()*S,Y=rnd()*S,a=rnd()*6.28,l=9+rnd()*12,k=[[205,120,58],[176,86,40],[214,158,72],[132,92,56],[108,76,50],[190,140,92]][rnd()*6|0],v=.6+rnd()*.5;wrap(X,Y,24,()=>{x.rotate(a);x.fillStyle='rgba(15,10,5,.35)';x.beginPath();x.ellipse(l/2+1,2,l*.52,l*.27,0,0,7);x.fill();x.fillStyle=`rgb(${k.map(q=>Math.min(255,q*v)|0)})`;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l*.4,-l*.42,l,0);x.quadraticCurveTo(l*.4,l*.42,0,0);x.fill();x.strokeStyle='rgba(50,28,12,.45)';x.lineWidth=.8;x.beginPath();x.moveTo(0,0);x.lineTo(l,0);x.stroke()})}}
  const im=x.getImageData(0,0,S,S),d=im.data,L=new Float32Array(S*S);let avg=0;for(let i=0;i<S*S;i++){L[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;avg+=L[i]}avg/=S*S;const k=.5/avg,nm=new Uint8Array(S*S*4),co=new Uint8Array(S*S*4),st=kind==='snow'?5:2.6;
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){const n=j*S+i,dx=(L[j*S+(i+1)%S]-L[j*S+(i+S-1)%S])*st,dy=(L[((j+1)%S)*S+i]-L[((j+S-1)%S)*S+i])*st,l=1/Math.hypot(dx,dy,1);nm.set([(-dx*l*.5+.5)*255,(-dy*l*.5+.5)*255,(l*.5+.5)*255,255],n*4);for(let q=0;q<3;q++)co[n*4+q]=Math.min(255,d[n*4+q]*k);co[n*4+3]=255}
  const T=a=>{const t=new THREE.DataTexture(a,S,S,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t};return groundTex[kind]={map:T(co),normalMap:T(nm)}}
function groundMat(kind){const t=groundTextures(kind),m=new THREE.MeshLambertMaterial({vertexColors:true,map:t.map,normalMap:t.normalMap,normalScale:new THREE.Vector2(kind==='snow'?.5:.85,kind==='snow'?.5:.85)});
  m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`vec3 ta=texture2D(map,vMapUv).rgb,tb=texture2D(map,vMapUv.yx*.19+.37).rgb,tc=texture2D(map,vMapUv*.031).rgb;diffuseColor.rgb*=ta*2.*mix(vec3(1.),tb*2.,.55)*mix(vec3(1.),tc*2.,.4);`)};return m}

function waterMat(w){return new THREE.ShaderMaterial({transparent:true,uniforms:{t:{value:0},hor:{value:w.horizon},zen:{value:w.skyU.zen.value},sd:{value:w.sunDir},sc:{value:w.skyU.sun.value},gl:{value:w.skyU.glow.value},deep:{value:C(w.P.warm?'#3d3f2c':'#13262b')},fd:{value:w.scene.fog.density},ice:{value:w.snowy?1:0}},
  vertexShader:'varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:NOISE+`varying vec3 p;uniform float t,gl,fd,ice;uniform vec3 hor,zen,sd,sc,deep;
void main(){vec3 v=p-cameraPosition;float d=length(v);v/=d;float e=.15,a=mix(.8,.04,ice)/(1.+d*.012);vec3 q=vec3(p.x*1.1,t*.55,p.z*1.1);float h0=n3(q)+n3(q*2.7+3.)*.5,hx=n3(q+vec3(e,0,0))+n3((q+vec3(e,0,0))*2.7+3.)*.5,hz=n3(q+vec3(0,0,e))+n3((q+vec3(0,0,e))*2.7+3.)*.5;vec3 n=normalize(vec3((h0-hx)*a,1.,(h0-hz)*a));
float f=.03+.6*pow(1.-max(dot(-v,n),0.),4.);vec3 r=reflect(v,n);vec3 sky=mix(hor*.8,zen*.8,pow(max(r.y,0.),.4));vec3 c=mix(mix(deep,vec3(.55,.68,.76)*(.7+.4*n3(vec3(p.x*.5,1.,p.z*.5))),ice),sky,f*mix(1.,.45,ice));c+=sc*gl*pow(max(dot(r,sd),0.),220.)*2.5;
c=mix(hor,c,exp(-fd*fd*d*d));gl_FragColor=vec4(c,mix(.93,1.,ice));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}
