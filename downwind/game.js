{
const $=id=>document.getElementById(id),pick=a=>a[Math.random()*a.length|0],R=(a,b)=>a+Math.random()*(b-a),gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.2832*Math.random());
const low=n=>/^(Canada|Thomson|Gambel|Dall|Cape)/.test(n)?n:n.toLowerCase();
const MIN=.45; // share of the guideline energy below which a shot can't reach the vitals
const touch=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- saved choices ---------- */
let sel={place:'adk',animal:'whitetail',season:'autumn',weather:'clear',time:'day',weapon:'w3006',mode:'level'},book={},opts={guide:false,mute:false,attack:true};
try{const s=JSON.parse(localStorage.getItem('spoor.v1')||'{}');Object.assign(sel,s.sel);book=s.book||{};Object.assign(opts,s.opts)}catch{}
const save=()=>{try{localStorage.setItem('spoor.v1',JSON.stringify({sel,book,opts}))}catch{}};
function tidy(){if(!PLACES[sel.place])sel.place='adk';const P=PLACES[sel.place];if(!P.animals.includes(sel.animal))sel.animal=P.animals[0];if(!P.seasons.includes(sel.season))sel.season=P.seasons[0];if(!weathersFor(sel.place,sel.season).includes(sel.weather))sel.weather='clear';if(sel.mode!=='free')sel.mode='level';if(!TIMES[sel.time])sel.time='dawn';if(!WEAPONS[sel.weapon])sel.weapon='w3006'}
tidy();

const free=()=>sel.mode==='free',isT=id=>free()||id===sel.animal;
if(touch){sculpt.grid=44;sculpt.fine=30}

/* ---------- renderer ---------- */
const quality={shadows:true,grass:touch?.5:1,flora:touch?.62:1,shadowR:touch?34:55,grassDist:touch?70:95,pr:Math.min(devicePixelRatio||1,touch?1.6:1.75)};
const gl=new THREE.WebGLRenderer({canvas:$('view'),antialias:!touch||devicePixelRatio<2,powerPreference:'high-performance'});gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;gl.setPixelRatio(quality.pr);
const post=new Post(gl);if(touch)post.samples=2;const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(65,1,.04,1600);cam.rotation.order='YXZ';scene.add(cam);
const hud=$('hud'),hx=hud.getContext('2d');gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.12;let W=1,H=1,dpr=1;
function resize(){W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);gl.setSize(W,H,false);hud.width=W*dpr;hud.height=H*dpr;cam.aspect=W/H;frameMenu()}
const baseFov=()=>W<H?74:62;

/* ---------- sound ---------- */
const snd={ctx:null,on(){if(this.ctx||opts.mute)return;try{const c=this.ctx=new(window.AudioContext||webkitAudioContext)();this.out=c.createGain();this.out.gain.value=.6;this.out.connect(c.destination);const b=this.nz=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.bed()}catch{this.ctx=null}},
  noise(dur,f,type,vol,when=0,q=.7,f2){const c=this.ctx;if(!c||opts.mute)return;const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+when;s.buffer=this.nz;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+dur);b.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0006,t+dur);s.connect(b).connect(g).connect(this.out);s.start(t,Math.random());s.stop(t+dur)},
  tone(f,dur,vol,type='sine',f2,when=0){const c=this.ctx;if(!c||opts.mute)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+when;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0006,t+dur);o.connect(g).connect(this.out);o.start(t);o.stop(t+dur)},
  bed(){const c=this.ctx,s=c.createBufferSource(),b=c.createBiquadFilter();this.bg=c.createGain();s.buffer=this.nz;s.loop=true;b.type='lowpass';this.bf=b;s.connect(b).connect(this.bg).connect(this.out);s.start();this.weather()},
  weather(){if(!this.ctx)return;const w=sel.weather;this.bf.frequency.value={rain:3800,wind:420,snow:240}[w]||300;this.bg.gain.value=opts.mute||mode!=='hunt'?0:{rain:.11,wind:.2,snow:.05}[w]||.045},
  shot(w){if(w.arrow){this.tone(190,.13,.35,'triangle',70);this.noise(.12,1800,'bandpass',.25)}else if(w.gr<50&&!w.pel){this.noise(.22,2600,'lowpass',.6,0,.7,400)}else{this.noise(w.smoke?1.3:.8,w.smoke?1500:2400,'lowpass',1,0,.7,90);this.tone(110,.35,.8,'sine',35);this.noise(1.6,500,'lowpass',.16,.28,.7,90)}},
  hit(){this.noise(.12,320,'lowpass',.8);this.tone(120,.1,.4,'sine',60)},step(run){this.noise(.09,this.snowy()?2600:700,sel.season==='winter'?'bandpass':'lowpass',run?.11:.05)},snowy(){return sel.season==='winter'},
  growl(big,near){const v=clamp(1.1-near/70,.15,1);this.tone(big?74:105,.95,.5*v,'sawtooth',big?46:62);this.tone(big?91:127,.8,.3*v,'square',52,.04);this.noise(.9,big?340:520,'lowpass',.75*v)},call(id,d,pan){const c=this.ctx;if(!c||opts.mute)return;const v=clamp(1.05-d/170,.05,1)*.3,o0=this.out,p=c.createStereoPanner?c.createStereoPanner():null;if(p){p.pan.value=pan;p.connect(o0);this.out=p}const T=(...a)=>this.tone(...a);
    if(id==='elk'){T(620,.5,v*.5,'triangle',1500);T(1500,1.3,v*.6,'triangle',1750,.45);T(1700,.5,v*.4,'triangle',700,1.7)}else if(id==='wolf'){T(300,.9,v*.8,'triangle',560);T(560,2.2,v*.8,'triangle',400,.7)}else if(id==='coyote'){for(let i=0;i<5;i++)T(700,.16,v*.5,'triangle',1300,i*.21);T(900,1.1,v*.5,'triangle',650,1.1)}
    else if(id==='turkey'){for(let i=0;i<11;i++)T(820-i*22,.055,v*.45,'sawtooth',420,i*.062)}else if(id==='duck'){for(let i=0;i<4;i++)T(430,.17,v*.4,'sawtooth',300,i*.24)}else if(id==='goose'){for(let i=0;i<3;i++){T(360,.1,v*.4,'sawtooth',540,i*.42);T(540,.18,v*.4,'sawtooth',430,i*.42+.09)}}
    else if(id==='lion'||id==='tiger'||id==='jaguar'){for(let i=0;i<4;i++){T(92,.75,v*.9*(1-i*.17),'sawtooth',54,i*.95);this.noise(.7,380,'lowpass',v*(1-i*.17),i*.95)}}else if(id==='elephant'){T(420,.35,v*.5,'sawtooth',760);T(740,.7,v*.5,'sawtooth',520,.3)}else if(id==='hyena'){for(let i=0;i<3;i++)T(330,.5,v*.6,'triangle',880,i*.75)}
    else if(id==='redstag'||id==='moose'||id==='bison'){for(let i=0;i<3;i++){T(125,.6,v*.7,'sawtooth',88,i*.75);this.noise(.5,420,'lowpass',v*.5,i*.75)}}else if(id==='hippo'){for(let i=0;i<5;i++)T(105,.24,v,'sawtooth',72,i*.33)}else if(id==='pheasant'){T(900,.09,v*.5,'sawtooth',620);T(760,.16,v*.5,'sawtooth',520,.14)}else if(id==='quail'){T(900,.12,v*.4,'triangle',1500);T(1500,.3,v*.4,'triangle',850,.13)}else if(id==='squirrel'){for(let i=0;i<6;i++)T(2300,.05,v*.3,'square',1600,i*.14)}
    this.out=o0},bird(){const f=R(2000,3600);for(let i=0;i<3;i++)this.tone(f,.1,.025,'sine',f*R(.8,1.25),i*.15)},good(){[392,523,659].forEach((f,i)=>this.tone(f,.35,.14,'triangle',f,i*.11))},bad(){this.tone(220,.4,.2,'sawtooth',110)},click(){this.noise(.04,3000,'highpass',.12)},click2(){this.noise(.05,1800,'bandpass',.3);this.noise(.05,2400,'bandpass',.3,.12)}};

/* ---------- state ---------- */
let mode='menu',world,animals=[],herds=[],shots=[],stuck=[],time=0,preview,weapon,gun,locked=false,noLock=false;
const P={p:V(),yaw:0,pitch:0,crouch:0,crouched:false,vel:0,bob:0,noise:0,aim:0,aiming:false,zi:0,still:0,kick:0,signs:false,stride:0};
let G=null;const keys={},stick={x:0,y:0,id:null},look={id:null,x:0,y:0};

function buildWorld(){world?.dispose();for(const a of animals)scene.remove(a.o.g);for(const s of stuck)scene.remove(s);animals=[];herds=[];shots=[];stuck=[];
  world=new World({...sel},scene,quality);const strong=sel.weather==='wind';world.wind={a:Math.random()*6.283,s:strong?R(6,9):sel.weather==='fog'?.8:R(1.5,3)};snd.weather();gl.shadowMap.needsUpdate=true}

/* ---------- animals ---------- */
const stepLen=s=>s.hop?s.L*2.1:clamp(s.L*.44,.11,.95),walkSpd=s=>s.hop?.8:clamp(.5+s.H*.45,.5,1.6);
function addAnimal(id,x,z,herd,male){const s=SPECIES[id],o=makeAnimal(id,male,sel.season),k=R(.94,1.05);o.g.scale.setScalar(k);const a={id,s,o,k,male,x,z,y:world.height(x,z),h:R(0,6.28),herd,st:'idle',t:R(1,6),ph:R(0,6),spd:0,alarm:0,graze:Math.random()<.5?1:0,gz:0,odo:0,side:1,off:[R(-1,1)*(3+s.L*2.2),R(-1,1)*(3+s.L*2.2)],target:isT(id),alt:0,seen:0,bleed:null};
  scene.add(o.g);animals.push(a);herd.m.push(a);place(a,0);return a}
function spot(min,max,fromX=P.p.x,fromZ=P.p.z){for(let i=0;i<80;i++){const a=R(0,6.283),d=R(min,max),x=fromX+Math.cos(a)*d,z=fromZ+Math.sin(a)*d;if(Math.abs(x)<EDGE-14&&Math.abs(z)<EDGE-14&&!world.wet(x,z)&&!world.near(x,z)&&(fromX!==P.p.x||Math.hypot(x-P.p.x,z-P.p.z)>min*.95))return[x,z]}if(fromX!==P.p.x)return[fromX,fromZ];return[clamp(-P.p.x,-200,200)||120,clamp(-P.p.z,-200,200)||90]}
function spawnHerd(id,n,min,max,through){const aq=SPECIES[id].aq,[x,z]=aq?world.shore(R(0,6.283),R(.86,1.12)):spot(min,max),herd={id,x,z,t:R(8,25),m:[],flee:0};herds.push(herd);const s=SPECIES[id];
  for(let i=0;i<n;i++){const q=addAnimal(id,x,z,herd,i===0||Math.random()<.4);const oa=i*2.4+R(-.3,.3),or=i?(2+s.L*1.7)*Math.sqrt(i+.4):0;q.off=[Math.cos(oa)*or,Math.sin(oa)*or];q.x+=q.off[0];q.z+=q.off[1];if(!aq&&world.wet(q.x,q.z)){q.x=x;q.z=z}place(q,0);if(i<3)history(q,through&&i<2?null:R(50,110),through&&i<2)}
  return herd}
// Lay down the trail an animal made before you arrived, oldest prints furthest back
function history(a,len,through){const s=a.s,st=stepLen(s);let x=a.x,z=a.z,h=a.h+Math.PI,side=1,d=0;const goal=through?[P.p.x+Math.cos(P.yaw)*4+R(-1.5,1.5),P.p.z+Math.sin(P.yaw)*4+R(-1.5,1.5)]:null;if(through){h=Math.atan2(goal[1]-z,goal[0]-x);len=Math.hypot(goal[0]-x,goal[1]-z)+22;a.h=h+Math.PI}
  const lim=world.life<1e8?world.life*.75:840;const step=Math.max(st,len/420);let passed=false;
  while(d<len){d+=step;if(goal&&!passed){const w=Math.atan2(goal[1]-z,goal[0]-x);h+=Math.atan2(Math.sin(w-h),Math.cos(w-h))*.12+R(-.16,.16);if(Math.hypot(goal[0]-x,goal[1]-z)<3)passed=true}else h+=R(-.13,.13);x+=Math.cos(h)*step;z+=Math.sin(h)*step;if(Math.abs(x)>EDGE||Math.abs(z)>EDGE)break;side*=-1;print(a,x,z,h+Math.PI,side,time-Math.min(lim,d/len*lim+20),d/len)}}
const _c=new THREE.Color();
function print(a,x,z,h,side,t=time,old=0){const s=a.s,o=s.hop?0:s.W*.42*side;_c.copy(world.trackCol).lerp(world.oldCol,old);const size=s.ts*(s.ts>.24?1.12:touch?1.75:1.5)*a.k;world.mark(a.id,s.trk,x-Math.sin(h)*o,z+Math.cos(h)*o,h+R(-.07,.07),size,_c,{t,id:a.id,h},a.target?1700:700)}
const BLOOD={heart:['#8c0a10',.6,.2],lung:['#c21f2a',.85,.17],body:['#54201a',2.7,.17],leg:['#7c0f15',2.1,.17],head:['#8c0a10',.8,.28],shallow:['#8a141a',4.5,.12]};
function bleed(a,big){const b=BLOOD[a.wound],k=a.s.size==='small'?.5:a.s.size==='mid'?.75:1,n=big?5:1+(Math.random()<.35?1:0);for(let i=0;i<n;i++)world.mark('blood','blood',a.x+R(-.3,.3)*(big?2:1)*k,a.z+R(-.3,.3)*(big?2:1)*k,R(0,6.28),b[2]*R(.55,1.5)*k*(big?1.25:1)*(touch?1.35:1.15),_c.set(b[0]).multiplyScalar(R(.8,1.15)),{t:time,blood:a.wound,id:a.id,h:a.h},2600)}

const turn=(a,to,r)=>{const d=Math.atan2(Math.sin(to-a.h),Math.cos(to-a.h));a.h+=clamp(d,-r,r);return Math.abs(d)};
function move(a,v,dt){let nx=a.x+Math.cos(a.h)*v*dt,nz=a.z+Math.sin(a.h)*v*dt;const bad=(x,z)=>!a.s.aq&&world.wet(x,z)||Math.abs(x)>EDGE-4||Math.abs(z)>EDGE-4;
  if(bad(a.x+Math.cos(a.h)*1.5,a.z+Math.sin(a.h)*1.5)&&!a.alt){a.h+=(a.bend??=Math.random()<.5?1:-1)*3.4*dt;if(bad(nx,nz)){nx=a.x;nz=a.z}}
  const q={x:nx,z:nz};if(!a.alt)world.push(q,a.s.W*1.2);a.odo+=Math.hypot(q.x-a.x,q.z-a.z);a.x=q.x;a.z=q.z;a.ph+=v*dt/(stepLen(a.s)*(v>4?1.9:1))*Math.PI;
  const sl=stepLen(a.s)*(v>4?1.5:1);if(a.odo>=sl&&!a.alt){a.odo=0;a.side*=-1;print(a,a.x,a.z,a.h,a.side)}
  if(a.wound){a.drip=(a.drip||0)+v*dt;if(a.drip>BLOOD[a.wound][1]*(a.s.size==='small'?.6:1)){a.drip=0;bleed(a)}}}
function place(a,dt){const{g,rig}=a.o,s=a.s;a.y=world.height(a.x,a.z);a.swim=0;if(s.aq&&world.near(a.x,a.z)){const f=world.water-s.H*(s.bird?.42:s.croc?.62:.74);if(f>a.y){a.y=f;a.swim=1}}g.position.set(a.x,a.y+a.alt,a.z);g.rotation.y=-a.h;const f=a.s.L*.5,c=Math.cos(a.h)*f,n=Math.sin(a.h)*f,p=a.alt?0:Math.atan2(world.height(a.x+c,a.z+n)-world.height(a.x-c,a.z-n),2*f);a.pit=a.pit===undefined?p:lerp(a.pit,p,Math.min(1,dt*6));g.rotation.z=a.pit}
function pose(a,dt){const o=a.o,s=a.s,v=a.spd,fast=v>3.2,ph=a.ph,mv=Math.min(1,v*1.3),heavy=s.horn==='elephant'||s.hippo||s.heavy;a.fall=clamp((a.fall||0)+(a.st==='dead'?dt*1.5:0),0,1);const fl=a.fall*a.fall*(3-2*a.fall),ez=k=>Math.min(1,dt*k);a.bed=lerp(a.bed||0,a.st==='bed'||a.rest&&a.st==='idle'&&!a.alert?1:0,ez(1.8));
  a.duck=lerp(a.duck||0,a.duckAt&&time>a.duckAt&&time<a.duckAt+.45?1:0,ez(13));o.rig.rotation.x=fl*1.48*(a.side||1);o.rig.position.y=fl*s.W*.78-a.bed*s.H*(s.bird?.25:s.croc?.1:.42)-a.duck*s.H*.17;o.rig.rotation.z=0;
  const gz=a.st==='dead'?.2:a.swim&&!s.bird?0:a.st==='idle'&&a.graze&&!a.alert&&!a.rest?1:0;a.gz=lerp(a.gz,gz,ez(2.2));
  // look toward the hunter when alert, glance around otherwise
  const to=Math.atan2(P.p.z-a.z,P.p.x-a.x)-a.h,rel=Math.atan2(Math.sin(to),Math.cos(to)),look=a.st==='dead'?0:a.alert||a.st==='stalk'||a.rage?clamp(-rel,-1.1,1.1):a.gz<.3?Math.sin(time*.31+a.off[0]*3)*.45*(1-mv*.6):0;a.lk=lerp(a.lk||0,look,ez(3));o.neck.rotation.y=a.lk*.35;o.neck2.rotation.y=a.lk*.4;o.head.rotation.y=a.lk*.3;
  const sw=Math.sin(time*(1.1+(a.off[1]%1)*.6)+a.off[0]*5);o.tail.rotation.y=s.croc?Math.sin(ph*.9+time*.4)*.18*(.3+mv):sw*(s.cat?.4:.16)*(1-fl);o.tail.rotation.z=fast?(s.id==='whitetail'?-1.9:s.cat||s.dog?-.35:-.4)*(1-fl):s.cat?Math.sin(time*.8)*.12:0;o.hips.rotation.y=s.croc||s.cat?Math.sin(ph*.9)*.09*mv:0;
  if(s.bird){const fly=a.alt>.05;o.neck.rotation.z=-a.gz*1.25+(a.gz>.5?Math.sin(time*5+a.ph)*.12:0)-(fly?.75*(s.nl>.2?1.1:.5):0);o.neck2.rotation.z=-a.gz*.9-(fly?.35:0)+(mv&&!fly?Math.sin(ph*2)*.12:0);o.head.rotation.z=a.gz*.6+(fly?.9*(s.nl>.2?1.1:.5):0);
    for(const w of o.wings){w.w.visible=fly;const b=Math.sin(time*(s.H>.45?13:s.aq?17:27)+a.x);w.w.rotation.x=-w.m*(b*.85-.12)}o.legs.forEach((l,i)=>{l.up.rotation.z=fly||a.swim?-1.25:Math.sin(ph+i*Math.PI)*.55*Math.min(1,v)+a.bed*.8;l.lo.rotation.z=fly?0:-Math.max(0,Math.cos(ph+i*Math.PI))*.7*Math.min(1,v)-a.bed*1.5});o.rig.rotation.z=fly?.12:0;return}
  // reach the ground when grazing, whatever the neck length
  const g=o.graze??=(()=>{const ny=o.p.J.neck[1],R0=s.nl+s.hl*.85,phi=Math.asin(clamp(ny*.93/R0,.1,1)),lim=s.cat||s.dog||s.round?.5:heavy&&!s.heavy?.12:1.35,f=Math.min(phi,lim);return{r:s.na*DEG+f,h:s.croc||s.horn==='elephant'?0:-Math.min(1.25,f+.5)}})();
  const nod=Math.sin(ph*(fast?1:2))*(fast?.09:.035)*mv,up=(a.alert&&!fast?.13:0)-(fast?(s.cat||s.dog?.28:.2):0)-a.bed*.08-(a.st==='stalk'?.4:0)-fl*.5;
  o.neck.rotation.z=-a.gz*g.r*.58+nod+up*.6;o.neck2.rotation.z=-a.gz*g.r*.42+nod*.4+up*.4;o.head.rotation.z=o.p.headTilt+a.gz*(g.h+g.r-o.p.headTilt)*.85+(a.gz>.7?Math.sin(time*6+a.off[0])*.03:0)-up*.6;
  if(s.roo){const hop=Math.sin(ph),air=Math.max(0,hop);o.B[0].rotation.z=lerp(-.05,-.42,Math.max(mv*(fast?1:.6),a.gz*.9))*(1-fl);o.rig.position.y+=air*mv*(fast?.55:.16)-a.gz*.12;o.tail.rotation.z=(-hop*.35-.1)*mv+a.gz*.25;for(const l of o.legs){if(l.hind){l.up.rotation.z=(hop*.7+.3)*mv+a.gz*.2;l.lo.rotation.z=(-hop*.9+.12)*mv}else{l.up.rotation.z=-.2*mv+Math.sin(ph+l.side)*.1;l.lo.rotation.z=.2}}return}
  const bound=fast&&!heavy||s.hop,step=stepLen(s)*(v>4?1.9:1),A=clamp(step/(Math.PI*o.p.legLen),.12,fast?.78:.42)*mv,crouch=a.st==='stalk'?.16:0;
  if(!fl){o.rig.rotation.z=bound?Math.sin(ph+.5)*(s.hop?.2:.065)*mv:0;o.rig.position.y+=(bound?Math.max(0,Math.sin(ph+.2))*s.H*(s.hop?.5:.1):Math.abs(Math.sin(ph))*s.H*.012)*mv-crouch*s.H}o.hips.rotation.z=bound?Math.sin(ph-.5)*(s.cat||s.dog?.24:s.hop?.3:.13)*mv*(1-fl):0;o.B[0].rotation.x=Math.sin(ph)*(heavy?.025:.012)*mv;
  o.B[0].scale.z=1+Math.sin(time*(fast?9:1.9)+a.off[0]*3)*.01*(a.st==='dead'?0:1);
  for(const l of o.legs){let f;if(bound)f=ph+(l.hind?Math.PI*(s.hop?.9:1.12):0)+(l.side>0?(s.hop?.05:.5):0);else if(v>1.9&&!heavy)f=ph+((l.side>0)!==!!l.hind?Math.PI:0);else f=ph+(l.side>0?Math.PI:0)+(l.hind?-Math.PI*.5:0);const q=Math.sin(f)*A,k=Math.max(0,Math.cos(f))*(fast?1.35:.75)*Math.min(1,A*2.4),lay=Math.max(a.bed,fl*.22),sd=l.side;
    if(s.croc){l.up.rotation.y=Math.sin(f)*.5*mv*sd;l.up.rotation.z=Math.sin(f)*.4*mv;l.lo.rotation.z=0;continue}
    l.up.rotation.z=lerp(q+(l.hind?k*.28:k*.3)+crouch*(l.hind?1.6:1.2)+a.duck*.5,l.hind?1.1:.95,lay)+(l.hind?0:fl*.22)-(a.gz>.5&&!l.hind?(sd>0?.12:-.1)*a.gz:0);l.lo.rotation.z=lerp(l.hind?-k*.95:-k*1.25,l.hind?-1.9:-2.25,lay)-crouch*(l.hind?2.2:2.1)-a.duck*.9;l.up.rotation.x=fl*sd*.12}
  if(a.limp&&!fl){const l=o.legs[a.limp%4];l.lo.rotation.z=-.7}}

function senses(a,dt){const dx=P.p.x-a.x,dz=P.p.z-a.z,d=Math.hypot(dx,dz);a.d=d;if(d>150)return 0;const s=a.s,toP=Math.atan2(dz,dx),front=Math.cos(toP-a.h),W0=world.wind;
  const vis={fog:.45,rain:.75,snow:.75}[sel.weather]||1,cover=['adk','rocky','terai'].includes(sel.place)?.75:1;
  const see=front>-.35?62*vis*cover*(P.crouched?.5:1)*(P.vel>.4?1.25:.6):0,hear=P.noise*75*(sel.weather==='rain'||sel.weather==='wind'?.6:1);
  const down=Math.cos(toP+Math.PI-W0.a);const smell=down>.72?Math.min(75,28+W0.s*7)*(sel.weather==='rain'?.6:1):0;const r=Math.max(see,hear,smell)*s.wary;
  a.why=r===smell*s.wary?'scent':r===hear*s.wary?'sound':'sight';
  if(d<r)a.alarm+=(.12+1.3*(1-d/r))*dt;else a.alarm-=.1*dt;a.alarm=clamp(a.alarm,0,1.1);return a.alarm}
function spook(herd,x,z,far=R(85,130)){const S0=SPECIES[herd.id];if(S0.aq&&!S0.bird){const p=world.pond;herd.x=p.x+R(-8,8);herd.z=p.z+R(-8,8);herd.flee=time+16;for(const m of herd.m)if(!m.wound&&m.st!=='dead'&&m.st!=='charge'&&m.st!=='stalk'){m.st='flee';m.alarm=.6;m.t=R(0,.35)}return}const cx=herd.m[0]?.x??herd.x,cz=herd.m[0]?.z??herd.z;let a=Math.atan2(cz-z,cx-x)+R(-.4,.4);for(let i=0;i<14;i++){const gx=cx+Math.cos(a)*far,gz=cz+Math.sin(a)*far;if(Math.abs(gx)<EDGE-18&&Math.abs(gz)<EDGE-18&&!world.near(gx,gz)){herd.x=gx;herd.z=gz;break}a+=(i%2?-1:1)*(i+1)*.32}herd.flee=time+14;for(const m of herd.m)if(!m.wound&&m.st!=='dead'&&m.st!=='charge'&&m.st!=='stalk'){m.st='flee';m.alarm=.6;m.t=R(0,.35)}}
function stepAnimal(a,dt){const s=a.s;
  if(a.st==='dead'){a.spd=0;if(a.alt>0){a.alt=Math.max(0,a.alt-dt*9);}place(a,dt);pose(a,dt);if(a.gone){a.gone-=dt;if(a.gone<=0){scene.remove(a.o.g);a.kill=1}}return}
  if(a.wound){ // struck: run, then drop or bed down
    a.d=Math.hypot(P.p.x-a.x,P.p.z-a.z);
    if(a.st==='run'&&a.rage){const to=Math.atan2(P.p.z-a.z,P.p.x-a.x);turn(a,to,dt*5);a.spd=lerp(a.spd,s.spd*(a.limp?.5:.78),dt*4);if(s.bird)a.alt=0;move(a,a.spd,dt);a.ran+=a.spd*dt;bite(a,dt);if(a.dies&&a.ran>=a.runTo){a.st='dead';a.rage=0;bleed(a,true);if(a.d<14)toast(`The ${low(s.n)} dropped mid-charge`)}else if((a.bites||0)>=2||a.ran>150){a.rage=0;a.ran=0;a.runTo=R(50,90);a.goalH=a.h+Math.PI}}
    else if(a.st==='run'){const left=a.runTo-a.ran,lim=a.dies?clamp(left/14,.35,1):clamp(left/30,.3,1),sp=s.spd*(a.limp?.62:.95)*lim;a.spd=lerp(a.spd,sp,dt*5);if(s.bird&&a.alt>0)a.alt=Math.max(0,a.alt-dt*2.2);a.zig=(a.zig||0)-dt;if(a.zig<0){a.zig=R(.5,1.4);a.goalH=(a.goalH??a.h)+R(-.45,.45);if(Math.abs(a.x)>EDGE-25||Math.abs(a.z)>EDGE-25)a.goalH=Math.atan2(-a.z,-a.x)}turn(a,a.goalH,dt*2.4);move(a,a.spd,dt);a.ran+=a.spd*dt;if(a.ran>=a.runTo){if(a.dies){a.st='dead';bleed(a,true);snd.noise(.3,200,'lowpass',clamp(.7-a.d/140,.05,.6))}else{a.st='bed';bleed(a,true)}}}
    else if(a.st==='bed'){a.spd=0;if(a.d<(P.crouched?9:20)&&(a.up||0)<2&&P.vel>.2){a.up=(a.up||0)+1;a.st='run';a.ran=0;a.runTo=R(35,60);a.goalH=Math.atan2(a.z-P.p.z,a.x-P.p.x)}}
    place(a,dt);pose(a,dt);return}
  if(a.st==='stalk'||a.st==='charge'){attack(a,dt);place(a,dt);pose(a,dt);return}
  const al=senses(a,dt),h=a.herd,gx=h.x+a.off[0],gz=h.z+a.off[1],dg=Math.hypot(gx-a.x,gz-a.z);a.alert=al>.4;
  if(danger(a,al))return;
  if(al>=1&&a.st!=='flee'){if(a.target)toast({scent:'They caught your scent',sound:'They heard you',sight:'They saw you'}[a.why],'warn');spook(h,P.p.x,P.p.z)}
  if(a.st==='flee'){a.t-=dt;const sp=a.t>0?0:s.spd*(dg<16?.45:.88);a.spd=lerp(a.spd,sp,dt*4);if(dg>3)turn(a,Math.atan2(gz-a.z,gx-a.x)+Math.sin(time*1.7+a.ph*.01+a.off[0])*.25,dt*3);move(a,a.spd,dt);if(s.bird){const up=dg>14&&a.t<=0?(s.aq?7:s.H>.5?3.6:3):0;a.alt=a.alt<up?Math.min(up,a.alt+dt*3.2):Math.max(up,a.alt-dt*2)}if(dg<4||time>h.flee&&dg<30){a.st='idle';a.t=R(3,8);a.alt=0;a.alarm=.3}}
  else if(a.alert){a.rest=false;a.spd=lerp(a.spd,0,dt*5);a.graze=0;if(al>.55)turn(a,Math.atan2(P.p.z-a.z,P.p.x-a.x)+.7*Math.sign(a.off[0]),dt*.5)}
  else if(a.st==='idle'){a.spd=lerp(a.spd,0,dt*4);a.t-=dt;if(a.t<0){if(dg>2.5){a.st='walk'}else{a.t=R(3,9);a.graze=Math.random()<.65?1:0;a.rest=!a.s.bird&&!a.swim&&sel.time==='day'&&Math.random()<.16;if(a.rest)a.t=R(16,34);if(Math.random()<.4){a.off[0]+=R(-1.5,1.5);a.off[1]+=R(-1.5,1.5)}}}}
  else{a.rest=false;a.spd=lerp(a.spd,walkSpd(s)*(dg>25?1.7:1),dt*2);turn(a,Math.atan2(gz-a.z,gx-a.x),dt*1.4);move(a,a.spd,dt);a.graze=0;if(dg<2||Math.random()<dt*.05){a.st='idle';a.t=R(3,10);a.graze=Math.random()<.7?1:0}}
  if(a.spd>.05&&!(a.alt))a.o.g.visible=true;place(a,dt);pose(a,dt)}
/* ---------- animals that fight back ---------- */
const attackers=()=>animals.filter(a=>a.st==='charge'||a.st==='stalk'||a.rage).length;
function danger(a,al){const D=DANGER[a.id];if(!D||!opts.attack||mode!=='hunt'||G.won||time<30||a.d>75||time<(a.calm||0)||a.st==='flee'||attackers()>=(a.s.herd>1?2:1))return false;
  if(D.water){if(a.d<11&&world.near(P.p.x,P.p.z)&&world.height(P.p.x,P.p.z)<world.water+1.6&&(a.lunge??=Math.random()<D.hunt)){charge(a);return true}return false}
  if(D.near&&a.d<D.near&&al>.5&&a.bluff===undefined){a.bluff=1;if(Math.random()<(D.hunt>.1||D.horn?.7:.45)){charge(a);return true}}
  if(D.hunt&&a.roll===undefined&&a.d<62){a.roll=time+70;if(Math.random()<D.hunt){a.st='stalk';a.t=0;return true}}else if(a.roll&&time>a.roll)a.roll=undefined;return false}
function charge(a){a.st='charge';a.bites=0;a.chase=0;snd.growl(a.s.H>.75,a.d);toast(`${a.s.n} charging! Shoot it to stop it. No penalty for self-defense.`,'danger')}
function attack(a,dt){const D=DANGER[a.id],s=a.s;a.d=Math.hypot(P.p.x-a.x,P.p.z-a.z);const to=Math.atan2(P.p.z-a.z,P.p.x-a.x);a.alert=false;a.graze=0;
  if(a.st==='stalk'){a.t+=dt;const seen=Math.cos(P.yaw-to-Math.PI)>.8&&a.d<40;turn(a,to+Math.sin(time*.5+a.off[0])*.35,dt*2);a.spd=lerp(a.spd,seen?1.4:clamp(s.H*3,1.8,3.6),dt*2);move(a,a.spd,dt);if(a.d<46&&!a.warned){a.warned=1;snd.growl(s.H>.75,a.d);toast('Something is stalking you. Turn and face it.','danger')}if(a.d<(s.cat?24:28)||a.t>45&&a.d<45)charge(a);else if(a.t>60||a.d>100){a.st='idle';a.t=4;a.warned=0;a.calm=time+40}}
  else{a.chase+=dt;const back=a.back>0;if(back)a.back-=dt;turn(a,back?to+Math.PI*.8:to,dt*(back?4:3.4));a.spd=lerp(a.spd,s.spd*(back?.4:.78),dt*3);move(a,a.spd,dt);if(!back)bite(a,dt);if(a.bites>=2&&Math.random()<dt*.5||a.chase>26){a.st='flee';a.calm=time+60;a.warned=0;a.herd.flee=time+12;a.herd.x=clamp(a.x-(P.p.x-a.x)*1.5+R(-60,60),-200,200);a.herd.z=clamp(a.z-(P.p.z-a.z)*1.5+R(-60,60),-200,200);a.t=0;toast(`The ${low(s.n)} broke off`)}}}
function bite(a,dt){a.cd=Math.max(0,(a.cd||0)-dt);if(a.cd||a.d>a.s.L*.62+.7||mode!=='hunt')return;a.cd=1.6;a.back=a.wound?.3:1.1;a.bites=(a.bites||0)+1;hurt(DANGER[a.id].dmg*R(.8,1.15),a)}
function hurt(n,a){if(G.won)return;P.hp=Math.max(0,P.hp-n);P.hurtT=time;P.kick=.12;P.swayHit=1;setAim(false);const an=Math.atan2(P.p.z-a.z,P.p.x-a.x);P.vx=Math.cos(an)*7;P.vz=Math.sin(an)*7;P.yaw+=R(-.35,.35);snd.growl(true,4);snd.hit();const h=$('hurt');h.style.transition='none';h.style.opacity=1;h.offsetWidth;h.style.transition='opacity 1.4s';h.style.opacity=0;if(P.hp<=0&&!G.over){G.over=1;G.killer=a.s.n;setTimeout(()=>G&&finish(false),900)}}
function stepHerds(dt){for(const h of herds){h.t-=dt;if(h.t<0&&time>h.flee){h.t=R(40,85);const[x,z]=SPECIES[h.id].aq?world.shore(R(0,6.283),R(.5,1.18)):spot(10,30,h.x,h.z),d=Math.hypot(x-P.p.x,z-P.p.z);if(SPECIES[h.id].aq||Math.hypot(x-h.x,z-h.z)<40&&(d<150||d<Math.hypot(h.x-P.p.x,h.z-P.p.z))){h.x=x;h.z=z}}}
  animals=animals.filter(a=>!a.kill);
  if(G&&(G.sp-=dt)<0){G.sp=4;const live=animals.filter(a=>a.target&&!a.wound&&a.st!=='dead').length;if(live<(free()?11:4)&&!G.won){const id=free()?pick(G.kinds):sel.animal,s=SPECIES[id];spawnHerd(id,Math.min(Math.max(s.herd,free()?1:2),4),95,170,false)}}}

/* ---------- shooting ---------- */
const ray=new THREE.Raycaster(),_a=V(),_b=V(),_d=V(),_q=new THREE.Quaternion(),_inv=new THREE.Matrix4();
function fire(){if(mode!=='hunt'||!G||G.cool>0||G.loading)return;const w=weapon;if(G.ammo<=0){reload();return}
  if(w.damp&&sel.weather==='rain'&&Math.random()<.25){G.ammo=0;G.cool=.6;snd.click2();toast('Damp powder, misfire. No points lost.','warn');reload();return}
  G.ammo--;G.shots++;G.cool=w.cyc||.4;snd.shot(w);P.noise=1;P.still=0;
  const spread=w.moa*.000291*.5*(P.aim>.6?1:w.pel?2.5:7),dir=V(),eye=cam.getWorldPosition(V()),yaw=P.yaw+P.swx,pit=P.pitch+P.swy+w.fl.angle;const shot={n:0,hits:new Map(),from:eye.clone(),dead:0,w},n=w.sim?94:w.pel||1;const sy=gauss()*spread,sp=gauss()*spread;
  for(let i=0;i<n;i++){const c=w.pel?w.cone/1.55:0,y=yaw+sy+gauss()*c,p=pit+sp+gauss()*c;dir.set(Math.cos(y)*Math.cos(p),Math.sin(p),Math.sin(y)*Math.cos(p));const b={p:eye.clone(),v:dir.clone().multiplyScalar(w.v*FPS),shot,life:0};if(w.arrow){b.m=new THREE.Mesh(arrowGeo(),gun.arrow.material);if(w.look==='xbow')b.m.scale.setScalar(.7);scene.add(b.m)}shot.n++;shots.push(b)}
  P.kick=w.arrow?.006:w.gr<50&&!w.pel?.008:w.look==='pistol'||w.look==='revolver'?.045:.034;G.recoil=1;if(w.smoke)puff(eye,yaw);if(!w.arrow){flash.intensity=14;flash.position.copy(eye).addScaledVector(_d.set(Math.cos(yaw),0,Math.sin(yaw)),1.2)}
  for(const a of animals)if((a.st==='charge'||a.st==='stalk')&&!a.wound&&!w.arrow&&a.d>9&&Math.random()>DANGER[a.id].nerve){a.st='flee';a.calm=time+50;toast(`The shot turned the ${low(a.s.n)}`);a.herd.x=a.x+(a.x-P.p.x)*2;a.herd.z=a.z+(a.z-P.p.z)*2;a.herd.flee=time+12}
  if(w.arrow)for(const a of animals)if(a.alarm>.4&&!a.wound&&a.d<70)a.duckAt=time+a.d/343+.12;
  const loud=w.noise*(sel.weather==='wind'||sel.weather==='rain'?.75:1);for(const h of herds){const m=h.m.find(m=>m.st!=='dead');if(m&&Math.hypot(m.x-P.p.x,m.z-P.p.z)<loud)setTimeout(()=>G&&mode==='hunt'&&spook(h,P.p.x,P.p.z),R(120,420))}
  if(G.ammo<=0)setTimeout(reload,500)}
const flash=new THREE.PointLight('#ffce8a',0,14,2);scene.add(flash);
let smoke=[];const smat=new THREE.MeshBasicMaterial({color:'#d9d8d2',transparent:true,opacity:.5,depthWrite:false});
function puff(e,y){for(let i=0;i<9;i++){const m=new THREE.Mesh(puff.g??=new THREE.IcosahedronGeometry(.3,1),smat.clone());m.position.set(e.x+Math.cos(y)*(1+i*.3)+R(-.2,.2),e.y-.1+R(-.15,.15),e.z+Math.sin(y)*(1+i*.3)+R(-.2,.2));scene.add(m);smoke.push({m,t:0})}}
function reload(){if(!G||G.loading||G.ammo>=weapon.mag||mode!=='hunt')return;G.loading=weapon.load;setAim(false);snd.click2()}
function stepShots(dt){const w=weapon;if(!w)return;const W0=world.wind,wx=Math.cos(W0.a)*W0.s,wz=Math.sin(W0.a)*W0.s,k=w.k/YD;
  for(const b of shots){let left=dt;while(left>0&&!b.end){const sp=b.v.length(),h=Math.min(left,(w.arrow?1.2:3)/Math.max(sp,30));left-=h;_a.copy(b.p);const rx=b.v.x-wx,ry=b.v.y,rz=b.v.z-wz,rs=Math.hypot(rx,ry,rz);b.v.x-=k*rs*rx*h;b.v.y-=(k*rs*ry+9.81)*h;b.v.z-=k*rs*rz*h;b.p.addScaledVector(b.v,h);b.life+=h;collide(b,_a,b.p);if(b.life>5||b.p.distanceTo(P.p)>520)b.end=1}
    if(b.m){if(b.end&&!b.ground){scene.remove(b.m)}else{b.m.position.copy(b.p);b.m.quaternion.setFromUnitVectors(_b.set(0,0,-1),_d.copy(b.v).normalize());if(b.end){stuck.push(b.m);if(stuck.length>24)scene.remove(stuck.shift())}}}
    if(b.end&&--b.shot.n===0)settle(b.shot)}
  shots=shots.filter(b=>!b.end)}
function collide(b,p,q){_d.copy(q).sub(p);const len=_d.length();if(!len)return;_d.multiplyScalar(1/len);let best=len,what=null;
  for(const a of animals){const s=a.s,r=(s.H+s.L+(s.nl||0))*.8;_b.set(a.x,a.y+a.alt+s.H*.7,a.z).sub(p);const t=clamp(_b.dot(_d),0,len);if(_b.addScaledVector(_d,-t).lengthSq()>r*r||a.gone)continue;const h=rayAnimal(a.o,p,_d,best);if(h){best=h.distance;what={a,h}}}
  if(!what){for(const t of world.trees){const fx=t.x-p.x,fz=t.z-p.z,m=Math.hypot(_d.x,_d.z)||1,s=(fx*_d.x+fz*_d.z)/(m*m);if(s<0||s>len)continue;const ex=p.x+_d.x*s-t.x,ez=p.z+_d.z*s-t.z;if(ex*ex+ez*ez<t.r*t.r&&p.y+_d.y*s<t.h){b.end=1;b.ground=1;b.p.set(p.x+_d.x*s,p.y+_d.y*s,p.z+_d.z*s);b.shot.tree=1;return}}
    if(q.y<world.height(q.x,q.z)){b.end=1;b.ground=1}return}
  b.end=1;const{a,h}=what,sh=b.shot;_inv.copy(a.o.rig.matrixWorld).invert();const e=h.point.clone(),l0=e.clone().applyMatrix4(_inv),l1=e.clone().add(_d).applyMatrix4(_inv).sub(l0).normalize(),fps=b.v.length()/FPS;
  const inside=(v,pen)=>{const X=(l0.x-v.c.x)/v.r.x,Y=(l0.y-v.c.y)/v.r.y,Z=(l0.z-v.c.z)/v.r.z,dx=l1.x/v.r.x,dy=l1.y/v.r.y,dz=l1.z/v.r.z,t=clamp(-(X*dx+Y*dy+Z*dz)/(dx*dx+dy*dy+dz*dz),0,pen);return(X+dx*t)**2+(Y+dy*t)**2+(Z+dz*t)**2<=1};
  const pen=a.s.L*.62,part=h.part,z=inside(a.o.p.heart,pen)?'heart':inside(a.o.p.lung,pen)?'lung':part==='head'?'head':part==='leg'?'leg':'body';
  const r=sh.hits.get(a)||{heart:0,lung:0,head:0,leg:0,body:0,e:0,n:0,dir:Math.atan2(_d.z,_d.x),pt:e};r[z]++;r.n++;if(z==='heart'||z==='lung')r.e+=energy(sh.w.gr,fps);r.any=(r.any||0)+energy(sh.w.gr,fps);sh.hits.set(a,r)}
const ZONE={heart:'Heart shot',lung:'Lung hit',head:'Head hit',body:'Gut hit',leg:'Leg hit',shallow:'Too light: it did not reach the vitals'};
function settle(sh){if(!G)return;const w=sh.w;if(!sh.hits.size){if(mode==='hunt'||mode==='pause')points(RULES.miss,sh.tree?'Miss: hit a tree':'Miss');return}
  for(const[a,r]of sh.hits){if(a.st==='dead')continue;const sz=SIZE[a.s.size],need=sz[w.arrow?2:1],wt=w.sim?w.pel/94:1,yd=Math.round(Math.hypot(a.x-sh.from.x,a.z-sh.from.z)/YD);let z,ratio;
    if(w.pel){const vit=(r.heart+r.lung)*wt;ratio=w.sim&&a.s.size==='small'?vit/4:r.e*wt/need;z=vit>0?(ratio>=MIN&&(r.heart||vit>=3)?'heart':ratio>=.35?'lung':'shallow'):r.head?'head':r.body?'body':'leg'}
    else{z=['heart','lung','head','body','leg'].find(k=>r[k]);ratio=r.any/need;if((z==='heart'||z==='lung'||z==='head')&&ratio<MIN)z='shallow'}
    strike(a,z,ratio,yd,r,w)}}
function strike(a,z,ratio,yd,r,w){const was=a.rage?'charge':a.st,s0=a.s,selfDef=was==='charge'||was==='stalk';snd.hit();const again=!!a.wound,marg=ratio<1,small=a.s.size==='small',f=small?.4:a.s.size==='mid'?.8:1;
  if(!again||z==='heart'||z==='lung')a.wound=z;a.dies=a.dies||z==='heart'||z==='lung'||z==='head';a.limp=z==='leg'?1+(Math.random()*4|0):a.limp;
  const run={heart:[14,42],lung:[60,115],head:[0,1],body:[120,175],leg:[130,185],shallow:[130,190]}[z],m=z==='heart'||z==='lung'?(marg?1.75:1):1;
  if(a.st==='bed'&&a.dies){a.st='dead'}else{a.runTo=R(...run)*f*m;a.ran=0;a.st='run';a.goalH=Math.atan2(a.z-P.p.z,a.x-P.p.x)+R(-.9,.9);a.drip=0;if(a.runTo<2){a.st='dead'}
    const D=DANGER[a.id];a.rage=a.st==='run'&&D&&opts.attack&&!G.won&&(was==='charge'||yd<75&&Math.random()<D.hurt)?1:0;if(a.rage){a.bites=0;a.d=yd*YD;if(was==='charge'&&a.dies){a.runTo=Math.min(a.runTo,z==='heart'?R(5,12):R(16,30))}else{snd.growl(s0.H>.75,a.d);setTimeout(()=>G&&toast(`The wounded ${low(s0.n)} is coming at you!`,'danger'),500)}}}
  if(a.herd.m.includes(a))a.herd.m=a.herd.m.filter(m=>m!==a);bleed(a,z==='heart'||z==='lung');spook(a.herd,P.p.x,P.p.z);a.mark=1;G.site={x:a.x,z:a.z,a};a.zoneName=ZONE[z];
  if(!a.target){if(!again&&selfDef)toast(`Self-defense: no points lost for the ${low(a.s.n)}`);else if(!again){points(RULES.wrong,`Wrong species: ${low(a.s.n)}`);G.wrong++}return}
  const over=!w.arrow&&small&&!w.sim&&r.any>900,far=yd>w.eff;let pt=RULES[z]??5;
  if(!again)G.bag[a.id]=(G.bag[a.id]||0)+1;if(z==='heart'){if(!a.tally){a.tally=1;G.hearts++;pt=again?RULES.finish:RULES.heart;if(!far)pt+=Math.round(clamp(yd/w.eff,0,1)*40);if(over)pt=Math.round(pt/2)}else pt=0}else if(again)pt=0;else if(over)pt=Math.ceil(pt/2);
  if(pt)points(pt,`${again&&z==='heart'?'Finishing heart shot':ZONE[z]}, ${yd} yards${over?' (far too much gun, half points)':marg&&z==='heart'?' (marginal power, it will run)':''}`);
  if(z==='heart')snd.good();if(!G.coached){G.coached=1;setTimeout(()=>G&&toast('Walk to the strike marked on your compass, then follow the blood.'),2600)}
  if(!free()&&G.hearts>=RULES.goal&&!G.won){G.won=true;setTimeout(()=>G&&finish(true),2600)}drawTally()}
function points(n,why){G.score+=n;if(n<0){G.lost-=n;snd.bad()}pop(n,why);G.log.push([n,why]);drawTally();if(G.lost>=RULES.limit&&!G.won&&!G.over){G.over=1;setTimeout(()=>G&&finish(false),1500)}}

/* ---------- messages ---------- */
function pop(n,why){const d=document.createElement('div');d.className=n<0?'pop bad':'pop';const b=document.createElement('b');b.textContent=(n>0?'+':'−')+Math.abs(n);d.append(b,' '+why);$('pops').prepend(d);while($('pops').children.length>3)$('pops').lastChild.remove();setTimeout(()=>d.remove(),4200)}
let tt;function toast(m,c=''){const t=$('toast');t.textContent=m;t.className='on '+c;clearTimeout(tt);tt=setTimeout(()=>t.className='',4200)}
const HEART='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C5 15 1 11 1 6.500A5.500 5.500 0 0 1 12 4a5.500 5.500 0 0 1 11 2.500C23 11 19 15 12 21Z"/></svg>';
function drawTally(){$('hearts').innerHTML=free()?`<i class="on">${HEART}</i><span>${G.hearts}</span>`:Array.from({length:RULES.goal},(_,i)=>`<i class="${i<G.hearts?'on':''}">${HEART}</i>`).join('');$('hearts').setAttribute('aria-label',free()?`${G.hearts} heart shots`:`${G.hearts} of ${RULES.goal} heart shots`);$('score').textContent=G.score;$('lost').style.width=Math.min(100,G.lost/RULES.limit*100)+'%';$('lostn').textContent=`${Math.min(G.lost,RULES.limit)} of ${RULES.limit} lost`}

/* ---------- player ---------- */
function setAim(v){if(v&&(!G||G.loading))return;P.aiming=v;P.still=0;$('bAim').classList.toggle('on',v);$('bZoom').hidden=!(v&&weapon.zoom.length>1)}
function setCrouch(v){P.crouched=v;$('bCrouch').classList.toggle('on',v)}
function setSigns(v){P.signs=v;$('bSigns').classList.toggle('on',v);world.hideGrass=v;if(v&&!G.sg){G.sg=1;toast('Signs on: your animal’s tracks glow orange, blood glows red. You walk slower.')}}
function stepPlayer(dt){let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-stick.y,s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+stick.x;const m=Math.hypot(f,s);if(m>1){f/=m;s/=m}
  const run=(keys.ShiftLeft||keys.ShiftRight||m>.97&&stick.id!==null&&stick.run)&&!P.crouched&&!P.aiming&&!P.signs,top=P.aiming?1.1:P.crouched?1.7:P.signs?2.8:run?7.2:3.6,mag=Math.min(1,m);
  const c=Math.cos(P.yaw),n=Math.sin(P.yaw),vx=(c*f-n*s)*top,vz=(n*f+c*s)*top;P.vx=lerp(P.vx||0,vx,Math.min(1,dt*9));P.vz=lerp(P.vz||0,vz,Math.min(1,dt*9));
  const q={x:clamp(P.p.x+P.vx*dt,-EDGE,EDGE),z:clamp(P.p.z+P.vz*dt,-EDGE,EDGE)};world.push(q,.35);if(!world.near(q.x,q.z)||world.height(q.x,q.z)>world.water-.35){P.p.x=q.x;P.p.z=q.z}
  P.vel=Math.hypot(P.vx,P.vz);const loud=P.vel<.3?0:P.crouched?.1:run?1:P.vel>3?.42:.25;P.noise=Math.max(loud,P.noise-dt*1.5);P.stride+=P.vel*dt;if(P.stride>(run?1.9:1.35)){P.stride=0;if(!P.crouched)snd.step(run)}
  P.crouch=lerp(P.crouch,P.crouched?1:0,Math.min(1,dt*8));P.aim=lerp(P.aim,P.aiming?1:0,Math.min(1,dt*(calm?30:9)));P.still=P.vel<.2?P.still+dt:0;P.bob+=P.vel*dt*2.2;P.kick*=Math.exp(-dt*7);
  P.tired=clamp((P.tired||0)+(run&&P.vel>5?dt/9:-dt/11),0,1);const w=weapon,steady=(1+P.tired*1.5)*(P.still>7?Math.min(1.7,1+(P.still-7)*.07):1)*(P.still>0?lerp(1,.35,clamp(P.still/2.2,0,1)):1.9)*(P.crouched?.6:1)*(sel.weather==='wind'?1.35:1),A=w.sway*.001*steady*P.aim;P.swx=(Math.sin(time*1.13)+Math.sin(time*2.31+1)*.5)*A;P.swy=(Math.sin(time*1.57+2)+Math.sin(time*.83)*.6)*A;
  const y=world.height(P.p.x,P.p.z)+lerp(1.65,.95,P.crouch);P.p.y=P.py===undefined?y:lerp(P.p.y,y,Math.min(1,dt*14));P.py=1;cam.position.copy(P.p);if(!calm)cam.position.y+=Math.sin(P.bob*2)*.028*Math.min(1,P.vel/3)*(1-P.aim);
  cam.rotation.set(P.pitch+P.swy+P.kick,-(P.yaw+P.swx)-Math.PI/2,0);const z=lerp(1,w.zoom[Math.min(P.zi,w.zoom.length-1)],P.aim);cam.fov=2*Math.atan(Math.tan(baseFov()*DEG/2)/z)/DEG;cam.clearViewOffset();cam.updateProjectionMatrix();P.zoom=z}
function stepGun(dt){if(!gun)return;G.cool=Math.max(0,G.cool-dt);if(G.loading){G.loading-=dt;if(G.loading<=0){G.loading=0;G.ammo=weapon.mag;snd.click2()}}G.recoil=Math.max(0,(G.recoil||0)-dt*4);
  const hg=weapon.look==='pistol'||weapon.look==='revolver',bow=weapon.look==='bow',sc=W<H?.72:1,t=P.aim,dn=G.loading?Math.min(1,Math.min(G.loading,weapon.load-G.loading)*3):0,b=Math.sin(P.bob)*.012*Math.min(1,P.vel/3)*(1-t);
  gun.visible=t<.55;const x=(hg?.15:bow?.2:.17)*sc,y=hg?-.14:bow?-.1:-.17,z=hg?-.42:bow?-.62:-.42;gun.position.set(lerp(x,0,t)+b,lerp(y,hg?-.06:-.1,t)-Math.abs(b)*.6-dn*.22,z+G.recoil*.05);gun.rotation.set(G.recoil*(hg?.3:.09)-dn*.5,bow?.12:.03,bow?-.25*(1-t):0);if(gun.arrow)gun.arrow.visible=G.ammo>0;
  $('ammo').textContent=G.loading?(weapon.smoke?'Loading ':'Reloading ')+Math.ceil(G.loading)+' s':weapon.arrow?(G.ammo?'Ready':'Nocking'):`${G.ammo} of ${weapon.mag}`}

/* ---------- reading sign and recovering ---------- */
let sr=0;function readSign(dt){if((sr-=dt)>0)return;sr=.2;const fx=P.p.x+Math.cos(P.yaw)*1.8,fz=P.p.z+Math.sin(P.yaw)*1.8;let best=null,bd=3.4;
  for(const L of Object.values(world.layers))for(const r of L.rec){if(!r||r.gone)continue;const dx=r.x-fx,dz=r.z-fz;if(dx>3||dx<-3||dz>3||dz<-3)continue;let d=Math.hypot(dx,dz)-(r.blood?1.2:0)-(isT(r.id)?.8:0)+(time-r.t)*.0004;if(d<bd){bd=d;best=r}}
  const el=$('sign');if(best&&P.aim<.5){const age=time-best.t,A=age<45?'fresh':age<120?'a minute or two old':age<900?`${Math.round(age/60)} minutes old`:'going cold',b=(Math.atan2(Math.cos(best.h),-Math.sin(best.h))/DEG+360)%360,dir=['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round(b/45)%8],s=SPECIES[best.id];
    el.textContent=best.blood?{heart:'Heavy dark red blood: heart. It won’t be far.',lung:'Bright, frothy blood: lungs. Follow steadily.',body:'Dark, sparse blood: gut. It may be bedded down ahead.',leg:'Scattered drops: muscle or leg. It is still on its feet.',head:'Heavy blood at the spot.',shallow:'Only a few drops: a shallow wound.'}[best.blood]+` Heading ${dir}.`:`${s.n} track, ${A}, heading ${dir}`;el.className=best.blood?'on blood':isT(best.id)?'on yours':'on'}else el.className='';
  for(const a of animals)if(a.st==='dead'&&!a.got&&Math.hypot(a.x-P.p.x,a.z-P.p.z)<3.2+a.s.L*.4){a.got=1;a.gone=9;if(a.target){const h=a.tally;points(h?RULES.recoverHeart:RULES.recoverOther,`${a.s.n} recovered`);G.found++;snd.good()}else toast(`${a.s.n} recovered. Not your animal, so no points.`,'warn');if(G.site?.a===a)G.site=null;if(G.won&&!animals.some(a=>a.target&&a.wound&&!a.got))setTimeout(()=>G&&finish(true),1800)}}

/* ---------- overlay: compass, wind, sights ---------- */
const FONT='"National Park","Overpass",system-ui,sans-serif';
function drawHud(){const x=hx;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);if(mode!=='hunt')return;const cx=W/2,cy=H/2,w=weapon,t=P.aim;
  const px=a=>Math.tan(a)/Math.tan(cam.fov*DEG/2)*cy;
  if(t>.55){const s=w.sight,a=clamp((t-.55)/.3,0,1);x.globalAlpha=a;
    if(s==='scope'){const r=Math.min(W,H)*.46;x.fillStyle='#050605';x.beginPath();x.rect(0,0,W,H);x.moveTo(cx+r,cy);x.arc(cx,cy,r,0,Math.PI*2,true);x.fill('evenodd');const g=x.createRadialGradient(cx,cy,r*.82,cx,cy,r);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.85)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
      x.strokeStyle='#0b0b0b';x.lineWidth=1.4;x.beginPath();x.moveTo(cx-r,cy);x.lineTo(cx+r,cy);x.moveTo(cx,cy-r);x.lineTo(cx,cy+r);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(cx-r,cy);x.lineTo(cx-r*.5,cy);x.moveTo(cx+r*.5,cy);x.lineTo(cx+r,cy);x.moveTo(cx,cy+r*.72);x.lineTo(cx,cy+r);x.stroke();
      marks(w.hold,r*.68)}
    else if(s==='pins'){x.strokeStyle='#141512';x.lineWidth=7;const r=Math.min(W,H)*.2;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();let ly=-99;w.hold.forEach((h,i)=>{const y=cy+px(h.a),c=['#ffef3a','#ff3b30','#46d64f','#5ec8ff'][i%4];if(y>cy+r)return;x.strokeStyle='#20211d';x.lineWidth=2;x.beginPath();x.moveTo(cx+r,y);x.lineTo(cx+3,y);x.stroke();x.fillStyle=c;x.beginPath();x.arc(cx,y,2.6,0,7);x.fill();if(y-ly>11){ly=y;txt(h.yd,cx+r+9,y+4,'left',12)}})}
    else if(s==='dot'){x.strokeStyle='#101110';x.lineWidth=9;const r=Math.min(W,H)*.17;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.fillStyle='#ff2b1c';x.shadowColor='#ff2b1c';x.shadowBlur=8;x.beginPath();x.arc(cx,cy,2.6,0,7);x.fill();x.shadowBlur=0;marks(w.hold,r*.85)}
    else if(s==='iron'){x.fillStyle='#121312';const u=Math.min(W,H)*.012+4;x.fillRect(cx-u*.55,cy,u*1.1,u*8);const n=u*1.35;x.beginPath();x.moveTo(cx-u*4.2,cy+u*9);x.lineTo(cx-u*3.4,cy+3);x.lineTo(cx-n,cy+3);x.lineTo(cx-n,cy+u*3);x.lineTo(cx+n,cy+u*3);x.lineTo(cx+n,cy+3);x.lineTo(cx+u*3.4,cy+3);x.lineTo(cx+u*4.2,cy+u*9);x.fill();x.fillStyle='#ff6a1a';x.fillRect(cx-u*.35,cy+2,u*.7,u*.8)}
    else if(s==='bead'){const u=Math.min(W,H)*.02+6;x.fillStyle='#16171a';x.beginPath();x.moveTo(cx-u*.5,cy+u*.4);x.lineTo(cx+u*.5,cy+u*.4);x.lineTo(cx+u*2.4,H);x.lineTo(cx-u*2.4,H);x.fill();x.fillStyle='#e9c46a';x.beginPath();x.arc(cx,cy+2,u*.24,0,7);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;x.beginPath();x.arc(cx,cy,px(w.cone),0,7);x.stroke()}
    else if(s==='tip'){x.save();x.translate(cx,cy);x.rotate(.1);x.fillStyle='#b9bdc0';x.beginPath();x.moveTo(0,0);x.lineTo(5,16);x.lineTo(-5,16);x.fill();x.fillStyle='#3a2f24';x.beginPath();x.moveTo(-2,16);x.lineTo(2,16);x.lineTo(7,H-cy+40);x.lineTo(-7,H-cy+40);x.fill();x.restore()}
    const yd=rangeTo();const ry=s==='scope'?cy-Math.min(W,H)*.26:cy-Math.min(W,H)*.24;x.globalAlpha=a;if(yd)txt(yd+' yd',cx+(s==='scope'?14:0),ry,s==='scope'?'left':'center',18,yd>w.eff?'#ff8a5c':'#fff');
    x.globalAlpha=1;if(opts.guide)guide(px,cx,cy)}
  else{x.fillStyle='rgba(255,255,255,.75)';x.beginPath();x.arc(cx,cy,1.8,0,7);x.fill()}
  // compass
  const cw=Math.min(W*.5,360),top=W<560?116:14,head=(Math.atan2(Math.cos(P.yaw),-Math.sin(P.yaw))/DEG+360)%360;x.save();x.beginPath();x.rect(cx-cw/2,top,cw,40);x.clip();x.textAlign='center';for(let d=0;d<360;d+=15){let k=((d-head+540)%360)-180,X=cx+k*cw/130;if(Math.abs(k)>66)continue;x.globalAlpha=1-Math.abs(k)/72;x.fillStyle='#fff';if(d%45===0)txt(['N','NE','E','SE','S','SW','W','NW'][d/45],X,top+16,'center',d%90?13:16);else x.fillRect(X-.5,top+8,1,6)}
  if(G.site){const b=(Math.atan2(G.site.x-P.p.x,-(G.site.z-P.p.z))/DEG+360)%360,k=clamp(((b-head+540)%360)-180,-60,60),X=cx+k*cw/130;x.globalAlpha=1;x.fillStyle='#ff6a1a';x.beginPath();x.moveTo(X,top+21);x.lineTo(X+7,top+31);x.lineTo(X-7,top+31);x.fill()}x.restore();
  // where an attack is coming from
  for(const a of animals){if(!(a.st==='charge'||a.rage||a.st==='stalk'&&a.warned))continue;const r=Math.atan2(a.z-P.p.z,a.x-P.p.x)-P.yaw,q=Math.min(W,H)*.3;x.save();x.translate(cx,cy);x.rotate(r);x.globalAlpha=a.st==='stalk'?.6:.65+.35*Math.sin(time*14);x.fillStyle='#ff2a1c';x.beginPath();x.moveTo(0,-q-20);x.lineTo(26,-q+6);x.lineTo(0,-q-3);x.lineTo(-26,-q+6);x.fill();x.restore()}
  // wind
  const wa=world.wind.a-P.yaw,wy=top+58;x.save();x.translate(cx-34,wy);x.rotate(wa);x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=3;x.beginPath();x.moveTo(0,-11);x.lineTo(6,7);x.lineTo(0,3);x.lineTo(-6,7);x.fill();x.restore();txt(`Wind ${Math.round(world.wind.s*2.237)} mph`,cx-20,wy+5,'left',14)
  if(P.aim>.55&&t<1){}
}
function txt(s,x,y,al='center',sz=13,col='#fff'){hx.font=`700 ${sz}px ${FONT}`;hx.textAlign=al;hx.fillStyle=col;hx.shadowColor='rgba(0,0,0,.75)';hx.shadowBlur=4;hx.fillText(s,x,y);hx.shadowBlur=0}
function marks(hold,max){const cx=W/2,cy=H/2;let last=0;for(const h of hold||[]){const y=Math.tan(h.a)/Math.tan(cam.fov*DEG/2)*cy;if(y<6||y>max||y-last<13)continue;last=y;hx.strokeStyle='#0b0b0b';hx.lineWidth=2;hx.beginPath();hx.moveTo(cx-9,cy+y);hx.lineTo(cx+9,cy+y);hx.stroke();txt(h.yd,cx+15,cy+y+4,'left',12)}}
let rg=0,rv=0;function rangeTo(){if(Math.abs(time-rg)<.15)return rv;rg=time;const dir=cam.getWorldDirection(V());ray.set(cam.position,dir);ray.near=.5;ray.far=400;let d=0;for(const a of animals){if(a.gone)continue;_b.set(a.x,a.y+a.alt+a.s.H*.6,a.z).sub(cam.position);const t=_b.dot(dir);if(t<0||_b.addScaledVector(dir,-t).length()>a.s.L+a.s.H)continue;const h=rayAnimal(a.o,cam.position,dir,400);if(h&&(!d||h.distance<d))d=h.distance}
  if(!d)for(let s=2;s<330;s+=2){if(cam.position.y+dir.y*s<world.height(cam.position.x+dir.x*s,cam.position.z+dir.z*s)){d=s;break}}return rv=d?Math.round(d/YD):0}
function guide(px,cx,cy){const lim=Math.min(W,H)*.46;for(const a of animals){if(!a.target||a.st==='dead'||a.gone)continue;_b.copy(a.o.p.heart.c).applyMatrix4(a.o.rig.matrixWorld);const d=_b.distanceTo(cam.position);if(d>160)continue;_b.project(cam);if(_b.z>1)continue;const X=(_b.x+1)*W/2,Y=(1-_b.y)*H/2;if(Math.hypot(X-cx,Y-cy)>lim)continue;const r=Math.max(3,px(Math.atan(a.o.p.heart.r.x/d)));hx.strokeStyle='#ff3b30';hx.lineWidth=1.6;hx.beginPath();hx.arc(X,Y,r,0,7);hx.stroke()}}
let hs=0;function drawStealth(dt){if(P.hp<100&&time-P.hurtT>8)P.hp=Math.min(100,P.hp+dt*1.6);if((hs-=dt)>0)return;hs=.2;$('hp').style.width=P.hp+'%';$('hpb').dataset.l=P.hp<35?1:0;let m=0;for(const a of animals)if(a.target&&!a.wound&&a.st!=='dead')m=Math.max(m,a.st==='flee'?1:a.alarm);const e=$('stealth');e.textContent=m>.95?'Spooked':m>.4?'Alert: hold still':m>.12?'Uneasy':'Unnoticed';e.dataset.l=m>.95?3:m>.4?2:m>.12?1:0}

/* ---------- starting and ending a hunt ---------- */
let plan=null;
function pickKinds(){const all=PLACES[sel.place].animals.slice().sort(()=>Math.random()-.5);if(free()){const i=all.findIndex(k=>!SPECIES[k].aq);[all[0],all[i]]=[all[i],all[0]];return all.slice(0,touch?6:8)}return[sel.animal,...all.filter(i=>i!==sel.animal).slice(0,touch?5:6)]}
// Shape the animals a few at a time so the screen can show progress
async function go(){if(go.busy)return;go.busy=1;snd.on();if(!touch)grab();plan=pickKinds();const l=$('loading');l.hidden=false;let i=0;for(const id of plan){l.firstElementChild.textContent=`Setting up the hunt, ${Math.round(i++/plan.length*100)}%`;await new Promise(r=>setTimeout(r,20));animalParts(id,true,sel.season);animalParts(id,false,sel.season)}l.firstElementChild.textContent='Setting up the hunt, 100%';await new Promise(r=>setTimeout(r,20));start();l.hidden=true;go.busy=0}
function start(){snd.on();save();clearPreview();P.p.set(0,0,0);P.yaw=R(0,6.283);P.pitch=0;P.py=undefined;P.crouched=false;P.aiming=false;P.aim=0;P.zi=0;P.vel=P.vx=P.vz=0;P.noise=0;P.signs=false;time=0;P.swx=P.swy=0;for(const k in keys)keys[k]=0;
  buildWorld();mode='hunt';P.hp=100;P.hurtT=-99;G={score:0,hearts:0,lost:0,shots:0,wrong:0,found:0,cool:0,ammo:0,sp:8,log:[],t:0,bag:{}};setCrouch(false);setAim(false);
  rg=-9;weapon=WEAPONS[sel.weapon];const ds=weapon.pins||weapon.marks||[25,50,75,100,150,200,250,300].filter(d=>d>weapon.zero&&d<=Math.max(weapon.eff*1.35,weapon.zero*1.5));weapon.fl=flight(weapon,[...ds]);weapon.hold=[...weapon.fl].map(p=>({yd:p.yd,a:Math.max(0,-p.y/(p.yd*YD))}));G.ammo=weapon.mag;
  if(gun)cam.remove(gun);gun=weaponModel(weapon.look);gun.traverse(o=>{o.frustumCulled=false});cam.add(gun);
  const T=SPECIES[sel.animal];G.kinds=plan||pickKinds();plan=null;
  if(free())G.kinds.forEach((id,i)=>spawnHerd(id,clamp(SPECIES[id].herd,1,4),i?50:70,i?190:95,!i));
  else{const n=clamp(T.herd,1,5);spawnHerd(sel.animal,n,72,100,true);let tot=n;while(tot<6){const k=Math.min(Math.max(1,T.herd),6-tot);spawnHerd(sel.animal,k,85,185,false);tot+=k}for(const id of G.kinds)if(id!==sel.animal)spawnHerd(id,Math.min(SPECIES[id].herd,3),45,190,false)}
  document.body.dataset.mode='hunt';$('menu').hidden=$('result').hidden=$('pause').hidden=true;$('play').hidden=false;$('quarry').textContent=free()?'Free range':T.n;$('pEnd').hidden=!free();$('gunname').textContent=weapon.n;$('pops').innerHTML='';drawTally();snd.weather();stepPlayer(.016);
  setTimeout(()=>G&&toast(free()?`Any animal is fair game. ${SPECIES[G.kinds[0]].n} tracks run just ahead of you.`:`${T.n} tracks run just ahead of you. Follow them, stay low, and mind the wind.`),700);if(!touch)grab()}
function finish(win){if(mode!=='hunt')return;mode='over';release();snd.weather();setAim(false);const k=free()?'free/'+sel.place:sel.place+'/'+sel.animal,b=book[k]||{};let rec=false;if(win){if(!(b.score>=G.score)){rec=!!b.score;book[k]={score:G.score,lost:G.lost}}save()}
  const r=$('result');$('rTitle').textContent=win==='end'?'Hunt over':win?'Level won':G.killer?'You were mauled':'License revoked';$('rLine').textContent=win==='end'?(Object.keys(G.bag).length?'Your bag: '+Object.entries(G.bag).map(([i,n])=>`${n} ${low(SPECIES[i].n)}`).join(', ')+'.':'Nothing in the bag this time.')+(rec?' New best score for this place.':''):win?`Five heart shots on ${low(SPECIES[sel.animal].n)}${rec?', and a new best score':''}.`:G.killer?`The ${low(G.killer)} got you. Watch for the red arrow, face the charge, and aim for the chest.`:`You lost ${G.lost} points to misses and wrong species. The limit is ${RULES.limit}.`;
  $('rStats').innerHTML=[['Score',G.score],['Heart shots',G.hearts],['Recovered',G.found],['Shots fired',G.shots],free()?['Species',Object.keys(G.bag).length]:['Wrong species',G.wrong],['Points lost',G.lost]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');$('rKeep').hidden=!(win&&win!=='end'&&animals.some(a=>a.target&&a.wound&&!a.got));r.hidden=false;$('play').hidden=true;document.body.dataset.mode='over';(win?$('rKeep').hidden?$('rMenu'):$('rKeep'):$('rAgain')).focus()}
function toMenu(){if(G?.won&&!free()){const k=sel.place+'/'+sel.animal;if(!(book[k]?.score>=G.score))book[k]={score:G.score,lost:G.lost};save()}mode='menu';G=null;release();$('play').hidden=$('result').hidden=$('pause').hidden=true;$('menu').hidden=false;document.body.dataset.mode='menu';if(gun){cam.remove(gun);gun=null}P.p.set(0,0,0);buildWorld();showPreview();renderMenu();snd.weather()}
function pause(){if(mode!=='hunt')return;mode='pause';release();snd.weather();$('pause').hidden=false;$('pGo').focus()}
function resume(){mode='hunt';$('pause').hidden=true;$('result').hidden=true;$('play').hidden=false;document.body.dataset.mode='hunt';snd.weather();last=performance.now();if(!touch)grab()}
function grab(){if(noLock||touch)return;try{const p=$('view').requestPointerLock();p?.catch?.(()=>{noLock=true})}catch{noLock=true}}
function release(){if(document.pointerLockElement)document.exitPointerLock();stick.id=look.id=null;stick.x=stick.y=0;for(const k in keys)keys[k]=0}

/* ---------- menu ---------- */
let mt=0;const heartDot=new THREE.Mesh(new THREE.IcosahedronGeometry(1,3),new THREE.MeshBasicMaterial({color:'#ff2d1f',transparent:true,opacity:.8,depthTest:false,fog:false}));heartDot.renderOrder=9;
function clearPreview(){if(preview){scene.remove(preview.g);preview.rig.remove(heartDot);preview=null}}
function showPreview(){clearPreview();preview=makeAnimal(sel.animal,true,sel.season);preview.g.position.set(0,world.height(0,0),0);setFur(preview,true);scene.add(preview.g);const h=preview.p.heart;heartDot.position.copy(h.c);heartDot.scale.copy(h.r);preview.rig.add(heartDot);frameMenu()}
let view={d:5,y:1,ox:0,oy:0};
function frameSize(o){const p=o.p;p.geo.computeBoundingBox();p.headGeo.computeBoundingBox();const a=p.geo.boundingBox,b=p.headGeo.boundingBox.clone().translate(V(p.J.head[0],p.J.head[1],0));return a.clone().union(b).getSize(V())}
function frameMenu(){if(mode!=='menu'||!preview)return;const wide=W>=860,s=preview.s,sz=frameSize(preview),fw=wide?(W-Math.min(470,W*.45))/W:1,fh=wide?.8:.27,f=40;const hh=Math.tan(f*DEG/2);view.d=Math.max(sz.y/(2*hh*fh),Math.max(sz.x,sz.z)/(2*hh*cam.aspect*fw))*1.18+sz.z*.3;view.y=sz.y*.5;view.ox=wide?(1-fw)/2*W:0;view.oy=wide?-H*.03:H*.285;view.f=f}
function stepMenu(dt){mt+=dt;if(!preview)return;const a=Math.PI/2+(calm?.25:Math.sin(mt*.22)*.55),y=world.height(0,0),c=preview;cam.position.set(Math.cos(a)*view.d,y+view.y*1.1+view.d*.05,Math.sin(a)*view.d);const g=world.height(cam.position.x,cam.position.z);cam.position.y=Math.max(cam.position.y,g+Math.min(.5,view.d*.12));cam.lookAt(0,y+view.y,0);cam.fov=view.f||40;cam.setViewOffset(W,H,view.ox,view.oy,W,H);cam.updateProjectionMatrix();
  c.neck.rotation.z=Math.sin(mt*.7)*.04;c.neck.rotation.y=Math.sin(mt*.4)*.18;c.tail.rotation.y=Math.sin(mt*1.3)*.2;heartDot.material.opacity=.6+Math.sin(mt*4)*.2}
const chips=(id,items,cur,fn)=>{const el=$(id);el.innerHTML=items.map(([k,n,sub])=>`<button type="button" role="radio" aria-checked="${k===cur}" data-k="${k}">${esc(n)}${sub?`<small>${esc(sub)}</small>`:''}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.k===cur)return;fn(b.dataset.k)}};
let cat=WEAPONS[sel.weapon].cat;
function change(k,v){sel[k]=v;tidy();save();snd.click();if(k==='animal'){showPreview()}else if(k!=='weapon'&&k!=='mode'){buildWorld();showPreview()}renderMenu()}
function renderMenu(){const PL=PLACES[sel.place];chips('mPlace',Object.entries(PLACES).map(([k,p])=>[k,p.n,p.where]),sel.place,v=>change('place',v));
  chips('mMode',[['level','One animal','Five heart shots win'],['free','Free range','Any species counts']],sel.mode,v=>change('mode',v));$('mAnimalBox').hidden=free();$('mFree').hidden=!free();$('mFree').textContent=`Everything here is fair game: ${PL.animals.map(i=>low(SPECIES[i].n)).join(', ')}. No wrong-species penalty. Hunt as long as you like and end it from the pause screen.${book['free/'+sel.place]?' Best score: '+book['free/'+sel.place].score+'.':''}`;
  chips('mAnimal',PL.animals.map(i=>[i,SPECIES[i].n,book[sel.place+'/'+i]?'Won, best '+book[sel.place+'/'+i].score:'']),sel.animal,v=>change('animal',v));
  chips('mSeason',PL.seasons.map(s=>[s,SEASONS[s]]),sel.season,v=>change('season',v));chips('mWeather',weathersFor(sel.place,sel.season).map(s=>[s,WEATHERS[s]]),sel.weather,v=>change('weather',v));chips('mTime',Object.entries(TIMES),sel.time,v=>change('time',v));
  chips('mCat',CATS.map(c=>[c,c]),cat,v=>{cat=v;change('weapon',Object.keys(WEAPONS).find(k=>WEAPONS[k].cat===v))});chips('mWeapon',Object.entries(WEAPONS).filter(([,w])=>w.cat===cat).map(([k,w])=>[k,w.n]),sel.weapon,v=>change('weapon',v));
  weaponCard();const won=Object.keys(book).filter(k=>!k.startsWith('free/')).length,tot=Object.values(PLACES).reduce((a,p)=>a+p.animals.length,0);$('mBook').textContent=`${won} of ${tot} levels won`;$('mName').textContent=free()?'Free range':SPECIES[sel.animal].n;$('mWhere').textContent=`${PL.n}, ${PL.where}`;$('mGuide').checked=opts.guide;$('mMute').checked=!opts.mute;$('mAttack').checked=opts.attack}
function fit(w,s){const need=SIZE[s.size][w.arrow?2:1],E=v=>energy(w.gr,v),nm=low(s.n),m=E(w.v)*(w.pel||1);let good=0,marg=0;
  if(w.sim&&s.size==='small'){good=40;marg=50}else for(const p of w.line??=flight(w,Array.from({length:60},(_,i)=>(i+1)*5))){const e=w.pel?E(p.v)*w.pel*(1-Math.exp(-.5*((s.L*.2)/(w.cone/1.55*p.yd*YD))**2)):E(p.v);if(e>=need)good=p.yd;if(e>=need*MIN)marg=p.yd}
  const cap=v=>Math.min(v,w.eff);if(!w.arrow&&s.size==='small'&&!w.sim&&m>900)return['Too much gun',`It will work, but on ${nm} it earns half points.`];if(!marg)return['Too light',`Even a heart-line shot on ${nm} won’t reach the vitals.`];
  if(good>=w.eff*.6)return['Good match',`Quick takedown on ${nm} with a heart shot out to about ${cap(good)} yards.`];return['Marginal',`On ${nm}, ${good?`quick takedown inside ${cap(good)} yards, then `:''}a heart shot still works to about ${cap(marg)} yards, but expect a longer blood trail.`]}
function weaponCard(){const w=WEAPONS[sel.weapon],E=v=>energy(w.gr,v),m=E(w.v)*(w.pel||1),ds=w.eff<=25?[10,15,20,25]:w.eff<=40?[10,20,30,40]:w.eff<=50?[20,30,40,50]:w.eff<=75?[25,50,75,100]:w.eff<=175?[50,100,150,200]:[100,200,300,400],f=flight(w,ds);let[v,t]=fit(w,SPECIES[sel.animal]);
  if(free()){const by={};for(const i of PLACES[sel.place].animals)(by[fit(w,SPECIES[i])[0]]??=[]).push(low(SPECIES[i].n));v=by['Good match']?'Good match':by.Marginal?'Marginal':'Too light';t=[['Good match','Good for'],['Marginal','Marginal on'],['Too much gun','More than needed for'],['Too light','Too light for']].filter(([k])=>by[k]).map(([k,n])=>`${n} ${by[k].join(', ')}.`).join(' ')}
  $('card').innerHTML=`<h3>${esc(w.n)}</h3><dl><div><dt>Ammunition</dt><dd>${esc(w.ammo)}${/arrow|bolt|pellets/.test(w.dia)?w.pel?', '+esc(w.dia):'':', '+esc(w.dia)}</dd></div><div><dt>Muzzle speed</dt><dd>${w.v.toLocaleString()} fps</dd></div><div><dt>Energy</dt><dd>${Math.round(m).toLocaleString()} ft-lb${w.pel?' in total':''}</dd></div><div><dt>Effective range</dt><dd>${w.eff} yards</dd></div><div><dt>Typical group</dt><dd>${(w.moa*1.047*Math.min(w.eff,100)/100).toFixed(1)} in at ${Math.min(w.eff,100)} yd</dd></div><div><dt>Loads</dt><dd>${w.mag===1?`Single shot, ${w.load} s to reload`:`${w.mag} rounds, ${w.load} s to reload`}</dd></div></dl>
  <table><thead><tr><th>Yards</th><th>Speed</th><th>Energy</th><th>Drop</th></tr></thead><tbody>${f.map(p=>`<tr class="${p.yd>w.eff?'far':''}"><td>${p.yd}</td><td>${Math.round(p.v)}</td><td>${w.pel?(E(p.v)<10?E(p.v).toFixed(1):Math.round(E(p.v)))+' each':Math.round(E(p.v))}</td><td>${Math.abs(p.inch)<.05?'0':(p.inch>0?'+':'−')+Math.abs(p.inch).toFixed(1)} in</td></tr>`).join('')}</tbody></table><p class="zero">Sighted in at ${w.zero} yards. Drop is measured from where you aim${f.some(p=>p.yd>w.eff)?'; faded rows are past effective range':''}.</p><p class="fit" data-v="${v}">${free()?'':`<b>${v}.</b> `}${esc(t)}</p>`}

/* ---------- input ---------- */
const cv=$('view'),turnBy=(dx,dy,k)=>{const s=k/(P.zoom||1);P.yaw+=dx*s;P.pitch=clamp(P.pitch-dy*s,-1.35,1.3)};
addEventListener('keydown',e=>{if(e.target.matches?.('input,select'))return;if(mode==='hunt'){keys[e.code]=1;if(e.repeat)return;if(e.code==='Space'){fire();e.preventDefault()}if(e.code==='KeyC'||e.code==='ControlLeft')setCrouch(!P.crouched);if(e.code==='KeyQ'||e.code==='KeyF')setSigns(!P.signs);if(e.code==='KeyE')setAim(!P.aiming);if(e.code==='KeyR')reload();if(e.code==='KeyZ')P.zi=(P.zi+1)%weapon.zoom.length;if(e.code==='Escape'||e.code==='KeyP')pause();if(/^Arrow|Tab/.test(e.code))e.preventDefault()}else if(mode==='pause'&&(e.code==='Escape'||e.code==='KeyP'))resume()});
addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
document.addEventListener('pointerlockchange',()=>{const was=locked;locked=document.pointerLockElement===cv;if(was&&!locked&&mode==='hunt')pause()});document.addEventListener('pointerlockerror',()=>{noLock=true});document.addEventListener('visibilitychange',()=>document.hidden&&pause());
addEventListener('mousemove',e=>{if(locked&&mode==='hunt')turnBy(e.movementX,e.movementY,.0022)});
cv.addEventListener('contextmenu',e=>e.preventDefault());cv.addEventListener('wheel',e=>{if(mode==='hunt'&&P.aiming)P.zi=clamp(P.zi+(e.deltaY<0?1:-1),0,weapon.zoom.length-1)},{passive:true});
let drag=null;cv.addEventListener('pointerdown',e=>{if(mode!=='hunt')return;snd.on();if(e.pointerType==='mouse'){if(locked){if(e.button===0)fire();if(e.button===2)setAim(!P.aiming)}else if(!noLock)grab();else if(e.button===2)setAim(!P.aiming);else{drag={x:e.clientX,y:e.clientY,m:0};cv.setPointerCapture(e.pointerId)}return}
  cv.setPointerCapture(e.pointerId);if(e.clientX<W*.45&&stick.id===null&&e.clientY>H*.35){Object.assign(stick,{id:e.pointerId,ox:e.clientX,oy:e.clientY,x:0,y:0,run:false});const s=$('stick');s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.hidden=false}else if(look.id===null){look.id=e.pointerId;look.x=e.clientX;look.y=e.clientY}});
cv.addEventListener('pointermove',e=>{if(mode!=='hunt')return;if(drag&&e.pointerType==='mouse'){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;turnBy(dx,dy,.004);return}
  if(e.pointerId===stick.id){const dx=e.clientX-stick.ox,dy=e.clientY-stick.oy,d=Math.hypot(dx,dy),m=52,k=d>m?m/d:1;stick.x=dx*k/m;stick.y=dy*k/m;stick.run=d>m*1.45;$('knob').style.transform=`translate(${dx*k}px,${dy*k}px)`;$('stick').classList.toggle('run',stick.run)}else if(e.pointerId===look.id){turnBy(e.clientX-look.x,e.clientY-look.y,.0056);look.x=e.clientX;look.y=e.clientY}});
const up=e=>{if(drag&&e.pointerType==='mouse'){if(drag.m<5)fire();drag=null}if(e.pointerId===stick.id){stick.id=null;stick.x=stick.y=0;$('stick').hidden=true;$('knob').style.transform=''}if(e.pointerId===look.id)look.id=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
const press=(id,fn)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();snd.on();fn()});press('bFire',fire);press('bAim',()=>setAim(!P.aiming));press('bCrouch',()=>setCrouch(!P.crouched));press('bSigns',()=>setSigns(!P.signs));press('bZoom',()=>P.zi=(P.zi+1)%weapon.zoom.length);
$('bPause').onclick=pause;$('pGo').onclick=resume;$('pQuit').onclick=toMenu;$('mGo').onclick=go;$('rAgain').onclick=()=>{$('result').hidden=true;go()};$('pEnd').onclick=()=>{mode='hunt';$('pause').hidden=true;finish('end')};$('rMenu').onclick=toMenu;$('rKeep').onclick=resume;
$('mGuide').onchange=e=>{opts.guide=e.target.checked;save()};$('mAttack').onchange=e=>{opts.attack=e.target.checked;save()};$('mMute').onchange=e=>{opts.mute=!e.target.checked;save();if(!opts.mute)snd.on();snd.weather()};
addEventListener('resize',resize);

/* ---------- loop ---------- */
let last=performance.now(),acc=0,fr=0,lvl=0;
function tick(dt){world.windU&&(0);if(mode==='hunt'){time+=dt;G.t+=dt;stepPlayer(dt);stepHerds(dt);for(const a of animals)stepAnimal(a,dt);stepShots(dt);stepGun(dt);readSign(dt);drawStealth(dt);for(const L of Object.values(world.layers))L.u.value=lerp(L.u.value,P.signs&&(isT(L.id)||L.kind==='blood')?1:0,Math.min(1,dt*7));if((G.ex=(G.ex||0)-dt)<0){G.ex=2;world.expire(time)}if(Math.random()<dt*.09&&animals.length){const a=pick(animals);if(!a.wound&&a.st!=='dead'&&!a.alert&&(a.d||999)<170){const r=Math.atan2(a.z-P.p.z,a.x-P.p.x)-P.yaw;snd.call(a.id,a.d,Math.sin(r)*.9)}}if((G.fur=(G.fur||0)-dt)<0){G.fur=.25;for(const a of animals)a.fd=Math.hypot(a.x-P.p.x,a.z-P.p.z);animals.filter(a=>!a.gone&&a.s.fur).sort((x,y)=>x.fd-y.fd).forEach((a,i)=>setFur(a.o,i<(touch?1:2)&&a.fd<(touch?5:8)))}if(Math.random()<dt*.12&&['clear','wind','fog'].includes(sel.weather))snd.bird()}
  else if(mode==='menu')stepMenu(dt);else for(const a of animals)if(mode==='over')stepAnimal(a,dt);
  flash.intensity*=Math.exp(-dt*22);smoke=smoke.filter(s=>{s.t+=dt;s.m.scale.setScalar(1+s.t*2.2);s.m.position.x+=Math.cos(world.wind.a)*world.wind.s*.25*dt;s.m.position.z+=Math.sin(world.wind.a)*world.wind.s*.25*dt;s.m.material.opacity=.5*(1-s.t/2.6);if(s.t>2.6){scene.remove(s.m);return false}return true});
  world.update(dt,cam.position,mode==='menu'?mt:time)}
function draw(){post.render(scene,cam,world);drawHud()}
function loop(n){if(window.__stop)return;requestAnimationFrame(loop);const dt=Math.min(.05,(n-last)/1000);const raw=n-last;last=n;if(mode!=='pause')tick(dt);draw();
  if(mode==='hunt'&&raw<400){acc+=raw;if(++fr>=90){const ms=acc/fr;acc=fr=0;if(ms>30&&lvl<3){lvl++;if(lvl===1){quality.pr=Math.min(quality.pr,1.1);gl.setPixelRatio(quality.pr);resize()}if(lvl===2){post.on=false;for(const a of animals)setFur(a.o,false);world.sun.castShadow=false;quality.shadows=false}if(lvl===3){quality.grassDist=48;gl.setPixelRatio(.8);resize()}}}}}
resize();buildWorld();showPreview();renderMenu();document.body.dataset.mode='menu';$('load').remove();requestAnimationFrame(loop);
document.fonts?.ready.then(()=>renderMenu());
window.__g={sel,P,get G(){return G},get animals(){return animals},get world(){return world},get shots(){return shots},get mode(){return mode},opts,charge,tick,draw,start,fire,setAim,setSigns,setCrouch,toMenu,change,strike,gl,cam,resize,finish,get weapon(){return weapon},get gun(){return gun}};
}
