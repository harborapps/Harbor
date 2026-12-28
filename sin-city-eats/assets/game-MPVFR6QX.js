import{c as Gr,d as jc,e as th,f as eh,g as nh,h as $e,i as Vr,j as ih,k as xl,l as sh}from"./chunk-ENNDVDSB.js";var zh=0,sc=1,Oh=2;var rc=1,Zo=2,Ln=3,Hn=0,Ne=1,Oe=2,Mn=0,xi=1,bn=2,oc=3,ac=4,kh=5,ni=100,Hh=101,Gh=102,Vh=103,Wh=104,Xh=200,qh=201,Yh=202,Zh=203,_o=204,yo=205,$h=206,Jh=207,Kh=208,Qh=209,jh=210,tu=211,eu=212,nu=213,iu=214,$o=0,Jo=1,Ko=2,_i=3,Qo=4,jo=5,ta=6,ea=7,lc=0,su=1,ru=2,Vn=0,na=1,ia=2,sa=3,ys=4,ra=5,oa=6,aa=7;var cc=300,Li=301,Di=302,la=303,ca=304,Tr=306,os=1e3,ei=1001,vo=1002,Je=1003,ou=1004;var Ar=1005;var _n=1006,ha=1007;var ri=1008;var Sn=1009,hc=1010,uc=1011,vs=1012,ua=1013,oi=1014,En=1015,Ke=1016,fa=1017,da=1018,Ms=1020,fc=35902,dc=35899,pc=1021,mc=1022,fn=1023,as=1026,bs=1027,pa=1028,ma=1029,gc=1030,ga=1031;var xa=1033,Rr=33776,Cr=33777,Ir=33778,Pr=33779,_a=35840,ya=35841,va=35842,Ma=35843,ba=36196,Sa=37492,Ea=37496,wa=37808,Ta=37809,Aa=37810,Ra=37811,Ca=37812,Ia=37813,Pa=37814,La=37815,Da=37816,Ua=37817,Na=37818,Fa=37819,Ba=37820,za=37821,Oa=36492,ka=36494,Ha=36495,Ga=36283,Va=36284,Wa=36285,Xa=36286;var Ys=2300,Mo=2301,xo=2302,Xl=2400,ql=2401,Yl=2402;var au=3200,lu=3201;var xc=0,cu=1,Wn="",Ve="srgb",yi="srgb-linear",Zs="linear",oe="srgb";var mi=7680;var Zl=519,hu=512,uu=513,fu=514,_c=515,du=516,pu=517,mu=518,gu=519,$l=35044;var yc="300 es",xn=2e3,$s=2001;var Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,Vs=Math.PI/180,vi=180/Math.PI;function Ui(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function vc(s,t){return(s%t+t)%t}function Sf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Ef(s,t,e){return s!==t?(e-s)/(t-s):0}function Ws(s,t,e){return(1-e)*s+e*t}function wf(s,t,e,n){return Ws(s,t,1-Math.exp(-e*n))}function Tf(s,t=1){return t-Math.abs(vc(s,t*2)-t)}function Af(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Rf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Cf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function If(s,t){return s+Math.random()*(t-s)}function Pf(s){return s*(.5-Math.random())}function Lf(s){s!==void 0&&(rh=s);let t=rh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Df(s){return s*Vs}function Uf(s){return s*vi}function Nf(s){return(s&s-1)===0&&s!==0}function Ff(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Bf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function zf(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*p,a*c);break;case"YZY":s.set(l*p,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*p,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ss(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var qa={DEG2RAD:Vs,RAD2DEG:vi,generateUUID:Ui,clamp:Zt,euclideanModulo:vc,mapLinear:Sf,inverseLerp:Ef,lerp:Ws,damp:wf,pingpong:Tf,smoothstep:Af,smootherstep:Rf,randInt:Cf,randFloat:If,randFloatSpread:Pf,seededRandom:Lf,degToRad:Df,radToDeg:Uf,isPowerOfTwo:Nf,ceilPowerOfTwo:Ff,floorPowerOfTwo:Bf,setQuaternionFromProperEuler:zf,normalize:Ge,denormalize:ss},nt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==p||c!==d||h!==m){let g=1-a,f=l*p+c*d+h*m+u*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let S=Math.sqrt(v),E=Math.atan2(S,f*y);g=Math.sin(g*E)/S,a=Math.sin(a*E)/S}let _=a*y;if(l=l*g+p*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*p,t[e+1]=l*m+h*p+c*u-a*d,t[e+2]=c*m+h*d+a*p-l*u,t[e+3]=h*m-a*u-l*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),d=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new P,oh=new nn,Gt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],m=n[8],x=i[0],g=i[3],f=i[6],y=i[1],v=i[4],_=i[7],S=i[2],E=i[5],A=i[8];return r[0]=o*x+a*y+l*S,r[3]=o*g+a*v+l*E,r[6]=o*f+a*_+l*A,r[1]=c*x+h*y+u*S,r[4]=c*g+h*v+u*E,r[7]=c*f+h*_+u*A,r[2]=p*x+d*y+m*S,r[5]=p*g+d*v+m*E,r[8]=p*f+d*_+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,d=c*r-o*l,m=e*u+n*p+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=p*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yl.makeScale(t,e)),this}rotate(t){return this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Gt;function Mc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xu(){let s=Js("canvas");return s.style.display="block",s}var ah={};function ls(s){s in ah||(ah[s]=!0,console.warn(s))}function _u(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lh=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Of(){let s={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Zs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yi]:{primaries:t,whitePoint:n,transfer:Zs,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),s}var ee=Of();function kn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xi,bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=Js("canvas")),Xi.width=t.width,Xi.height=t.height;let i=Xi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=kn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(kn(e[n]/255)*255):e[n]=kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,cs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(vl(i[o].image)):r.push(vl(i[o]))}else r=vl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function vl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hf=0,Ml=new P,Xe=class s extends Gn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ei,i=ei,r=_n,o=ri,a=fn,l=Sn,c=s.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ui(),this.name="",this.source=new cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=cc;Xe.DEFAULT_ANISOTROPY=1;var ce=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],m=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,S=(f+1)/2,E=(h+p)/4,A=(u+x)/4,I=(m+g)/4;return v>_&&v>S?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=A/n):_>S?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=E/i,r=I/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=I/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(p-h)/y,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},So=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new Xe(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new cs(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends So{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ks=class extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),Xr.subVectors(this.max,Us),qi.subVectors(t.a,Us),Yi.subVectors(t.b,Us),Zi.subVectors(t.c,Us),Zn.subVectors(Yi,qi),$n.subVectors(Zi,Yi),ui.subVectors(qi,Zi);let e=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-ui.z,ui.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,ui.z,0,-ui.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-ui.y,ui.x,0];return!bl(e,qi,Yi,Zi,Xr)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,qi,Yi,Zi,Xr))?!1:(qr.crossVectors(Zn,$n),e=[qr.x,qr.y,qr.z],bl(e,qi,Yi,Zi,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Nn=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,Wr=new Rn,qi=new P,Yi=new P,Zi=new P,Zn=new P,$n=new P,ui=new P,Us=new P,Xr=new P,qr=new P,fi=new P;function bl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){fi.fromArray(s,r);let a=i.x*Math.abs(fi.x)+i.y*Math.abs(fi.y)+i.z*Math.abs(fi.z),l=t.dot(fi),c=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gf=new Rn,Ns=new P,Sl=new P,Cn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ns,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(Sl)),this.expandByPoint(Ns.copy(t.center).sub(Sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fn=new P,El=new P,Yr=new P,Jn=new P,wl=new P,Zr=new P,Tl=new P,hs=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){El.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(El);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yr),a=Jn.dot(this.direction),l=-Jn.dot(Yr),c=Jn.lengthSq(),h=Math.abs(1-o*o),u,p,d,m;if(h>0)if(u=o*l-a,p=o*a-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let x=1/h;u*=x,p*=x,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(El).addScaledVector(Yr,p),d}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,i,r){wl.subVectors(e,t),Zr.subVectors(n,t),Tl.crossVectors(wl,Zr);let o=this.direction.dot(Tl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,t);let l=a*this.direction.dot(Zr.crossVectors(Jn,Zr));if(l<0)return null;let c=a*this.direction.dot(wl.cross(Jn));if(c<0||l+c>o)return null;let h=-a*Jn.dot(Tl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,p,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,p,d,m,x,g)}set(t,e,n,i,r,o,a,l,c,h,u,p,d,m,x,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),o=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,d=l*u,m=c*h,x=c*u;e[0]=p+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,d=l*u,m=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vf,t,Wf)}lookAt(t,e,n){let i=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Kn.crossVectors(n,tn),Kn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Kn.crossVectors(n,tn)),Kn.normalize(),$r.crossVectors(tn,Kn),i[0]=Kn.x,i[4]=$r.x,i[8]=tn.x,i[1]=Kn.y,i[5]=$r.y,i[9]=tn.y,i[2]=Kn.z,i[6]=$r.z,i[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],m=n[2],x=n[6],g=n[10],f=n[14],y=n[3],v=n[7],_=n[11],S=n[15],E=i[0],A=i[4],I=i[8],b=i[12],M=i[1],C=i[5],F=i[9],B=i[13],L=i[2],N=i[6],D=i[10],G=i[14],O=i[3],Z=i[7],st=i[11],lt=i[15];return r[0]=o*E+a*M+l*L+c*O,r[4]=o*A+a*C+l*N+c*Z,r[8]=o*I+a*F+l*D+c*st,r[12]=o*b+a*B+l*G+c*lt,r[1]=h*E+u*M+p*L+d*O,r[5]=h*A+u*C+p*N+d*Z,r[9]=h*I+u*F+p*D+d*st,r[13]=h*b+u*B+p*G+d*lt,r[2]=m*E+x*M+g*L+f*O,r[6]=m*A+x*C+g*N+f*Z,r[10]=m*I+x*F+g*D+f*st,r[14]=m*b+x*B+g*G+f*lt,r[3]=y*E+v*M+_*L+S*O,r[7]=y*A+v*C+_*N+S*Z,r[11]=y*I+v*F+_*D+S*st,r[15]=y*b+v*B+_*G+S*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],d=t[14],m=t[3],x=t[7],g=t[11],f=t[15];return m*(+r*l*u-i*c*u-r*a*p+n*c*p+i*a*d-n*l*d)+x*(+e*l*d-e*c*p+r*o*p-i*o*d+i*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*p+i*o*u-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],d=t[11],m=t[12],x=t[13],g=t[14],f=t[15],y=u*g*c-x*p*c+x*l*d-a*g*d-u*l*f+a*p*f,v=m*p*c-h*g*c-m*l*d+o*g*d+h*l*f-o*p*f,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*f+o*u*f,S=m*u*l-h*x*l-m*a*p+o*x*p+h*a*g-o*u*g,E=e*y+n*v+i*_+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=y*A,t[1]=(x*p*r-u*g*r-x*i*d+n*g*d+u*i*f-n*p*f)*A,t[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*f+n*l*f)*A,t[3]=(u*l*r-a*p*r-u*i*c+n*p*c+a*i*d-n*l*d)*A,t[4]=v*A,t[5]=(h*g*r-m*p*r+m*i*d-e*g*d-h*i*f+e*p*f)*A,t[6]=(m*l*r-o*g*r-m*i*c+e*g*c+o*i*f-e*l*f)*A,t[7]=(o*p*r-h*l*r+h*i*c-e*p*c-o*i*d+e*l*d)*A,t[8]=_*A,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*f-e*u*f)*A,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*f+e*a*f)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=S*A,t[13]=(h*x*i-m*u*i+m*n*p-e*x*p-h*n*g+e*u*g)*A,t[14]=(m*a*i-o*x*i-m*n*l+e*x*l+o*n*g-e*a*g)*A,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*p+e*a*p)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,d=r*h,m=r*u,x=o*h,g=o*u,f=a*u,y=l*c,v=l*h,_=l*u,S=n.x,E=n.y,A=n.z;return i[0]=(1-(x+f))*S,i[1]=(d+_)*S,i[2]=(m-v)*S,i[3]=0,i[4]=(d-_)*E,i[5]=(1-(p+f))*E,i[6]=(g+y)*E,i[7]=0,i[8]=(m+v)*A,i[9]=(g-y)*A,i[10]=(1-(p+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=$i.set(i[0],i[1],i[2]).length(),o=$i.set(i[4],i[5],i[6]).length(),a=$i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],mn.copy(this);let c=1/r,h=1/o,u=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),p=(e+t)/(e-t),d=(n+i)/(n-i),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===xn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$s)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),d=-(n+i)/(n-i),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===xn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===$s)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$i=new P,mn=new $t,Vf=new P(0,0,0),Wf=new P(1,1,1),Kn=new P,$r=new P,tn=new P,hh=new $t,uh=new nn,qe=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xf=0,fh=new P,Ji=new nn,Bn=new $t,Jr=new P,Fs=new P,qf=new P,Yf=new nn,dh=new P(1,0,0),ph=new P(0,1,0),mh=new P(0,0,1),gh={type:"added"},Zf={type:"removed"},Ki={type:"childadded",child:null},Al={type:"childremoved",child:null},ve=class s extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new qe,n=new nn,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Gt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(dh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Fs,Jr,this.up):Bn.lookAt(Jr,Fs,this.up),this.quaternion.setFromRotationMatrix(Bn),i&&(Bn.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ve.DEFAULT_UP=new P(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new P,zn=new P,Rl=new P,On=new P,Qi=new P,ji=new P,xh=new P,Cl=new P,Il=new P,Pl=new P,Ll=new ce,Dl=new ce,Ul=new ce,ti=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){gn.subVectors(i,e),zn.subVectors(n,e),Rl.subVectors(t,e);let o=gn.dot(gn),a=gn.dot(zn),l=gn.dot(Rl),c=zn.dot(zn),h=zn.dot(Rl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,m=(o*h-a*l)*p;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(o,On.y),l.addScaledVector(a,On.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ll.setScalar(0),Dl.setScalar(0),Ul.setScalar(0),Ll.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,n),Ul.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Ul,r.z),o}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),zn.subVectors(t,e),gn.cross(zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),gn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Qi.subVectors(i,n),ji.subVectors(r,n),Cl.subVectors(t,n);let l=Qi.dot(Cl),c=ji.dot(Cl);if(l<=0&&c<=0)return e.copy(n);Il.subVectors(t,i);let h=Qi.dot(Il),u=ji.dot(Il);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Qi,o);Pl.subVectors(t,r);let d=Qi.dot(Pl),m=ji.dot(Pl);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ji,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return xh.subVectors(r,i),a=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(xh,a);let f=1/(g+x+p);return o=x*f,a=p*f,e.copy(n).addScaledVector(Qi,o).addScaledVector(ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Nl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=vc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Nl(o,r,t+1/3),this.g=Nl(o,r,t),this.b=Nl(o,r,t-1/3)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ee.workingToColorSpace(ze.copy(this),t),Math.round(Zt(ze.r*255,0,255))*65536+Math.round(Zt(ze.g*255,0,255))*256+Math.round(Zt(ze.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(ze.copy(this),e);let n=ze.r,i=ze.g,r=ze.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ve){ee.workingToColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,i=ze.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Kr);let n=Ws(Qn.h,Kr.h,e),i=Ws(Qn.s,Kr.s,e),r=Ws(Qn.l,Kr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new gt;gt.NAMES=yu;var $f=0,In=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=xi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=yo,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=_i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==yo&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},se=class extends In{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Re=new P,Qr=new nt,Jf=0,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$l,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$l&&(t.usage=this.usage),t}};var js=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kf=0,hn=new $t,Fl=new ve,ts=new P,en=new Rn,Bs=new Rn,Le=new P,ae=class s extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mc(t)?tr:js)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return Fl.lookAt(t),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(en.min,Bs.min),en.expandByPoint(Le),Le.addVectors(en.max,Bs.max),en.expandByPoint(Le)):(en.expandByPoint(Bs.min),en.expandByPoint(Bs.max))}en.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(ts.fromBufferAttribute(t,c),Le.add(ts)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new P,l[I]=new P;let c=new P,h=new P,u=new P,p=new nt,d=new nt,m=new nt,x=new P,g=new P;function f(I,b,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(p),m.sub(p);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[I].add(x),a[b].add(x),a[M].add(x),l[I].add(g),l[b].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,b=y.length;I<b;++I){let M=y[I],C=M.start,F=M.count;for(let B=C,L=C+F;B<L;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let v=new P,_=new P,S=new P,E=new P;function A(I){S.fromBufferAttribute(i,I),E.copy(S);let b=a[I];v.copy(b),v.sub(S.multiplyScalar(S.dot(b))).normalize(),_.crossVectors(E,b);let C=_.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,C)}for(let I=0,b=y.length;I<b;++I){let M=y[I],C=M.start,F=M.count;for(let B=C,L=C+F;B<L;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let p=0,d=t.count;p<d;p+=3){let m=t.getX(p+0),x=t.getX(p+1),g=t.getX(p+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let f=0;f<h;f++)p[m++]=c[d++]}return new ye(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=new $t,di=new hs,jr=new Cn,yh=new P,to=new P,eo=new P,no=new P,Bl=new P,io=new P,vh=new P,so=new P,Kt=class extends ve{constructor(t=new ae,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Bl.fromBufferAttribute(u,t),o?io.addScaledVector(Bl,h):io.addScaledVector(Bl.sub(e),h))}e.add(io)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(jr.containsPoint(di.origin)===!1&&(di.intersectSphere(jr,yh)===null||di.origin.distanceToSquared(yh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),di.copy(t.ray).applyMatrix4(_h),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=p.length;m<x;m++){let g=p[m],f=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=v;_<S;_+=3){let E=a.getX(_),A=a.getX(_+1),I=a.getX(_+2);i=ro(this,f,t,n,c,h,u,E,A,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,f=x;g<f;g+=3){let y=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);i=ro(this,o,t,n,c,h,u,y,v,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=p.length;m<x;m++){let g=p[m],f=o[g.materialIndex],y=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=v;_<S;_+=3){let E=_,A=_+1,I=_+2;i=ro(this,f,t,n,c,h,u,E,A,I),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,f=x;g<f;g+=3){let y=g,v=g+1,_=g+2;i=ro(this,o,t,n,c,h,u,y,v,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Qf(s,t,e,n,i,r,o,a){let l;if(t.side===Ne?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Hn,a),l===null)return null;so.copy(a),so.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(so);return c<e.near||c>e.far?null:{distance:c,point:so.clone(),object:s}}function ro(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,to),s.getVertexPosition(l,eo),s.getVertexPosition(c,no);let h=Qf(s,t,e,n,to,eo,no,vh);if(h){let u=new P;ti.getBarycoord(vh,to,eo,no,u),i&&(h.uv=ti.getInterpolatedAttribute(i,a,l,c,u,new nt)),r&&(h.uv1=ti.getInterpolatedAttribute(r,a,l,c,u,new nt)),o&&(h.normal=ti.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new P,materialIndex:0};ti.getNormal(to,eo,no,p.normal),h.face=p,h.barycoord=u}return h}var Vt=class s extends ae{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function m(x,g,f,y,v,_,S,E,A,I,b){let M=_/A,C=S/I,F=_/2,B=S/2,L=E/2,N=A+1,D=I+1,G=0,O=0,Z=new P;for(let st=0;st<D;st++){let lt=st*C-B;for(let wt=0;wt<N;wt++){let qt=wt*M-F;Z[x]=qt*y,Z[g]=lt*v,Z[f]=L,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[f]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(wt/A),u.push(1-st/I),G+=1}}for(let st=0;st<I;st++)for(let lt=0;lt<A;lt++){let wt=p+lt+N*st,qt=p+lt+N*(st+1),re=p+(lt+1)+N*(st+1),Qt=p+(lt+1)+N*st;l.push(wt,qt,Qt),l.push(qt,re,Qt),O+=6}a.addGroup(d,O,b),d+=O,p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ni(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ke(s){let t={};for(let e=0;e<s.length;e++){let n=Ni(s[e]);for(let i in n)t[i]=n[i]}return t}function jf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Xn={clone:Ni,merge:ke},td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends In{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},er=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new P,Mh=new nt,bh=new nt,De=class extends er{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vi*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,Mh,bh),e.subVectors(bh,Mh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},es=-90,ns=1,wo=class extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new De(es,ns,t,e);i.layers=this.layers,this.add(i);let r=new De(es,ns,t,e);r.layers=this.layers,this.add(r);let o=new De(es,ns,t,e);o.layers=this.layers,this.add(o);let a=new De(es,ns,t,e);a.layers=this.layers,this.add(a);let l=new De(es,ns,t,e);l.layers=this.layers,this.add(l);let c=new De(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,p,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nr=class extends Xe{constructor(t=[],e=Li,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},To=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new nr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Vt(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Mn});r.uniforms.tEquirect.value=e;let o=new Kt(i,r),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=_n),new wo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},We=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},nd={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ir=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new gt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fs=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ao=class extends Xe{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Je,h=Je,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class extends ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},is=new $t,Sh=new $t,oo=[],Eh=new Rn,id=new $t,zs=new Kt,Os=new Cn,sn=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,id)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Eh.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(Eh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Os.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Os)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(n),t.ray.intersectsSphere(Os)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,is),Sh.multiplyMatrices(n,is),zs.matrixWorld=Sh,zs.raycast(t,oo);for(let o=0,a=oo.length;o<a;o++){let l=oo[o];l.instanceId=r,l.object=this,e.push(l)}oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ao(new Float32Array(i*this.count),i,this.count,pa,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zl=new P,sd=new P,rd=new Gt,An=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=zl.subVectors(n,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(zl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rd.getNormalMatrix(t),i=this.coplanarPoint(zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new Cn,od=new nt(.5,.5),ao=new P,ps=class{constructor(t=new An,e=new An,n=new An,i=new An,r=new An,o=new An){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],d=r[7],m=r[8],x=r[9],g=r[10],f=r[11],y=r[12],v=r[13],_=r[14],S=r[15];if(i[0].setComponents(c-o,d-h,f-m,S-y).normalize(),i[1].setComponents(c+o,d+h,f+m,S+y).normalize(),i[2].setComponents(c+a,d+u,f+x,S+v).normalize(),i[3].setComponents(c-a,d-u,f-x,S-v).normalize(),n)i[4].setComponents(l,p,g,_).normalize(),i[5].setComponents(c-l,d-p,f-g,S-_).normalize();else if(i[4].setComponents(c-l,d-p,f-g,S-_).normalize(),e===xn)i[5].setComponents(c+l,d+p,f+g,S+_).normalize();else if(e===$s)i[5].setComponents(l,p,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){pi.center.set(0,0,0);let e=od.distanceTo(t.center);return pi.radius=.7071067811865476+e,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ao.x=i.normal.x>0?t.max.x:t.min.x,ao.y=i.normal.y>0?t.max.y:t.min.y,ao.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ms=class extends In{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ro=new P,Co=new P,wh=new $t,ks=new hs,lo=new Cn,Ol=new P,Th=new P,Io=class extends ve{constructor(t=new ae,e=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ro.fromBufferAttribute(e,i-1),Co.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ro.distanceTo(Co);t.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),lo.radius+=r,t.ray.intersectsSphere(lo)===!1)return;wh.copy(i).invert(),ks.copy(t.ray).applyMatrix4(wh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let f=h.getX(x),y=h.getX(x+1),v=co(this,t,ks,l,f,y,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),f=co(this,t,ks,l,x,g,m-1);f&&e.push(f)}}else{let d=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let f=co(this,t,ks,l,x,x+1,x);f&&e.push(f)}if(this.isLineLoop){let x=co(this,t,ks,l,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function co(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Ro.fromBufferAttribute(a,i),Co.fromBufferAttribute(a,r),e.distanceSqToSegment(Ro,Co,Ol,Th)>n)return;Ol.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ol);if(!(c<t.near||c>t.far))return{distance:c,point:Th.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Ah=new P,Rh=new P,sr=class extends Io{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ah.fromBufferAttribute(e,i),Rh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ah.distanceTo(Rh);t.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var gs=class extends In{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ch=new $t,Jl=new hs,ho=new Cn,uo=new P,Mi=class extends ve{constructor(t=new ae,e=new gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;Ch.copy(i).invert(),Jl.copy(t.ray).applyMatrix4(Ch);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=p,x=d;m<x;m++){let g=c.getX(m);uo.fromBufferAttribute(u,g),Ih(uo,g,l,i,t,e,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=p,x=d;m<x;m++)uo.fromBufferAttribute(u,m),Ih(uo,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ih(s,t,e,n,i,r,o){let a=Jl.distanceSqToPoint(s);if(a<e){let l=new P;Jl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var bi=class extends Xe{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},rr=class extends Xe{constructor(t,e,n=oi,i,r,o,a=Je,l=Je,c,h=as,u=1){if(h!==as&&h!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},or=class extends Xe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},un=class s extends ae{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,d=2*u+p,m=n*2+r,x=i+1,g=new P,f=new P;for(let y=0;y<=m;y++){let v=0,_=0,S=0,E=0;if(y<=n){let b=y/n,M=b*Math.PI/2;_=-h-t*Math.cos(M),S=t*Math.sin(M),E=-t*Math.cos(M),v=b*u}else if(y<=n+r){let b=(y-n)/r;_=-h+b*e,S=t,E=0,v=u+b*p}else{let b=(y-n-r)/n,M=b*Math.PI/2;_=h+t*Math.sin(M),S=t*Math.cos(M),E=t*Math.sin(M),v=u+p+b*u}let A=Math.max(0,Math.min(1,v/d)),I=0;y===0?I=.5/i:y===m&&(I=-.5/i);for(let b=0;b<=i;b++){let M=b/i,C=M*Math.PI*2,F=Math.sin(C),B=Math.cos(C);f.x=-S*B,f.y=_,f.z=S*F,a.push(f.x,f.y,f.z),g.set(-S*B,E,S*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+I,A)}if(y>0){let b=(y-1)*x;for(let M=0;M<i;M++){let C=b+M,F=b+M+1,B=y*x+M,L=y*x+M+1;o.push(C,F,B),o.push(F,L,B)}}}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Si=class s extends ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},me=class s extends ae{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],d=[],m=0,x=[],g=n/2,f=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(p,3)),this.setAttribute("uv",new Ft(d,2));function y(){let _=new P,S=new P,E=0,A=(e-t)/n;for(let I=0;I<=r;I++){let b=[],M=I/r,C=M*(e-t)+t;for(let F=0;F<=i;F++){let B=F/i,L=B*l+a,N=Math.sin(L),D=Math.cos(L);S.x=C*N,S.y=-M*n+g,S.z=C*D,u.push(S.x,S.y,S.z),_.set(N,A,D).normalize(),p.push(_.x,_.y,_.z),d.push(B,1-M),b.push(m++)}x.push(b)}for(let I=0;I<i;I++)for(let b=0;b<r;b++){let M=x[b][I],C=x[b+1][I],F=x[b+1][I+1],B=x[b][I+1];(t>0||b!==0)&&(h.push(M,C,B),E+=3),(e>0||b!==r-1)&&(h.push(C,F,B),E+=3)}c.addGroup(f,E,0),f+=E}function v(_){let S=m,E=new nt,A=new P,I=0,b=_===!0?t:e,M=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,g*M,0),p.push(0,M,0),d.push(.5,.5),m++;let C=m;for(let F=0;F<=i;F++){let L=F/i*l+a,N=Math.cos(L),D=Math.sin(L);A.x=b*D,A.y=g*M,A.z=b*N,u.push(A.x,A.y,A.z),p.push(0,M,0),E.x=N*.5+.5,E.y=D*.5*M+.5,d.push(E.x,E.y),m++}for(let F=0;F<i;F++){let B=S+F,L=C+F;_===!0?h.push(L,L+1,B):h.push(L+1,L,B),I+=3}c.addGroup(f,I,_===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pn=class s extends me{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],p=n[i+1]-h,d=(o-h)/p;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new nt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new $t;for(let d=0;d<=t;d++){let m=d/t;i[d]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Zt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Zt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xs=class extends rn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends xs{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sc(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,i(o,a,p,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var fo=new P,kl=new Sc,Hl=new Sc,Gl=new Sc,Ei=class extends rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(fo.subVectors(i[0],i[1]).add(i[0]),c=fo);let u=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(fo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=fo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),kl.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,x,g),Hl.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,x,g),Gl.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(kl.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Hl.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Gl.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(kl.calc(l),Hl.calc(l),Gl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ph(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function ad(s,t){let e=1-s;return e*e*t}function ld(s,t){return 2*(1-s)*s*t}function cd(s,t){return s*s*t}function Xs(s,t,e,n){return ad(s,t)+ld(s,e)+cd(s,n)}function hd(s,t){let e=1-s;return e*e*e*t}function ud(s,t){let e=1-s;return 3*e*e*s*t}function fd(s,t){return 3*(1-s)*s*s*t}function dd(s,t){return s*s*s*t}function qs(s,t,e,n,i){return hd(s,t)+ud(s,e)+fd(s,n)+dd(s,i)}var ar=class extends rn{constructor(t=new nt,e=new nt,n=new nt,i=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new nt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,i.x,r.x,o.x,a.x),qs(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends rn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qs(t,i.x,r.x,o.x,a.x),qs(t,i.y,r.y,o.y,a.y),qs(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lr=class extends rn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends rn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cr=class extends rn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Xs(t,i.x,r.x,o.x),Xs(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends rn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Xs(t,i.x,r.x,o.x),Xs(t,i.y,r.y,o.y),Xs(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ph(a,l.x,c.x,h.x,u.x),Ph(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new nt().fromArray(i))}return this}},Uo=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Ei,CubicBezierCurve:ar,CubicBezierCurve3:Lo,EllipseCurve:xs,LineCurve:lr,LineCurve3:Do,QuadraticBezierCurve:cr,QuadraticBezierCurve3:hr,SplineCurve:ur}),No=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Uo[i.type]().fromJSON(i))}return this}},fr=class extends No{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new lr(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new cr(this.currentPoint.clone(),new nt(t,e),new nt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new ar(this.currentPoint.clone(),new nt(t,e),new nt(n,i),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ur(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new xs(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wi=class extends fr{constructor(t){super(t),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new fr().fromJSON(i))}return this}};function pd(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=vu(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=yd(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let p=e;p<i;p+=e){let d=s[p],m=s[p+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return dr(r,o,e,a,l,c,0),o}function vu(s,t,e,n,i){let r;if(i===Id(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Lh(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Lh(o/n|0,s[o],s[o+1],r);return r&&_s(r,r.next)&&(mr(r),r=r.next),r}function Ti(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(_s(e,e.next)||Ee(e.prev,e,e.next)===0)){if(mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function dr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Ed(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?gd(s,n,i,r):md(s)){t.push(l.i,s.i,c.i),mr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=xd(Ti(s),t),dr(s,t,e,n,i,r,2)):o===2&&_d(s,t,e,n,i,r):dr(Ti(s),t,e,n,i,r,1);break}}}function md(s){let t=s.prev,e=s,n=s.next;if(Ee(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),p=Math.max(i,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=d&&Gs(i,a,r,l,o,c,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gd(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ee(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,p=o.y,d=Math.min(a,l,c),m=Math.min(h,u,p),x=Math.max(a,l,c),g=Math.max(h,u,p),f=Kl(d,m,t,e,n),y=Kl(x,g,t,e,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=f&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Gs(a,h,l,u,c,p,v.x,v.y)&&Ee(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Gs(a,h,l,u,c,p,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=f;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Gs(a,h,l,u,c,p,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Gs(a,h,l,u,c,p,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function xd(s,t){let e=s;do{let n=e.prev,i=e.next.next;!_s(n,i)&&bu(n,e,e.next,i)&&pr(n,i)&&pr(i,n)&&(t.push(n.i,e.i,i.i),mr(e),mr(e.next),e=s=i),e=e.next}while(e!==s);return Ti(e)}function _d(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ad(o,a)){let l=Su(o,a);o=Ti(o,o.next),l=Ti(l,l.next),dr(o,t,e,n,i,r,0),dr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function yd(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=vu(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Td(c))}i.sort(vd);for(let r=0;r<i.length;r++)e=Md(i[r],e);return e}function vd(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Md(s,t){let e=bd(s,t);if(!e)return t;let n=Su(e,s);return Ti(n,n.next),Ti(e,e.next)}function bd(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(_s(s,e))return e;do{if(_s(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mu(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);pr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Sd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Sd(s,t){return Ee(s.prev,s,t.prev)<0&&Ee(t.next,s,s.next)<0}function Ed(s,t,e,n){let i=s;do i.z===0&&(i.z=Kl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wd(i)}function wd(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Kl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Td(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Mu(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Gs(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Mu(s,t,e,n,i,r,o,a)}function Ad(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Rd(s,t)&&(pr(s,t)&&pr(t,s)&&Cd(s,t)&&(Ee(s.prev,s,t.prev)||Ee(s,t.prev,t))||_s(s,t)&&Ee(s.prev,s,s.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function _s(s,t){return s.x===t.x&&s.y===t.y}function bu(s,t,e,n){let i=mo(Ee(s,t,e)),r=mo(Ee(s,t,n)),o=mo(Ee(e,n,s)),a=mo(Ee(e,n,t));return!!(i!==r&&o!==a||i===0&&po(s,e,t)||r===0&&po(s,n,t)||o===0&&po(e,s,n)||a===0&&po(e,t,n))}function po(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function mo(s){return s>0?1:s<0?-1:0}function Rd(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&bu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function pr(s,t){return Ee(s.prev,s,s.next)<0?Ee(s,t,s.next)>=0&&Ee(s,s.prev,t)>=0:Ee(s,t,s.prev)<0||Ee(s,s.next,t)<0}function Cd(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Su(s,t){let e=Ql(s.i,s.x,s.y),n=Ql(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lh(s,t,e,n){let i=Ql(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function mr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ql(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Id(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var jl=class{static triangulate(t,e,n=2){return pd(t,e,n)}},gi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Dh(t),Uh(n,t);let o=t.length;e.forEach(Dh);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Uh(n,e[l]);let a=jl.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Dh(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Uh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var gr=class s extends ae{constructor(t=new wi([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ft(i,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Pd,v,_=!1,S,E,A,I;f&&(v=f.getSpacedPoints(h),_=!0,p=!1,S=f.computeFrenetFrames(h,!1),E=new P,A=new P,I=new P),p||(g=0,d=0,m=0,x=0);let b=a.extractPoints(c),M=b.shape,C=b.holes;if(!gi.isClockWise(M)){M=M.reverse();for(let et=0,Q=C.length;et<Q;et++){let K=C[et];gi.isClockWise(K)&&(C[et]=K.reverse())}}function B(et){let K=10000000000000001e-36,J=et[0];for(let dt=1;dt<=et.length;dt++){let rt=dt%et.length,pt=et[rt],kt=pt.x-J.x,Ot=pt.y-J.y,R=kt*kt+Ot*Ot,w=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(J.x),Math.abs(J.y)),V=K*w*w;if(R<=V){et.splice(rt,1),dt--;continue}J=pt}}B(M),C.forEach(B);let L=C.length,N=M;for(let et=0;et<L;et++){let Q=C[et];M=M.concat(Q)}function D(et,Q,K){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(Q,K)}let G=M.length;function O(et,Q,K){let J,dt,rt,pt=et.x-Q.x,kt=et.y-Q.y,Ot=K.x-et.x,R=K.y-et.y,w=pt*pt+kt*kt,V=pt*R-kt*Ot;if(Math.abs(V)>Number.EPSILON){let q=Math.sqrt(w),tt=Math.sqrt(Ot*Ot+R*R),Y=Q.x-kt/q,It=Q.y+pt/q,ft=K.x-R/tt,At=K.y+Ot/tt,Rt=((ft-Y)*R-(At-It)*Ot)/(pt*R-kt*Ot);J=Y+pt*Rt-et.x,dt=It+kt*Rt-et.y;let ot=J*J+dt*dt;if(ot<=2)return new nt(J,dt);rt=Math.sqrt(ot/2)}else{let q=!1;pt>Number.EPSILON?Ot>Number.EPSILON&&(q=!0):pt<-Number.EPSILON?Ot<-Number.EPSILON&&(q=!0):Math.sign(kt)===Math.sign(R)&&(q=!0),q?(J=-kt,dt=pt,rt=Math.sqrt(w)):(J=pt,dt=kt,rt=Math.sqrt(w/2))}return new nt(J/rt,dt/rt)}let Z=[];for(let et=0,Q=N.length,K=Q-1,J=et+1;et<Q;et++,K++,J++)K===Q&&(K=0),J===Q&&(J=0),Z[et]=O(N[et],N[K],N[J]);let st=[],lt,wt=Z.concat();for(let et=0,Q=L;et<Q;et++){let K=C[et];lt=[];for(let J=0,dt=K.length,rt=dt-1,pt=J+1;J<dt;J++,rt++,pt++)rt===dt&&(rt=0),pt===dt&&(pt=0),lt[J]=O(K[J],K[rt],K[pt]);st.push(lt),wt=wt.concat(lt)}let qt;if(g===0)qt=gi.triangulateShape(N,C);else{let et=[],Q=[];for(let K=0;K<g;K++){let J=K/g,dt=d*Math.cos(J*Math.PI/2),rt=m*Math.sin(J*Math.PI/2)+x;for(let pt=0,kt=N.length;pt<kt;pt++){let Ot=D(N[pt],Z[pt],rt);Lt(Ot.x,Ot.y,-dt),J===0&&et.push(Ot)}for(let pt=0,kt=L;pt<kt;pt++){let Ot=C[pt];lt=st[pt];let R=[];for(let w=0,V=Ot.length;w<V;w++){let q=D(Ot[w],lt[w],rt);Lt(q.x,q.y,-dt),J===0&&R.push(q)}J===0&&Q.push(R)}}qt=gi.triangulateShape(et,Q)}let re=qt.length,Qt=m+x;for(let et=0;et<G;et++){let Q=p?D(M[et],wt[et],Qt):M[et];_?(A.copy(S.normals[0]).multiplyScalar(Q.x),E.copy(S.binormals[0]).multiplyScalar(Q.y),I.copy(v[0]).add(A).add(E),Lt(I.x,I.y,I.z)):Lt(Q.x,Q.y,0)}for(let et=1;et<=h;et++)for(let Q=0;Q<G;Q++){let K=p?D(M[Q],wt[Q],Qt):M[Q];_?(A.copy(S.normals[et]).multiplyScalar(K.x),E.copy(S.binormals[et]).multiplyScalar(K.y),I.copy(v[et]).add(A).add(E),Lt(I.x,I.y,I.z)):Lt(K.x,K.y,u/h*et)}for(let et=g-1;et>=0;et--){let Q=et/g,K=d*Math.cos(Q*Math.PI/2),J=m*Math.sin(Q*Math.PI/2)+x;for(let dt=0,rt=N.length;dt<rt;dt++){let pt=D(N[dt],Z[dt],J);Lt(pt.x,pt.y,u+K)}for(let dt=0,rt=C.length;dt<rt;dt++){let pt=C[dt];lt=st[dt];for(let kt=0,Ot=pt.length;kt<Ot;kt++){let R=D(pt[kt],lt[kt],J);_?Lt(R.x,R.y+v[h-1].y,v[h-1].x+K):Lt(R.x,R.y,u+K)}}}$(),it();function $(){let et=i.length/3;if(p){let Q=0,K=G*Q;for(let J=0;J<re;J++){let dt=qt[J];Tt(dt[2]+K,dt[1]+K,dt[0]+K)}Q=h+g*2,K=G*Q;for(let J=0;J<re;J++){let dt=qt[J];Tt(dt[0]+K,dt[1]+K,dt[2]+K)}}else{for(let Q=0;Q<re;Q++){let K=qt[Q];Tt(K[2],K[1],K[0])}for(let Q=0;Q<re;Q++){let K=qt[Q];Tt(K[0]+G*h,K[1]+G*h,K[2]+G*h)}}n.addGroup(et,i.length/3-et,0)}function it(){let et=i.length/3,Q=0;bt(N,Q),Q+=N.length;for(let K=0,J=C.length;K<J;K++){let dt=C[K];bt(dt,Q),Q+=dt.length}n.addGroup(et,i.length/3-et,1)}function bt(et,Q){let K=et.length;for(;--K>=0;){let J=K,dt=K-1;dt<0&&(dt=et.length-1);for(let rt=0,pt=h+g*2;rt<pt;rt++){let kt=G*rt,Ot=G*(rt+1),R=Q+J+kt,w=Q+dt+kt,V=Q+dt+Ot,q=Q+J+Ot;jt(R,w,V,q)}}}function Lt(et,Q,K){l.push(et),l.push(Q),l.push(K)}function Tt(et,Q,K){de(et),de(Q),de(K);let J=i.length/3,dt=y.generateTopUV(n,i,J-3,J-2,J-1);U(dt[0]),U(dt[1]),U(dt[2])}function jt(et,Q,K,J){de(et),de(Q),de(J),de(Q),de(K),de(J);let dt=i.length/3,rt=y.generateSideWallUV(n,i,dt-6,dt-3,dt-2,dt-1);U(rt[0]),U(rt[1]),U(rt[3]),U(rt[1]),U(rt[2]),U(rt[3])}function de(et){i.push(l[et*3+0]),i.push(l[et*3+1]),i.push(l[et*3+2])}function U(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ld(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Uo[i.type]().fromJSON(i)),new s(n,t.options)}},Pd={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[i*3],d=t[i*3+1],m=t[i*3+2],x=t[r*3],g=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-u),new nt(p,1-m),new nt(x,1-f)]:[new nt(a,1-l),new nt(h,1-u),new nt(d,1-m),new nt(g,1-f)]}};function Ld(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ai=class s extends ae{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Zt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new P,p=new nt,d=new P,m=new P,x=new P,g=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,d.x=f*1,d.y=-g,d.z=f*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,d.x=f*1,d.y=-g,d.z=f*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=e;y++){let v=n+y*h*i,_=Math.sin(v),S=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*S,o.push(u.x,u.y,u.z),p.x=y/e,p.y=E/(t.length-1),a.push(p.x,p.y);let A=l[3*E+0]*_,I=l[3*E+1],b=l[3*E+0]*S;c.push(A,I,b)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let _=v+y*t.length,S=_,E=_+t.length,A=_+t.length+1,I=_+1;r.push(S,E,I),r.push(A,I,E)}this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("uv",new Ft(a,2)),this.setAttribute("normal",new Ft(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var yn=class s extends ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,p=e/l,d=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let y=f*p-o;for(let v=0;v<c;v++){let _=v*u-r;m.push(_,-y,0),x.push(0,0,1),g.push(v/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let v=y+c*f,_=y+c*(f+1),S=y+1+c*(f+1),E=y+1+c*f;d.push(v,_,E),d.push(_,S,E)}this.setIndex(d),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},xr=class s extends ae{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,p=(e-t)/i,d=new P,m=new nt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let f=r+g/n*o;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=p}for(let x=0;x<i;x++){let g=x*(n+1);for(let f=0;f<n;f++){let y=f+g,v=y,_=y+n+1,S=y+n+2,E=y+1;a.push(v,_,E),a.push(_,S,E)}}this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Te=class s extends ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,p=new P,d=[],m=[],x=[],g=[];for(let f=0;f<=n;f++){let y=[],v=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let E=S/e;u.x=-t*Math.cos(i+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+E*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),g.push(E+_,1-v),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){let v=h[f][y+1],_=h[f][y],S=h[f+1][y],E=h[f+1][y+1];(f!==0||o>0)&&d.push(v,_,E),(f!==n-1||l<Math.PI)&&d.push(_,S,E)}this.setIndex(d),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vn=class s extends ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new P,u=new P,p=new P;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,f=(i+1)*(d-1)+m,y=(i+1)*d+m;o.push(x,g,y),o.push(g,f,y)}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ri=class s extends ae{constructor(t=new hr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new nt,h=new P,u=[],p=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(p,3)),this.setAttribute("uv",new Ft(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),f()}function g(v){h=t.getPointAt(v/e,h);let _=o.normals[v],S=o.binormals[v];for(let E=0;E<=i;E++){let A=E/i*Math.PI*2,I=Math.sin(A),b=-Math.cos(A);l.x=b*_.x+I*S.x,l.y=b*_.y+I*S.y,l.z=b*_.z+I*S.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=e;v++)for(let _=1;_<=i;_++){let S=(i+1)*(v-1)+(_-1),E=(i+1)*v+(_-1),A=(i+1)*v+_,I=(i+1)*(v-1)+_;m.push(S,E,I),m.push(E,A,I)}}function y(){for(let v=0;v<=e;v++)for(let _=0;_<=i;_++)c.x=v/e,c.y=_/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Uo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var _r=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ce=class extends In{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fo=class extends In{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends In{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function go(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Dd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Ci=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zo=class extends Ci{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ql:r=t,a=2*e-n;break;case Yl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ql:o=t,l=2*n-e;break;case Yl:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,f=-p*g+2*p*x-p*m,y=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let S=0;S!==a;++S)r[S]=f*o[h+S]+y*o[c+S]+v*o[l+S]+_*o[u+S];return r}},Oo=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},ko=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},on=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=go(e,this.TimeBufferType),this.values=go(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:go(t.times,Array),values:go(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ys:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return xo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Dd(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,p=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[p+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Mo;var ii=class extends on{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Ys;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};Ho.prototype.ValueTypeName="color";var Go=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};Go.prototype.ValueTypeName="number";var Vo=class extends Ci{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},yr=class extends on{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends on{constructor(t,e,n){super(t,e,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Ys;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Eu=new Xo,qo=class{constructor(t){this.manager=t!==void 0?t:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vr=class extends Ii{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vl=new $t,Nh=new P,Fh=new P,Mr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),Fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fh),e.updateMatrixWorld(),Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tc=class extends Mr{constructor(){super(new De(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=vi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},br=class extends Ii{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new tc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Bh=new $t,Hs=new P,Wl=new P,ec=class extends Mr{constructor(){super(new De(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hs),Wl.copy(n.position),Wl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wl),n.updateMatrixWorld(),i.makeTranslation(-Hs.x,-Hs.y,-Hs.z),Bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh,n.coordinateSystem,n.reversedDepth)}},Sr=class extends Ii{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ec}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Pi=class extends er{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nc=class extends Mr{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Ii{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yo=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},wr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var Ec="\\[\\]\\.:\\/",Ud=new RegExp("["+Ec+"]","g"),wc="[^"+Ec+"]",Nd="[^"+Ec.replace("\\.","")+"]",Fd=/((?:WC+[\/:])*)/.source.replace("WC",wc),Bd=/(WCOD+)?/.source.replace("WCOD",Nd),zd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),Od=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),kd=new RegExp("^"+Fd+Bd+zd+Od+"$"),Hd=["material","materials","bones","map"],ic=class{constructor(t,e,n){let i=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ud,"")}static parseTrackName(t){let e=kd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Hd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=ic;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);function Tc(s,t,e,n){let i=Gd(n);switch(e){case pc:return s*t;case pa:return s*t/i.components*i.byteLength;case ma:return s*t/i.components*i.byteLength;case gc:return s*t*2/i.components*i.byteLength;case ga:return s*t*2/i.components*i.byteLength;case mc:return s*t*3/i.components*i.byteLength;case fn:return s*t*4/i.components*i.byteLength;case xa:return s*t*4/i.components*i.byteLength;case Rr:case Cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ya:case Ma:return Math.max(s,16)*Math.max(t,8)/4;case _a:case va:return Math.max(s,8)*Math.max(t,8)/2;case ba:case Sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case La:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Da:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Na:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ba:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case za:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Oa:case ka:case Ha:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ga:case Va:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wa:case Xa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gd(s){switch(s){case Sn:case hc:return{byteLength:1,components:1};case vs:case uc:case Ke:return{byteLength:2,components:1};case fa:case da:return{byteLength:2,components:4};case oi:case ua:case En:return{byteLength:4,components:1};case fc:case dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function $d(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=s.createBuffer();s.bindBuffer(l,p),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<u.length;d++){let m=u[p],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++p,u[p]=x)}u.length=p+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,hp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,yp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Gp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$p=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,v0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,E0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,A0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Jd,alphahash_pars_fragment:Kd,alphamap_fragment:Qd,alphamap_pars_fragment:jd,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:dp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:xp,color_vertex:_p,common:yp,cube_uv_reflection_fragment:vp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:bp,displacementmap_vertex:Sp,emissivemap_fragment:Ep,emissivemap_pars_fragment:wp,colorspace_fragment:Tp,colorspace_pars_fragment:Ap,envmap_fragment:Rp,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Ip,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Gp,envmap_vertex:Lp,fog_vertex:Dp,fog_pars_vertex:Up,fog_fragment:Np,fog_pars_fragment:Fp,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:zp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:kp,lights_pars_begin:Hp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Zp,lights_fragment_begin:$p,lights_fragment_maps:Jp,lights_fragment_end:Kp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:om,metalnessmap_pars_fragment:am,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:fm,normal_fragment_begin:dm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:xm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:bm,opaque_fragment:Sm,packing:Em,premultiplied_alpha_fragment:wm,project_vertex:Tm,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Lm,shadowmap_vertex:Dm,shadowmask_pars_fragment:Um,skinbase_vertex:Nm,skinning_pars_vertex:Fm,skinning_vertex:Bm,skinnormal_vertex:zm,specularmap_fragment:Om,specularmap_pars_fragment:km,tonemapping_fragment:Hm,tonemapping_pars_fragment:Gm,transmission_fragment:Vm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:Ym,worldpos_vertex:Zm,background_vert:$m,background_frag:Jm,backgroundCube_vert:Km,backgroundCube_frag:Qm,cube_vert:jm,cube_frag:t0,depth_vert:e0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:r0,equirect_frag:o0,linedashed_vert:a0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:h0,meshlambert_vert:u0,meshlambert_frag:f0,meshmatcap_vert:d0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:x0,meshphong_frag:_0,meshphysical_vert:y0,meshphysical_frag:v0,meshtoon_vert:M0,meshtoon_frag:b0,points_vert:S0,points_frag:E0,shadow_vert:w0,shadow_frag:T0,sprite_vert:A0,sprite_frag:R0},xt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Dn={basic:{uniforms:ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ke([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ke([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ke([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new gt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ke([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ke([xt.points,xt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ke([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ke([xt.common,xt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ke([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ke([xt.sprite,xt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:ke([xt.common,xt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:ke([xt.lights,xt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Dn.physical={uniforms:ke([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Ya={r:0,b:0,g:0},Fi=new qe,C0=new $t;function I0(s,t,e,n,i,r,o){let a=new gt(0),l=r===!0?0:1,c,h,u=null,p=0,d=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,S=m(v);S===null?f(a,l):S&&S.isColor&&(f(S,1),_=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,_){let S=m(_);S&&(S.isCubeTexture||S.mapping===Tr)?(h===void 0&&(h=new Kt(new Vt(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:Ni(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Fi.copy(_.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C0.makeRotationFromEuler(Fi)),h.material.toneMapped=ee.getTransfer(S.colorSpace)!==oe,(u!==S||p!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,p=S.version,d=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Kt(new yn(2,2),new we({name:"BackgroundMaterial",uniforms:Ni(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(S.colorSpace)!==oe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,_){v.getRGB(Ya,bc(s)),n.buffers.color.setClear(Ya.r,Ya.g,Ya.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:g,dispose:y}}function P0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(M,C,F,B,L){let N=!1,D=u(B,F,C);r!==D&&(r=D,c(r.object)),N=d(M,B,F,L),N&&m(M,B,F,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(M,C,F,B),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,F){let B=F.wireframe===!0,L=n[M.id];L===void 0&&(L={},n[M.id]=L);let N=L[C.id];N===void 0&&(N={},L[C.id]=N);let D=N[B];return D===void 0&&(D=p(l()),N[B]=D),D}function p(M){let C=[],F=[],B=[];for(let L=0;L<e;L++)C[L]=0,F[L]=0,B[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:B,object:M,attributes:{},index:null}}function d(M,C,F,B){let L=r.attributes,N=C.attributes,D=0,G=F.getAttributes();for(let O in G)if(G[O].location>=0){let st=L[O],lt=N[O];if(lt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),st===void 0||st.attribute!==lt||lt&&st.data!==lt.data)return!0;D++}return r.attributesNum!==D||r.index!==B}function m(M,C,F,B){let L={},N=C.attributes,D=0,G=F.getAttributes();for(let O in G)if(G[O].location>=0){let st=N[O];st===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(st=M.instanceColor));let lt={};lt.attribute=st,st&&st.data&&(lt.data=st.data),L[O]=lt,D++}r.attributes=L,r.attributesNum=D,r.index=B}function x(){let M=r.newAttributes;for(let C=0,F=M.length;C<F;C++)M[C]=0}function g(M){f(M,0)}function f(M,C){let F=r.newAttributes,B=r.enabledAttributes,L=r.attributeDivisors;F[M]=1,B[M]===0&&(s.enableVertexAttribArray(M),B[M]=1),L[M]!==C&&(s.vertexAttribDivisor(M,C),L[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let F=0,B=C.length;F<B;F++)C[F]!==M[F]&&(s.disableVertexAttribArray(F),C[F]=0)}function v(M,C,F,B,L,N,D){D===!0?s.vertexAttribIPointer(M,C,F,L,N):s.vertexAttribPointer(M,C,F,B,L,N)}function _(M,C,F,B){x();let L=B.attributes,N=F.getAttributes(),D=C.defaultAttributeValues;for(let G in N){let O=N[G];if(O.location>=0){let Z=L[G];if(Z===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){let st=Z.normalized,lt=Z.itemSize,wt=t.get(Z);if(wt===void 0)continue;let qt=wt.buffer,re=wt.type,Qt=wt.bytesPerElement,$=re===s.INT||re===s.UNSIGNED_INT||Z.gpuType===ua;if(Z.isInterleavedBufferAttribute){let it=Z.data,bt=it.stride,Lt=Z.offset;if(it.isInstancedInterleavedBuffer){for(let Tt=0;Tt<O.locationSize;Tt++)f(O.location+Tt,it.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Tt=0;Tt<O.locationSize;Tt++)g(O.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let Tt=0;Tt<O.locationSize;Tt++)v(O.location+Tt,lt/O.locationSize,re,st,bt*Qt,(Lt+lt/O.locationSize*Tt)*Qt,$)}else{if(Z.isInstancedBufferAttribute){for(let it=0;it<O.locationSize;it++)f(O.location+it,Z.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let it=0;it<O.locationSize;it++)g(O.location+it);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let it=0;it<O.locationSize;it++)v(O.location+it,lt/O.locationSize,re,st,lt*Qt,lt/O.locationSize*it*Qt,$)}}else if(D!==void 0){let st=D[G];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(O.location,st);break;case 3:s.vertexAttrib3fv(O.location,st);break;case 4:s.vertexAttrib4fv(O.location,st);break;default:s.vertexAttrib1fv(O.location,st)}}}}y()}function S(){I();for(let M in n){let C=n[M];for(let F in C){let B=C[F];for(let L in B)h(B[L].object),delete B[L];delete C[F]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let F in C){let B=C[F];for(let L in B)h(B[L].object),delete B[L];delete C[F]}delete n[M.id]}function A(M){for(let C in n){let F=n[C];if(F[M.id]===void 0)continue;let B=F[M.id];for(let L in B)h(B[L].object),delete B[L];delete F[M.id]}}function I(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function L0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],p[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*p[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function D0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==fn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==En&&!I)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:S,maxSamples:E}}function U0(s){let t=this,e=null,n=0,i=!1,r=!1,o=new An,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||i;return i=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,v=y*4,_=f.clippingState||null;l.value=_,_=h(m,p,v,d);for(let S=0;S!==v;++S)_[S]=e[S];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let f=d+x*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function N0(s){let t=new WeakMap;function e(o,a){return a===la?o.mapping=Li:a===ca&&(o.mapping=Di),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===la||a===ca)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new To(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Es=4,wu=[.125,.215,.35,.446,.526,.582],Oi=20,Ac=new Pi,Tu=new gt,Rc=null,Cc=0,Ic=0,Pc=!1,zi=(1+Math.sqrt(5))/2,Ss=1/zi,Au=[new P(-zi,Ss,0),new P(zi,Ss,0),new P(-Ss,0,zi),new P(Ss,0,zi),new P(0,zi,-Ss),new P(0,zi,Ss),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],F0=new P,Ts=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=F0}=r;Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rc,Cc,Ic),this._renderer.xr.enabled=Pc,t.scissorTest=!1,Za(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Li||t.mapping===Di?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rc=this._renderer.getRenderTarget(),Cc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Ke,format:fn,colorSpace:yi,depthBuffer:!1},i=Ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B0(r)),this._blurMaterial=z0(r,t,e)}return i}_compileMaterial(t){let e=new Kt(this._lodPlanes[0],t);this._renderer.compile(e,Ac)}_sceneToCubeUV(t,e,n,i,r){let l=new De(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(Tu),u.toneMapping=Vn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new se({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new Kt(new Vt,x),f=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,f=!0):(x.color.copy(Tu),f=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let S=this._cubeSize;Za(i,_*S,v>2?S:0,S,S),u.setRenderTarget(i),f&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=p,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Li||t.mapping===Di;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cu());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Za(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ac)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Au[(i-r-1)%Au.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[i],c),p=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Oi;g>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);let f=[],y=0;for(let A=0;A<Oi;++A){let I=A/x,b=Math.exp(-I*I/2);f.push(b),A===0?y+=b:A<g&&(y+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:v}=this;p.dTheta.value=m,p.mipInt.value=v-n;let _=this._sizeLods[i],S=3*_*(i>v-Es?i-v+Es:0),E=4*(this._cubeSize-_);Za(e,S,E,3*_,2*_),l.setRenderTarget(e),l.render(u,Ac)}};function B0(s){let t=[],e=[],n=[],i=s,r=s-Es+1+wu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Es?l=wu[o-s+Es-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,f=1,y=new Float32Array(x*m*d),v=new Float32Array(g*m*d),_=new Float32Array(f*m*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,I=E>2?0:-1,b=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(b,x*m*E),v.set(p,g*m*E);let M=[E,E,E,E,E,E];_.set(M,f*m*E)}let S=new ae;S.setAttribute("position",new ye(y,x)),S.setAttribute("uv",new ye(v,g)),S.setAttribute("faceIndex",new ye(_,f)),t.push(S),i>Es&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ru(s,t,e){let n=new Ue(s,t,e);return n.texture.mapping=Tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Za(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function z0(s,t,e){let n=new Float32Array(Oi),i=new P(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Cu(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Iu(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Hc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function O0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===la||l===ca,h=l===Li||l===Di;if(c||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Ts(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Ts(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function k0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function H0(s,t,e,n){let i={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)t.update(p[d],s.ARRAY_BUFFER)}function c(u){let p=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let S=y[v+0],E=y[v+1],A=y[v+2];p.push(S,E,E,A,A,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let S=v+0,E=v+1,A=v+2;p.push(S,E,E,A,A,S)}}else return;let g=new(Mc(p)?tr:js)(p,1);g.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function G0(s,t,e){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){s.drawElements(n,d,r,p*o),e.update(d,n,1)}function c(p,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,p*o,m),e.update(d,n,m))}function h(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let g=0;for(let f=0;f<m;f++)g+=d[f];e.update(g,n,1)}function u(p,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,x,0,m);let f=0;for(let y=0;y<m;y++)f+=d[y]*x[y];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function V0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function W0(s,t,e){let n=new WeakMap,i=new ce;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*S*4*u),A=new Ks(E,_,S,u);A.type=En,A.needsUpdate=!0;let I=v*4;for(let M=0;M<u;M++){let C=g[M],F=f[M],B=y[M],L=_*S*4*M;for(let N=0;N<C.count;N++){let D=N*I;d===!0&&(i.fromBufferAttribute(C,N),E[L+D+0]=i.x,E[L+D+1]=i.y,E[L+D+2]=i.z,E[L+D+3]=0),m===!0&&(i.fromBufferAttribute(F,N),E[L+D+4]=i.x,E[L+D+5]=i.y,E[L+D+6]=i.z,E[L+D+7]=0),x===!0&&(i.fromBufferAttribute(B,N),E[L+D+8]=i.x,E[L+D+9]=i.y,E[L+D+10]=i.z,E[L+D+11]=B.itemSize===4?i.w:1)}}p={count:u,texture:A,size:new nt(_,S)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function X0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var $u=new Xe,Pu=new rr(1,1),Ju=new Ks,Ku=new Eo,Qu=new nr,Lu=[],Du=[],Uu=new Float32Array(16),Nu=new Float32Array(9),Fu=new Float32Array(4);function As(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Lu[i];if(r===void 0&&(r=new Float32Array(i),Lu[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ie(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ka(s,t){let e=Du[t];e===void 0&&(e=new Int32Array(t),Du[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function Z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function J0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Fu.set(n),s.uniformMatrix2fv(this.addr,!1,Fu),Pe(e,n)}}function K0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Nu.set(n),s.uniformMatrix3fv(this.addr,!1,Nu),Pe(e,n)}}function Q0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Uu.set(n),s.uniformMatrix4fv(this.addr,!1,Uu),Pe(e,n)}}function j0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function ag(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Pu.compareFunction=_c,r=Pu):r=$u,e.setTexture2D(t||r,i)}function lg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ku,i)}function cg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Qu,i)}function hg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ju,i)}function ug(s){switch(s){case 5126:return q0;case 35664:return Y0;case 35665:return Z0;case 35666:return $0;case 35674:return J0;case 35675:return K0;case 35676:return Q0;case 5124:case 35670:return j0;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function fg(s,t){s.uniform1fv(this.addr,t)}function dg(s,t){let e=As(t,this.size,2);s.uniform2fv(this.addr,e)}function pg(s,t){let e=As(t,this.size,3);s.uniform3fv(this.addr,e)}function mg(s,t){let e=As(t,this.size,4);s.uniform4fv(this.addr,e)}function gg(s,t){let e=As(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xg(s,t){let e=As(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function _g(s,t){let e=As(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function yg(s,t){s.uniform1iv(this.addr,t)}function vg(s,t){s.uniform2iv(this.addr,t)}function Mg(s,t){s.uniform3iv(this.addr,t)}function bg(s,t){s.uniform4iv(this.addr,t)}function Sg(s,t){s.uniform1uiv(this.addr,t)}function Eg(s,t){s.uniform2uiv(this.addr,t)}function wg(s,t){s.uniform3uiv(this.addr,t)}function Tg(s,t){s.uniform4uiv(this.addr,t)}function Ag(s,t,e){let n=this.cache,i=t.length,r=Ka(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||$u,r[o])}function Rg(s,t,e){let n=this.cache,i=t.length,r=Ka(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ku,r[o])}function Cg(s,t,e){let n=this.cache,i=t.length,r=Ka(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Qu,r[o])}function Ig(s,t,e){let n=this.cache,i=t.length,r=Ka(e,i);Ie(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ju,r[o])}function Pg(s){switch(s){case 5126:return fg;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return xg;case 35676:return _g;case 5124:case 35670:return yg;case 35667:case 35671:return vg;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return Sg;case 36294:return Eg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Ig}}var Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ug(e.type)}},Uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pg(e.type)}},Nc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function Bu(s,t){s.seq.push(t),s.map[t.id]=t}function Lg(s,t,e){let n=s.name,i=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),o=Lc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Bu(e,c===void 0?new Dc(a,s,t):new Uc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Nc(a),Bu(e,u)),e=u}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Lg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function zu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Dg=37297,Ug=0;function Ng(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ou=new Gt;function Fg(s){ee._getMatrix(Ou,ee.workingColorSpace,s);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case Zs:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ku(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ng(s.getShaderSource(t),a)}else return r}function Bg(s,t){let e=Fg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zg(s,t){let e;switch(t){case na:e="Linear";break;case ia:e="Reinhard";break;case sa:e="Cineon";break;case ys:e="ACESFilmic";break;case oa:e="AgX";break;case aa:e="Neutral";break;case ra:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $a=new P;function Og(){ee.getLuminanceCoefficients($a);let s=$a.x.toFixed(4),t=$a.y.toFixed(4),e=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function Hg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Lr(s){return s!==""}function Hu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(s){return s.replace(Vg,Xg)}var Wg=new Map;function Xg(s,t){let e=Yt[t];if(e===void 0){let n=Wg.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fc(e)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(s){return s.replace(qg,Yg)}function Yg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===rc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zo?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function $g(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Li:case Di:t="ENVMAP_TYPE_CUBE";break;case Tr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Di:t="ENVMAP_MODE_REFRACTION";break}return t}function Kg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case lc:t="ENVMAP_BLENDING_MULTIPLY";break;case su:t="ENVMAP_BLENDING_MIX";break;case ru:t="ENVMAP_BLENDING_ADD";break}return t}function Qg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jg(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zg(e),c=$g(e),h=Jg(e),u=Kg(e),p=Qg(e),d=kg(e),m=Hg(r),x=i.createProgram(),g,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Lr).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Lr).join(`
`),f.length>0&&(f+=`
`)):(g=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),f=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Bg("linearToOutputTexel",e.outputColorSpace),Og(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),o=Fc(o),o=Hu(o,e),o=Gu(o,e),a=Fc(a),a=Hu(a,e),a=Gu(a,e),o=Vu(o),a=Vu(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+g+o,_=y+f+a,S=zu(i,i.VERTEX_SHADER,v),E=zu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,S),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(C){if(s.debug.checkShaderErrors){let F=i.getProgramInfoLog(x)||"",B=i.getShaderInfoLog(S)||"",L=i.getShaderInfoLog(E)||"",N=F.trim(),D=B.trim(),G=L.trim(),O=!0,Z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,E);else{let st=ku(i,S,"vertex"),lt=ku(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+st+`
`+lt)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||G==="")&&(Z=!1);Z&&(C.diagnostics={runnable:O,programLog:N,vertexShader:{log:D,prefix:g},fragmentShader:{log:G,prefix:f}})}i.deleteShader(S),i.deleteShader(E),I=new ws(i,x),b=Gg(i,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Dg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=E,this}var tx=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zc(t),e.set(t,n)),n}},zc=class{constructor(t){this.id=tx++,this.code=t,this.usedTimes=0}};function ex(s,t,e,n,i,r,o){let a=new Qs,l=new Bc,c=new Set,h=[],u=i.logarithmicDepthBuffer,p=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,C,F,B){let L=F.fog,N=B.geometry,D=b.isMeshStandardMaterial?F.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||D),O=G&&G.mapping===Tr?G.image.height:null,Z=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let st=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,lt=st!==void 0?st.length:0,wt=0;N.morphAttributes.position!==void 0&&(wt=1),N.morphAttributes.normal!==void 0&&(wt=2),N.morphAttributes.color!==void 0&&(wt=3);let qt,re,Qt,$;if(Z){let le=Dn[Z];qt=le.vertexShader,re=le.fragmentShader}else qt=b.vertexShader,re=b.fragmentShader,l.update(b),Qt=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let it=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Lt=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,jt=!!b.map,de=!!b.matcap,U=!!G,et=!!b.aoMap,Q=!!b.lightMap,K=!!b.bumpMap,J=!!b.normalMap,dt=!!b.displacementMap,rt=!!b.emissiveMap,pt=!!b.metalnessMap,kt=!!b.roughnessMap,Ot=b.anisotropy>0,R=b.clearcoat>0,w=b.dispersion>0,V=b.iridescence>0,q=b.sheen>0,tt=b.transmission>0,Y=Ot&&!!b.anisotropyMap,It=R&&!!b.clearcoatMap,ft=R&&!!b.clearcoatNormalMap,At=R&&!!b.clearcoatRoughnessMap,Rt=V&&!!b.iridescenceMap,ot=V&&!!b.iridescenceThicknessMap,vt=q&&!!b.sheenColorMap,Bt=q&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,_t=!!b.specularColorMap,Wt=!!b.specularIntensityMap,z=tt&&!!b.transmissionMap,ut=tt&&!!b.thicknessMap,mt=!!b.gradientMap,St=!!b.alphaMap,at=b.alphaTest>0,j=!!b.alphaHash,Ct=!!b.extensions,Ht=Vn;b.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ht=s.toneMapping);let pe={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:qt,fragmentShader:re,defines:b.defines,customVertexShaderID:Qt,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&B.instanceColor!==null,instancingMorph:Lt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:it===null?s.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:yi,alphaToCoverage:!!b.alphaToCoverage,map:jt,matcap:de,envMap:U,envMapMode:U&&G.mapping,envMapCubeUVHeight:O,aoMap:et,lightMap:Q,bumpMap:K,normalMap:J,displacementMap:p&&dt,emissiveMap:rt,normalMapObjectSpace:J&&b.normalMapType===cu,normalMapTangentSpace:J&&b.normalMapType===xc,metalnessMap:pt,roughnessMap:kt,anisotropy:Ot,anisotropyMap:Y,clearcoat:R,clearcoatMap:It,clearcoatNormalMap:ft,clearcoatRoughnessMap:At,dispersion:w,iridescence:V,iridescenceMap:Rt,iridescenceThicknessMap:ot,sheen:q,sheenColorMap:vt,sheenRoughnessMap:Bt,specularMap:Pt,specularColorMap:_t,specularIntensityMap:Wt,transmission:tt,transmissionMap:z,thicknessMap:ut,gradientMap:mt,opaque:b.transparent===!1&&b.blending===xi&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:at,alphaHash:j,combine:b.combine,mapUv:jt&&x(b.map.channel),aoMapUv:et&&x(b.aoMap.channel),lightMapUv:Q&&x(b.lightMap.channel),bumpMapUv:K&&x(b.bumpMap.channel),normalMapUv:J&&x(b.normalMap.channel),displacementMapUv:dt&&x(b.displacementMap.channel),emissiveMapUv:rt&&x(b.emissiveMap.channel),metalnessMapUv:pt&&x(b.metalnessMap.channel),roughnessMapUv:kt&&x(b.roughnessMap.channel),anisotropyMapUv:Y&&x(b.anisotropyMap.channel),clearcoatMapUv:It&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&x(b.sheenRoughnessMap.channel),specularMapUv:Pt&&x(b.specularMap.channel),specularColorMapUv:_t&&x(b.specularColorMap.channel),specularIntensityMapUv:Wt&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:ut&&x(b.thicknessMap.channel),alphaMapUv:St&&x(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(J||Ot),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(jt||St),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:B.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:wt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:jt&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===oe,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===Ne,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ct&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&b.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(M,b),v(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let M=m[b.type],C;if(M){let F=Dn[M];C=Xn.clone(F.uniforms)}else C=b.uniforms;return C}function S(b,M){let C;for(let F=0,B=h.length;F<B;F++){let L=h[F];if(L.cacheKey===M){C=L,++C.usedTimes;break}}return C===void 0&&(C=new jg(s,M,b,r),h.push(C)),C}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:_,acquireProgram:S,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:I}}function nx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ix(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,p,d,m,x,g){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=x,f.group=g),t++,f}function a(u,p,d,m,x,g){let f=o(u,p,d,m,x,g);d.transmission>0?n.push(f):d.transparent===!0?i.push(f):e.push(f)}function l(u,p,d,m,x,g){let f=o(u,p,d,m,x,g);d.transmission>0?n.unshift(f):d.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,p){e.length>1&&e.sort(u||ix),n.length>1&&n.sort(p||Xu),i.length>1&&i.sort(p||Xu)}function h(){for(let u=t,p=s.length;u<p;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function sx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new qu,s.set(n,[o])):i>=r.length?(o=new qu,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function rx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new gt};break;case"SpotLight":e={position:new P,direction:new P,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function ox(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ax=0;function lx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cx(s){let t=new rx,e=ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new $t,o=new $t;function a(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,f=0,y=0,v=0,_=0,S=0,E=0,A=0;c.sort(lx);for(let b=0,M=c.length;b<M;b++){let C=c[b],F=C.color,B=C.intensity,L=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*B,u+=F.g*B,p+=F.b*B;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],B);A++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,O=e.get(C);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=D,d++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(F).multiplyScalar(B),D.distance=L,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[x]=D;let G=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,G.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=G.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=N,_++}x++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(F).multiplyScalar(B),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=D,g++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let G=C.shadow,O=e.get(C);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=C.shadow.matrix,v++}n.point[m]=D,m++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(B),D.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[f]=D,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==f||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==S||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=d,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=f,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=S,I.numLightProbes=A,n.version=ax++)}function l(c,h){let u=0,p=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let v=c[f];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),u++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Yu(s){let t=new cx(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Yu(s),t.set(i,[a])):r>=o.length?(a=new Yu(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dx(s,t,e){let n=new ps,i=new nt,r=new nt,o=new ce,a=new Fo({depthPacking:lu}),l=new Bo,c={},h=e.maxTextureSize,u={[Hn]:Ne,[Ne]:Hn,[Oe]:Oe},p=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:ux,fragmentShader:fx}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new ae;m.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let f=this.type;this.render=function(E,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Mn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=f!==Ln&&this.type===Ln,L=f===Ln&&this.type!==Ln;for(let N=0,D=E.length;N<D;N++){let G=E[N],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let Z=O.getFrameExtents();if(i.multiply(Z),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,O.mapSize.y=r.y)),O.map===null||B===!0||L===!0){let lt=this.type!==Ln?{minFilter:Je,magFilter:Je}:{};O.map!==null&&O.map.dispose(),O.map=new Ue(i.x,i.y,lt),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let st=O.getViewportCount();for(let lt=0;lt<st;lt++){let wt=O.getViewport(lt);o.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),F.viewport(o),O.updateMatrices(G,lt),n=O.getFrustum(),_(A,I,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===Ln&&y(O,I),O.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(b,M,C)};function y(E,A){let I=t.update(x);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ue(i.x,i.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,I,p,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,I,d,x,null)}function v(E,A,I,b){let M=null,C=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=M.uuid,B=A.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let N=L[B];N===void 0&&(N=M.clone(),L[B]=N,A.addEventListener("dispose",S)),M=N}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Ln?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=s.properties.get(M);F.light=I}return M}function _(E,A,I,b,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Ln)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let B=t.update(E),L=E.material;if(Array.isArray(L)){let N=B.groups;for(let D=0,G=N.length;D<G;D++){let O=N[D],Z=L[O.materialIndex];if(Z&&Z.visible){let st=v(E,Z,b,M);E.onBeforeShadow(s,E,A,I,B,st,O),s.renderBufferDirect(I,null,B,st,E,O),E.onAfterShadow(s,E,A,I,B,st,O)}}}else if(L.visible){let N=v(E,L,b,M);E.onBeforeShadow(s,E,A,I,B,N,null),s.renderBufferDirect(I,null,B,N,E,null),E.onAfterShadow(s,E,A,I,B,N,null)}}let F=E.children;for(let B=0,L=F.length;B<L;B++)_(F[B],A,I,b,M)}function S(E){E.target.removeEventListener("dispose",S);for(let I in c){let b=c[I],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var px={[$o]:Jo,[Ko]:ta,[Qo]:ea,[_i]:jo,[Jo]:$o,[ta]:Ko,[ea]:Qo,[jo]:_i};function mx(s,t){function e(){let z=!1,ut=new ce,mt=null,St=new ce(0,0,0,0);return{setMask:function(at){mt!==at&&!z&&(s.colorMask(at,at,at,at),mt=at)},setLocked:function(at){z=at},setClear:function(at,j,Ct,Ht,pe){pe===!0&&(at*=Ht,j*=Ht,Ct*=Ht),ut.set(at,j,Ct,Ht),St.equals(ut)===!1&&(s.clearColor(at,j,Ct,Ht),St.copy(ut))},reset:function(){z=!1,mt=null,St.set(-1,0,0,0)}}}function n(){let z=!1,ut=!1,mt=null,St=null,at=null;return{setReversed:function(j){if(ut!==j){let Ct=t.get("EXT_clip_control");j?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ut=j;let Ht=at;at=null,this.setClear(Ht)}},getReversed:function(){return ut},setTest:function(j){j?it(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(j){mt!==j&&!z&&(s.depthMask(j),mt=j)},setFunc:function(j){if(ut&&(j=px[j]),St!==j){switch(j){case $o:s.depthFunc(s.NEVER);break;case Jo:s.depthFunc(s.ALWAYS);break;case Ko:s.depthFunc(s.LESS);break;case _i:s.depthFunc(s.LEQUAL);break;case Qo:s.depthFunc(s.EQUAL);break;case jo:s.depthFunc(s.GEQUAL);break;case ta:s.depthFunc(s.GREATER);break;case ea:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=j}},setLocked:function(j){z=j},setClear:function(j){at!==j&&(ut&&(j=1-j),s.clearDepth(j),at=j)},reset:function(){z=!1,mt=null,St=null,at=null,ut=!1}}}function i(){let z=!1,ut=null,mt=null,St=null,at=null,j=null,Ct=null,Ht=null,pe=null;return{setTest:function(le){z||(le?it(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(le){ut!==le&&!z&&(s.stencilMask(le),ut=le)},setFunc:function(le,Un,Tn){(mt!==le||St!==Un||at!==Tn)&&(s.stencilFunc(le,Un,Tn),mt=le,St=Un,at=Tn)},setOp:function(le,Un,Tn){(j!==le||Ct!==Un||Ht!==Tn)&&(s.stencilOp(le,Un,Tn),j=le,Ct=Un,Ht=Tn)},setLocked:function(le){z=le},setClear:function(le){pe!==le&&(s.clearStencil(le),pe=le)},reset:function(){z=!1,ut=null,mt=null,St=null,at=null,j=null,Ct=null,Ht=null,pe=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],m=null,x=!1,g=null,f=null,y=null,v=null,_=null,S=null,E=null,A=new gt(0,0,0),I=0,b=!1,M=null,C=null,F=null,B=null,L=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=G>=2);let Z=null,st={},lt=s.getParameter(s.SCISSOR_BOX),wt=s.getParameter(s.VIEWPORT),qt=new ce().fromArray(lt),re=new ce().fromArray(wt);function Qt(z,ut,mt,St){let at=new Uint8Array(4),j=s.createTexture();s.bindTexture(z,j),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ct=0;Ct<mt;Ct++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(ut+Ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return j}let $={};$[s.TEXTURE_2D]=Qt(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=Qt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=Qt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=Qt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(s.DEPTH_TEST),o.setFunc(_i),K(!1),J(sc),it(s.CULL_FACE),et(Mn);function it(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function bt(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function Lt(z,ut){return u[z]!==ut?(s.bindFramebuffer(z,ut),u[z]=ut,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Tt(z,ut){let mt=d,St=!1;if(z){mt=p.get(ut),mt===void 0&&(mt=[],p.set(ut,mt));let at=z.textures;if(mt.length!==at.length||mt[0]!==s.COLOR_ATTACHMENT0){for(let j=0,Ct=at.length;j<Ct;j++)mt[j]=s.COLOR_ATTACHMENT0+j;mt.length=at.length,St=!0}}else mt[0]!==s.BACK&&(mt[0]=s.BACK,St=!0);St&&s.drawBuffers(mt)}function jt(z){return m!==z?(s.useProgram(z),m=z,!0):!1}let de={[ni]:s.FUNC_ADD,[Hh]:s.FUNC_SUBTRACT,[Gh]:s.FUNC_REVERSE_SUBTRACT};de[Vh]=s.MIN,de[Wh]=s.MAX;let U={[Xh]:s.ZERO,[qh]:s.ONE,[Yh]:s.SRC_COLOR,[_o]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[Kh]:s.DST_COLOR,[$h]:s.DST_ALPHA,[Zh]:s.ONE_MINUS_SRC_COLOR,[yo]:s.ONE_MINUS_SRC_ALPHA,[Qh]:s.ONE_MINUS_DST_COLOR,[Jh]:s.ONE_MINUS_DST_ALPHA,[tu]:s.CONSTANT_COLOR,[eu]:s.ONE_MINUS_CONSTANT_COLOR,[nu]:s.CONSTANT_ALPHA,[iu]:s.ONE_MINUS_CONSTANT_ALPHA};function et(z,ut,mt,St,at,j,Ct,Ht,pe,le){if(z===Mn){x===!0&&(bt(s.BLEND),x=!1);return}if(x===!1&&(it(s.BLEND),x=!0),z!==kh){if(z!==g||le!==b){if((f!==ni||_!==ni)&&(s.blendEquation(s.FUNC_ADD),f=ni,_=ni),le)switch(z){case xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bn:s.blendFunc(s.ONE,s.ONE);break;case oc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ac:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case oc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,v=null,S=null,E=null,A.set(0,0,0),I=0,g=z,b=le}return}at=at||ut,j=j||mt,Ct=Ct||St,(ut!==f||at!==_)&&(s.blendEquationSeparate(de[ut],de[at]),f=ut,_=at),(mt!==y||St!==v||j!==S||Ct!==E)&&(s.blendFuncSeparate(U[mt],U[St],U[j],U[Ct]),y=mt,v=St,S=j,E=Ct),(Ht.equals(A)===!1||pe!==I)&&(s.blendColor(Ht.r,Ht.g,Ht.b,pe),A.copy(Ht),I=pe),g=z,b=!1}function Q(z,ut){z.side===Oe?bt(s.CULL_FACE):it(s.CULL_FACE);let mt=z.side===Ne;ut&&(mt=!mt),K(mt),z.blending===xi&&z.transparent===!1?et(Mn):et(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let St=z.stencilWrite;a.setTest(St),St&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),rt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?it(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(z){M!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),M=z)}function J(z){z!==zh?(it(s.CULL_FACE),z!==C&&(z===sc?s.cullFace(s.BACK):z===Oh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),C=z}function dt(z){z!==F&&(D&&s.lineWidth(z),F=z)}function rt(z,ut,mt){z?(it(s.POLYGON_OFFSET_FILL),(B!==ut||L!==mt)&&(s.polygonOffset(ut,mt),B=ut,L=mt)):bt(s.POLYGON_OFFSET_FILL)}function pt(z){z?it(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function kt(z){z===void 0&&(z=s.TEXTURE0+N-1),Z!==z&&(s.activeTexture(z),Z=z)}function Ot(z,ut,mt){mt===void 0&&(Z===null?mt=s.TEXTURE0+N-1:mt=Z);let St=st[mt];St===void 0&&(St={type:void 0,texture:void 0},st[mt]=St),(St.type!==z||St.texture!==ut)&&(Z!==mt&&(s.activeTexture(mt),Z=mt),s.bindTexture(z,ut||$[z]),St.type=z,St.texture=ut)}function R(){let z=st[Z];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(z){qt.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),qt.copy(z))}function Bt(z){re.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),re.copy(z))}function Pt(z,ut){let mt=c.get(ut);mt===void 0&&(mt=new WeakMap,c.set(ut,mt));let St=mt.get(z);St===void 0&&(St=s.getUniformBlockIndex(ut,z.name),mt.set(z,St))}function _t(z,ut){let St=c.get(ut).get(z);l.get(ut)!==St&&(s.uniformBlockBinding(ut,St,z.__bindingPointIndex),l.set(ut,St))}function Wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,st={},u={},p=new WeakMap,d=[],m=null,x=!1,g=null,f=null,y=null,v=null,_=null,S=null,E=null,A=new gt(0,0,0),I=0,b=!1,M=null,C=null,F=null,B=null,L=null,qt.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:bt,bindFramebuffer:Lt,drawBuffers:Tt,useProgram:jt,setBlending:et,setMaterial:Q,setFlipSided:K,setCullFace:J,setLineWidth:dt,setPolygonOffset:rt,setScissorTest:pt,activeTexture:kt,bindTexture:Ot,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:Rt,texImage3D:ot,updateUBOMapping:Pt,uniformBlockBinding:_t,texStorage2D:ft,texStorage3D:At,texSubImage2D:q,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:It,scissor:vt,viewport:Bt,reset:Wt}}function gx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return d?new OffscreenCanvas(R,w):Js("canvas")}function x(R,w,V){let q=1,tt=Ot(R);if((tt.width>V||tt.height>V)&&(q=V/Math.max(tt.width,tt.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(q*tt.width),It=Math.floor(q*tt.height);u===void 0&&(u=m(Y,It));let ft=w?m(Y,It):u;return ft.width=Y,ft.height=It,ft.getContext("2d").drawImage(R,0,0,Y,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+It+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function g(R){return R.generateMipmaps}function f(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,w,V,q,tt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=w;if(w===s.RED&&(V===s.FLOAT&&(Y=s.R32F),V===s.HALF_FLOAT&&(Y=s.R16F),V===s.UNSIGNED_BYTE&&(Y=s.R8)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.R8UI),V===s.UNSIGNED_SHORT&&(Y=s.R16UI),V===s.UNSIGNED_INT&&(Y=s.R32UI),V===s.BYTE&&(Y=s.R8I),V===s.SHORT&&(Y=s.R16I),V===s.INT&&(Y=s.R32I)),w===s.RG&&(V===s.FLOAT&&(Y=s.RG32F),V===s.HALF_FLOAT&&(Y=s.RG16F),V===s.UNSIGNED_BYTE&&(Y=s.RG8)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RG8UI),V===s.UNSIGNED_SHORT&&(Y=s.RG16UI),V===s.UNSIGNED_INT&&(Y=s.RG32UI),V===s.BYTE&&(Y=s.RG8I),V===s.SHORT&&(Y=s.RG16I),V===s.INT&&(Y=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),V===s.UNSIGNED_INT&&(Y=s.RGB32UI),V===s.BYTE&&(Y=s.RGB8I),V===s.SHORT&&(Y=s.RGB16I),V===s.INT&&(Y=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),V===s.UNSIGNED_INT&&(Y=s.RGBA32UI),V===s.BYTE&&(Y=s.RGBA8I),V===s.SHORT&&(Y=s.RGBA16I),V===s.INT&&(Y=s.RGBA32I)),w===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),w===s.RGBA){let It=tt?Zs:ee.getTransfer(q);V===s.FLOAT&&(Y=s.RGBA32F),V===s.HALF_FLOAT&&(Y=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Y=It===oe?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(R,w){let V;return R?w===null||w===oi||w===Ms?V=s.DEPTH24_STENCIL8:w===En?V=s.DEPTH32F_STENCIL8:w===vs&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===oi||w===Ms?V=s.DEPTH_COMPONENT24:w===En?V=s.DEPTH_COMPONENT32F:w===vs&&(V=s.DEPTH_COMPONENT16),V}function S(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Je&&R.minFilter!==_n?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function E(R){let w=R.target;w.removeEventListener("dispose",E),I(w),w.isVideoTexture&&h.delete(w)}function A(R){let w=R.target;w.removeEventListener("dispose",A),M(w)}function I(R){let w=n.get(R);if(w.__webglInit===void 0)return;let V=R.source,q=p.get(V);if(q){let tt=q[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(R),Object.keys(q).length===0&&p.delete(V)}n.remove(R)}function b(R){let w=n.get(R);s.deleteTexture(w.__webglTexture);let V=R.source,q=p.get(V);delete q[w.__cacheKey],o.memory.textures--}function M(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let tt=0;tt<w.__webglFramebuffer[q].length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[q][tt]);else s.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)s.deleteFramebuffer(w.__webglFramebuffer[q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=R.textures;for(let q=0,tt=V.length;q<tt;q++){let Y=n.get(V[q]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(V[q])}n.remove(R)}let C=0;function F(){C=0}function B(){let R=C;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),C+=1,R}function L(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function N(R,w){let V=n.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let q=R.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,R,w);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function D(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){$(V,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function G(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){$(V,R,w);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function O(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){it(V,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}let Z={[os]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[vo]:s.MIRRORED_REPEAT},st={[Je]:s.NEAREST,[ou]:s.NEAREST_MIPMAP_NEAREST,[Ar]:s.NEAREST_MIPMAP_LINEAR,[_n]:s.LINEAR,[ha]:s.LINEAR_MIPMAP_NEAREST,[ri]:s.LINEAR_MIPMAP_LINEAR},lt={[hu]:s.NEVER,[gu]:s.ALWAYS,[uu]:s.LESS,[_c]:s.LEQUAL,[fu]:s.EQUAL,[mu]:s.GEQUAL,[du]:s.GREATER,[pu]:s.NOTEQUAL};function wt(R,w){if(w.type===En&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===_n||w.magFilter===ha||w.magFilter===Ar||w.magFilter===ri||w.minFilter===_n||w.minFilter===ha||w.minFilter===Ar||w.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Z[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Z[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Z[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,st[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,st[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Je||w.minFilter!==Ar&&w.minFilter!==ri||w.type===En&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function qt(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",E));let q=w.source,tt=p.get(q);tt===void 0&&(tt={},p.set(q,tt));let Y=L(w);if(Y!==R.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),tt[Y].usedTimes++;let It=tt[R.__cacheKey];It!==void 0&&(tt[R.__cacheKey].usedTimes--,It.usedTimes===0&&b(w)),R.__cacheKey=Y,R.__webglTexture=tt[Y].texture}return V}function re(R,w,V){return Math.floor(Math.floor(R/V)/w)}function Qt(R,w,V,q){let Y=R.updateRanges;if(Y.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,V,q,w.data);else{Y.sort((ot,vt)=>ot.start-vt.start);let It=0;for(let ot=1;ot<Y.length;ot++){let vt=Y[It],Bt=Y[ot],Pt=vt.start+vt.count,_t=re(Bt.start,w.width,4),Wt=re(vt.start,w.width,4);Bt.start<=Pt+1&&_t===Wt&&re(Bt.start+Bt.count-1,w.width,4)===_t?vt.count=Math.max(vt.count,Bt.start+Bt.count-vt.start):(++It,Y[It]=Bt)}Y.length=It+1;let ft=s.getParameter(s.UNPACK_ROW_LENGTH),At=s.getParameter(s.UNPACK_SKIP_PIXELS),Rt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let ot=0,vt=Y.length;ot<vt;ot++){let Bt=Y[ot],Pt=Math.floor(Bt.start/4),_t=Math.ceil(Bt.count/4),Wt=Pt%w.width,z=Math.floor(Pt/w.width),ut=_t,mt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Wt),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),e.texSubImage2D(s.TEXTURE_2D,0,Wt,z,ut,mt,V,q,w.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ft),s.pixelStorei(s.UNPACK_SKIP_PIXELS,At),s.pixelStorei(s.UNPACK_SKIP_ROWS,Rt)}}function $(R,w,V){let q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=s.TEXTURE_3D);let tt=qt(R,w),Y=w.source;e.bindTexture(q,R.__webglTexture,s.TEXTURE0+V);let It=n.get(Y);if(Y.version!==It.__version||tt===!0){e.activeTexture(s.TEXTURE0+V);let ft=ee.getPrimaries(ee.workingColorSpace),At=w.colorSpace===Wn?null:ee.getPrimaries(w.colorSpace),Rt=w.colorSpace===Wn||ft===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ot=x(w.image,!1,i.maxTextureSize);ot=kt(w,ot);let vt=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),Pt=v(w.internalFormat,vt,Bt,w.colorSpace,w.isVideoTexture);wt(q,w);let _t,Wt=w.mipmaps,z=w.isVideoTexture!==!0,ut=It.__version===void 0||tt===!0,mt=Y.dataReady,St=S(w,ot);if(w.isDepthTexture)Pt=_(w.format===bs,w.type),ut&&(z?e.texStorage2D(s.TEXTURE_2D,1,Pt,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Pt,ot.width,ot.height,0,vt,Bt,null));else if(w.isDataTexture)if(Wt.length>0){z&&ut&&e.texStorage2D(s.TEXTURE_2D,St,Pt,Wt[0].width,Wt[0].height);for(let at=0,j=Wt.length;at<j;at++)_t=Wt[at],z?mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,_t.width,_t.height,vt,Bt,_t.data):e.texImage2D(s.TEXTURE_2D,at,Pt,_t.width,_t.height,0,vt,Bt,_t.data);w.generateMipmaps=!1}else z?(ut&&e.texStorage2D(s.TEXTURE_2D,St,Pt,ot.width,ot.height),mt&&Qt(w,ot,vt,Bt)):e.texImage2D(s.TEXTURE_2D,0,Pt,ot.width,ot.height,0,vt,Bt,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){z&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Pt,Wt[0].width,Wt[0].height,ot.depth);for(let at=0,j=Wt.length;at<j;at++)if(_t=Wt[at],w.format!==fn)if(vt!==null)if(z){if(mt)if(w.layerUpdates.size>0){let Ct=Tc(_t.width,_t.height,w.format,w.type);for(let Ht of w.layerUpdates){let pe=_t.data.subarray(Ht*Ct/_t.data.BYTES_PER_ELEMENT,(Ht+1)*Ct/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,Ht,_t.width,_t.height,1,vt,pe)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ot.depth,vt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,Pt,_t.width,_t.height,ot.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,_t.width,_t.height,ot.depth,vt,Bt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,Pt,_t.width,_t.height,ot.depth,0,vt,Bt,_t.data)}else{z&&ut&&e.texStorage2D(s.TEXTURE_2D,St,Pt,Wt[0].width,Wt[0].height);for(let at=0,j=Wt.length;at<j;at++)_t=Wt[at],w.format!==fn?vt!==null?z?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,at,Pt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,_t.width,_t.height,vt,Bt,_t.data):e.texImage2D(s.TEXTURE_2D,at,Pt,_t.width,_t.height,0,vt,Bt,_t.data)}else if(w.isDataArrayTexture)if(z){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Pt,ot.width,ot.height,ot.depth),mt)if(w.layerUpdates.size>0){let at=Tc(ot.width,ot.height,w.format,w.type);for(let j of w.layerUpdates){let Ct=ot.data.subarray(j*at/ot.data.BYTES_PER_ELEMENT,(j+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,ot.width,ot.height,1,vt,Bt,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,Bt,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,ot.width,ot.height,ot.depth,0,vt,Bt,ot.data);else if(w.isData3DTexture)z?(ut&&e.texStorage3D(s.TEXTURE_3D,St,Pt,ot.width,ot.height,ot.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,Bt,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,ot.width,ot.height,ot.depth,0,vt,Bt,ot.data);else if(w.isFramebufferTexture){if(ut)if(z)e.texStorage2D(s.TEXTURE_2D,St,Pt,ot.width,ot.height);else{let at=ot.width,j=ot.height;for(let Ct=0;Ct<St;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,Pt,at,j,0,vt,Bt,null),at>>=1,j>>=1}}else if(Wt.length>0){if(z&&ut){let at=Ot(Wt[0]);e.texStorage2D(s.TEXTURE_2D,St,Pt,at.width,at.height)}for(let at=0,j=Wt.length;at<j;at++)_t=Wt[at],z?mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,vt,Bt,_t):e.texImage2D(s.TEXTURE_2D,at,Pt,vt,Bt,_t);w.generateMipmaps=!1}else if(z){if(ut){let at=Ot(ot);e.texStorage2D(s.TEXTURE_2D,St,Pt,at.width,at.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Bt,ot)}else e.texImage2D(s.TEXTURE_2D,0,Pt,vt,Bt,ot);g(w)&&f(q),It.__version=Y.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function it(R,w,V){if(w.image.length!==6)return;let q=qt(R,w),tt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+V);let Y=n.get(tt);if(tt.version!==Y.__version||q===!0){e.activeTexture(s.TEXTURE0+V);let It=ee.getPrimaries(ee.workingColorSpace),ft=w.colorSpace===Wn?null:ee.getPrimaries(w.colorSpace),At=w.colorSpace===Wn||It===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Rt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,vt=[];for(let j=0;j<6;j++)!Rt&&!ot?vt[j]=x(w.image[j],!0,i.maxCubemapSize):vt[j]=ot?w.image[j].image:w.image[j],vt[j]=kt(w,vt[j]);let Bt=vt[0],Pt=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Wt=v(w.internalFormat,Pt,_t,w.colorSpace),z=w.isVideoTexture!==!0,ut=Y.__version===void 0||q===!0,mt=tt.dataReady,St=S(w,Bt);wt(s.TEXTURE_CUBE_MAP,w);let at;if(Rt){z&&ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,Wt,Bt.width,Bt.height);for(let j=0;j<6;j++){at=vt[j].mipmaps;for(let Ct=0;Ct<at.length;Ct++){let Ht=at[Ct];w.format!==fn?Pt!==null?z?mt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,0,0,Ht.width,Ht.height,Pt,Ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,Wt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,0,0,Ht.width,Ht.height,Pt,_t,Ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,Wt,Ht.width,Ht.height,0,Pt,_t,Ht.data)}}}else{if(at=w.mipmaps,z&&ut){at.length>0&&St++;let j=Ot(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,Wt,j.width,j.height)}for(let j=0;j<6;j++)if(ot){z?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,vt[j].width,vt[j].height,Pt,_t,vt[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Wt,vt[j].width,vt[j].height,0,Pt,_t,vt[j].data);for(let Ct=0;Ct<at.length;Ct++){let pe=at[Ct].image[j].image;z?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,0,0,pe.width,pe.height,Pt,_t,pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,Wt,pe.width,pe.height,0,Pt,_t,pe.data)}}else{z?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Pt,_t,vt[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Wt,Pt,_t,vt[j]);for(let Ct=0;Ct<at.length;Ct++){let Ht=at[Ct];z?mt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,0,0,Pt,_t,Ht.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,Wt,Pt,_t,Ht.image[j])}}}g(w)&&f(s.TEXTURE_CUBE_MAP),Y.__version=tt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function bt(R,w,V,q,tt,Y){let It=r.convert(V.format,V.colorSpace),ft=r.convert(V.type),At=v(V.internalFormat,It,ft,V.colorSpace),Rt=n.get(w),ot=n.get(V);if(ot.__renderTarget=w,!Rt.__hasExternalTextures){let vt=Math.max(1,w.width>>Y),Bt=Math.max(1,w.height>>Y);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,At,vt,Bt,w.depth,0,It,ft,null):e.texImage2D(tt,Y,At,vt,Bt,0,It,ft,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),rt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,tt,ot.__webglTexture,0,dt(w)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,tt,ot.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(R,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let q=w.depthTexture,tt=q&&q.isDepthTexture?q.type:null,Y=_(w.stencilBuffer,tt),It=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=dt(w);rt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft,Y,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft,Y,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Y,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,R)}else{let q=w.textures;for(let tt=0;tt<q.length;tt++){let Y=q[tt],It=r.convert(Y.format,Y.colorSpace),ft=r.convert(Y.type),At=v(Y.internalFormat,It,ft,Y.colorSpace),Rt=dt(w);V&&rt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,At,w.width,w.height):rt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt,At,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,At,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let tt=q.__webglTexture,Y=dt(w);if(w.depthTexture.format===as)rt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(w.depthTexture.format===bs)rt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function jt(R){let w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",tt)};q.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=q}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let q=R.texture.mipmaps;q&&q.length>0?Tt(w.__webglFramebuffer[0],R):Tt(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=s.createRenderbuffer(),Lt(w.__webglDepthbuffer[q],R,!1);else{let tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Y)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Lt(w.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Y)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function de(R,w,V){let q=n.get(R);w!==void 0&&bt(q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&jt(R)}function U(R){let w=R.texture,V=n.get(R),q=n.get(w);R.addEventListener("dispose",A);let tt=R.textures,Y=R.isWebGLCubeRenderTarget===!0,It=tt.length>1;if(It||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=w.version,o.memory.textures++),Y){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let At=0;At<w.mipmaps.length;At++)V.__webglFramebuffer[ft][At]=s.createFramebuffer()}else V.__webglFramebuffer[ft]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)V.__webglFramebuffer[ft]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(It)for(let ft=0,At=tt.length;ft<At;ft++){let Rt=n.get(tt[ft]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&rt(R)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<tt.length;ft++){let At=tt[ft];V.__webglColorRenderbuffer[ft]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);let Rt=r.convert(At.format,At.colorSpace),ot=r.convert(At.type),vt=v(At.internalFormat,Rt,ot,At.colorSpace,R.isXRRenderTarget===!0),Bt=dt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,vt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Lt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),wt(s.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)bt(V.__webglFramebuffer[ft][At],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,At);else bt(V.__webglFramebuffer[ft],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(w)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ft=0,At=tt.length;ft<At;ft++){let Rt=tt[ft],ot=n.get(Rt),vt=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,ot.__webglTexture),wt(vt,Rt),bt(V.__webglFramebuffer,R,Rt,s.COLOR_ATTACHMENT0+ft,vt,0),g(Rt)&&f(vt)}e.unbindTexture()}else{let ft=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,q.__webglTexture),wt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)bt(V.__webglFramebuffer[At],R,w,s.COLOR_ATTACHMENT0,ft,At);else bt(V.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,ft,0);g(w)&&f(ft),e.unbindTexture()}R.depthBuffer&&jt(R)}function et(R){let w=R.textures;for(let V=0,q=w.length;V<q;V++){let tt=w[V];if(g(tt)){let Y=y(R),It=n.get(tt).__webglTexture;e.bindTexture(Y,It),f(Y),e.unbindTexture()}}}let Q=[],K=[];function J(R){if(R.samples>0){if(rt(R)===!1){let w=R.textures,V=R.width,q=R.height,tt=s.COLOR_BUFFER_BIT,Y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=n.get(R),ft=w.length>1;if(ft)for(let Rt=0;Rt<w.length;Rt++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let At=R.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Rt=0;Rt<w.length;Rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ft){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let ot=n.get(w[Rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ot,0)}s.blitFramebuffer(0,0,V,q,0,0,V,q,tt,s.NEAREST),l===!0&&(Q.length=0,K.length=0,Q.push(s.COLOR_ATTACHMENT0+Rt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Q.push(Y),K.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,K)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ft)for(let Rt=0;Rt<w.length;Rt++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let ot=n.get(w[Rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function dt(R){return Math.min(i.maxSamples,R.samples)}function rt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function kt(R,w){let V=R.colorSpace,q=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==yi&&V!==Wn&&(ee.getTransfer(V)===oe?(q!==fn||tt!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=N,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=de,this.setupRenderTarget=U,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=rt}function xx(s,t){function e(n,i=Wn){let r,o=ee.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===fa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===da)return s.UNSIGNED_SHORT_5_5_5_1;if(n===fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===hc)return s.BYTE;if(n===uc)return s.SHORT;if(n===vs)return s.UNSIGNED_SHORT;if(n===ua)return s.INT;if(n===oi)return s.UNSIGNED_INT;if(n===En)return s.FLOAT;if(n===Ke)return s.HALF_FLOAT;if(n===pc)return s.ALPHA;if(n===mc)return s.RGB;if(n===fn)return s.RGBA;if(n===as)return s.DEPTH_COMPONENT;if(n===bs)return s.DEPTH_STENCIL;if(n===pa)return s.RED;if(n===ma)return s.RED_INTEGER;if(n===gc)return s.RG;if(n===ga)return s.RG_INTEGER;if(n===xa)return s.RGBA_INTEGER;if(n===Rr||n===Cr||n===Ir||n===Pr)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===ya||n===va||n===Ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===Sa||n===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===Sa)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ta)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Aa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ra)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ia)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Da)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ua)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ba)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===ka||n===Ha)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Va||n===Wa||n===Xa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Oc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:_x,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends Gn{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Oc,f={},y=e.getContextAttributes(),v=null,_=null,S=[],E=[],A=new nt,I=null,b=new De;b.viewport=new ce;let M=new De;M.viewport=new ce;let C=[b,M],F=new Yo,B=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=S[$];return it===void 0&&(it=new us,S[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=S[$];return it===void 0&&(it=new us,S[$]=it),it.getGripSpace()},this.getHand=function($){let it=S[$];return it===void 0&&(it=new us,S[$]=it),it.getHandSpace()};function N($){let it=E.indexOf($.inputSource);if(it===-1)return;let bt=S[it];bt!==void 0&&(bt.update($.inputSource,$.frame,c||o),bt.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",G);for(let $=0;$<S.length;$++){let it=E[$];it!==null&&(E[$]=null,S[$].disconnect(it))}B=null,L=null,g.reset();for(let $ in f)delete f[$];t.setRenderTarget(v),d=null,p=null,u=null,i=null,_=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",D),i.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Lt=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?bs:as,Lt=y.stencil?Ms:oi);let jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(jt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Ue(p.textureWidth,p.textureHeight,{format:fn,type:Sn,depthTexture:new rr(p.textureWidth,p.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,bt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ue(d.framebufferWidth,d.framebufferHeight,{format:fn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G($){for(let it=0;it<$.removed.length;it++){let bt=$.removed[it],Lt=E.indexOf(bt);Lt>=0&&(E[Lt]=null,S[Lt].disconnect(bt))}for(let it=0;it<$.added.length;it++){let bt=$.added[it],Lt=E.indexOf(bt);if(Lt===-1){for(let jt=0;jt<S.length;jt++)if(jt>=E.length){E.push(bt),Lt=jt;break}else if(E[jt]===null){E[jt]=bt,Lt=jt;break}if(Lt===-1)break}let Tt=S[Lt];Tt&&Tt.connect(bt)}}let O=new P,Z=new P;function st($,it,bt){O.setFromMatrixPosition(it.matrixWorld),Z.setFromMatrixPosition(bt.matrixWorld);let Lt=O.distanceTo(Z),Tt=it.projectionMatrix.elements,jt=bt.projectionMatrix.elements,de=Tt[14]/(Tt[10]-1),U=Tt[14]/(Tt[10]+1),et=(Tt[9]+1)/Tt[5],Q=(Tt[9]-1)/Tt[5],K=(Tt[8]-1)/Tt[0],J=(jt[8]+1)/jt[0],dt=de*K,rt=de*J,pt=Lt/(-K+J),kt=pt*-K;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(kt),$.translateZ(pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Tt[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Ot=de+pt,R=U+pt,w=dt-kt,V=rt+(Lt-kt),q=et*U/R*Ot,tt=Q*U/R*Ot;$.projectionMatrix.makePerspective(w,V,q,tt,Ot,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function lt($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let it=$.near,bt=$.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),F.near=M.near=b.near=it,F.far=M.far=b.far=bt,(B!==F.near||L!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,L=F.far),F.layers.mask=$.layers.mask|6,b.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Lt=$.parent,Tt=F.cameras;lt(F,Lt);for(let jt=0;jt<Tt.length;jt++)lt(Tt[jt],Lt);Tt.length===2?st(F,b,M):F.projectionMatrix.copy(b.projectionMatrix),wt($,F,Lt)};function wt($,it,bt){bt===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(bt.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=vi*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function($){return f[$]};let qt=null;function re($,it){if(h=it.getViewerPose(c||o),m=it,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Lt=!1;bt.length!==F.cameras.length&&(F.cameras.length=0,Lt=!0);for(let U=0;U<bt.length;U++){let et=bt[U],Q=null;if(d!==null)Q=d.getViewport(et);else{let J=u.getViewSubImage(p,et);Q=J.viewport,U===0&&(t.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(_))}let K=C[U];K===void 0&&(K=new De,K.layers.enable(U),K.viewport=new ce,C[U]=K),K.matrix.fromArray(et.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(et.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Q.x,Q.y,Q.width,Q.height),U===0&&(F.matrix.copy(K.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Lt===!0&&F.cameras.push(K)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let U=u.getDepthInformation(bt[0]);U&&U.isValid&&U.texture&&g.init(U,i.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<bt.length;U++){let et=bt[U].camera;if(et){let Q=f[et];Q||(Q=new or,f[et]=Q);let K=u.getCameraImage(et);Q.sourceTexture=K}}}}for(let bt=0;bt<S.length;bt++){let Lt=E[bt],Tt=S[bt];Lt!==null&&Tt!==void 0&&Tt.update(Lt,it,c||o)}qt&&qt($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),m=null}let Qt=new Zu;Qt.setAnimationLoop(re),this.setAnimationLoop=function($){qt=$},this.dispose=function(){}}},Bi=new qe,vx=new $t;function Mx(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,bc(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,y,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&d(g,f,_)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,y,v):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ne&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ne&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let y=t.get(f),v=y.envMap,_=y.envMapRotation;v&&(g.envMap.value=v,Bi.copy(_),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),g.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(Bi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,v){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=v*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ne&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let y=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function bx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=i[y.id];_===void 0&&(m(y),_=h(y),i[y.id]=_,y.addEventListener("dispose",g));let S=v.program;n.updateUBOMapping(y,S);let E=t.render.frame;r[y.id]!==E&&(p(y),r[y.id]=E)}function h(y){let v=u();y.__bindingPointIndex=v;let _=s.createBuffer(),S=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let v=i[y.id],_=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,A=_.length;E<A;E++){let I=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,M=I.length;b<M;b++){let C=I[b];if(d(C,E,b,S)===!0){let F=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],L=0;for(let N=0;N<B.length;N++){let D=B[N],G=x(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,s.bufferSubData(s.UNIFORM_BUFFER,F+L,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,L),L+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,v,_,S){let E=y.value,A=v+"_"+_;if(S[A]===void 0)return typeof E=="number"||typeof E=="boolean"?S[A]=E:S[A]=E.clone(),!0;{let I=S[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return S[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(y){let v=y.uniforms,_=0,S=16;for(let A=0,I=v.length;A<I;A++){let b=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,C=b.length;M<C;M++){let F=b[M],B=Array.isArray(F.value)?F.value:[F.value];for(let L=0,N=B.length;L<N;L++){let D=B[L],G=x(D),O=_%S,Z=O%G.boundary,st=O+Z;_+=Z,st!==0&&S-st<G.storage&&(_+=S-st),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=G.storage}}}let E=_%S;return E>0&&(_+=S-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function f(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var Ja=class{constructor(t={}){let{canvas:e=xu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,f=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Ve;let E=0,A=0,I=null,b=-1,M=null,C=new ce,F=new ce,B=null,L=new gt(0),N=0,D=e.width,G=e.height,O=1,Z=null,st=null,lt=new ce(0,0,D,G),wt=new ce(0,0,D,G),qt=!1,re=new ps,Qt=!1,$=!1,it=new $t,bt=new P,Lt=new ce,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function de(){return I===null?O:1}let U=n;function et(T,k){return e.getContext(T,k)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",at,!1),U===null){let k="webgl2";if(U=et(k,T),U===null)throw et(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Q,K,J,dt,rt,pt,kt,Ot,R,w,V,q,tt,Y,It,ft,At,Rt,ot,vt,Bt,Pt,_t,Wt;function z(){Q=new k0(U),Q.init(),Pt=new xx(U,Q),K=new D0(U,Q,t,Pt),J=new mx(U,Q),K.reversedDepthBuffer&&p&&J.buffers.depth.setReversed(!0),dt=new V0(U),rt=new nx,pt=new gx(U,Q,J,rt,K,Pt,dt),kt=new N0(_),Ot=new O0(_),R=new $d(U),_t=new P0(U,R),w=new H0(U,R,dt,_t),V=new X0(U,w,R,dt),ot=new W0(U,K,pt),ft=new U0(rt),q=new ex(_,kt,Ot,Q,K,_t,ft),tt=new Mx(_,rt),Y=new sx,It=new hx(Q),Rt=new I0(_,kt,Ot,J,V,d,l),At=new dx(_,V,K),Wt=new bx(U,dt,K,J),vt=new L0(U,Q,dt),Bt=new G0(U,Q,dt),dt.programs=q.programs,_.capabilities=K,_.extensions=Q,_.properties=rt,_.renderLists=Y,_.shadowMap=At,_.state=J,_.info=dt}z();let ut=new kc(_,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(D,G,!1))},this.getSize=function(T){return T.set(D,G)},this.setSize=function(T,k,W=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,G=k,e.width=Math.floor(T*O),e.height=Math.floor(k*O),W===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(D*O,G*O).floor()},this.setDrawingBufferSize=function(T,k,W){D=T,G=k,O=W,e.width=Math.floor(T*W),e.height=Math.floor(k*W),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(lt)},this.setViewport=function(T,k,W,X){T.isVector4?lt.set(T.x,T.y,T.z,T.w):lt.set(T,k,W,X),J.viewport(C.copy(lt).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(wt)},this.setScissor=function(T,k,W,X){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,k,W,X),J.scissor(F.copy(wt).multiplyScalar(O).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){J.setScissorTest(qt=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,W=!0){let X=0;if(T){let H=!1;if(I!==null){let ct=I.texture.format;H=ct===xa||ct===ga||ct===ma}if(H){let ct=I.texture.type,yt=ct===Sn||ct===oi||ct===vs||ct===Ms||ct===fa||ct===da,Et=Rt.getClearColor(),Mt=Rt.getClearAlpha(),Nt=Et.r,zt=Et.g,Dt=Et.b;yt?(m[0]=Nt,m[1]=zt,m[2]=Dt,m[3]=Mt,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Nt,x[1]=zt,x[2]=Dt,x[3]=Mt,U.clearBufferiv(U.COLOR,0,x))}else X|=U.COLOR_BUFFER_BIT}k&&(X|=U.DEPTH_BUFFER_BIT),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Rt.dispose(),Y.dispose(),It.dispose(),rt.dispose(),kt.dispose(),Ot.dispose(),V.dispose(),_t.dispose(),Wt.dispose(),q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Tn),ut.removeEventListener("sessionend",Yc),ci.stop()};function mt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=dt.autoReset,k=At.enabled,W=At.autoUpdate,X=At.needsUpdate,H=At.type;z(),dt.autoReset=T,At.enabled=k,At.autoUpdate=W,At.needsUpdate=X,At.type=H}function at(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){let k=T.target;k.removeEventListener("dispose",j),Ct(k)}function Ct(T){Ht(T),rt.remove(T)}function Ht(T){let k=rt.get(T).programs;k!==void 0&&(k.forEach(function(W){q.releaseProgram(W)}),T.isShaderMaterial&&q.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,W,X,H,ct){k===null&&(k=Tt);let yt=H.isMesh&&H.matrixWorld.determinant()<0,Et=xf(T,k,W,X,H);J.setMaterial(X,yt);let Mt=W.index,Nt=1;if(X.wireframe===!0){if(Mt=w.getWireframeAttribute(W),Mt===void 0)return;Nt=2}let zt=W.drawRange,Dt=W.attributes.position,te=zt.start*Nt,ue=(zt.start+zt.count)*Nt;ct!==null&&(te=Math.max(te,ct.start*Nt),ue=Math.min(ue,(ct.start+ct.count)*Nt)),Mt!==null?(te=Math.max(te,0),ue=Math.min(ue,Mt.count)):Dt!=null&&(te=Math.max(te,0),ue=Math.min(ue,Dt.count));let Ae=ue-te;if(Ae<0||Ae===1/0)return;_t.setup(H,X,Et,W,Mt);let xe,fe=vt;if(Mt!==null&&(xe=R.get(Mt),fe=Bt,fe.setIndex(xe)),H.isMesh)X.wireframe===!0?(J.setLineWidth(X.wireframeLinewidth*de()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(H.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),J.setLineWidth(Ut*de()),H.isLineSegments?fe.setMode(U.LINES):H.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else H.isPoints?fe.setMode(U.POINTS):H.isSprite&&fe.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ut=H._multiDrawStarts,be=H._multiDrawCounts,ie=H._multiDrawCount,Qe=Mt?R.get(Mt).bytesPerElement:1,Wi=rt.get(X).currentProgram.getUniforms();for(let je=0;je<ie;je++)Wi.setValue(U,"_gl_DrawID",je),fe.render(Ut[je]/Qe,be[je])}else if(H.isInstancedMesh)fe.renderInstances(te,Ae,H.count);else if(W.isInstancedBufferGeometry){let Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,be=Math.min(W.instanceCount,Ut);fe.renderInstances(te,Ae,be)}else fe.render(te,Ae)};function pe(T,k,W){T.transparent===!0&&T.side===Oe&&T.forceSinglePass===!1?(T.side=Ne,T.needsUpdate=!0,Hr(T,k,W),T.side=Hn,T.needsUpdate=!0,Hr(T,k,W),T.side=Oe):Hr(T,k,W)}this.compile=function(T,k,W=null){W===null&&(W=T),f=It.get(W),f.init(k),v.push(f),W.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),T!==W&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let X=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){let Et=ct[yt];pe(Et,W,H),X.add(Et)}else pe(ct,W,H),X.add(ct)}),f=v.pop(),X},this.compileAsync=function(T,k,W=null){let X=this.compile(T,k,W);return new Promise(H=>{function ct(){if(X.forEach(function(yt){rt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){H(T);return}setTimeout(ct,10)}Q.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let le=null;function Un(T){le&&le(T)}function Tn(){ci.stop()}function Yc(){ci.start()}let ci=new Zu;ci.setAnimationLoop(Un),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(T){le=T,ut.setAnimationLoop(T),T===null?ci.stop():ci.start()},ut.addEventListener("sessionstart",Tn),ut.addEventListener("sessionend",Yc),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(k),k=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,k,I),f=It.get(T,v.length),f.init(k),v.push(f),it.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),re.setFromProjectionMatrix(it,xn,k.reversedDepth),$=this.localClippingEnabled,Qt=ft.init(this.clippingPlanes,$),g=Y.get(T,y.length),g.init(),y.push(g),ut.enabled===!0&&ut.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&ml(ct,k,-1/0,_.sortObjects)}ml(T,k,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Z,st),jt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,jt&&Rt.addToRenderList(g,T),this.info.render.frame++,Qt===!0&&ft.beginShadows();let W=f.state.shadowsArray;At.render(W,T,k),Qt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,H=g.transmissive;if(f.setupLights(),k.isArrayCamera){let ct=k.cameras;if(H.length>0)for(let yt=0,Et=ct.length;yt<Et;yt++){let Mt=ct[yt];$c(X,H,T,Mt)}jt&&Rt.render(T);for(let yt=0,Et=ct.length;yt<Et;yt++){let Mt=ct[yt];Zc(g,T,Mt,Mt.viewport)}}else H.length>0&&$c(X,H,T,k),jt&&Rt.render(T),Zc(g,T,k);I!==null&&A===0&&(pt.updateMultisampleRenderTarget(I),pt.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,k),_t.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],Qt===!0&&ft.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ml(T,k,W,X){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||re.intersectsSprite(T)){X&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(it);let yt=V.update(T),Et=T.material;Et.visible&&g.push(T,yt,Et,W,Lt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||re.intersectsObject(T))){let yt=V.update(T),Et=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Lt.copy(yt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(it)),Array.isArray(Et)){let Mt=yt.groups;for(let Nt=0,zt=Mt.length;Nt<zt;Nt++){let Dt=Mt[Nt],te=Et[Dt.materialIndex];te&&te.visible&&g.push(T,yt,te,W,Lt.z,Dt)}}else Et.visible&&g.push(T,yt,Et,W,Lt.z,null)}}let ct=T.children;for(let yt=0,Et=ct.length;yt<Et;yt++)ml(ct[yt],k,W,X)}function Zc(T,k,W,X){let H=T.opaque,ct=T.transmissive,yt=T.transparent;f.setupLightsView(W),Qt===!0&&ft.setGlobalState(_.clippingPlanes,W),X&&J.viewport(C.copy(X)),H.length>0&&kr(H,k,W),ct.length>0&&kr(ct,k,W),yt.length>0&&kr(yt,k,W),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function $c(T,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new Ue(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Ke:Sn,minFilter:ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let ct=f.state.transmissionRenderTarget[X.id],yt=X.viewport||C;ct.setSize(yt.z*_.transmissionResolutionScale,yt.w*_.transmissionResolutionScale);let Et=_.getRenderTarget(),Mt=_.getActiveCubeFace(),Nt=_.getActiveMipmapLevel();_.setRenderTarget(ct),_.getClearColor(L),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),jt&&Rt.render(W);let zt=_.toneMapping;_.toneMapping=Vn;let Dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Qt===!0&&ft.setGlobalState(_.clippingPlanes,X),kr(T,W,X),pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct),Q.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let ue=0,Ae=k.length;ue<Ae;ue++){let xe=k[ue],fe=xe.object,Ut=xe.geometry,be=xe.material,ie=xe.group;if(be.side===Oe&&fe.layers.test(X.layers)){let Qe=be.side;be.side=Ne,be.needsUpdate=!0,Jc(fe,W,X,Ut,be,ie),be.side=Qe,be.needsUpdate=!0,te=!0}}te===!0&&(pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct))}_.setRenderTarget(Et,Mt,Nt),_.setClearColor(L,N),Dt!==void 0&&(X.viewport=Dt),_.toneMapping=zt}function kr(T,k,W){let X=k.isScene===!0?k.overrideMaterial:null;for(let H=0,ct=T.length;H<ct;H++){let yt=T[H],Et=yt.object,Mt=yt.geometry,Nt=yt.group,zt=yt.material;zt.allowOverride===!0&&X!==null&&(zt=X),Et.layers.test(W.layers)&&Jc(Et,k,W,Mt,zt,Nt)}}function Jc(T,k,W,X,H,ct){T.onBeforeRender(_,k,W,X,H,ct),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(_,k,W,X,T,ct),H.transparent===!0&&H.side===Oe&&H.forceSinglePass===!1?(H.side=Ne,H.needsUpdate=!0,_.renderBufferDirect(W,k,X,H,T,ct),H.side=Hn,H.needsUpdate=!0,_.renderBufferDirect(W,k,X,H,T,ct),H.side=Oe):_.renderBufferDirect(W,k,X,H,T,ct),T.onAfterRender(_,k,W,X,H,ct)}function Hr(T,k,W){k.isScene!==!0&&(k=Tt);let X=rt.get(T),H=f.state.lights,ct=f.state.shadowsArray,yt=H.state.version,Et=q.getParameters(T,H.state,ct,k,W),Mt=q.getProgramCacheKey(Et),Nt=X.programs;X.environment=T.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(T.isMeshStandardMaterial?Ot:kt).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",j),Nt=new Map,X.programs=Nt);let zt=Nt.get(Mt);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===yt)return Qc(T,Et),zt}else Et.uniforms=q.getUniforms(T),T.onBeforeCompile(Et,_),zt=q.acquireProgram(Et,Mt),Nt.set(Mt,zt),X.uniforms=Et.uniforms;let Dt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=ft.uniform),Qc(T,Et),X.needsLights=yf(T),X.lightsStateVersion=yt,X.needsLights&&(Dt.ambientLightColor.value=H.state.ambient,Dt.lightProbe.value=H.state.probe,Dt.directionalLights.value=H.state.directional,Dt.directionalLightShadows.value=H.state.directionalShadow,Dt.spotLights.value=H.state.spot,Dt.spotLightShadows.value=H.state.spotShadow,Dt.rectAreaLights.value=H.state.rectArea,Dt.ltc_1.value=H.state.rectAreaLTC1,Dt.ltc_2.value=H.state.rectAreaLTC2,Dt.pointLights.value=H.state.point,Dt.pointLightShadows.value=H.state.pointShadow,Dt.hemisphereLights.value=H.state.hemi,Dt.directionalShadowMap.value=H.state.directionalShadowMap,Dt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Dt.spotShadowMap.value=H.state.spotShadowMap,Dt.spotLightMatrix.value=H.state.spotLightMatrix,Dt.spotLightMap.value=H.state.spotLightMap,Dt.pointShadowMap.value=H.state.pointShadowMap,Dt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function Kc(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=ws.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Qc(T,k){let W=rt.get(T);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function xf(T,k,W,X,H){k.isScene!==!0&&(k=Tt),pt.resetTextureUnits();let ct=k.fog,yt=X.isMeshStandardMaterial?k.environment:null,Et=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:yi,Mt=(X.isMeshStandardMaterial?Ot:kt).get(X.envMap||yt),Nt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color,Ae=Vn;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let xe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fe=xe!==void 0?xe.length:0,Ut=rt.get(X),be=f.state.lights;if(Qt===!0&&($===!0||T!==M)){let He=T===M&&X.id===b;ft.setState(X,T,He)}let ie=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==be.state.version||Ut.outputColorSpace!==Et||H.isBatchedMesh&&Ut.batching===!1||!H.isBatchedMesh&&Ut.batching===!0||H.isBatchedMesh&&Ut.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ut.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ut.instancing===!1||!H.isInstancedMesh&&Ut.instancing===!0||H.isSkinnedMesh&&Ut.skinning===!1||!H.isSkinnedMesh&&Ut.skinning===!0||H.isInstancedMesh&&Ut.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ut.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ut.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ut.instancingMorph===!1&&H.morphTexture!==null||Ut.envMap!==Mt||X.fog===!0&&Ut.fog!==ct||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ft.numPlanes||Ut.numIntersection!==ft.numIntersection)||Ut.vertexAlphas!==Nt||Ut.vertexTangents!==zt||Ut.morphTargets!==Dt||Ut.morphNormals!==te||Ut.morphColors!==ue||Ut.toneMapping!==Ae||Ut.morphTargetsCount!==fe)&&(ie=!0):(ie=!0,Ut.__version=X.version);let Qe=Ut.currentProgram;ie===!0&&(Qe=Hr(X,k,H));let Wi=!1,je=!1,Ds=!1,Se=Qe.getUniforms(),ln=Ut.uniforms;if(J.useProgram(Qe.program)&&(Wi=!0,je=!0,Ds=!0),X.id!==b&&(b=X.id,je=!0),Wi||M!==T){J.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(U,"projectionMatrix",T.projectionMatrix),Se.setValue(U,"viewMatrix",T.matrixWorldInverse);let Ze=Se.map.cameraPosition;Ze!==void 0&&Ze.setValue(U,bt.setFromMatrixPosition(T.matrixWorld)),K.logarithmicDepthBuffer&&Se.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,je=!0,Ds=!0)}if(H.isSkinnedMesh){Se.setOptional(U,H,"bindMatrix"),Se.setOptional(U,H,"bindMatrixInverse");let He=H.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Se.setValue(U,"boneTexture",He.boneTexture,pt))}H.isBatchedMesh&&(Se.setOptional(U,H,"batchingTexture"),Se.setValue(U,"batchingTexture",H._matricesTexture,pt),Se.setOptional(U,H,"batchingIdTexture"),Se.setValue(U,"batchingIdTexture",H._indirectTexture,pt),Se.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Se.setValue(U,"batchingColorTexture",H._colorsTexture,pt));let cn=W.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&ot.update(H,W,Qe),(je||Ut.receiveShadow!==H.receiveShadow)&&(Ut.receiveShadow=H.receiveShadow,Se.setValue(U,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ln.envMap.value=Mt,ln.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(ln.envMapIntensity.value=k.environmentIntensity),je&&(Se.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&_f(ln,Ds),ct&&X.fog===!0&&tt.refreshFogUniforms(ln,ct),tt.refreshMaterialUniforms(ln,X,O,G,f.state.transmissionRenderTarget[T.id]),ws.upload(U,Kc(Ut),ln,pt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ws.upload(U,Kc(Ut),ln,pt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(U,"center",H.center),Se.setValue(U,"modelViewMatrix",H.modelViewMatrix),Se.setValue(U,"normalMatrix",H.normalMatrix),Se.setValue(U,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let He=X.uniformsGroups;for(let Ze=0,gl=He.length;Ze<gl;Ze++){let hi=He[Ze];Wt.update(hi,Qe),Wt.bind(hi,Qe)}}return Qe}function _f(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function yf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,k,W){let X=rt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),rt.get(T.texture).__webglTexture=k,rt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let W=rt.get(T);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0};let vf=U.createFramebuffer();this.setRenderTarget=function(T,k=0,W=0){I=T,E=k,A=W;let X=!0,H=null,ct=!1,yt=!1;if(T){let Mt=rt.get(T);if(Mt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Mt.__webglFramebuffer===void 0)pt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)pt.rebindTextures(T,rt.get(T.texture).__webglTexture,rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Dt=T.depthTexture;if(Mt.__boundDepthTexture!==Dt){if(Dt!==null&&rt.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(T)}}let Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(yt=!0);let zt=rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(zt[k])?H=zt[k][W]:H=zt[k],ct=!0):T.samples>0&&pt.useMultisampledRTT(T)===!1?H=rt.get(T).__webglMultisampledFramebuffer:Array.isArray(zt)?H=zt[W]:H=zt,C.copy(T.viewport),F.copy(T.scissor),B=T.scissorTest}else C.copy(lt).multiplyScalar(O).floor(),F.copy(wt).multiplyScalar(O).floor(),B=qt;if(W!==0&&(H=vf),J.bindFramebuffer(U.FRAMEBUFFER,H)&&X&&J.drawBuffers(T,H),J.viewport(C),J.scissor(F),J.setScissorTest(B),ct){let Mt=rt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,W)}else if(yt){let Mt=k;for(let Nt=0;Nt<T.textures.length;Nt++){let zt=rt.get(T.textures[Nt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Nt,zt.__webglTexture,W,Mt)}}else if(T!==null&&W!==0){let Mt=rt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mt.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(T,k,W,X,H,ct,yt,Et=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(Mt=Mt[yt]),Mt){J.bindFramebuffer(U.FRAMEBUFFER,Mt);try{let Nt=T.textures[Et],zt=Nt.format,Dt=Nt.type;if(!K.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-X&&W>=0&&W<=T.height-H&&(T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et),U.readPixels(k,W,X,H,Pt.convert(zt),Pt.convert(Dt),ct))}finally{let Nt=I!==null?rt.get(I).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,k,W,X,H,ct,yt,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(Mt=Mt[yt]),Mt)if(k>=0&&k<=T.width-X&&W>=0&&W<=T.height-H){J.bindFramebuffer(U.FRAMEBUFFER,Mt);let Nt=T.textures[Et],zt=Nt.format,Dt=Nt.type;if(!K.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Et),U.readPixels(k,W,X,H,Pt.convert(zt),Pt.convert(Dt),0);let ue=I!==null?rt.get(I).__webglFramebuffer:null;J.bindFramebuffer(U.FRAMEBUFFER,ue);let Ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await _u(U,Ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.deleteBuffer(te),U.deleteSync(Ae),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,W=0){let X=Math.pow(2,-W),H=Math.floor(T.image.width*X),ct=Math.floor(T.image.height*X),yt=k!==null?k.x:0,Et=k!==null?k.y:0;pt.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,yt,Et,H,ct),J.unbindTexture()};let Mf=U.createFramebuffer(),bf=U.createFramebuffer();this.copyTextureToTexture=function(T,k,W=null,X=null,H=0,ct=null){ct===null&&(H!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=H,H=0):ct=0);let yt,Et,Mt,Nt,zt,Dt,te,ue,Ae,xe=T.isCompressedTexture?T.mipmaps[ct]:T.image;if(W!==null)yt=W.max.x-W.min.x,Et=W.max.y-W.min.y,Mt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,zt=W.min.y,Dt=W.isBox3?W.min.z:0;else{let cn=Math.pow(2,-H);yt=Math.floor(xe.width*cn),Et=Math.floor(xe.height*cn),T.isDataArrayTexture?Mt=xe.depth:T.isData3DTexture?Mt=Math.floor(xe.depth*cn):Mt=1,Nt=0,zt=0,Dt=0}X!==null?(te=X.x,ue=X.y,Ae=X.z):(te=0,ue=0,Ae=0);let fe=Pt.convert(k.format),Ut=Pt.convert(k.type),be;k.isData3DTexture?(pt.setTexture3D(k,0),be=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(pt.setTexture2DArray(k,0),be=U.TEXTURE_2D_ARRAY):(pt.setTexture2D(k,0),be=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let ie=U.getParameter(U.UNPACK_ROW_LENGTH),Qe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Wi=U.getParameter(U.UNPACK_SKIP_PIXELS),je=U.getParameter(U.UNPACK_SKIP_ROWS),Ds=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Nt),U.pixelStorei(U.UNPACK_SKIP_ROWS,zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Dt);let Se=T.isDataArrayTexture||T.isData3DTexture,ln=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let cn=rt.get(T),He=rt.get(k),Ze=rt.get(cn.__renderTarget),gl=rt.get(He.__renderTarget);J.bindFramebuffer(U.READ_FRAMEBUFFER,Ze.__webglFramebuffer),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,gl.__webglFramebuffer);for(let hi=0;hi<Mt;hi++)Se&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.get(T).__webglTexture,H,Dt+hi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,rt.get(k).__webglTexture,ct,Ae+hi)),U.blitFramebuffer(Nt,zt,yt,Et,te,ue,yt,Et,U.DEPTH_BUFFER_BIT,U.NEAREST);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||rt.has(T)){let cn=rt.get(T),He=rt.get(k);J.bindFramebuffer(U.READ_FRAMEBUFFER,Mf),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,bf);for(let Ze=0;Ze<Mt;Ze++)Se?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,cn.__webglTexture,H,Dt+Ze):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,cn.__webglTexture,H),ln?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,He.__webglTexture,ct,Ae+Ze):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,He.__webglTexture,ct),H!==0?U.blitFramebuffer(Nt,zt,yt,Et,te,ue,yt,Et,U.COLOR_BUFFER_BIT,U.NEAREST):ln?U.copyTexSubImage3D(be,ct,te,ue,Ae+Ze,Nt,zt,yt,Et):U.copyTexSubImage2D(be,ct,te,ue,Nt,zt,yt,Et);J.bindFramebuffer(U.READ_FRAMEBUFFER,null),J.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ln?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(be,ct,te,ue,Ae,yt,Et,Mt,fe,Ut,xe.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(be,ct,te,ue,Ae,yt,Et,Mt,fe,xe.data):U.texSubImage3D(be,ct,te,ue,Ae,yt,Et,Mt,fe,Ut,xe):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ct,te,ue,yt,Et,fe,Ut,xe.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ct,te,ue,xe.width,xe.height,fe,xe.data):U.texSubImage2D(U.TEXTURE_2D,ct,te,ue,yt,Et,fe,Ut,xe);U.pixelStorei(U.UNPACK_ROW_LENGTH,ie),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Wi),U.pixelStorei(U.UNPACK_SKIP_ROWS,je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ds),ct===0&&k.generateMipmaps&&U.generateMipmap(be),J.unbindTexture()},this.initRenderTarget=function(T){rt.get(T).__webglFramebuffer===void 0&&pt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?pt.setTextureCube(T,0):T.isData3DTexture?pt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?pt.setTexture2DArray(T,0):pt.setTexture2D(T,0),J.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,J.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var ne=(s,t,e)=>Math.max(t,Math.min(e,s)),dn=(s,t,e)=>s+(t-s)*e,ge=(s,t,e,n)=>dn(s,t,1-Math.exp(-e*n)),Ye=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},Jt=(s,t=Math.random)=>s[Math.floor(t()*s.length)];function ai(s){return()=>{s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Rs(s,t){for(let e=s.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[s[e],s[n]]=[s[n],s[e]]}return s}var Qa=new gt,Me=(s,t=1)=>(Qa.set(s),[Qa.r*t,Qa.g*t,Qa.b*t]),he=class{p=[];n=[];u=[];c=[];quad(t,e,n,i,r,o,a,l,c){this.p.push(...t,...e,...n,...t,...n,...i);for(let h=0;h<6;h++)this.n.push(r,o,a),this.c.push(c[0],c[1],c[2]);this.u.push(l[0],l[1],l[2],l[1],l[2],l[3],l[0],l[1],l[2],l[3],l[0],l[3])}box(t,e,n,i,r,o,a,l=!0,c=28,h=0,u=0){let p=n/c+u,d=i/c+u,m=(e-t)/c,x=(o-r)/c;this.quad([t,n,o],[e,n,o],[e,i,o],[t,i,o],0,0,1,[h,p,h+m,d],a),this.quad([e,n,r],[t,n,r],[t,i,r],[e,i,r],0,0,-1,[h,p,h+m,d],a),this.quad([e,n,o],[e,n,r],[e,i,r],[e,i,o],1,0,0,[h,p,h+x,d],a),this.quad([t,n,r],[t,n,o],[t,i,o],[t,i,r],-1,0,0,[h,p,h+x,d],a),l&&this.quad([t,i,o],[e,i,o],[e,i,r],[t,i,r],0,1,0,[0,0,m,x],a)}flat(t,e,n,i,r,o,a=[0,0,1,1]){this.quad([t,r,i],[e,r,i],[e,r,n],[t,r,n],0,1,0,a,o)}sign(t,e,n,i,r,o,a,l,c){let h=a*i/2,u=-o*i/2;this.quad([t-h,e-r/2,n-u],[t+h,e-r/2,n+u],[t+h,e+r/2,n+u],[t-h,e+r/2,n-u],o,0,a,l,c)}add(t,e,n){let i=t.index?t.toNonIndexed():t.clone();e&&i.applyMatrix4(e);let r=i.attributes.position.array,o=i.attributes.normal.array,a=i.attributes.uv?.array;for(let l=0;l<r.length;l++)this.p.push(r[l]),this.n.push(o[l]);for(let l=0;l<r.length/3;l++)this.u.push(a?a[l*2]:0,a?a[l*2+1]:0),this.c.push(n[0],n[1],n[2]);i.dispose()}geometry(){let t=new ae;return t.setAttribute("position",new Ft(this.p,3)),t.setAttribute("normal",new Ft(this.n,3)),t.setAttribute("uv",new Ft(this.u,2)),t.setAttribute("color",new Ft(this.c,3)),t}},Sx=new $t,Ex=new nn,wx=new qe,ht=(s,t,e,n=0,i=1,r=i,o=i,a=0,l=0)=>Sx.clone().compose(new P(s,t,e),Ex.setFromEuler(wx.set(a,n,l,"YXZ")),new P(i,r,o)),ja=class s{m=new Map;S=32;static empty={b:[],p:[]};key(t,e){return(t+500)*1e3+e+500}cell(t,e){let n=this.key(t,e),i=this.m.get(n);return i||this.m.set(n,i={b:[],p:[]}),i}box(t){let e=this.S,n=3.5;for(let i=Math.floor((t.x0-n)/e);i<=Math.floor((t.x1+n)/e);i++)for(let r=Math.floor((t.z0-n)/e);r<=Math.floor((t.z1+n)/e);r++)this.cell(i,r).b.push(t)}post(t){let e=this.S,n=2;for(let i=Math.floor((t.x-n)/e);i<=Math.floor((t.x+n)/e);i++)for(let r=Math.floor((t.z-n)/e);r<=Math.floor((t.z+n)/e);r++)this.cell(i,r).p.push(t)}at(t,e){return this.m.get(this.key(Math.floor(t/this.S),Math.floor(e/this.S)))||s.empty}solid(t,e,n){for(let i of this.at(t,n).b)if(t>i.x0&&t<i.x1&&n>i.z0&&n<i.z1&&e>i.y0&&e<i.y1)return!0;return!1}los(t,e,n,i,r=1.5){let o=Math.hypot(n-t,i-e),a=Math.ceil(o/3);for(let l=1;l<a;l++){let c=l/a;if(this.solid(t+(n-t)*c,r,e+(i-e)*c))return!1}return!0}push(t,e,n,i,r=.5){let o=!1,a=this.at(t.x,t.z);for(let l of a.b){if(e+r>=l.y1||e+1.6<l.y0)continue;let c=ne(t.x,l.x0,l.x1),h=ne(t.z,l.z0,l.z1),u=t.x-c,p=t.z-h,d=u*u+p*p;if(!(d>=n*n)){if(d>1e-6){let m=Math.sqrt(d);i.nx=u/m,i.nz=p/m,t.x=c+i.nx*n,t.z=h+i.nz*n}else{let m=t.x-l.x0,x=l.x1-t.x,g=t.z-l.z0,f=l.z1-t.z,y=Math.min(m,x,g,f);i.nx=y===m?-1:y===x?1:0,i.nz=i.nx?0:y===g?-1:1,i.nx?t.x=i.nx<0?l.x0-n:l.x1+n:t.z=i.nz<0?l.z0-n:l.z1+n}o=!0}}if(e<5)for(let l of a.p){let c=t.x-l.x,h=t.z-l.z,u=n+l.r,p=c*c+h*h;if(p<u*u&&p>1e-6){let d=Math.sqrt(p);i.nx=c/d,i.nz=h/d,t.x=l.x+i.nx*u,t.z=l.z+i.nz*u,o=!0}}return o}};function qn(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,[e,e.getContext("2d")]}function Yn(s,t=!0,e=!0){let n=new bi(s);return t&&(n.colorSpace=Ve),e&&(n.wrapS=n.wrapT=os),n.anisotropy=8,n}function ju(s,t){let e=ai(s),n=1024,i=128,[r,o]=qn(n,n),[a,l]=qn(n,n),[c,h]=qn(256,256);o.fillStyle=t.wall,o.fillRect(0,0,n,n);for(let u=0;u<5e3;u++)o.fillStyle=`rgba(${e()<.5?"0,0,0":"255,255,255"},${e()*.05})`,o.fillRect(e()*n,e()*n,e()*6,e()*30);l.fillStyle="#000",l.fillRect(0,0,n,n),h.fillStyle="rgb(0,215,0)",h.fillRect(0,0,256,256);for(let u=0;u<8;u++){t.bands&&(o.fillStyle="rgba(255,255,255,.13)",o.fillRect(0,u*i,n,9),o.fillStyle="rgba(0,0,0,.3)",o.fillRect(0,u*i+9,n,5));for(let p=0;p<8;p++){let d=i*t.ww,m=i*t.wh,x=p*i+(i-d)/2,g=u*i+(i-m)/2+5;o.fillStyle="rgba(0,0,0,.45)",o.fillRect(x-4,g-4,d+8,m+8);let f=o.createLinearGradient(0,g,0,g+m);if(f.addColorStop(0,t.glass),f.addColorStop(1,"#05070c"),o.fillStyle=f,o.fillRect(x,g,d,m),h.fillStyle="rgb(0,38,130)",h.fillRect(x/4,g/4,d/4,m/4),e()<t.lit){let y=t.hues[Math.floor(e()*t.hues.length)],v=.25+e()*.75;l.globalAlpha=v,l.fillStyle=y,l.fillRect(x,g,d,m);let _=l.createLinearGradient(0,g,0,g+m);if(_.addColorStop(0,"rgba(255,255,255,.35)"),_.addColorStop(.35,"rgba(0,0,0,0)"),_.addColorStop(1,"rgba(0,0,0,.65)"),l.fillStyle=_,l.fillRect(x,g,d,m),l.globalAlpha=1,e()<.55){l.fillStyle="rgba(0,0,0,.6)";let S=d*(.15+e()*.3);l.fillRect(x,g,S,m),e()<.5&&l.fillRect(x+d-S,g,S,m)}}o.fillStyle="rgba(0,0,0,.5)",o.fillRect(x+d/2-2,g,4,m),l.fillStyle="#000",l.fillRect(x+d/2-2,g,4,m)}}return{map:Yn(r),emissiveMap:Yn(a),orm:Yn(c,!1)}}function Ur(s,t,e,n=0,i=512){let[r,o]=qn(i,i),a=ai(e),l=o.createImageData(i,i);for(let c=0;c<i*i;c++){let h=(a()-.5)*t+(a()<.02?(a()-.5)*t*2.5:0);l.data[c*4]=s[0]+h,l.data[c*4+1]=s[1]+h,l.data[c*4+2]=s[2]+h,l.data[c*4+3]=255}o.putImageData(l,0,0);for(let c=0;c<14;c++){let h=a()*i,u=a()*i,p=40+a()*100,d=o.createRadialGradient(h,u,0,h,u,p);d.addColorStop(0,`rgba(${a()<.5?"0,0,0":"255,255,255"},.05)`),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(0,0,i,i)}o.strokeStyle="rgba(0,0,0,.35)",o.lineWidth=1.3;for(let c=0;c<n;c++){let h=a()*i,u=a()*i,p=a()*6.28;o.beginPath(),o.moveTo(h,u);for(let d=0;d<12;d++)p+=(a()-.5)*1.1,h+=Math.cos(p)*14,u+=Math.sin(p)*14,o.lineTo(h,u);o.stroke()}return Yn(r)}function tf(s){let t=Ur([128,122,116],18,s),e=t.image,n=e.getContext("2d");n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=3;for(let i=0;i<=4;i++)n.strokeRect(i*128,-5,128,600),n.strokeRect(-5,i*128,600,128);return t}function Cs(s="rgba(255,255,255,1)",t="rgba(255,255,255,.32)"){let[e,n]=qn(128,128),i=n.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,s),i.addColorStop(.4,t),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,128,128),Yn(e,!0,!1)}function ef(){let[s,t]=qn(1024,1024),e=ai(18);for(let n=0;n<8;n++){let i=n*128,r=n%3,o=t.createLinearGradient(0,i,0,i+128);o.addColorStop(0,["#ffe2ac","#d9efff","#ffb8d0"][r]),o.addColorStop(.55,["#c98a4a","#7f9fb8","#a8507a"][r]),o.addColorStop(1,"#24170f"),t.fillStyle=o,t.fillRect(0,i,1024,128);for(let a=0;a<9;a++)t.fillStyle="#fff",t.fillRect(a*120+20,i+5,60,4);for(let a=0;a<3;a++){t.fillStyle="rgba(40,20,14,.75)",t.fillRect(0,i+44+a*23,1024,4);for(let l=0;l<1024;){let c=5+e()*13,h=7+e()*12;e()<.84&&(t.fillStyle=`hsl(${e()*360},${40+e()*40}%,${25+e()*35}%)`,t.fillRect(l,i+44+a*23-h,c,h)),l+=c+2}}t.fillStyle="rgba(28,14,12,.94)",t.fillRect(90+e()*300,i+96,260+e()*260,32);for(let a=0;a<5;a++){let l=e()*1e3;t.fillStyle="rgba(16,9,14,.9)",t.beginPath(),t.arc(l,i+52,8,0,7),t.fill(),t.beginPath(),t.ellipse(l,i+96,14,38,0,0,7),t.fill()}for(let a=0;a<5;a++){let l=e()*960;t.fillStyle=`hsl(${e()*360},85%,60%)`,t.fillRect(l,i+24,34,46),t.fillStyle="rgba(255,255,255,.9)",t.fillRect(l+5,i+31,24,8),t.fillRect(l+5,i+44,16,4)}for(let a=0;a<=1024;a+=128)t.fillStyle="#120c0c",t.fillRect(a-4,i,8,128);t.fillRect(0,i,1024,4),t.fillRect(0,i+122,1024,6)}return Yn(s)}function nf(){let[s,t]=qn(128,16);t.fillStyle="#100804",t.fillRect(0,0,128,16);for(let e=0;e<4;e++){let n=t.createRadialGradient(16+e*32,8,0,16+e*32,8,9);n.addColorStop(0,e%2?"#fff":"#c97"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(e*32,0,32,16)}return Yn(s)}function sf(){let[s,t]=qn(1024,512),e=ai(4),n=t.createLinearGradient(0,0,1024,0);["#ff2d87","#7a2dff","#1fc8ff","#27ff9a","#ffd12d","#ff2d87"].forEach((i,r)=>n.addColorStop(r/5,i)),t.fillStyle=n,t.fillRect(0,0,1024,512);for(let i=0;i<70;i++)t.fillStyle=`hsla(${e()*360},100%,65%,.35)`,t.beginPath(),t.arc(e()*1024,e()*512,10+e()*60,0,7),t.fill();t.fillStyle="rgba(0,0,0,.55)";for(let i=0;i<1024;i+=8)t.fillRect(i,0,3,512);for(let i=0;i<512;i+=8)t.fillRect(0,i,1024,3);return Yn(s)}var Dr=class{constructor(t,e,n,i){this.cols=t;this.rows=e;this.w=n;this.h=i;let[r,o]=qn(t*n,e*i);this.c=r,this.g=o,o.fillStyle="#000",o.fillRect(0,0,r.width,r.height),this.t=Yn(r,!0,!1)}c;g;i=0;t;slot(){let t=this.i++%(this.cols*this.rows),e=t%this.cols*this.w,n=Math.floor(t/this.cols)*this.h,i=this.c.width,r=this.c.height;return{x:e,y:n,uv:[(e+2)/i,1-(n+this.h-2)/r,(e+this.w-2)/i,1-(n+2)/r]}}fit(t,e,n,i){let r=this.g;do r.font=`${n}px ${i}`,n-=2;while(r.measureText(t).width>e&&n>8)}neon(t,e,n=""){let i=this.slot(),r=this.g,{w:o,h:a}=this;r.save(),r.beginPath(),r.rect(i.x,i.y,o,a),r.clip(),r.fillStyle="#0b0710",r.fillRect(i.x,i.y,o,a),r.strokeStyle=e,r.lineWidth=a*.045,r.shadowColor=e,r.shadowBlur=a*.14,r.strokeRect(i.x+a*.08,i.y+a*.08,o-a*.16,a-a*.16),r.textAlign="center",r.textBaseline="middle";let l=i.y+a*(n?.41:.53);return this.fit(t,o*.86,a*(n?.38:.5),"Bungee, Impact, sans-serif"),r.fillStyle=e,r.fillText(t,i.x+o/2,l),r.shadowBlur=0,r.globalAlpha=.75,r.fillStyle="#fff",r.fillText(t,i.x+o/2,l),r.globalAlpha=.45,r.fillStyle=e,r.fillText(t,i.x+o/2,l),r.globalAlpha=1,n&&(this.fit(n,o*.82,a*.16,'"Barlow Condensed", Arial Narrow, sans-serif'),r.fillStyle="#fff",r.fillText(n,i.x+o/2,i.y+a*.74)),r.restore(),this.t.needsUpdate=!0,i.uv}ad(t,e,n){let i=this.slot(),r=this.g,{w:o,h:a}=this,l=r.createLinearGradient(i.x,i.y,i.x+o,i.y+a);return l.addColorStop(0,"#120a22"),l.addColorStop(1,"#3a1030"),r.fillStyle=l,r.fillRect(i.x,i.y,o,a),r.fillStyle=n,r.fillRect(i.x,i.y+a*.7,o,a*.3),r.textAlign="center",r.textBaseline="middle",this.fit(t,o*.9,a*.42,"Bungee, Impact, sans-serif"),r.fillStyle="#fff",r.fillText(t,i.x+o/2,i.y+a*.37),this.fit(e,o*.9,a*.17,"Bungee, Impact, sans-serif"),r.fillStyle="#120a14",r.fillText(e,i.x+o/2,i.y+a*.86),this.t.needsUpdate=!0,i.uv}};var Is=[1,1,1],rf={r:{name:"PAWN & ORDER",color:"#c77dff"}},tl=["#ff2d7a","#29d3ff","#ffb52d","#9a4dff","#3dffa0","#ff5a2d"],el=class s{constructor(t,e){this.cfg=t;this.hi=e;this.r=ai(t.seed),this.dusk=t.kind==="desert",this.layout(),this.blocks.forEach(n=>this.fill(n)),this.signs(),this.roads(),this.street(),this.clutter(),this.finish(),this.drawMini()}group=new We;hash=new ja;rx=[];rz=[];blocks=[];fronts=[];shops=[];roofs=[];pawns=[];pads=[];valet=[];lamps=[];X0=0;X1=0;Z0=0;Z1=0;anim=[];groundMats=[];mini;miniS=.6;dusk;signalHeads;signalInfo=[];disposables=[];g={};atlas=new Dr(4,16,512,128);ads=new Dr(2,4,512,256);r;bld=[];palms=[];shopFronts=[];casinoN=0;geo(t){return this.g[t]||=new he}solid(t,e,n,i,r,o,a=!0){this.hash.box({x0:t,x1:e,z0:n,z1:i,y0:r,y1:o}),a&&this.bld.push({x0:t,x1:e,z0:n,z1:i})}layout(){let{cfg:t,r:e}=this,n=0;for(let h=0;h<=t.nx;h++){let u=h===t.mainI,p=u?t.mainW:t.roadW;this.rx.push({c:n+p/2,w:p,main:u}),n+=p+t.bx*(.9+e()*.2)}n=0;let i=Math.floor(t.nz/2);for(let h=0;h<=t.nz;h++){let u=h===i,p=u?24:t.roadW;this.rz.push({c:n+p/2,w:p,main:u}),n+=p+t.bz*(.9+e()*.2)}let r=this.rx[t.nx].c/2,o=this.rz[t.nz].c/2;this.rx.forEach(h=>h.c-=r),this.rz.forEach(h=>h.c-=o),this.X0=this.rx[0].c-t.roadW/2,this.X1=this.rx[t.nx].c+t.roadW/2,this.Z0=this.rz[0].c-t.roadW/2,this.Z1=this.rz[t.nz].c+t.roadW/2;let a=Rs([...Array(24).keys()],e);for(let h=0;h<t.nx;h++)for(let u=0;u<t.nz;u++){let p=this.rx[h],d=this.rx[h+1],m=this.rz[u],x=this.rz[u+1],g=e(),f="shops",y=h===t.mainI-1||h===t.mainI;t.kind==="strip"&&(f=y?"casino":g<.42?"towers":g<.72?"shops":g<.84?"motel":g<.93?"lot":"park"),t.kind==="downtown"&&(f=y&&a[u]%3===0?"casino":g<.4?"towers":g<.8?"shops":g<.9?"motel":g<.96?"lot":"park"),t.kind==="desert"&&(f=y?g<.7?"shops":g<.85?"casino":"motel":g<.68?"houses":g<.8?"park":g<.9?"motel":"lot"),this.blocks.push({x0:p.c+p.w/2,x1:d.c-d.w/2,z0:m.c+m.w/2,z1:x.c-x.w/2,i:h,j:u,type:f})}let l=this.blocks.filter(h=>h.type==="lot"||h.type==="park"),c=4-l.length;c>0&&Rs(this.blocks.filter(h=>h.type!=="casino"&&h.type!=="shops"),e).slice(0,c).forEach(h=>{h.type="lot",l.push(h)}),Rs(l,e).slice(0,4).forEach(h=>h.type="pad")}tower(t,e,n,i,r,o,a,l=0,c=""){let h=this.r;this.geo(o).box(t,e,l,r,n,i,a,!1,28,Math.floor(h()*8)/8,Math.floor(h()*8)/8);let u=this.geo("plain");u.flat(t,e,n,i,r,[.1,.1,.11]);let p=.4,d=r+1,m=[.2,.19,.2];if(u.box(t-.2,e+.2,r-.6,d,n-.2,n+p,m),u.box(t-.2,e+.2,r-.6,d,i-p,i+.2,m),u.box(t-.2,t+p,r-.6,d,n,i,m),u.box(e-p,e+.2,r-.6,d,n,i,m),e-t>9&&i-n>9)for(let x=0;x<2+h()*3;x++){let g=t+2+h()*(e-t-6),f=n+2+h()*(i-n-6);u.box(g,g+1.5+h()*2,r,r+1+h()*1.6,f,f+1.5+h()*2,[.24,.25,.27])}if(c){let x=this.geo("neon"),g=Me(c,2.4),f=.18;for(let[y,v]of[[t,n],[e,n],[t,i],[e,i]])x.box(y-f,y+f,l,r+1,v-f,v+f,g);x.box(t,e,d,d+.3,n-.3,n,g),x.box(t,e,d,d+.3,i,i+.3,g),x.box(t-.3,t,d,d+.3,n,i,g),x.box(e,e+.3,d,d+.3,n,i,g)}this.solid(t,e,n,i,l,r)}fill(t){let{r:e}=this,n=this.cfg.kind,i=5,r=t.x0+i,o=t.x1-i,a=t.z0+i,l=t.z1-i,c=o-r,h=l-a,u=this.geo("plain");this.geo("pave").box(t.x0,t.x1,-.3,.15,t.z0,t.z1,Is,!0,8);let p=x=>this.geo("dirt").flat(r,o,a,l,.17,x,[0,0,c/12,h/12]),d=(x,g,f,y)=>{let v={x:x+f*2,z:g+y*2,nx:f,nz:y,y:.15};return this.fronts.push(v),v};if(t.type==="casino")return this.casino(t);if(t.type==="towers"){let x=c>65?3:2;for(let g=0;g<x;g++)for(let f=0;f<2;f++){let y=c/x,v=h/2,_=1+e()*1.5,S=r+g*y+_,E=S+y-_*2,A=a+f*v+(f?_:0),I=A+v-_,b=n==="downtown"?14+e()*e()*75:16+e()*e()*90,M=["glass","conc","brick","hotel"][Math.floor(e()*(n==="downtown"?4:3.4))],C=.7+e()*.4,F=[C,C*(.92+e()*.1),C*(.88+e()*.16)],B=e()<.22?tl[Math.floor(e()*6)]:"";if(b>42){this.tower(S,E,A,I,b*.4,M,F);let O=(S+E)/2,Z=(A+I)/2,st=(E-S)/2*.62,lt=(I-A)/2*.62;this.tower(O-st,O+st,Z-lt,Z+lt,b,M,F,b*.4,B),this.roofs.push({x:O,z:Z,nx:0,nz:1,y:b})}else this.tower(S,E,A,I,b,M,F,0,B);let L=f?1:-1;d((S+E)/2,f?I:A,0,L);let N=(S+E)/2,D=f?I:A;this.geo("neon").box(N-1.4,N+1.4,.15,3,D-.08,D+.08,Me("#ffcf8a",.9)),u.box(N-2.6,N+2.6,3.1,3.5,D-(f?0:1.8),D+(f?1.8:0),[.12,.12,.14])}return}if(t.type==="shops"){let x=Math.max(2,Math.round(c/24)),g=Math.min(20,h*.36),f=c/x;for(let y of[-1,1])for(let v=0;v<x;v++){let _=r+v*f+.4,S=_+f-.8,E=5.5+e()*3.5+(n==="downtown"&&e()<.4?9:0),A=y<0?a:l-g,I=A+g,b=.2+e()*.26,M=[b,b*(.68+e()*.3),b*(.6+e()*.35)];u.box(_,S,0,E,A,I,M),E>9&&this.geo("brick").box(_-.05,S+.05,5.5,E,A-.05,I+.05,[.9,.9,.9],!1),this.solid(_,S,A,I,0,E);let C=y<0?A:I,F=(_+S)/2,B=(S-_)*.42,L=this.geo("neon");{let D=Math.floor(e()*8)/8,G=Math.floor(e()*8)/8;this.geo("store").sign(F,1.75,C+y*.06,B*2,2.5,0,y,[D,G,D+B*2/20,G+.125],[1,1,1]),this.glows.push({x:F,z:C+y*2.6,c:"#ffce96",s:B*2.1})}u.box(F-.9,F+.9,.15,2.9,C-.1,C+.1,[.05,.05,.06]);for(let D=-2;D<=2;D++)D&&u.box(F+D*B/2-.05,F+D*B/2+.05,.5,3,C-.1,C+.1,[.04,.04,.05]);for(let D of[_-.05,S+.05])u.box(D-.03,D+.03,0,1.1,A,I,[M[0]*.45,M[1]*.45,M[2]*.45]);u.box(_-.15,S+.15,E-.5,E+.25,A-.15,I+.15,[M[0]*.55,M[1]*.55,M[2]*.55]),u.box(_,S,3.2,3.45,C-(y<0?1.7:0),C+(y<0?0:1.7),[.14,.1,.12]);let N=d(F,C,0,y);this.shopFronts.push({...N,x:F,z:C,w:S-_,h:E})}this.geo("road").flat(r,o,a+g+.5,l-g-.5,.18,[.8,.8,.8],[0,0,c/10,3]);return}if(t.type==="motel"){this.geo("road").flat(r,o,a,l,.18,[.9,.9,.9],[0,0,c/10,h/10]);let x=e()<.5?[.75,.4,.36]:[.35,.6,.6];this.tower(r+1,r+10,a+1,l-1,7.4,"motel",x),this.tower(r+10,o-6,a+1,a+10,7.4,"motel",x),u.box(r+10,r+11.6,3.6,3.8,a+10,l-1,[.5,.5,.5]),this.geo("neon").box(r+10,r+10.2,7.4,7.6,a+10,l-1,Me("#ff4a8d",2.2)),this.geo("neon").box(r+10,o-6,7.4,7.6,a+10,a+10.2,Me("#35dfff",2.2)),this.pool(r+c*.45,r+c*.7,a+h*.45,a+h*.7),d(r+3,l-1,0,1),d(o-14,a+1,0,-1);let g=this.atlas.neon("MOTEL 5\xBD","#ff5aa0","COLOR TV \xB7 SOME DOORS"),f=o-5,y=l-1;u.box(f-.2,f+.2,0,11,y-.2,y+.2,[.3,.3,.3]),this.hash.post({x:f,z:y,r:.35}),this.geo("sign").sign(f,9,y+.3,9,3,0,1,g,[1.9,1.9,1.9]),this.geo("sign").sign(f,9,y-.3,9,3,0,-1,g,[1.9,1.9,1.9]);return}if(t.type==="houses"){p([1,.93,.85]);let x=Math.max(3,Math.round(c/32)),g=c/x;for(let f of[-1,1])for(let y=0;y<x;y++){let v=r+(y+.5)*g,_=g*.33,S=13,E=f<0?a+6:l-6-S,A=E+S,I=.6+e()*.25,b=e()<.25?6.4:3.6;this.geo("motel").box(v-_,v+_,0,b,E,A,[I,I*.86,I*.7],!1,28,Math.floor(e()*8)/8,0),this.solid(v-_,v+_,E,A,0,b);let M=[.42,.2,.14],C=.8,F=v-_-C,B=v+_+C,L=E-C,N=A+C,D=b+2.6,G=(E+A)/2,O=v-_*.45,Z=v+_*.45,st=.8;u.quad([F,b,N],[B,b,N],[Z,D,G],[O,D,G],0,st,.6,[0,0,1,1],M),u.quad([B,b,L],[F,b,L],[O,D,G],[Z,D,G],0,st,-.6,[0,0,1,1],M),u.quad([B,b,N],[B,b,L],[Z,D,G],[Z,D,G],.6,st,0,[0,0,1,1],M),u.quad([F,b,L],[F,b,N],[O,D,G],[O,D,G],-.6,st,0,[0,0,1,1],M);let lt=f<0?E:A,wt=v+_*.55;u.box(wt-2.4,wt+2.4,.15,2.6,lt-.1,lt+.1,[.7,.66,.6]),this.geo("pave").flat(wt-2.6,wt+2.6,f<0?t.z0:lt,f<0?lt:t.z1,.19,Is,[0,0,1,1]),this.geo("neon").box(v-_*.4-.25,v-_*.4+.25,2.3,2.6,lt-.15,lt+.15,Me("#ffc98a",2)),u.box(v-_*.4-.55,v-_*.4+.55,.15,2.2,lt-.1,lt+.1,[.25,.1,.08]),d(v-_*.4,lt,0,f),e()<.5&&this.palms.push([v-_-1.6,f<0?a+2:l-2,.8+e()*.4,e()*6]),e()<.55&&h>70&&this.pool(v-4,v+4,f<0?A+5:E-11,f<0?A+11:E-5)}return}if(t.type==="pad"){this.geo("road").flat(r,o,a,l,.18,[1,1,1],[0,0,c/10,h/10]);let x=(r+o)/2,g=(a+l)/2;this.pads.push({x,z:g});let f=this.geo("mark"),y=.2,v=[.9,.9,.85];f.flat(x-3,x-2,g-3.5,g+3.5,y,v),f.flat(x+2,x+3,g-3.5,g+3.5,y,v),f.flat(x-2,x+2,g-.5,g+.5,y,v),f.add(new xr(7,7.6,40).rotateX(-Math.PI/2),ht(x,y,g),Me("#ffc42e"));for(let S=0;S<8;S++){let E=S*.785;this.geo("neon").box(x+Math.cos(E)*8.6-.2,x+Math.cos(E)*8.6+.2,.15,.45,g+Math.sin(E)*8.6-.2,g+Math.sin(E)*8.6+.2,Me("#3dff8d",2.5))}this.tower(r+1,r+11,a+1,a+9,4.5,"motel",[.7,.7,.72]);let _=this.atlas.neon("HELI-TOURS","#4dffa0","KEYS ARE IN IT. PLEASE DON'T.");this.geo("sign").sign(r+6,6.6,a+9.2,12,3,0,1,_,[1.9,1.9,1.9]),this.geo("sign").sign(r+6,6.6,a+.8,12,3,0,-1,_,[1.9,1.9,1.9]),d(r+6,a+1,0,-1);return}if(t.type==="park"){p(n==="desert"?[1,.93,.85]:[.45,.62,.35]);for(let x=0;x<16;x++)this.palms.push([r+e()*c,a+e()*h,.7+e()*.6,e()*6]);e()<.7&&this.pool(r+c*.35,r+c*.65,a+h*.35,a+h*.65),d((r+o)/2,a,0,-1);return}this.geo("road").flat(r,o,a,l,.18,[.9,.9,.9],[0,0,c/10,h/10]);let m=this.geo("mark");for(let x=r+4;x<o-3;x+=3.2)for(let g of[a+4,l-9.5])m.flat(x,x+.12,g,g+5.5,.2,[.7,.7,.7]);this.board((r+o)/2,(a+l)/2)}pool(t,e,n,i){this.geo("pave").box(t-.8,e+.8,0,.4,n-.8,i+.8,Is,!0,6),this.geo("water").flat(t,e,n,i,.43,[1,1,1],[0,0,(e-t)/8,(i-n)/8])}board(t,e){let n=Vr[this.ads.i%Vr.length],i=this.ads.i<8?this.ads.ad(...n):this.ads.slot().uv,r=this.geo("plain");for(let o of[-4,4])r.box(t-.25,t+.25,0,9,e+o-.25,e+o+.25,[.2,.2,.2]),this.hash.post({x:t,z:e+o,r:.4});r.box(t-.3,t+.3,8.6,16.4,e-7.4,e+7.4,[.1,.1,.1]),this.geo("ads").sign(t+.35,12.5,e,14,7,1,0,i,[1.15,1.15,1.15]),this.geo("ads").sign(t-.35,12.5,e,14,7,-1,0,i,[1.15,1.15,1.15])}casino(t){let{r:e}=this,n=t.i<this.cfg.mainI?1:-1,i=6,r=t.x1-t.x0-i*2,o=(t.z1-t.z0)/2-i,a=(t.z0+t.z1)/2,l=n>0?t.x1-i:t.x0+i,c=this.casinoN++%xl.length,h=xl[c],u=tl[c%6],p=L=>l-n*L,d=(L,N,D,G,O,Z,st,lt,wt="")=>this.tower(Math.min(p(N),p(D)),Math.max(p(N),p(D)),a+G,a+O,st,L,lt,Z,wt),m=this.geo("plain"),x=this.geo("neon"),g=this.geo("chase"),f=Math.min(26,r*.32),y=a+(e()<.5?-1:1)*(o-7);this.geo("road").flat(Math.min(p(0),p(f)),Math.max(p(0),p(f)),a-o,a+o,.18,[1,.95,.95],[0,0,2,5]);let v=[.62,.5,.42];d("hotel",f,r,-o,o,0,11,v);let _=p(f)+n*.12;for(let L of[3.7,10.4]){let N=L===3.7?6:.5,D=p(f),G=D+n*N;m.box(Math.min(D,G),Math.max(D,G),L,L+.5,a-o,a+o,[.25,.18,.12]),g.sign(G+n*.06,L+.25,a,o*2,.6,n,0,[0,0,o,1],[2,1.7,1.2])}this.geo("store").sign(_,1.9,a,o*1.5,3.3,n,0,[0,.625,o*1.5/24,.75],[1.25,1.1,.9]);for(let L of[-o*.6,0,o*.6])this.glows.push({x:p(f)+n*5,z:a+L,c:"#ffb868",s:19});this.glows.push({x:p(2),z:y,c:u,s:30});for(let L=-o+3;L<o;L+=6){let N=p(f)+n*5;m.add(new me(.35,.4,3.6,10),ht(N,1.9,a+L),[.8,.65,.4]),this.hash.post({x:N,z:a+L,r:.4})}this.fronts.push({x:p(f)+n*2.5,z:a,nx:n,nz:0,y:.17}),this.valet.push({x:p(f*.42),z:a-o*.45,h:0},{x:p(f*.42),z:a+o*.4,h:Math.PI});let S=this.atlas.neon(h,u,["CASINO \xB7 BUFFET \xB7 REGRET","WHERE THE CARPET WINS","9,000 ROOMS \xB7 2 EXITS","NOW 40% LESS HAUNTED"][c%4]),E=y,A=p(2);m.box(A-1,A+1,0,26,E-6.5,E+6.5,[.08,.06,.1]),this.solid(A-1,A+1,E-6.5,E+6.5,0,26);for(let L of[1,-1])this.geo("sign").sign(A,21,E+L*6.55,1.8,7,0,L,S,[.5,.5,.5]),this.geo("sign").sign(A+L*1.05,21.5,E,12.6,5,L,0,S,[2,2,2]),this.geo("ads").sign(A+L*1.05,14,E,11,6,L,0,this.ads.i<8?this.ads.ad(...Vr[this.ads.i]):this.ads.slot().uv,[1.2,1.2,1.2]);for(let L of[18.3,25])for(let N of[1,-1])g.sign(A+N*1.07,L,E,13,.7,N,0,[0,0,4,1],[2.2,1.8,1.3]);this.geo("sign").sign(_,7.2,a,24,5.6,n,0,S,[1.8,1.8,1.8]);let I=f+(r-f)/2,b=11,M=p(I),C=(L,N=I,D=0)=>this.roofs.push({x:p(N),z:a+D,nx:n,nz:0,y:L}),F=(L,N,D,G=M,O=a,Z=b,st=28)=>this.geo(N).add(new Ai(L.map(lt=>new nt(lt[0],lt[1])),st),ht(G,Z,O),D),B=55+e()*45;switch(h){case"MOONSHOT":{F([[7,0],[4,40],[3.4,120],[6,128],[13,134],[14,139],[12,143],[5,146],[3,150],[.6,158],[.3,185]],"plain",[.75,.73,.7]),F([[14.2,135.5],[14.6,138.5]],"neon",Me("#7ae4ff",2.2)),F([[12.6,142.6],[12.3,143.2]],"neon",Me(u,3));for(let L=1;L<6;L++)F([[7-L*.5,L*20],[6.9-L*.5,L*20+.7]],"neon",Me("#ff5a9d",2.4));this.solid(M-4,M+4,a-4,a+4,11,145),this.solid(M-10,M+10,a-10,a+10,145,154,!1),C(154),m.flat(M-10,M+10,a-10,a+10,154,[.2,.2,.22]),this.beacon(M,197,a);break}case"ZIGGURAT":{let L=Math.min(o-2,(r-f)/2-1);for(let N=0;N<6;N++){let D=L*(1-N*.15),G=11+N*8;this.tower(M-D,M+D,a-D,a+D,G+8,"hotel",[1,.78,.35],G);let O=Me("#ffb02e",2.2);x.box(M-D-.1,M+D+.1,G+7.7,G+8,a+D,a+D+.2,O),x.box(M-D-.1,M+D+.1,G+7.7,G+8,a-D-.2,a-D,O),x.box(M+D,M+D+.2,G+7.7,G+8,a-D,a+D,O),x.box(M-D-.2,M-D,G+7.7,G+8,a-D,a+D,O)}C(59);break}case"BIG TOP":{for(let[L,N,D]of[[I,0,1],[I+4,o*.62,.55],[I+4,-o*.62,.55]])for(let G=0;G<16;G++){let O=new Pn(18*D,20*D,2,1,!0,G*Math.PI/8,Math.PI/8);m.add(O,ht(p(L),b+16*D,a+N),G%2?[.95,.92,.85]:[.8,.07,.1])}for(let[L,N]of[[0,1],[o*.62,.55],[-o*.62,.55]])F([[18*N,0],[18*N,6*N]],"plain",[.85,.75,.5],p(L?I+4:I),a+L),F([[18.3*N,6*N],[18.3*N,6*N+.5]],"neon",Me("#ffd24a",2.4),p(L?I+4:I),a+L);this.solid(M-13,M+13,a-13,a+13,11,27),d("hotel",r-12,r,-o,o,11,46,[.9,.5,.6],"#ff4a5e"),C(46,r-6);break}case"LAVA ROYALE":{F([[24,0],[18,9],[12,20],[7,30],[5.5,34],[4,31]],"dirt",[.36,.25,.24],M,a,b,14),F([[4.6,31.5],[0,32]],"neon",Me("#ff5a14",4));for(let L=0;L<6;L++){let N=L*1.05+e();for(let D=0;D<9;D++){let G=5.8+D*2,O=b+32.5-D*3.5,Z=N+Math.sin(D)*.13;x.box(M+Math.cos(Z)*G-.7,M+Math.cos(Z)*G+.7,O-2.2,O+1.4,a+Math.sin(Z)*G-.7,a+Math.sin(Z)*G+.7,Me(D%2?"#ff4a10":"#ff8a1f",2.6))}}this.solid(M-11,M+11,a-11,a+11,11,40),this.fire(M,b+32,a),d("hotel",r-11,r,-o,o,11,62,[.8,.5,.4],"#ff5a2d"),C(62,r-5.5);break}case"LAGO GRANDE":{d("hotel",r-15,r,-o,o,11,B+15,[1,.85,.62],"#ffcf7a"),d("hotel",r-28,r-15,-9,9,11,B+15,[1,.85,.62]),C(B+15,r-7);let L=6,N=f-1,D=Math.min(p(L),p(N)),G=Math.max(p(L),p(N)),O=E>a?a-o+1:a-4,Z=E>a?a+4:a+o-1;m.box(D,G,0,.75,O,Z,[.6,.55,.5]),this.geo("water").flat(D+.6,G-.6,O+.6,Z-.6,.78,Is,[0,0,3,4]),this.solid(D,G,O,Z,0,.76,!1),this.fountain((D+G)/2,O+3,Z-3),this.valet.splice(-2,2);break}case"THE HIGH DICE":{d("glass",f+6,f+22,-o+2,-o+20,11,B,[.9,.8,1],u),d("glass",f+6,f+22,o-20,o-2,11,B,[.9,.8,1],u);for(let L of[-1,1]){let N=B+8,D=a+L*(o-11),G=p(f+14),O=ht(G,N,D,L*.6,1);m.add(new Vt(12,12,12),O,[.85,.06,.12]);for(let[Z,st,lt,wt]of[[0,0,6.05,0],[3,3,6.05,0],[-3,-3,6.05,0],[3,3,6.05,1.57],[-3,-3,6.05,1.57],[0,0,6.05,-1.57],[3,-3,6.05,3.14],[-3,3,6.05,3.14]])x.add(new Si(1.3,18),O.clone().multiply(ht(0,0,0,wt).multiply(ht(Z,st,lt))),[1.3,1.3,1.3])}d("glass",f+9,f+19,-o+20,o-20,B-12,B-5,[.9,.8,1]),C(B-5,f+14);break}case"BOOT HILL":{d("conc",r-14,r,-o,o,11,B*.8,[.9,.62,.45],"#ffb52d"),C(B*.8,r-7);let L=[[-5,30],[5,30],[4.6,12],[7,8],[16,5.5],[18,2],[17,0],[3,0],[2,2.5],[-2,2.5],[-2.4,0],[-6,0],[-6,8],[-5,30]].map(G=>new P(0,G[1],G[0])),N=new Ei(L,!1,"catmullrom",.12),D=p(f+6);x.add(new Ri(N,120,.35,6),ht(D,12,a-5),Me("#ff9a2d",3)),x.add(new Ri(N,120,.22,6),ht(D,14,a-3.6,0,1,.8,.8),Me("#ff2d7a",3)),m.box(D-.3,D+.3,11,34,a-6,a-5.4,[.2,.2,.2]),m.box(D-.3,D+.3,11,34,a-1,a-.4,[.2,.2,.2]);break}case"THE BIG SPIN":{d("glass",r-13,r,-o,o,11,B,[.8,.85,1],"#29d3ff"),C(B,r-6),this.wheel(p(f+9),38,a);break}case"GILDED CACTUS":{d("glass",r-16,r,-o,o,11,B+10,[1.25,.95,.4],"#ffcf3d"),C(B+10,r-8);let L=Me("#3dff7a",2.2),N=p(f+6);for(let D of[[[0,0],[0,32]],[[0,10],[9,10.5],[10,13],[10,22]],[[0,15],[-8,15.5],[-9,18],[-9,25]]])for(let G of[-1.1,1.1])x.add(new Ri(new Ei(D.map(O=>new P(G,O[1]+.5,O[0]))),24,.32,6),ht(N,11,a),L);break}default:{for(let L=0;L<3;L++)d(L%2?"glass":"hotel",f+3+L*4,r-2-(2-L)*3,-o+3+L*(o*.62),-o+3+L*(o*.62)+o*.56,11,B*(.6+L*.25),[.9,.9,.85],u);C(B*1.1,(f+11+r-2)/2,-o+3+1.24*o+o*.28)}}for(let L of[-o+1,o-1])for(let N=3;N<f;N+=9)(Math.abs(a+L-E)>8||N>5)&&this.palms.push([p(N),a+L,1+e()*.3,e()*6])}beacon(t,e,n){let i=new Kt(new Te(.9),new se({color:new gt(5,.3,.2)}));i.position.set(t,e,n),this.group.add(i),this.anim.push(r=>i.visible=r%1.4<.7)}pts(t,e,n,i){let r=new ae,o=new Float32Array(t*3);r.setAttribute("position",new ye(o,3));let a=Cs(),l=new gs({size:e,map:a,color:n,transparent:!0,opacity:i,blending:bn,depthWrite:!1}),c=new Mi(r,l);return c.frustumCulled=!1,this.group.add(c),this.disposables.push(a),{a:o,g:r,m:l,p:c}}fire(t,e,n){let{a:r,g:o}=this.pts(120,5,new gt(1.8,.55,.12),.6),a=[...Array(120)].map(()=>[Math.random(),Math.random()*6.28,Math.random()]);this.anim.push(l=>{let c=.6+Math.max(0,Math.sin(l*.35))*1.7;for(let h=0;h<120;h++){let u=(l*.45+a[h][0])%1;r[h*3]=t+Math.cos(a[h][1])*(1+u*6*a[h][2])*c,r[h*3+1]=e+u*16*c-u*u*9,r[h*3+2]=n+Math.sin(a[h][1])*(1+u*6*a[h][2])*c}o.attributes.position.needsUpdate=!0})}fountain(t,e,n){let{a:o,g:a}=this.pts(286,1.5,new gt(.75,.9,1.1),.42);this.anim.push(l=>{for(let c=0;c<11;c++){let h=3+11*Math.pow(Math.abs(Math.sin(l*.55+c*.42)),2),u=e+(n-e)*c/10,p=Math.sin(l*.8+c*.3)*.25;for(let d=0;d<26;d++){let m=(d/26+l*.6)%1,x=(c*26+d)*3;o[x]=t+p*m*h*.7,o[x+1]=.8+4*h*m*(1-m),o[x+2]=u+(d*7%5-2)*m*.25}}a.attributes.position.needsUpdate=!0})}wheel(t,e,n){let i=new he,r=25,o=[.5,.5,.55],a=new he;for(let c of[-1.2,1.2])a.add(new vn(r,.35,6,64).rotateY(Math.PI/2),ht(c,0,0),o);i.add(new vn(r-1,.25,6,72).rotateY(Math.PI/2),null,Me("#ff2d7a",2.6)),i.add(new vn(r*.45,.2,6,48).rotateY(Math.PI/2),null,Me("#29d3ff",2.4));for(let c=0;c<20;c++){let h=c*Math.PI/10;a.add(new Vt(.12,r,.12),new $t().makeRotationX(h).multiply(ht(0,r/2,0)),o),i.add(new Te(1.5,10,8),ht(0,Math.cos(h)*r,Math.sin(h)*r),Me(c%2?"#ff4a3d":"#dfe8ff",1.1))}let l=new We;l.add(new Kt(i.geometry(),new se({vertexColors:!0})),new Kt(a.geometry(),new Ce({vertexColors:!0,metalness:.6,roughness:.4}))),l.position.set(t,e,n),this.group.add(l),this.anim.push(c=>l.rotation.x=c*.06);for(let c of[-1,1])this.geo("plain").add(new Vt(1,30,1),ht(t+c*2.4,e-13.5,n,0,1,1,1,c*.2),[.6,.6,.65])}signs(){let t=this.r,e=Rs(this.shopFronts,t),n=Rs([...jc],t),i=130;for(;this.shops.length<n.length&&i>20;){for(let l of e){if(this.shops.length>=n.length)break;this.shops.every(c=>Math.hypot(c.x-l.x,c.z-l.z)>i)&&this.shops.push({...l,r:n[this.shops.length]})}i*=.75}for(let l of e){if(this.pawns.length>1)break;this.shops.some(c=>c.x===l.x&&c.z===l.z)||this.pawns.some(c=>Math.hypot(c.x-l.x,c.z-l.z)<330)||this.pawns.push({...l})}let r=this.atlas.neon("PAWN & ORDER","#c77dff","WE BUY GOLD \xB7 WE ASK LATER"),o=this.geo("sign"),a=ih.slice(1).map((l,c)=>this.atlas.neon(l,tl[c%6],c%3?"":"OPEN LATE"));for(let l of e){let c=this.shops.find(p=>p.x===l.x&&p.z===l.z)||(this.pawns.some(p=>p.x===l.x&&p.z===l.z)?rf:void 0),h=Math.min((l.w||10)*(c?.94:.62),c?18:12),u=c===rf?r:c?this.atlas.neon(c.r.name,c.r.color,"OPEN 25 HOURS"):a[Math.floor(t()*a.length)];o.sign(l.x+l.nx*.2,c?6.2:4.6,l.z+l.nz*.2,h,h/4,l.nx,l.nz,u,c?[2,2,2]:[1.35,1.35,1.35]),this.glows.push({x:l.x+l.nx*4,z:l.z+l.nz*4,c:c?c.r.color:"#a050c0",s:c?19:12}),c&&this.geo("chase").sign(l.x+l.nx*1.75,3.35,l.z+l.nz*1.75,l.w||10,.4,l.nx,l.nz,[0,0,(l.w||10)/3,1],[2,1.8,1.4])}for(let l of[...this.shops,...this.pawns])l.x+=l.nx*2.6,l.z+=l.nz*2.6}roads(){let{rx:t,rz:e}=this,n=this.geo("mark"),i=.02,r=[.72,.72,.7],o=[.85,.6,.12],a=this.geo("pave");this.geo("road").flat(this.X0,this.X1,this.Z0,this.Z1,0,Is,[0,0,(this.X1-this.X0)/10,(this.Z1-this.Z0)/10]);let l=(c,h,u,p)=>{let d=(f,y,v,_,S)=>c?n.flat(h.c+f,h.c+y,v,_,i,S):n.flat(v,_,h.c+f,h.c+y,i,S),m=h.w/2,x=u+5.5,g=p-5.5;if(h.main&&c){a.box(h.c-1.8,h.c+1.8,0,.2,u+7,p-7,Is,!0,8);for(let y=u+12;y<p-10;y+=13)this.palms.push([h.c,y,1.1,y])}else d(-.22,-.08,x,g,o),d(.08,.22,x,g,o);if(h.main)for(let f of c?[-7,7]:[-5.6,5.6])for(let y=x+1;y<g-3;y+=7)d(f-.07,f+.07,y,y+3,r);for(let f of[-1,1]){let y=h.main?1.9:.3;d(Math.min(f*y,f*m),Math.max(f*y,f*m),f>0!==c?x-.4:g,f>0!==c?x:g+.4,r),d(f*(m-.35)-.06,f*(m-.35)+.06,x,g,[.4,.4,.4])}for(let f of[u+1,p-4])for(let y=-m+.7;y<m-.6;y+=1.25)d(y,y+.6,f,f+3,r)};if(t.forEach(c=>{for(let h=0;h<e.length-1;h++)l(!0,c,e[h].c+e[h].w/2,e[h+1].c-e[h+1].w/2)}),e.forEach(c=>{for(let h=0;h<t.length-1;h++)l(!1,c,t[h].c+t[h].w/2,t[h+1].c-t[h+1].w/2)}),this.cfg.kind==="downtown"){let c=e[Math.floor(e.length/2)],h=t[2].c+14,u=t[t.length-3].c-14,p=sf(),d=new me(17,17,u-h,28,1,!0,-Math.PI/2*.86,Math.PI*.86),m=new Kt(d.rotateZ(Math.PI/2),new se({map:p,side:Oe,color:new gt(1.15,1.15,1.15)}));m.rotation.x=-Math.PI/2,m.position.set((h+u)/2,5,c.c),p.repeat.set(2,5),this.group.add(m),this.disposables.push(p),this.anim.push(x=>{p.offset.y=x*.05,p.offset.x=Math.sin(x*.2)*.3});for(let x=h;x<u;x+=24)for(let g of[-1,1])t.some(f=>Math.abs(f.c-x)<f.w/2+2)||(this.geo("plain").box(x-.4,x+.4,0,9,c.c+g*15.6-.4,c.c+g*15.6+.4,[.7,.7,.75]),this.hash.post({x,z:c.c+g*15.6,r:.6}))}}street(){let{rx:t,rz:e,r:n}=this,i=[],r=(b,M,C,F)=>{let B=M.main?26:34,L=1;for(let N=C+10;N<F-8;N+=B)for(let D of M.main?[1,-1]:[L=-L]){let G=D*(M.w/2+1),O=b?M.c+G:N,Z=b?N:M.c+G,st=b?D>0?-Math.PI/2:Math.PI/2:D>0?Math.PI:0;i.push(ht(O,0,Z,st)),this.hash.post({x:O,z:Z,r:.16}),this.lamps.push(new P(O+Math.sin(st)*2.6,7,Z+Math.cos(st)*2.6))}};t.forEach(b=>{for(let M=0;M<e.length-1;M++)r(!0,b,e[M].c+e[M].w/2,e[M+1].c-e[M+1].w/2)}),e.forEach(b=>{for(let M=0;M<t.length-1;M++)r(!1,b,t[M].c+t[M].w/2,t[M+1].c-t[M+1].w/2)});let o=(b,M,C,F=!1)=>{let B=new sn(b,M,C.length);return C.forEach((L,N)=>B.setMatrixAt(N,L)),B.castShadow=F,B.frustumCulled=!1,this.group.add(B),B},a=new Ce({vertexColors:!0,roughness:.6,metalness:.4}),l=new se({vertexColors:!0}),c=new he,h=new he,u=[.1,.1,.11];c.add(new me(.07,.12,7.2,7),ht(0,3.6,0),u),c.add(new Vt(.1,.1,2.8),ht(0,7.15,1.35),u),c.add(new Vt(.4,.14,.9),ht(0,7.15,2.6),u),h.add(new Vt(.32,.05,.75),ht(0,7.05,2.6),Me("#ffc27a",5)),o(c.geometry(),a,i,!0),o(h.geometry(),l,i);let p=Cs("rgba(255,255,255,.75)","rgba(255,255,255,.22)");this.disposables.push(p);let d=new se({map:p,transparent:!0,blending:bn,depthWrite:!1,color:this.dusk?3481871:9067050,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8}),m=o(new yn(19,19).rotateX(-Math.PI/2),d,this.lamps.map(b=>ht(b.x,.17,b.z)));m.renderOrder=2;let x=[],g=[];t.forEach((b,M)=>e.forEach((C,F)=>{let B=(M+F)%2;for(let[L,N,D,G]of[[1,1,Math.PI,1],[-1,-1,0,1],[1,-1,-Math.PI/2,0],[-1,1,Math.PI/2,0]]){let O=b.c+L*(b.w/2+.9),Z=C.c+N*(C.w/2+.9);x.push(ht(O,0,Z,D)),this.hash.post({x:O,z:Z,r:.16});let st=G?-L*3.4:0,lt=G?0:-N*3.4;for(let wt=0;wt<3;wt++)g.push(ht(O+st,6.05-wt*.38,Z+lt,G?0:Math.PI/2)),this.signalInfo.push({ns:!!G,off:B,k:wt})}}));let f=new he;f.add(new me(.08,.11,6.4,7),ht(0,3.2,0),u);let y=[],v=[];for(let b=0;b<g.length;b+=3){let M=new P().setFromMatrixPosition(g[b+1]),C=new P().setFromMatrixPosition(x[b/3]);y.push(ht((M.x+C.x)/2,6.35,(M.z+C.z)/2,0,Math.abs(M.x-C.x)+.1,.09,Math.abs(M.z-C.z)+.1)),v.push(ht(M.x,5.67,M.z,0,.42,1.25,.42))}let _=new he;_.add(new Vt(1,1,1),null,[.05,.05,.05]),o(f.geometry(),a,x);let S=_.geometry();o(S,a,y),o(S,a,v),this.signalHeads=o(new Vt(.24,.24,.5),new se,g),this.setSignals(0);let E=new he;for(let b=0;b<5;b++)E.add(new me(.17-b*.012,.2-b*.012,1.85,7),ht(Math.sin(b*.5)*.12,.9+b*1.8,0),b%2?[.3,.22,.15]:[.25,.18,.12]);let A=new he;for(let b=0;b<13;b++){let M=b*2.4,C=.5+b%4*.28,F=2.7+b%3*.4,B=0,L=0;for(let N=0;N<5;N++){let D=(N+1)/5,G=D*F,O=C*D*1.6-D*D*2.3,Z=.42*Math.sin(N/5*2.6+.35),st=.42*Math.sin(D*2.6+.35)*(D===1?.2:1),lt=(qt,re,Qt)=>[Math.cos(M)*qt-Math.sin(M)*Qt,9.1+re,Math.sin(M)*qt+Math.cos(M)*Qt],wt=.75+n()*.4;for(let qt of[-1,1])A.quad(lt(B,L,0),lt(G,O,0),lt(G,O-st*.6,qt*st),lt(B,L-Z*.6,qt*Z),0,1,0,[0,0,1,1],[.13*wt,.27*wt,.09*wt]);B=G,L=O}}let I=this.palms.map(([b,M,C,F])=>(this.hash.post({x:b,z:M,r:.22*C}),ht(b,0,M,F,C,C*(.85+Math.abs(b*7+M)%1*.3))));o(E.geometry(),new Ce({vertexColors:!0,roughness:1}),I,!0),o(A.geometry(),new Ce({vertexColors:!0,roughness:.8,side:Oe}),I,!0)}glows=[];props=[];propM=[];pH=new Map;live=[];clutter(){let t=this.r,e=[0,1,2,3].map(()=>new he),n=(c,h,u,p=12)=>new me(c,h,u,p);e[0].add(n(.28,.24,.85),ht(0,.43,0),[.12,.2,.17]),e[0].add(n(.31,.31,.08),ht(0,.88,0),[.05,.08,.07]),e[0].add(n(.17,.17,.02),ht(0,.925,0),[.01,.01,.01]),e[1].add(n(.13,.16,.6),ht(0,.3,0),[.75,.1,.06]),e[1].add(new Te(.15,10,6),ht(0,.62,0),[.75,.1,.06]),e[1].add(n(.06,.06,.44,8),ht(0,.44,0,0,1,1,1,0,1.57),[.8,.75,.6]),e[2].add(new Vt(.48,.95,.44),ht(0,.6,0),[1,1,1]),e[2].add(new Vt(.4,.4,.02),ht(0,.78,.225),[.04,.05,.06]),e[2].add(new Vt(.36,.12,.36),ht(0,.06,0),[.1,.1,.1]),e[3].add(new Pn(.2,.72,12),ht(0,.38,0),[.95,.25,.04]),e[3].add(n(.125,.15,.12),ht(0,.38,0),[1,1,.95]),e[3].add(new Vt(.46,.05,.46),ht(0,.03,0),[.1,.1,.1]);let i=[0,0,0,0],r=(c,h,u,p)=>{let d={k:c,i:i[c]++,x:h,y:.15,z:u,a:p,vx:0,vy:0,vz:0,rx:0,w:0,hit:0};this.props.push(d);let m=this.pk(h,u),x=this.pH.get(m);x?x.push(d):this.pH.set(m,[d])};for(let c of this.blocks)for(let h=0;h<(this.cfg.kind==="desert"?4:9);h++){let u=Math.floor(t()*4),p=.12+t()*.76,d=1.3,m=u<2?c.x0+p*(c.x1-c.x0):u===2?c.x0+d:c.x1-d,x=u<2?u?c.z1-d:c.z0+d:c.z0+p*(c.z1-c.z0),g=t();[...this.shops,...this.pawns].some(f=>Math.hypot(f.x-m,f.z-x)<7)||r(g<.4?0:g<.55?1:g<.85?2:3,m,(u<2,x),[Math.PI,0,-Math.PI/2,Math.PI/2][u])}let o=new Ce({vertexColors:!0,roughness:.6});e.forEach((c,h)=>{let u=new sn(c.geometry(),o,Math.max(1,i[h]));if(u.count=i[h],u.castShadow=!0,u.frustumCulled=!1,h===2)for(let p=0;p<i[h];p++)u.setColorAt(p,new gt(tl[p%6]).multiplyScalar(.7));this.propM.push(u),this.group.add(u)}),this.props.forEach(c=>this.setProp(c));let a=Cs("rgba(255,255,255,.8)","rgba(255,255,255,.25)");this.disposables.push(a);let l=new sn(new yn(1,1).rotateX(-Math.PI/2),new se({map:a,transparent:!0,blending:bn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-9,polygonOffsetUnits:-9}),Math.max(1,this.glows.length));this.glows.forEach((c,h)=>{l.setMatrixAt(h,ht(c.x,.2,c.z,0,c.s)),l.setColorAt(h,new gt(c.c).multiplyScalar(this.dusk?.12:.27))}),l.frustumCulled=!1,l.renderOrder=3,this.group.add(l)}pk(t,e){return Math.floor(t/16)*4001+Math.floor(e/16)}setProp(t){this.propM[t.k].setMatrixAt(t.i,ht(t.x,t.y,t.z,t.a,1,1,1,t.rx))}smash(t,e,n,i,r,o){let a=Math.hypot(i,r);if(!(a<2))for(let l=-1;l<2;l++)for(let c=-1;c<2;c++){let h=this.pH.get(this.pk(t+l*16,e+c*16));if(h)for(let u of h)!u.hit&&Math.hypot(u.x-t,u.z-e)<n+.3&&(u.hit=1,u.vx=i*(.9+Math.random()*.4)+(Math.random()-.5)*3,u.vz=r*(.9+Math.random()*.4)+(Math.random()-.5)*3,u.vy=2+a*.18*Math.random(),u.w=3+a*.5,this.live.push(u),o.push(u))}}stepProps(t){if(!this.live.length)return;let e=new Set;this.live=this.live.filter(n=>{if(n.vy-=14*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.rx+=n.w*t,n.y<.25){n.y=.25,n.vy=Math.abs(n.vy)*.35;let i=Math.exp(-3.5*t);n.vx*=i,n.vz*=i,n.w*=i}return this.setProp(n),e.add(n.k),Math.hypot(n.vx,n.vz)<.3&&n.vy<.4?(n.rx=Math.PI/2,this.setProp(n),!1):!0}),e.forEach(n=>this.propM[n].instanceMatrix.needsUpdate=!0)}phase=-1;static CYCLE=22;light(t,e,n,i){let r=(i+(t+e)%2*s.CYCLE/2)%s.CYCLE,o=n?r:(r+s.CYCLE/2)%s.CYCLE;return o<8?0:o<10?1:2}setSignals(t){let e=s.CYCLE,n=(a,l)=>this.light(l,0,a,t),i=n(!0,0)*27+n(!0,1)*9+n(!1,0)*3+n(!1,1);if(i===this.phase||!e)return;this.phase=i;let r=new gt(.02,.02,.02),o=[new gt(.1,3,.9),new gt(3,1.6,.1),new gt(3.4,.15,.1)];this.signalInfo.forEach((a,l)=>{let c=n(a.ns,a.off);this.signalHeads.setColorAt(l,c===2-a.k?o[c]:r)}),this.signalHeads.instanceColor.needsUpdate=!0}finish(){let t={glass:{wall:"#1d2530",glass:"#27405c",ww:.9,wh:.8,lit:.34,hues:["#bfe0ff","#ffe2b0","#8fc4ff","#fff"]},hotel:{wall:"#a98a68",glass:"#5a4128",ww:.62,wh:.66,lit:.5,hues:["#ffc070","#ffd9a0","#ffa850","#ffe9c8"],bands:!0},conc:{wall:"#8a8480",glass:"#26303a",ww:.55,wh:.55,lit:.36,hues:["#ffd9a0","#cfe4ff","#ffb870"],bands:!0},brick:{wall:"#6b4034",glass:"#1b232b",ww:.42,wh:.56,lit:.34,hues:["#ffc98a","#ffe0b0","#ff9a6a"]},motel:{wall:"#c8b8a4",glass:"#2a3138",ww:.5,wh:.5,lit:.45,hues:["#ffd29a","#ffb878","#bcd9ff"]}},e=y=>new Ce({vertexColors:!0,...y}),n=this.dusk?.75:1.25,i={},r=1;for(let y in t)if(this.g[y]){let v=ju(r++*31,t[y]);this.disposables.push(v.map,v.emissiveMap,v.orm),i[y]=e({map:v.map,emissiveMap:v.emissiveMap,emissive:16777215,emissiveIntensity:n,roughnessMap:v.orm,metalnessMap:v.orm,roughness:1,metalness:1})}let o=Ur([64,64,68],26,3,7),a=tf(8),l=Ur([176,142,104],30,5),c=Ur([60,170,190],40,6),h=nf();c.repeat.set(1,1),this.disposables.push(o,a,l,c,h,this.atlas.t,this.ads.t);let u=ef();this.disposables.push(u),i.store=new se({vertexColors:!0,map:u});let p={polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4};i.road=e({map:o,roughness:.82,metalness:0}),i.pave=e({map:a,roughness:.88}),i.dirt=e({map:l,roughness:1}),i.plain=e({roughness:.78}),i.mark=e({roughness:.75,...p}),i.water=e({color:1413288,emissive:683910,emissiveMap:c,emissiveIntensity:this.dusk?.5:1.1,roughness:.06,metalness:.2}),this.anim.push(y=>{c.offset.set(Math.sin(y*.2)*.1,y*.02)}),i.neon=new se({vertexColors:!0}),i.sign=new se({vertexColors:!0,map:this.atlas.t}),i.ads=new se({vertexColors:!0,map:this.ads.t}),i.chase=new se({vertexColors:!0,map:h}),this.anim.push(y=>{h.offset.x=Math.floor(y*5)*.25}),this.groundMats=[i.road,i.pave,i.mark];for(let y in this.g){let v=new Kt(this.g[y].geometry(),i[y]);v.receiveShadow=!["store","neon","sign","ads","chase"].includes(y),v.castShadow=["glass","hotel","conc","brick","motel","plain"].includes(y),this.group.add(v)}this.g={};let d=l.clone();d.repeat.set(170,170),d.needsUpdate=!0,this.disposables.push(d);let m=new Kt(new yn(4200,4200).rotateX(-Math.PI/2),new Ce({map:d,roughness:1,color:this.dusk?14197884:10126712}));m.position.y=-.35,m.receiveShadow=!0,this.group.add(m);let x=new he,g=ai(12),f=[...Array(97)].map((y,v)=>60+90*Math.abs(Math.sin(v*.31)*Math.sin(v*.13+1))+g()*45);f[96]=f[0];for(let y=0;y<96;y++){let v=y/96*Math.PI*2,_=(y+1)/96*Math.PI*2,S=(I,b,M)=>[Math.cos(I)*b,M,Math.sin(I)*b],E=this.dusk?[.36,.17,.2]:[.055,.045,.09],A=.85+g()*.3;x.quad(S(v,1450,-5),S(_,1450,-5),S(_,1650,f[y+1]),S(v,1650,f[y]),0,1,0,[0,0,1,1],[E[0]*A,E[1]*A,E[2]*A])}this.group.add(new Kt(x.geometry(),new se({vertexColors:!0,side:Oe,fog:!1})))}drawMini(){let t=this.miniS,e=80,n=document.createElement("canvas");n.width=(this.X1-this.X0+e*2)*t,n.height=(this.Z1-this.Z0+e*2)*t;let i=n.getContext("2d"),r=a=>(a-this.X0+e)*t,o=a=>(a-this.Z0+e)*t;i.fillStyle="#241c22",i.fillRect(0,0,n.width,n.height),i.fillStyle="#5d5a6b",i.fillRect(r(this.X0),o(this.Z0),(this.X1-this.X0)*t,(this.Z1-this.Z0)*t);for(let a of this.blocks)i.fillStyle=a.type==="park"?"#1d3a2b":a.type==="pad"?"#184040":"#1c1826",i.fillRect(r(a.x0),o(a.z0),(a.x1-a.x0)*t,(a.z1-a.z0)*t);i.fillStyle="#383048";for(let a of this.bld)i.fillRect(r(a.x0),o(a.z0),(a.x1-a.x0)*t,(a.z1-a.z0)*t);i.textAlign="center",i.textBaseline="middle";for(let a of this.pads)i.fillStyle="#4dffa0",i.font="bold 15px sans-serif",i.fillText("H",r(a.x),o(a.z));this.mini=n}mx(t){return(t-this.X0+80)*this.miniS}mz(t){return(t-this.Z0+80)*this.miniS}ground(t,e){if(t<this.X0||t>this.X1||e<this.Z0||e>this.Z1)return-.35;for(let n of this.rx)if(Math.abs(t-n.c)<n.w/2)return 0;for(let n of this.rz)if(Math.abs(e-n.c)<n.w/2)return 0;return .15}height(t,e,n){let i=this.ground(t,e);for(let r of this.hash.at(t,e).b)t>r.x0&&t<r.x1&&e>r.z0&&e<r.z1&&r.y1<=n+.7&&r.y1>i&&(i=r.y1);return i}node(t,e){return{x:this.rx[t].c,z:this.rz[e].c}}around(t,e){let n=(o,a)=>{let l=0;for(;l<o.length-2&&o[l+1].c<a;)l++;return[l,l+1]},i=n(this.rx,t),r=n(this.rz,e);return i.flatMap(o=>r.map(a=>[o,a]))}route(t,e,n,i){let r=1e9,o=[0,0],a=[0,0],l=this.around(t,e),c=this.around(n,i),h=(v,_)=>v.findIndex(S=>Math.abs(_-S.c)<S.w/2+6),u=h(this.rx,t),p=h(this.rz,e),d=h(this.rx,n),m=h(this.rz,i);if(u>=0&&u===d&&Math.abs(e-i)<400||p>=0&&p===m)return[{x:t,z:e},{x:n,z:i}];let x=(v,_,S)=>_>=0&&v[0]!==_&&!(S>=0&&v[1]===S)||S>=0&&_<0&&v[1]!==S?200:0;for(let v of l)for(let _ of c){let S=this.node(v[0],v[1]),E=this.node(_[0],_[1]),A=Math.abs(t-S.x)+Math.abs(e-S.z)+Math.abs(S.x-E.x)+Math.abs(S.z-E.z)+Math.abs(E.x-n)+Math.abs(E.z-i)+x(v,u,p)+x(_,d,m);A<r&&(r=A,o=v,a=_)}let g=this.node(o[0],o[1]),f=this.node(a[0],a[1]),y=[{x:t,z:e},g];return o[0]!==a[0]&&o[1]!==a[1]&&y.push(u>=0?this.node(o[0],a[1]):this.node(a[0],o[1])),g!==f&&y.push(f),y.push({x:n,z:i}),y}clampPos(t){t.x=ne(t.x,this.X0-160,this.X1+160),t.z=ne(t.z,this.Z0-160,this.Z1+160)}dispose(){this.group.traverse(t=>{t.geometry?.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>e.dispose()),t.isInstancedMesh&&t.dispose()}),this.disposables.forEach(t=>t.dispose())}};var Ps={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var an=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Tx=new Pi(-1,1,1,-1,0,1),Gc=class extends ae{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}},Ax=new Gc,li=class{constructor(t){this._mesh=new Kt(Ax,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Tx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var nl=class extends an{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Xn.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new li(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Nr=class extends an{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},il=class extends an{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var sl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new nt);this._width=n.width,this._height=n.height,e=new Ue(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nl(Ps),this.copyPass.material.blending=Mn,this.clock=new wr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Nr!==void 0&&(o instanceof Nr?n=!0:o instanceof il&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rl=class extends an{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}};var of={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ls=class s extends an{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new gt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ue(r,o,{type:Ke}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ue(r,o,{type:Ke});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new Ue(r,o,{type:Ke});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=of;this.highPassUniforms=Xn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new nt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xn.clone(Ps.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:Ps.vertexShader,fragmentShader:Ps.fragmentShader,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new gt,this._oldClearAlpha=1,this._basic=new se,this._fsQuad=new li(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new nt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new we({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Ls.BlurDirectionX=new nt(1,0);Ls.BlurDirectionY=new nt(0,1);var Fr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ol=class extends an{constructor(){super(),this.uniforms=Xn.clone(Fr.uniforms),this.material=new _r({name:Fr.name,uniforms:this.uniforms,vertexShader:Fr.vertexShader,fragmentShader:Fr.fragmentShader}),this._fsQuad=new li(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===na?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ys?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ra&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var al=class{constructor(t,e){this.el=t;this.hi=e;this.r=new Ja({antialias:!1,powerPreference:"high-performance"}),this.r.toneMapping=ys,this.r.shadowMap.enabled=e,this.r.shadowMap.type=Zo,t.appendChild(this.r.domElement),this.pr=Math.min(devicePixelRatio||1,e?1.5:1.2);let n=new Ue(4,4,{type:Ke,samples:e?4:2});this.comp=new sl(this.r,n),this.comp.addPass(new rl(this.scene,this.cam)),this.bloom=new Ls(new nt(256,256),.5,.55,.92),this.comp.addPass(this.bloom),this.comp.addPass(new ol),this.scene.add(this.hemi,this.sun,this.sun.target,this.spot,this.spot.target),this.sun.castShadow=e;let i=this.sun.shadow;i.mapSize.set(2048,2048),i.camera.left=i.camera.bottom=-65,i.camera.right=i.camera.top=65,i.camera.near=1,i.camera.far=420,i.bias=-6e-4,i.normalBias=.06;for(let l=0;l<(e?7:3);l++){let c=new Sr(16758896,0,26,1.6);this.pl.push(c),this.scene.add(c)}this.skyU={top:{value:new gt},mid:{value:new gt},bot:{value:new gt},stars:{value:1},cloud:{value:0},flash:{value:0},sun:{value:0}},this.sky=new Kt(new Te(2200,32,20),new we({side:Ne,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,mid,bot;uniform float stars,cloud,flash,sun;
float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.5);}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(bot,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.15,.75,y));
if(sun>.5){vec3 s=normalize(vec3(-.8,.12,-.55));float k=max(dot(v,s),0.);c+=vec3(1.3,.55,.2)*pow(k,14.)*.6+vec3(3.,1.7,.8)*smoothstep(.9985,.9993,k);float b=sin(v.y*46.+sin(v.x*7.)*1.4+v.z*3.);c+=vec3(.5,.13,.16)*smoothstep(.45,1.,b)*smoothstep(.02,.12,y)*smoothstep(.5,.15,y)*.55;}
vec3 q=floor(v*430.);float s=step(.9988,h(q));c+=vec3(s)*h(q+1.)*stars*(1.-cloud)*smoothstep(.08,.4,y);c=mix(c,c*.55+vec3(.035,.03,.045),cloud);c+=flash*vec3(.5,.55,.8);gl_FragColor=vec4(c,1.);}`})),this.sky.frustumCulled=!1,this.sky.renderOrder=-5,this.scene.add(this.sky);let r=e?1100:500;this.rp=new Float32Array(r*6);for(let l=0;l<r;l++){let c=(Math.random()-.5)*50,h=Math.random()*26,u=(Math.random()-.5)*50;this.rp.set([c,h,u,c+.04,h+.75,u],l*6)}let o=new ae;o.setAttribute("position",new ye(this.rp,3)),this.rainL=new sr(o,new ms({color:11190240,transparent:!0,opacity:.3,fog:!1})),this.rainL.frustumCulled=!1,this.scene.add(this.rainL);let a=420;this.pg.setAttribute("position",new ye(new Float32Array(a*3),3)),this.pg.setAttribute("color",new ye(new Float32Array(a*4),4)),this.pg.setAttribute("size",new ye(new Float32Array(a),1)),this.pm=new Mi(this.pg,new we({transparent:!0,depthWrite:!1,uniforms:{t:{value:Cs()},k:{value:600}},vertexShader:"attribute float size;attribute vec4 color;varying vec4 c;uniform float k;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(260.,size*k/max(.3,-m.z));}",fragmentShader:"uniform sampler2D t;varying vec4 c;void main(){gl_FragColor=vec4(c.rgb,c.a*texture2D(t,gl_PointCoord).r*texture2D(t,gl_PointCoord).a);}"})),this.pm.frustumCulled=!1,this.scene.add(this.pm),this.resize()}r;scene=new fs;cam=new De(62,1,.25,2600);comp;bloom;hemi=new vr;sun=new Er;spot=new br(16773328,0,70,.55,.6,1.1);pl=[];sky;skyU;rain=0;dust=0;city;rainL;rp;P=[];pg=new ae;pm;pr=1;ft=16;slow=0;baseFog=.001;env=null;fogC=new gt;flash=0;setCity(t){this.city&&(this.scene.remove(this.city.group),this.city.dispose()),this.city=t,this.scene.add(t.group);let e=t.dusk,n=this.skyU;n.top.value.set(e?1844304:197644),n.mid.value.set(e?11030634:1052716),n.bot.value.set(e?16751189:4859720),n.stars.value=e?.15:.9,n.sun.value=e?1:0,this.hemi.color.set(e?12618408:8028360),this.hemi.groundColor.set(e?8014904:9067082),this.hemi.intensity=e?1.7:2.3,this.sun.color.set(e?16759178:10335487),this.sun.intensity=e?2.5:.75,this.fogC.set(e?13203548:1905448),this.baseFog=e?.0011:.0017,this.scene.fog=new ir(this.fogC.getHex(),this.baseFog),this.r.toneMappingExposure=e?.95:1.12,this.bloom.strength=e?.24:.46;let i=new fs,r=this.sky.clone();r.scale.setScalar(.02),i.add(r);let o=[16727435,3395839,16756800,16769200,10115839,16760944],a=new Vt(1,1,1);for(let h=0;h<26;h++){let u=h*.243,p=new Kt(a,new se({color:new gt(o[h%6]).multiplyScalar(e?1:3.4)}));p.position.set(Math.cos(u)*20,1+h*7%5*1.6,Math.sin(u)*20),p.scale.set(1.6,1+h%4*1.6,1.6),i.add(p)}let l=new Kt(new Si(40,24).rotateX(-Math.PI/2),new se({color:e?6963248:1380378}));l.position.y=-2,i.add(l);let c=new Ts(this.r);this.env?.dispose(),this.env=c.fromScene(i,.02,.1,100).texture,c.dispose(),this.scene.environment=this.env,this.scene.environmentIntensity=e?.75:.85}resize(){let t=this.el.clientWidth||innerWidth,e=this.el.clientHeight||innerHeight;this.r.setPixelRatio(this.pr),this.r.setSize(t,e),this.comp.setPixelRatio(this.pr),this.comp.setSize(t,e),this.hi||this.bloom.setSize(t*this.pr/2,e*this.pr/2),this.cam.aspect=t/e,this.cam.fov=t/e<.8?74:60,this.cam.updateProjectionMatrix(),this.pm.material.uniforms.k.value=e*this.pr*.9}puff(t,e,n,i){for(let r=0;r<(i.n||1);r++){this.P.length>=420&&this.P.shift();let o=i.v??1,a=(i.l??1)*(.6+Math.random()*.7);this.P.push({x:t,y:e,z:n,vx:(Math.random()-.5)*o*2,vy:(i.up??1)*(.5+Math.random()),vz:(Math.random()-.5)*o*2,l:a,m:a,s:i.s??1,g:i.g??0,c:new gt(i.c??10066329).multiplyScalar(i.k??1)})}}update(t,e,n,i,r,o,a){this.rain=ge(this.rain,o?1:0,.45,t),this.dust=ge(this.dust,a?1:0,.35,t);let l=this.cam.position,c=this.rain,h=this.dust;this.sky.position.copy(l),this.skyU.cloud.value=Math.max(c,h*.6),this.flash=Math.max(0,this.flash-t*4),c>.8&&Math.random()<t*.05&&(this.flash=1),this.skyU.flash.value=this.flash*(Math.random()*.5+.5);let u=this.scene.fog;u.density=this.baseFog*(1+c*1.5)+h*.011,u.color.copy(this.fogC).lerp(Rx.setHex(11696716),h*.8);let p=this.city.dusk?af.set(-90,34,-62):af.set(60,130,45);this.sun.position.set(n,i,r).add(p),this.sun.target.position.set(n,i,r);let d=this.city.groundMats;if(d[0].roughness=dn(.82,.16,c),d[0].color.setScalar(dn(1,.5,c)),d[1].roughness=dn(.88,.28,c),d[1].color.setScalar(dn(1,.68,c)),d[0].envMapIntensity=dn(1,2.2,c),this.rainL.visible=c>.03,this.rainL.visible){let _=this.rp;this.rainL.material.opacity=.32*c;for(let S=0;S<_.length;S+=6){let E=_[S+1]-30*t;E<0&&(E+=26),_[S+1]=E,_[S+4]=E+.75}this.rainL.geometry.attributes.position.needsUpdate=!0,this.rainL.position.set(l.x,l.y-11,l.z)}let m=this.city.lamps,x=[];for(let _ of m){let S=(_.x-n)**2+(_.z-r)**2;S<4900&&x.push({d:S,l:_})}x.sort((_,S)=>_.d-S.d),this.pl.forEach((_,S)=>{let E=x[S];E?(_.position.copy(E.l),_.intensity=(this.city.dusk?14:42)*ne(1.6-Math.sqrt(E.d)/42,0,1)):_.intensity=0});let g=this.P,f=this.pg.attributes.position,y=this.pg.attributes.color,v=this.pg.attributes.size;for(let _=g.length-1;_>=0;_--){let S=g[_];if(S.l-=t,S.l<=0){g.splice(_,1);continue}S.vy-=S.g*t,S.x+=S.vx*t,S.y+=S.vy*t,S.z+=S.vz*t,S.g&&S.vy<0&&S.y<.1&&(S.y=.1,S.vx*=.8,S.vz*=.8)}for(let _=0;_<g.length;_++){let S=g[_],E=S.l/S.m;f.setXYZ(_,S.x,S.y,S.z),y.setXYZW(_,S.c.r,S.c.g,S.c.b,S.g?1:E*.5),v.setX(_,S.g?S.s:S.s*(1.7-E))}this.pg.setDrawRange(0,g.length),f.needsUpdate=y.needsUpdate=v.needsUpdate=!0;for(let _ of this.city.anim)_(e,t);this.city.setSignals(e)}render(t){this.comp.render(t),this.ft=dn(this.ft,Math.min(t,.2)*1e3,.03),this.ft>27?this.slow+=t:this.slow=Math.max(0,this.slow-t),this.slow>4&&this.pr>.65&&(this.slow=0,this.ft=16,this.pr*=.82,this.pr<1&&this.r.shadowMap.enabled&&(this.r.shadowMap.enabled=!1,this.sun.castShadow=!1),this.resize())}},Rx=new gt,af=new P;var ll=class{ctx=null;out;muted=!1;radio=!0;eng;eng2;eg;ef;sir;sg;rg;sk;nb;mg;next=0;step=0;start(){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.out=e.createGain(),this.out.gain.value=this.muted?0:.5;let n=e.createDynamicsCompressor();this.out.connect(n).connect(e.destination),this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate);let i=this.nb.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;this.eg=e.createGain(),this.eg.gain.value=0,this.ef=e.createBiquadFilter(),this.ef.type="lowpass",this.ef.frequency.value=400,this.eng=e.createOscillator(),this.eng.type="sawtooth",this.eng2=e.createOscillator(),this.eng2.type="square",this.eng.connect(this.ef),this.eng2.connect(this.ef),this.ef.connect(this.eg).connect(this.out),this.eng.start(),this.eng2.start(),this.sir=e.createOscillator(),this.sir.type="triangle",this.sg=e.createGain(),this.sg.gain.value=0,this.sir.connect(this.sg).connect(this.out),this.sir.start();let r=(o,a)=>{let l=e.createBufferSource();l.buffer=this.nb,l.loop=!0;let c=e.createBiquadFilter();c.type=a,c.frequency.value=o;let h=e.createGain();return h.gain.value=0,l.connect(c).connect(h).connect(this.out),l.start(),h};this.rg=r(2600,"lowpass"),this.sk=r(1900,"bandpass"),this.mg=e.createGain(),this.mg.gain.value=0,this.mg.connect(this.out)}mute(t){this.muted=t,this.ctx&&this.out.gain.setTargetAtTime(t?0:.5,this.ctx.currentTime,.05)}update(t){let e=this.ctx;if(!e)return;let n=e.currentTime,i=(o,a,l=.06)=>o.setTargetAtTime(a,n,l),r=t.heli?24:42+t.rpm*120;i(this.eng.frequency,r),i(this.eng2.frequency,r*(t.heli?2.02:.503)),i(this.ef.frequency,240+t.rpm*1100),i(this.eg.gain,t.on?t.heli?.2:.07+t.rpm*.07:0),i(this.sir.frequency,700+330*Math.sin(t.t*4.2)),i(this.sg.gain,t.siren*.07),i(this.rg.gain,t.rain*.09),i(this.sk.gain,ne(t.skid,0,1)*.12),i(this.mg.gain,t.inCar&&this.radio?.22:0,.2),t.inCar&&this.radio&&this.beat()}beat(){let t=this.ctx,e=60/104/4;for(this.next<t.currentTime&&(this.next=t.currentTime+.05);this.next<t.currentTime+.15;){let n=this.step++,i=this.next,r=n%16,o=[45,41,48,43][Math.floor(n/32)%4],a=l=>440*Math.pow(2,(l-69)/12);if(r%8===0&&this.tone(120,.16,"sine",.9,i,40,this.mg),r%8===4&&this.hiss(.13,1800,.35,i,this.mg),r%2===0&&this.hiss(.03,8e3,.16,i,this.mg,"highpass"),[0,3,6,8,11,14].includes(r)&&this.tone(a(o),.14,"sawtooth",.22,i,0,this.mg),r%4===2)for(let l of[12,15,19])this.tone(a(o+l+((o===41||o===48||o===43)&&l===15?1:0)),.18,"triangle",.13,i,0,this.mg);n*7%11<4&&this.tone(a(69+[0,3,5,7,10][n*5%5]),.1,"square",.035,i,0,this.mg),this.next+=e}}tone(t,e,n="sine",i=.3,r=0,o=0,a){let l=this.ctx;if(!l)return;let c=r||l.currentTime,h=l.createOscillator(),u=l.createGain();h.type=n,h.frequency.setValueAtTime(t,c),o&&h.frequency.exponentialRampToValueAtTime(o,c+e),u.gain.setValueAtTime(i,c),u.gain.exponentialRampToValueAtTime(.001,c+e),h.connect(u).connect(a||this.out),h.start(c),h.stop(c+e+.02)}hiss(t,e,n,i=0,r,o="lowpass"){let a=this.ctx;if(!a)return;let l=i||a.currentTime,c=a.createBufferSource(),h=a.createBiquadFilter(),u=a.createGain();c.buffer=this.nb,h.type=o,h.frequency.value=e,u.gain.setValueAtTime(n,l),u.gain.exponentialRampToValueAtTime(.001,l+t),c.connect(h).connect(u).connect(r||this.out),c.start(l,Math.random()*.7),c.stop(l+t)}crash(t){this.hiss(.15+t*.4,700+t*1500,.2+t*.6),this.tone(90,.2,"square",.2*t,0,35)}punch(){this.hiss(.09,900,.5),this.tone(140,.1,"sine",.5,0,50)}horn(t=.12){this.tone(392,.35,"sawtooth",t),this.tone(494,.35,"sawtooth",t)}cash(){[660,880,1320].forEach((t,e)=>this.ctx&&this.tone(t,.25,"triangle",.25,this.ctx.currentTime+e*.08))}phone(){[988,1319].forEach((t,e)=>this.ctx&&this.tone(t,.14,"sine",.25,this.ctx.currentTime+e*.12))}bad(){[330,247,165].forEach((t,e)=>this.ctx&&this.tone(t,.3,"sawtooth",.12,this.ctx.currentTime+e*.16))}};function lf(s,t=Math.PI/3){let e=Math.cos(t),n=(1+1e-10)*100,i=[new P,new P,new P],r=new P,o=new P,a=new P,l=new P;function c(x){let g=~~(x.x*n),f=~~(x.y*n),y=~~(x.z*n);return`${g},${f},${y}`}let h=s.index?s.toNonIndexed():s,u=h.attributes.position,p={};for(let x=0,g=u.count/3;x<g;x++){let f=3*x,y=i[0].fromBufferAttribute(u,f+0),v=i[1].fromBufferAttribute(u,f+1),_=i[2].fromBufferAttribute(u,f+2);r.subVectors(_,v),o.subVectors(y,v);let S=new P().crossVectors(r,o).normalize();for(let E=0;E<3;E++){let A=i[E],I=c(A);I in p||(p[I]=[]),p[I].push(S)}}let d=new Float32Array(u.count*3),m=new ye(d,3,!1);for(let x=0,g=u.count/3;x<g;x++){let f=3*x,y=i[0].fromBufferAttribute(u,f+0),v=i[1].fromBufferAttribute(u,f+1),_=i[2].fromBufferAttribute(u,f+2);r.subVectors(_,v),o.subVectors(y,v),a.crossVectors(r,o).normalize();for(let S=0;S<3;S++){let E=i[S],A=c(E),I=p[A];l.set(0,0,0);for(let b=0,M=I.length;b<M;b++){let C=I[b];a.dot(C)>e&&l.add(C)}l.normalize(),m.setXYZ(f+S,l.x,l.y,l.z)}}return h.setAttribute("normal",m),h}var wn=s=>({L:4.5,W:1.84,H:1.42,belt:.88,nose:.66,hood:.95,roofF:.15,roofR:-1.05,deck:-1.75,tail:.84,wr:.33,base:2.7,vmax:33,acc:8,grip:1,mass:1,kind:"car",...s}),Cx={beater:wn({id:"beater",name:"Your Dying Hatchback",L:3.7,W:1.66,H:1.45,hood:.8,roofF:.25,roofR:-1.45,deck:-1.75,tail:.88,base:2.3,vmax:24,acc:5.5,grip:.85,mass:.8,wr:.29}),sedan:wn({id:"sedan",name:"Midlife Sedan",L:4.75}),taxi:wn({id:"taxi",name:"Vegas Cab",L:4.9,W:1.88,H:1.48,vmax:35}),suv:wn({id:"suv",name:"Soccer Dad SUV",L:4.9,W:1.98,H:1.82,belt:1.12,nose:.98,tail:1.1,roofR:-2,deck:-2.3,wr:.4,vmax:32,acc:7,grip:.85,mass:1.5,base:2.9}),pickup:wn({id:"pickup",name:"Desert Pickup",L:5.5,W:2,H:1.86,belt:1.12,nose:1,hood:1.35,roofF:.75,roofR:-.45,deck:-.65,tail:1.1,wr:.42,base:3.4,vmax:33,acc:8,grip:.8,mass:1.6,bed:!0}),super:wn({id:"super",name:"Venganza GT",L:4.5,W:2.02,H:1.13,belt:.74,nose:.42,hood:1.15,roofF:.1,roofR:-.75,deck:-1.7,tail:.82,wr:.35,vmax:62,acc:17,grip:1.35,mass:.95,wing:!0}),muscle:wn({id:"muscle",name:"Bad Decision 427",L:4.8,W:1.92,H:1.32,belt:.86,nose:.72,hood:.7,roofF:-.05,roofR:-1.1,deck:-1.7,tail:.88,wr:.35,vmax:48,acc:13,grip:.92,mass:1.15}),limo:wn({id:"limo",name:"Prom Limo",L:8.6,W:1.95,H:1.46,hood:2.8,roofF:2.1,roofR:-2.9,deck:-3.6,base:6.2,vmax:32,acc:6,grip:.8,mass:1.9}),police:wn({id:"police",name:"Definitely Not Yours",L:4.95,W:1.92,H:1.48,vmax:46,acc:12,grip:1.15,mass:1.3}),scooter:wn({id:"scooter",name:"Tip Jar Scooter",L:1.9,W:.7,H:1.1,wr:.27,base:1.3,vmax:27,acc:9,grip:1.3,mass:.25,kind:"moto",seat:.78}),heli:wn({id:"heli",name:"Heli-Tours Chopper",L:6,W:2.4,H:2.8,vmax:48,acc:14,mass:2,kind:"heli"})},ff=[12106948,1381914,15329766,7999254,1192030,3099194,6975352,10772522,4006736],Xc=new Map,Fe=[.025,.025,.03],Vc=[.6,.6,.63];function cf(s,t,e,n,i,r,o){let a=new gr(s,{depth:t-e*2,bevelEnabled:!0,bevelThickness:e,bevelSize:e*.55,bevelSegments:3,curveSegments:9});a.translate(0,0,-(t-e*2)/2),a.rotateY(-Math.PI/2);let l=a.attributes.position;for(let c=0;c<l.count;c++){let h=l.getY(c),u=l.getZ(c),p=Math.abs(u)/(n/2),d=1-.13*Math.pow(ne(p,0,1),5);h>i?d*=1-o*ne((h-i)/(r-i),0,1):d*=.965+.035*Math.sin(ne(h/i,0,1)*Math.PI),l.setX(c,l.getX(c)*d)}return lf(a,.75)}function Ix(s){let t=Xc.get(s.id);if(t)return t;let e=new he,n=new he,i=new he,r=new he,o=[1,1,1],a=s.L/2,l=s.W/2,c=s.base/2+.05,h=-s.base/2+.05,u=.24;if(s.kind==="car"){let d=s.wr+.07,m=u,x=Math.sqrt(Math.max(0,d*d-(s.wr-m)**2)),g=Math.asin((s.wr-m)/d),f=new wi;if(f.moveTo(-a+.1,m),f.lineTo(h-x,m),f.absarc(h,s.wr,d,Math.PI+g,-g,!0),f.lineTo(c-x,m),f.absarc(c,s.wr,d,Math.PI+g,-g,!0),f.lineTo(a-.12,m),f.quadraticCurveTo(a+.03,m+.12,a-.02,s.nose*.78),f.quadraticCurveTo(a-.08,s.nose,a-.38,s.nose+.05),f.quadraticCurveTo((a+s.hood)/2,s.belt*.98,s.hood,s.belt),s.bed?(f.lineTo(s.deck,s.belt),f.lineTo(s.deck-.02,s.belt-.42),f.lineTo(-a+.12,s.belt-.42),f.lineTo(-a+.1,s.tail),f.lineTo(-a,s.tail)):(f.lineTo(s.deck,s.belt+.02),f.quadraticCurveTo((s.deck-a)/2,s.belt+.05,-a+.08,s.tail)),f.quadraticCurveTo(-a-.05,s.tail*.7,-a+.1,m),e.add(cf(f,s.W,.13,s.L,s.belt,s.H,0),null,o),s.bed)for(let E of[-1,1])e.add(new Vt(.1,.42,a+s.deck-.1),ht(E*(l-.09),s.belt-.2,(s.deck-a)/2),o);let y=(E,A)=>{let I=new wi;return I.moveTo(s.hood-.03-E,s.belt-.06),I.quadraticCurveTo((s.hood+s.roofF)/2+.03,(s.belt+s.H)/2+.05,s.roofF,A),I.quadraticCurveTo((s.roofF+s.roofR)/2,A+.05,s.roofR,A-.02),I.quadraticCurveTo((s.roofR+s.deck)/2-.05,(s.belt+s.H)/2+.02,s.deck+.04+E,s.belt-.06),I.closePath(),I};i.add(cf(y(0,s.H-.045),s.W-.14,.07,s.L,s.belt,s.H,.24),null,[.02,.025,.03]);let v=(s.W-.1)*.77;e.add(new Vt(v,.05,s.roofF-s.roofR+.06),ht(0,s.H-.01,(s.roofF+s.roofR)/2),o);let _=(E,A,I)=>{for(let b of[-1,1]){let M=new ae,C=b*(l-.075),F=b*v/2,B=s.H,L=s.belt-.02,N=[C,L,E+I,C,L,E-I,F,B,A-I,C,L,E+I,F,B,A-I,F,B,A+I];if(b<0)for(let D=0;D<18;D+=9)for(let G=0;G<3;G++){let O=N[D+3+G];N[D+3+G]=N[D+6+G],N[D+6+G]=O}M.setAttribute("position",new Ft(N,3)),M.computeVertexNormals(),e.add(M,null,o)}};if(_(s.hood-.05,s.roofF,.05),_(s.deck+.06,s.roofR,.1),s.roofF-s.roofR>.9){let E=(s.roofF+s.roofR)/2-.05;_(E,E,.05)}if(s.id==="limo")for(let E of[1,-1.4])_(E,E,.06);let S=(E,A,I,b,M,C,F,B,L=0)=>E.add(new Vt(A,I,b),ht(M,C,F,L),B);S(n,s.W*.86,.16,s.L-.5,0,u,0,Fe),S(n,s.W*.5,.16,.08,0,s.nose*.66,a-.015,Fe),S(n,s.W*.8,.1,.1,0,u+.06,a-.06,Fe),S(n,s.W*.78,.14,.08,0,u+.1,-a+.05,Fe),S(n,.5,.13,.03,0,s.tail*.62,-a-.015,[.7,.7,.66]);for(let E of[-1,1])S(r,.4,.1,.2,E*(l-.36),s.nose*.88,a-.12,[3.2,3.1,2.7],E*.2),S(r,.44,.09,.16,E*(l-.38),s.tail*.84,-a+.02,[2.8,.05,.04],-E*.1),S(n,s.W*.4,.12,.1,0,s.tail*.84,-a-.01,Fe),S(e,.17,.11,.12,E*(l+.05),s.belt+.09,s.hood-.28,o),S(n,.012,.022,.2,E*(l-.005),s.belt-.17,-.25,Vc),S(n,.012,.5,.012,E*(l-.012),s.belt-.33,.55*(s.L/4.5),Fe),S(n,.012,.5,.012,E*(l-.012),s.belt-.33,-.5,Fe),n.add(new me(.045,.045,.14,8).rotateX(Math.PI/2),ht(E*l*.55,u+.02,-a+.02),Vc);if(s.wing){S(e,s.W*.92,.04,.32,0,s.tail+.28,-a+.22,o);for(let E of[-1,1])S(n,.04,.3,.14,E*.55,s.tail+.13,-a+.26,Fe)}if(s.id==="taxi"){S(n,.72,.26,.28,0,s.H+.16,-.4,Fe),S(r,.66,.18,.3,0,s.H+.17,-.4,[1.9,1.4,.4]);for(let E of[-1,1])for(let A=0;A<12;A++)S(n,.012,.07,.13,E*(l-.002),s.belt-.26+A%2*.07,1.1-A*.2,Fe)}if(s.id==="police"){for(let E of[-1,1])S(n,.012,.42,1.7,E*(l-.004),.58,-.1,[.85,.85,.86]);S(n,1.2,.06,.3,0,s.H+.05,-.35,Fe),S(n,1,.3,.06,0,.55,a+.06,Fe)}s.id==="beater"&&(S(n,.6,.02,.9,.35,s.belt+.02,1.25,[.28,.13,.07]),S(r,.5,.24,.4,0,s.H+.17,-.4,Me("#ff4a2d",1.2)),S(n,.013,.36,.7,l-.004,.55,.1,[.2,.25,.3]))}else if(s.kind==="moto"){let d=(m,x,g,f)=>m.add(x,g,f);d(e,new un(.17,.5,5,10),ht(0,.6,-.35,0,1,1,1,1.57),o),d(e,new Vt(.42,.62,.07),ht(0,.62,.48,0,1,1,1,-.22),o),d(e,new Vt(.32,.07,.6),ht(0,.32,.12),o),d(n,new un(.14,.42,4,8),ht(0,.77,-.3,0,1,1,1,1.57),Fe),d(n,new me(.03,.03,.9,6),ht(0,.68,.56,0,1,1,1,-.3),Vc),d(n,new me(.022,.022,.66,6),ht(0,1.06,.42,0,1,1,1,0,1.57),Fe),d(e,new Vt(.42,.4,.42),ht(0,1.02,-.78),[1,.35,.2]),d(r,new Te(.08,10,8),ht(0,.93,.56),[3.2,3.1,2.7]),d(r,new Vt(.2,.06,.05),ht(0,.68,-.9),[2.6,.06,.05])}else{let d=(m,x,g,f)=>m.add(x,g,f);d(e,new Te(1,24,16),ht(0,1.5,.2,0,1.02,.98,1.75),o),d(i,new Te(1,24,14,0,6.3,0,1.75),ht(0,1.62,.78,0,1.05,1,1.28),[.02,.03,.04]),d(e,new me(.34,.13,3.6,12),ht(0,1.8,-3,0,1,1,1,-Math.PI/2-.05),o),d(e,new Vt(.08,1.2,.6),ht(0,2.2,-4.75,0,1,1,1,-.35),o),d(e,new Vt(1.5,.05,.36),ht(0,1.95,-4.4),o),d(n,new me(.1,.18,.6,8),ht(0,2.65,0),Fe),d(e,new Vt(.7,.42,1.4),ht(0,2.42,-.3),o);for(let m of[-1,1]){d(n,new un(.055,3,4,8),ht(m*1.05,.08,.2,0,1,1,1,1.57),Fe);for(let x of[-.6,.9])d(n,new me(.035,.035,.85,6),ht(m*.88,.42,x,0,1,1,1,0,m*.4),Fe)}d(r,new Te(.1,8,6),ht(0,.75,1.55),[4,4,3.6]),d(r,new Te(.07,8,6),ht(0,2.85,-4.9),[4,.2,.2])}let p={paint:e.geometry(),trim:n.geometry(),glass:i.geometry(),glow:r.geometry(),wheels:s.kind==="heli"?[]:s.kind==="moto"?[[0,.62],[0,-.62]]:[[l-.13,c],[-l+.13,c],[l-.13,h],[-l+.13,h]]};return Xc.set(s.id,p),p}var Wc=new Ce({vertexColors:!0,roughness:.42,metalness:.5}),Px=new Ce({vertexColors:!0,roughness:.05,metalness:.75,envMapIntensity:1.5}),hf=new se({vertexColors:!0}),Lx=new Ce({color:5592405,roughness:.3}),uf=new Map,Dx=s=>{let t=uf.get(s);return t||uf.set(s,t=new Ce({color:s,vertexColors:!0,metalness:.5,roughness:.24,envMapIntensity:1.35})),t},cl=null,Ux=0,Hi=class{id=Ux++;s;root=new We;body=new We;x=0;z=0;y=0;h=0;vx=0;vz=0;vy=0;mode="idle";hp=100;steer=0;roll=0;pitch=0;spin=0;lat=0;slip=0;f=0;wheelRot=0;siren=!1;kick=0;dead=!1;keep=!1;i=0;j=0;dx=0;dz=1;turn=null;lane=0;want=11;reckless=!1;wait=0;driver=!0;honked=0;stuck=0;rev=0;life=0;officer=!1;bars=[];rotor;tailRotor;glow;rpm=0;mission=0;constructor(t,e){this.s=Cx[t];let n=Ix(this.s),i=(r,o,a=!0)=>{let l=new Kt(r,o);return l.castShadow=a,l.receiveShadow=!1,this.body.add(l),l};if(i(n.paint,Dx(e)),i(n.trim,Wc,!1),i(n.glass,Px),this.glow=i(n.glow,hf,!1),this.root.add(this.body),t==="police")for(let r of[-1,1]){let o=new Kt(new Vt(.52,.12,.24),new se({color:r<0?new gt(5,.2,.2):new gt(.25,.6,6)}));o.position.set(r*.3,this.s.H+.13,-.35),this.body.add(o),this.bars.push(o)}if(t==="heli"){if(!cl){let r=new he;for(let o=0;o<4;o++)r.add(new Vt(.22,.03,4.4),ht(0,0,0,o*Math.PI/2).multiply(ht(0,0,2.2)),[.06,.06,.07]);cl=r.geometry()}this.rotor=new Kt(cl,Wc),this.rotor.position.y=2.95,this.tailRotor=new Kt(cl,Wc),this.tailRotor.scale.setScalar(.19),this.tailRotor.rotation.z=Math.PI/2,this.tailRotor.position.set(.18,2.2,-4.75),this.body.add(this.rotor,this.tailRotor)}}get speed(){return Math.hypot(this.vx,this.vz)}get heli(){return this.s.kind==="heli"}lights(t){this.glow.material=t?hf:Lx}place(t,e,n,i=0){this.x=t,this.z=e,this.h=n,this.y=i,this.sync(0)}drive(t,e,n,i,r,o){let a=this.s,l=this.hp<35?.65:1,c=Math.sin(this.h),h=Math.cos(this.h),u=this.vx*c+this.vz*h;this.steer=ge(this.steer,n,9,t);let p=Math.abs(u),d=a.vmax*l;e>0?u+=(u<-.5?20:a.acc*l*Math.max(0,1-Math.pow(p/d,2))*(p<8?1.25:1))*e*t:e<0?u+=(u>.5?22*(1-r*.3):a.acc*.7*Math.max(0,1-p/9))*e*t:u-=Math.sign(u)*Math.min(p,(1.4+p*.06)*t),i&&(u-=Math.sign(u)*Math.min(p,7*t));let m=2.5/(1+p*.052)*(a.kind==="moto"?1.15:a.id==="limo"?.6:1),x=this.steer*Math.min(p/5,1)*m*Math.sign(u||1)*(i?1.35:1)+this.spin;this.spin*=Math.exp(-3.5*t);let g=-this.vx*h+this.vz*c;this.h+=x*t;let f=Math.sin(this.h),y=Math.cos(this.h),v=c*u-h*g,_=h*u+c*g;u=v*f+_*y,g=-v*y+_*f;let S=(i?1.7:8.5)*a.grip*(1-r*.45),E=Math.exp(-S*t);i||(u+=Math.sign(u)*Math.abs(g)*(1-E)*.35),g*=E,this.vx=f*u-y*g,this.vz=y*u+f*g,this.f=u,this.slip=Math.abs(g),this.lat=x*u,this.rpm=ne(p%(d/4.2)/(d/4.2)*.6+p/d*.4+(e?.08:0),0,1),this.roll=ge(this.roll,ne(this.lat*(a.kind==="moto"?-.045:.0065),-.6,.6),7,t),this.pitch=ge(this.pitch,ne(-e*.022*(p<d*.8?1:.3),-.04,.04),6,t),this.move(t,o)}fly(t,e,n,i,r){let o=r.height(this.x,this.z,this.y),a=this.y>o+.15;this.steer=ge(this.steer,n,4,t),a&&(this.h+=this.steer*1.5*t);let l=a?e*this.s.vmax*(e<0?.4:1):0,c=1-Math.exp(-(a?Math.abs(e)<.05?1.5:.95:5)*t);this.vx+=(Math.sin(this.h)*l-this.vx)*c,this.vz+=(Math.cos(this.h)*l-this.vz)*c,this.vy=ge(this.vy,this.hp>0?i*13:-16,2.2,t),this.y>215&&this.vy>0&&(this.vy=0);let h=this.vy;this.y+=this.vy*t,this.y<=o&&(this.y=o,this.vy=Math.max(0,this.vy),h<-9&&(this.kick=Math.max(this.kick,-h))),this.f=this.vx*Math.sin(this.h)+this.vz*Math.cos(this.h),this.pitch=ge(this.pitch,this.f*.0085,3,t),this.roll=ge(this.roll,-this.steer*.28*Math.min(1,this.speed/15),3,t),this.lat=this.steer*this.f*.4,this.rpm=.5,this.slip=0,this.x+=this.vx*t,this.z+=this.vz*t,r.clampPos(this)}coast(t,e){if(this.heli){this.fly(t,0,0,-.55,e);return}if(this.speed<.1&&Math.abs(this.spin)<.05){this.vx=this.vz=this.spin=this.f=0,this.roll*=.9,this.pitch*=.9;return}this.drive(t,0,0,!0,0,e)}move(t,e){this.x+=this.vx*t,this.z+=this.vz*t;let n=this.x,i=this.z;e.clampPos(this),n!==this.x&&(this.vx=0),i!==this.z&&(this.vz=0),this.y=ge(this.y,Math.max(e.ground(this.x,this.z),-.35),14,t)}hitStatic(t){let e=this.s,n=this.heli?1.5:e.W/2*.96,i=this.heli?0:e.L/2-n,r={nx:0,nz:0},o=Math.sin(this.h),a=Math.cos(this.h),l=0;for(let c of i>2?[1,0,-1]:i?[1,-1]:[0]){let h={x:this.x+o*i*c,z:this.z+a*i*c},u=h.x,p=h.z;if(t.hash.push(h,this.y,n,r)){this.x+=h.x-u,this.z+=h.z-p;let d=this.vx*r.nx+this.vz*r.nz;d<0&&(l=Math.max(l,-d),this.vx-=r.nx*d*1.22,this.vz-=r.nz*d*1.22,this.spin+=ne((o*r.nz-a*r.nx)*-c*d*-.09,-1.6,1.6))}}return l>1&&(this.kick=Math.max(this.kick,l)),l}circles(){let t=this.s.W/2+(this.heli?.2:.02),e=this.heli?.8:this.s.L/2-t,n=Math.sin(this.h),i=Math.cos(this.h);return(this.s.L>7?[-1,-.33,.33,1]:this.s.L>3?[-1,0,1]:[-.6,.6]).map(o=>({x:this.x+n*e*o,z:this.z+i*e*o,r:t,k:o}))}sync(t,e=0){if(this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.h,this.body.rotation.set(this.pitch,0,this.roll),this.wheelRot+=this.f*t/this.s.wr,this.rotor&&(this.rotor.rotation.y+=t*(this.mode==="player"||this.y>1?26:0),this.tailRotor.rotation.x+=t*(this.mode==="player"?40:0)),this.bars.length){let n=Math.floor(e*7)%2;this.bars[0].visible=this.siren&&!n,this.bars[1].visible=this.siren&&!!n}}},hl=class{constructor(t){this.max=t;let e=new he,n=[[.2,-.1],[.3,-.12],[.335,-.08],[.335,.08],[.3,.12],[.2,.1]].map(i=>new nt(i[0],i[1]));e.add(new Ai(n,22).rotateZ(Math.PI/2),null,[.018,.018,.02]),e.add(new me(.215,.215,.15,18).rotateZ(Math.PI/2),null,[.03,.03,.035]);for(let i=0;i<5;i++)for(let r of[-1,1])e.add(new Vt(.03,.22,.055),new $t().makeRotationX(i*Math.PI*.4).multiply(ht(r*.085,.11,0)),[.55,.55,.58]);e.add(new me(.05,.05,.2,10).rotateZ(Math.PI/2),null,[.4,.4,.42]),this.mesh=new sn(e.geometry(),new Ce({vertexColors:!0,roughness:.5,metalness:.45}),t),this.mesh.frustumCulled=!1}mesh;o=new ve;update(t){let e=0,n=this.o;n.rotation.order="YXZ";for(let i of t){let r=Xc.get(i.s.id),o=Math.sin(i.h),a=Math.cos(i.h);for(let[l,c]of r.wheels){if(e>=this.max)break;n.position.set(i.x+a*l+o*c,i.y+i.s.wr,i.z-o*l+a*c),n.rotation.set(i.wheelRot,i.h+(c>0?i.steer*.42:0),i.s.kind==="moto"?i.roll:0);let h=i.s.wr/.335;n.scale.set(i.s.kind==="moto"?.55:1,h,h),n.updateMatrix(),this.mesh.setMatrixAt(e++,n.matrix)}}this.mesh.count=e,this.mesh.instanceMatrix.needsUpdate=!0}};var Gi=900,Nx=20,df=9,Vi=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),Fx=["Gold chain","Pearl necklace","Diamond pendant","Chain with a dollar sign"],Bx=["Wedding ring","Class ring","Pinky ring","Suspiciously large diamond ring"],zx=["Take it! Take it!","Not the necklace!","It was fake anyway!","I just won that!","My ex gave me that. Go ahead."],Ox=["My vest! My good vest!","Officer down! Dramatically!","I was two days from retirement!"],ul=class{constructor(t){this.g=t}target=null;hold=0;cd=0;mag=10;reload=0;manhunt=!1;popT=0;stand=null;get loot(){return this.g.save.loot}get worth(){return this.loot.reduce((t,e)=>t+e.v,0)}get bribe(){return Math.max(75,Math.round(this.worth*.5))}reset(){this.target=null,this.hold=0,this.stand=null,this.manhunt=!1}karma(t,e){let n=this.g.save,i=n.karma;if(n.karma=ne(i+t,-100,100),n.karma===i)return;let r=this.g.el.pop;r.textContent=`${t>0?"+":"\u2212"}${Math.abs(t)} karma \xB7 ${e}`,r.dataset.bad=t<0?"1":"",r.dataset.on="1",this.popT=2.4}confiscate(){let t=this.loot.length;return this.g.save.loot=[],this.g.persist(),t}mark(){let t=this.g,e=t.me;if(t.car||e.down||this.stand)return null;let n=null,i=2.3;for(let r of t.hs){if(r.robbed||r.veh||r===t.thief||!["walk","drunk","flee","angry","stand","brawl","down"].includes(r.st)||r.ko||Math.abs(r.y-e.y)>1.4)continue;let o=Vi(r,e),a=Math.abs(Ye(Math.atan2(r.x-e.x,r.z-e.z)-e.h));o<i&&(a<1.3||o<1)&&(n=r,i=o)}return n}pawnNear(){let t=this.g;return!t.car&&!t.me.down&&t.city.pawns.find(e=>Vi(e,t.me)<3.4)||null}rob(){let t=this.g;if(t.state!=="play"||this.target||t.fade>0)return;let e=this.mark();e&&(this.target=e,this.hold=.85,t.me.h=Math.atan2(e.x-t.me.x,e.z-t.me.z),e.h=t.me.h+Math.PI,e.down||(e.st="robbed",e.t=0),t.say(e,Jt(zx),2.2))}finish(t){let e=this.g,n=e.save,i=8+Math.floor(Math.random()*62),r=[`$${i}`];if(t.robbed=!0,n.cash+=i,t.neck){let a=Jt(Fx);n.loot.push({n:a,v:90+Math.floor(Math.random()*330),age:0}),r.push(a)}if(t.ring){let a=Jt(Bx);n.loot.push({n:a,v:60+Math.floor(Math.random()*520),age:0}),r.push(a)}let o=t.neck||t.ring;t.neck=t.ring=!1,e.snd.cash(),e.toast("Got "+r.join(", ")+(o?". Pawn it within 15 minutes.":"."),4),this.karma(o?-10:-6,"robbery"),t.down||(t.st=Math.random()<.2?"brawl":"flee",t.t=0),e.seen(60)?e.addHeat(1.2):Math.random()<.35&&e.addHeat(.6),e.persist()}use(){let t=this.g,e=this.stand;return e?.phase==="cop"&&e.cop?(this.payoff(),!0):!e&&this.loot.length&&this.pawnNear()?(this.sell(),!0):!1}sell(){let t=this.g,e=t.save,n=e.loot.filter(o=>o.age<Gi),i=e.loot.filter(o=>o.age>=Gi),r=n.reduce((o,a)=>o+a.v,0);if(n.length&&(e.cash+=r,e.loot=i,t.snd.cash(),t.toast(`Pawned ${n.length} ${n.length>1?"pieces":"piece"} for $${r}. No receipt.`,4),t.persist()),i.length){let o=this.pawnNear();this.stand={phase:"call",t:0,cop:null,x:o.x,z:o.z,sx:0,sz:0},t.snd.bad(),t.toast("\u201CThis stuff is on the hot list. Police are on the way.\u201D Wait, or run?",7)}}payoff(){let t=this.g,e=this.stand,n=this.bribe;if(t.save.cash<n){t.toast(`The officer wants $${n}. You do not have it. Run!`,3);return}t.save.cash-=n;let i=this.confiscate();t.snd.cash(),t.say(e.cop,"Pleasure doing business.",3.5),t.toast(`You paid $${n}. The officer kept the jewelry too.`,5),e.cop.st="walk",e.cop.block=-1,this.stand=null}shoot(){let t=this.g,e=t.me;if(t.state!=="play"||t.car||e.down||this.cd>0||this.reload>0||t.fade>0||this.target)return;this.cd=.27,this.mag--,this.mag<=0&&(this.reload=1.4,this.mag=10),e.h=t.yaw,e.aim=.7;let n=.3,i=null,r=(m,x)=>{let g=Vi(m,e);if(g>48||g<.3||Math.abs(m.y-e.y)>12)return;let f=Math.abs(Ye(Math.atan2(m.x-e.x,m.z-e.z)-t.yaw)),y=Math.max(n,g<7?.6:0);f<Math.min(y,x+1.2/g)&&t.city.hash.los(e.x,e.z,m.x,m.z,e.y+1.4)&&(n=f,i=m)};for(let m of t.hs)!m.down&&(m.st==="cop"||m.st==="bigcop"||m.st==="brawl"||m===t.thief)&&r(m,.24);if(!i)for(let m of t.vs)m.s.id==="police"&&m.driver&&m.hp>0&&r(m,.26);let o=i,a=o?Math.atan2(o.x-e.x,o.z-e.z):t.yaw,l=o?Vi(o,e):30;e.h=a;let c=Math.sin(a),h=Math.cos(a),u=e.x+c*.7+h*-.18,p=e.z+h*.7+c*.18;t.e.puff(u,e.y+1.4,p,{n:3,v:.4,up:.3,l:.07,s:.3,c:16760928,k:4});for(let m=1;m<7;m++)t.e.puff(e.x+c*l*m/7,e.y+1.35,e.z+h*l*m/7,{v:0,up:0,l:.08,s:.13,c:16769184,k:3});t.snd.hiss(.16,3200,.9),t.snd.tone(170,.13,"square",.4,0,45),t.shake=Math.max(t.shake,.32);for(let m of t.hs)Vi(m,e)<38&&(m.st==="walk"||m.st==="drunk"||m.st==="angry")&&(m.st="flee",m.t=0);if(!o){t.seen(60)&&t.addHeat(1);return}if(o instanceof Hi){o.hp-=13,t.e.puff(o.x,.9,o.z,{n:8,v:3,up:3,l:.4,s:.12,g:10,c:16756816,k:4}),this.wantedByAll();return}let d=o.st==="cop"||o.st==="bigcop";t.say(o,d?Jt(Ox):"Ow! OW! Okay!",3),o.knock(c*4.5,h*4.5,2.2),o!==t.thief&&(o.ko=!0),d?(this.stand?.cop===o&&(this.stand=null),this.karma(-20,"shot an officer"),this.wantedByAll()):t.seen(60)&&t.addHeat(1)}wantedByAll(){let t=this.g;t.heat=5,t.unseen=0,this.manhunt||(this.manhunt=!0,t.toast("You shot at the police. EVERY cop in the city is coming.",5),t.snd.bad());for(let e of t.vs)e.s.id==="police"&&e.mode!=="player"&&e.mode!=="cop"&&e.driver&&e.hp>0&&(e.mode="cop",e.siren=!0,e.life=0,e.turn=null)}tick(t){let e=this.g,n=e.me,i=e.save;this.cd-=t,this.reload>0&&(this.reload-=t),n.aim>0&&(n.aim-=t),this.popT>0&&(this.popT-=t)<=0&&(e.el.pop.dataset.on="");for(let c of i.loot){let h=c.age;c.age+=t,h<Gi&&c.age>=Gi?e.toast(`Your ${c.n.toLowerCase()} is hot now. The pawn shop will know.`,5):h<Gi-120&&c.age>=Gi-120&&e.toast("Two minutes left to pawn your stolen jewelry.",4)}e.heat||(this.manhunt=!1);let r=this.target;r&&(n.aim=.3,n.vx=n.vz=0,this.hold-=t,n.down||e.car||Vi(r,n)>3.6?(r.st==="robbed"&&(r.st="flee",r.t=0),this.target=null):this.hold<=0&&(this.target=null,this.finish(r)));let o=this.stand;if(!o)return;o.t+=t;let a={x:e.px,z:e.pz};if((o.phase==="call"||o.phase==="cop")&&Math.hypot(a.x-o.x,a.z-o.z)>Nx){o.cop&&(o.cop.st="cop"),this.stand=null,e.heat<2&&(e.heat=0,e.addHeat(2)),e.toast("You ran. They have your description and you still have the jewelry.",5);return}if(o.phase==="call"){if(o.t>df){let c=o.x,h=o.z;for(let[p,d]of[[17,0],[-17,0],[0,17],[0,-17],[9,0],[-9,0]])if(!e.city.hash.solid(o.x+p,1,o.z+d)&&e.city.hash.los(o.x+p,o.z+d,o.x,o.z)){c=o.x+p,h=o.z+d;break}let u=e.human(c,h,"cop");u.st="bigcop",u.size=1.36,u.keep=!0,u.neck=u.ring=!1,u.robbed=!0,o.cop=u,o.phase="cop",o.t=0,e.say(u,"Nobody move. Especially you.",4)}return}let l=o.cop;if(l.down){this.stand=null;return}if(!e.hs.includes(l)){this.stand=null;return}if(o.phase==="cop"){let c=Vi(l,a),h=Math.atan2(a.x-l.x,a.z-l.z);if(l.h+=Ye(h-l.h)*Math.min(1,t*8),l.sp=c>4.4?o.t<5?2.3:5.6:0,l.x+=Math.sin(l.h)*l.sp*t,l.z+=Math.cos(l.h)*l.sp*t,e.city.hash.push(l,l.y,.45,{nx:0,nz:0}),l.y=e.city.height(l.x,l.z,l.y+.3),c<4.6&&o.t>5.5&&e.py<3){if(e.car){if(e.car.speed>3)return;e.exit()}o.phase="leap",o.t=0,o.sx=l.x,o.sz=l.z,e.say(l,"TIMBER!",1.5),e.snd.tone(90,.5,"sawtooth",.25,0,260)}return}if(o.phase==="leap"){let c=Math.min(1,o.t/.55);if(l.sp=0,l.x=o.sx+(n.x-o.sx)*c,l.z=o.sz+(n.z-o.sz)*c,l.y=n.y+Math.sin(c*Math.PI)*1.7+c*.3,l.pitch=1.45*c,c>=1){o.phase="pin",o.t=0;let h=l.h;n.st="player",n.knock(Math.sin(h)*2.5,Math.cos(h)*2.5,.8),n.t=-4,e.crushed(22),e.shake=1,e.snd.crash(.9),e.e.puff(n.x,.3,n.z,{n:14,v:3,up:1.2,l:.9,s:1.2,c:10127992});let u=this.confiscate();e.toast(`Tackled! The officer took ${u>1?"all "+u+" pieces of jewelry":"the jewelry"}.`,4)}return}l.x=n.x-Math.sin(l.h)*.75,l.z=n.z-Math.cos(l.h)*.75,l.y=n.y+.34,l.pitch=1.45,l.sp=0,o.t>1.9&&(o.t=-99,e.wipe("BUSTED",()=>{this.stand=null,e.respawn("Bail money.",80)}))}hud(){let t=this.g,e=t.el,n=t.save.karma,i=this.loot;if(t.txt("karT",`Karma ${n>0?"+":""}${n}`),e.karF.style.left=n<0?50+n/2+"%":"50%",e.karF.style.width=Math.abs(n)/2+"%",e.karF.dataset.bad=n<0?"1":"",i.length){let r=Math.max(...i.map(a=>a.age)),o=Math.max(0,Gi-r);t.txt("loot",`${i.length} stolen \xB7 $${this.worth} \xB7 ${o>0?`${Math.floor(o/60)}:${String(Math.floor(o%60)).padStart(2,"0")}`:"HOT"}`),e.loot.dataset.hot=o<120?"1":""}else t.txt("loot","")}prompt(t){let e=this.stand;if(e?.phase==="cop")return`${t?"PAY":"E"}  Pay off the officer, $${this.bribe}`;if(e?.phase==="call")return`Police in ${Math.max(0,Math.ceil(df-e.t))}. Wait or run?`;if(e)return"";if(this.loot.length&&this.pawnNear())return`${t?"SELL":"E"}  Pawn the jewelry, $${this.worth}`;if(this.target)return"Hand it over...";let n=this.mark();return n?`${t?"":"G  "}Rob ${n.neck&&n.ring?"(necklace and ring)":n.neck?"(necklace)":n.ring?"(ring)":"(cash)"}`:""}};var dl=s=>{let t=new gt(s);return[t.r,t.g,t.b]},kx=[1578e4,14263671,11038533,8014380,5518111].map(dl),Hx=[1511951,3810326,8016424,12159562,5592405,11022878].map(dl),pf=[13777723,3108802,15262936,1908002,14722350,3971679,12606106,5624016,6965914,15235402].map(dl),Gx=[2503242,1710622,6969925,9079434,3812906,11575424].map(dl),Vx=0,Br=class{id=Vx++;x=0;y=0;z=0;h=0;vx=0;vy=0;vz=0;sp=0;phase=Math.random()*9;st="walk";t=0;lie=0;lieDir=1;punch=0;sit=!1;vis=!0;dead=!1;tx=0;tz=0;block=-1;corner=0;dir=1;carry=!1;size=.94+Math.random()*.12;who="";lines=[];cool=0;veh=null;wob=Math.random()*9;keep=!1;hat=0;roll=0;pitch=0;robbed=!1;neck=!1;ring=!1;ko=!1;aim=0;skin=Jt(kx);hair=Jt(Hx);shirt=Jt(pf);pants=Jt(Gx);shoe=[.05,.05,.05];sleeve=Math.random()<.5;shorts=Math.random()<.35;hatc=Jt(pf);bagc=[.95,.12,.05];constructor(){Math.random()<.22&&(this.hat=Math.random()<.4?2:1)}place(t,e,n=.15){this.x=t,this.y=n,this.z=e}knock(t,e,n){this.st!=="down"&&(this.st="down",this.t=0,this.vx=t,this.vz=e,this.vy=n,this.y+=.05,this.lieDir=Math.sin(this.h)*t+Math.cos(this.h)*e>0?1:-1)}get down(){return this.st==="down"}},Wx=[1.25,.8,.16],Xx=[1,1,1],qc=["torso","hips","head","hair","cap","brim","uarm","farm","hand","thigh","shin","shoe","bag","neck","gun"],fl=class{constructor(t,e){this.max=t;let n=(f,y,v)=>{let _=new un(1,1,4,9),S=_.attributes.position;for(let E=0;E<S.count;E++){let A=S.getY(E),I=A>0?0:1,b=dn(f,y,I),M=A>0?(A-.5)*b-b*.4:-v+b*.4+(A+.5)*b;S.setXYZ(E,S.getX(E)*b,M,S.getZ(E)*b)}return _.computeVertexNormals(),_},i=new he,r=new un(.15,.27,6,14);{let f=r.attributes.position;for(let y=0;y<f.count;y++){let v=f.getY(y),_=1.02+.36*qa.smoothstep(v,-.2,.18);f.setXYZ(y,f.getX(y)*_,v,f.getZ(y)*.8)}r.computeVertexNormals()}i.add(r,ht(0,.27,0),[1,1,1]),i.add(new me(.052,.06,.12,9),ht(0,.56,0),[.8,.6,.5]);let o=new he;o.add(new Te(.105,16,12),ht(0,.1,.005,0,.92,1.16,1.02),[1,1,1]),o.add(new Pn(.018,.045,6),ht(0,.09,.115,0,1,1,1,.4),[.95,.9,.9]);for(let f of[-1,1])o.add(new Te(.013,6,5),ht(f*.037,.118,.1),[.02,.02,.02]),o.add(new Te(.02,6,5),ht(f*.098,.1,0),[.95,.9,.9]);o.add(new Vt(.045,.008,.01),ht(0,.042,.1),[.5,.25,.25]);let a=new Te(.115,14,8,0,Math.PI*2,0,1.75);a.applyMatrix4(ht(0,.125,-.012,0,.95,1.03,1.02,-.35));let l=new he;l.add(new Te(.122,14,6,0,Math.PI*2,0,1.45),ht(0,.14,0),[1,1,1]),l.add(new me(.095,.095,.012,14),ht(0,.155,.1,0,1,1,1,.12),[.7,.7,.7]);let c=l.geometry(),h=new me(.2,.2,.014,18);h.translate(0,.155,0);let u=new he;u.add(new Vt(.44,.46,.34),ht(0,.3,-.34),[1,1,1]),u.add(new Vt(.45,.035,.35),ht(0,.46,-.34),[2.2,2.2,2]),u.add(new Vt(.2,.14,.01),ht(0,.27,-.515),[3,5,5]);let p=new un(.135,.07,4,12);p.applyMatrix4(ht(0,.02,0,0,1.1,.95,.82));let d=new he;d.add(new un(.045,.15,4,8),ht(0,-.02,.055,0,1,.9,1,1.57),[1,1,1]);let m=new he;m.add(new vn(.098,.011,6,22),ht(0,.44,.045,0,1,1,1,1.02),[1,1,1]),m.add(new Te(.024,8,6),ht(0,.36,.137),[1.4,1.4,1.5]);let x=new he;x.add(new Vt(.035,.17,.05),ht(0,-.1,.05),[.08,.08,.09]),x.add(new Vt(.035,.05,.11),ht(0,-.03,.09),[.05,.05,.05]);let g={torso:i.geometry(),hips:p,head:o.geometry(),hair:a,cap:c,brim:h,uarm:n(.056,.044,.3),farm:n(.042,.032,.26),hand:new Te(.045,8,6),thigh:n(.085,.06,.45),shin:n(.06,.04,.44),shoe:d.geometry(),bag:u.geometry(),neck:m.geometry(),gun:x.geometry()};for(let f of qc){let y=["torso","head","shoe","bag","neck","gun"].includes(f),v=["uarm","farm","hand","thigh","shin","shoe"].includes(f),_=new sn(g[f],new Ce({roughness:.82,vertexColors:y}),t*(v?2:1));_.setColorAt(0,new gt),_.frustumCulled=!1,_.castShadow=e,this.m[f]=_,this.group.add(_)}}group=new We;m={};n={};A=new $t;B=new $t;D=new $t;R=new $t;q=new nn;e=new qe;s=new P;p=new P;col=new gt;put(t,e,n){let i=this.n[t]++;this.m[t].setMatrixAt(i,e),this.m[t].setColorAt(i,this.col.setRGB(n[0],n[1],n[2]))}jt(t,e,n,i,r,o,a=0){return e.compose(this.p.set(n,i,r),this.q.setFromEuler(this.e.set(o,0,a)),this.s.set(1,1,1)),e.premultiply(t)}update(t,e){for(let i of qc)this.n[i]=0;let n=0;for(let i of t){if(!i.vis||n++>=this.max)continue;let r=i.sp,o=qa.smoothstep(r,2.2,5.5);i.phase+=e*(r<.1?0:3.3+r*1.45),i.lie=ge(i.lie,i.down?1:0,i.down?9:5,e),i.punch>0&&(i.punch-=e*3.2);let a=Math.min(1,r/1.4)*dn(.42,.95,o),l=Math.sin(i.phase),c=Math.abs(Math.cos(i.phase))*.035*Math.min(1,r),h=i.st==="drunk"?Math.sin(i.phase*.5+i.wob)*.16:0;this.e.order="YXZ",this.q.setFromEuler(this.e.set(i.lie*1.5*i.lieDir+i.pitch,i.h,h+i.roll)),this.R.compose(this.p.set(i.x,i.y+i.lie*.16,i.z),this.q,this.s.setScalar(i.size)),this.e.order="XYZ";let u=(i.sit?.12:.92)+c-i.lie*0,p=i.sit?.16:o*.2+(i.punch>0?.12:0),d=this.jt(this.R,this.A,0,u,0,p).clone();this.put("torso",d,i.shirt),this.put("hips",this.jt(this.R,this.D,0,u,0,0),i.pants),i.carry&&this.put("bag",d,i.bagc),i.neck&&this.put("neck",d,Wx);let m=this.jt(d,this.D,0,.6,.012,-p*.8);this.put("head",m,i.skin),i.hat?(this.put("cap",m,i.hatc),i.hat===2&&this.put("brim",m,i.hatc)):this.put("hair",m,i.hair);for(let x of[-1,1]){let g=l*x,f=g*a*.85,y=-dn(.18,1.45,o);if(i.sit&&(f=-1.05,y=-.35),i.down&&(f=-2.2+x*.4,y=-.4),i.punch>0&&x>0){let A=Math.sin(Math.min(1,i.punch)*Math.PI);f=-1.5*A,y=-1.2*(1-A)}i.st==="thief"&&i.carry&&(f=-.9,y=-1.3),(i.st==="angry"||i.st==="brawl")&&(f=-1.2+Math.sin(i.phase*1+x+i.t*9)*.35,y=-1.3),i.st==="robbed"&&(f=-2.75,y=-.35),i.aim>0&&x<0&&(f=-1.52-p,y=-.04),this.jt(d,this.B,x*.19,.44,0,f,x*.07),this.put("uarm",this.B,i.shirt);let v=this.jt(this.B,this.D,0,-.29,0,y);this.put("farm",v,i.sleeve?i.shirt:i.skin),this.jt(v,this.B,0,-.29,0,0),this.put("hand",this.B,i.skin),i.aim>0&&x<0&&this.put("gun",this.B,Xx);let _=-g*a,S=Math.max(0,Math.cos(i.phase+(x>0?0:Math.PI)))*a*1.5+.06;i.sit&&(_=-1.35,S=1.45),i.down&&(_=x*.25,S=.4),this.jt(this.R,this.B,x*.09,u,0,_,i.sit?x*.12:0),this.put("thigh",this.B,i.pants);let E=this.jt(this.B,this.D,0,-.44,0,S);this.put("shin",E,i.shorts?i.skin:i.pants),this.jt(E,this.B,0,-.42,0,.05),this.put("shoe",this.B,i.shoe)}}for(let i of qc){let r=this.m[i];r.count=this.n[i],r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}};var mf="sin-city-eats-v1",Xt=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),qx=["sedan","sedan","taxi","suv","pickup","muscle","limo","super","sedan","suv","scooter"],gf=class{constructor(t,e,n={}){this.root=t;this.hud=e;this.isTouch=matchMedia("(pointer: coarse)").matches;let i=n.hi??!this.isTouch;t.querySelectorAll("[data-h]").forEach(h=>this.el[h.dataset.h]=h),this.e=new al(this.el.view,i),this.crowd=new fl(i?140:90,i),this.e.scene.add(this.crowd.group,this.wheels.mesh),this.mc=this.el.mini.getContext("2d");let r=new me(1.7,1.7,90,28,1,!0);r.translate(0,45,0);let o=r.attributes.position,a=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let u=1-o.getY(h)/90;a.fill(u*u,h*3,h*3+3)}r.setAttribute("color",new ye(a,3)),this.beam=new Kt(r,new se({vertexColors:!0,transparent:!0,opacity:.55,blending:bn,depthWrite:!1,side:Oe,fog:!1})),this.beam.visible=!1;let l=new Kt(new vn(1.75,.09,6,40).rotateX(Math.PI/2),new se);l.position.y=.12,l.name="ring",this.beam.add(l);let c=new Pn(.34,1.1,4);c.rotateX(Math.PI/2),c.scale(1,.4,1),this.arrow=new Kt(c,new se({color:new gt(.2,1.6,1.1),fog:!1})),this.blobs=new sn(new yn(1,1).rotateX(-Math.PI/2),new se({color:0,transparent:!0,opacity:.55,depthWrite:!1,alphaMap:Zx(),polygonOffset:!0,polygonOffsetFactor:-10,polygonOffsetUnits:-10}),80),this.blobs.frustumCulled=!1,this.e.scene.add(this.beam,this.arrow,this.blobs);try{let h=JSON.parse(localStorage.getItem(mf)||"");h&&typeof h.cash=="number"&&(this.save={...this.save,...h})}catch{}this.me.shirt=[.9,.12,.05],this.me.pants=[.05,.06,.09],this.me.hat=1,this.me.hatc=[.9,.12,.05],this.me.shorts=!1,this.me.sleeve=!1,this.me.hair=[.02,.015,.01],this.me.size=1,this.me.st="player",this.me.skin=[.6,.36,.22],this.bind()}e;city;snd=new ll;crowd;wheels=new hl(300);vs=[];hs=[];me=new Br;car=null;state="loading";t=0;yaw=0;pit=.2;look=0;hp=100;stam=1;order=null;nextOrder=2;heat=0;unseen=0;bust=0;weather="clear";wt=50;shake=0;fade=0;fadeMsg="";fadeFn=null;busy=0;thief=null;thiefT=18;havoc=14;combo=0;spawnT=0;hurt=0;skipN=0;save={cash:0,done:0,stars:0,best:0,up:{},karma:0,loot:[]};crime=new ul(this);keys=new Set;touch={x:0,y:0,gas:!1,brake:!1,a:!1,b:!1};isTouch=!1;map=Gr[0];bigMap=!1;el={};mc;bub=[];raf=0;last=0;off=[];beam;arrow;blobs;cd=6;routeT=0;route=[];toastT=0;hornT=0;crT=-9;cy=0;inCarLook=0;async load(t){this.state="loading",this.hud.state("loading"),await new Promise(o=>setTimeout(o,60));try{await Promise.all([document.fonts.load("40px Bungee"),document.fonts.load('600 40px "Barlow Condensed"')])}catch{}this.vs.forEach(o=>this.e.scene.remove(o.root)),this.vs=[],this.hs=[],this.car=null,this.order=null,this.thief=null,this.clearBub(),this.heat=0,this.crime.reset(),this.map=Gr.find(o=>o.id===t)||Gr[0],this.city=new el(this.map,this.e.hi),this.e.setCity(this.city),this.weather="clear",this.wt=45+Math.random()*50,this.e.rain=this.e.dust=0;let e=this.city.valet,n=this.city.shops[0];this.me.place(n.x,n.z),this.me.h=Math.atan2(n.nx,n.nz),this.me.vis=!0,this.me.sit=!1,this.me.st="player",this.me.carry=!1,this.yaw=this.me.h,this.hp=100;for(let o of this.city.pads){let a=this.add("heli",Jt([14211284,11540514,1788810]));a.place(o.x,o.z,Math.random()*6,.15),a.keep=!0,a.driver=!1}e.slice(0,14).forEach((o,a)=>{let l=this.add(a%3?"super":"muscle",Jt([16734720,15254784,12586780,1549146,5905328,15790320]));l.place(o.x,o.z,o.h,.17),l.keep=!0,l.mode="parked",l.driver=!1});let i=this.add("beater",7311238),r=n.x+n.nx*5.6;i.place(r,n.z+n.nz*5.6,Math.PI/2*(n.nz>0?1:-1)),i.mode="parked",i.driver=!1,i.keep=!0;for(let o=0;o<420;o++)this.populate(!0);this.cy=0,this.state="menu",this.hud.state("menu"),this.hud.save(this.save),this.raf||(this.last=performance.now(),this.loop(this.last))}play(){this.snd.start(),this.state==="menu"&&(this.cd=1.5),this.state="play",this.hud.state("play"),this.nextOrder=Math.min(this.nextOrder,2),!this.save.done&&!this.order&&this.toast("That sad hatchback is yours. So is everything else, if you are quick.",6)}pause(){this.state==="play"&&(this.state="pause",this.hud.state("pause"),this.persist(),document.exitPointerLock?.(),this.snd.update({rpm:0,on:!1,heli:!1,siren:0,rain:0,skid:0,inCar:!1,t:0}))}buy(t){let e=sh.find(i=>i.id===t),n=this.save.up[t]||0;n<3&&this.save.cash>=e.cost[n]&&(this.save.cash-=e.cost[n],this.save.up={...this.save.up,[t]:n+1},this.snd.cash(),this.persist())}up(t){return this.save.up[t]||0}persist(){this.save={...this.save};try{localStorage.setItem(mf,JSON.stringify(this.save))}catch{}this.hud.save(this.save)}add(t,e){let n=new Hi(t,e);return this.vs.push(n),this.e.scene.add(n.root),n}bind(){let t=(m,x,g,f)=>{m.addEventListener(x,g,f),this.off.push(()=>m.removeEventListener(x,g,f))};t(window,"keydown",m=>{if(this.state!=="play"){m.code==="Escape"&&this.state==="pause"&&this.play();return}if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(m.code)&&m.preventDefault(),m.repeat)return;this.keys.add(m.code);let x=m.code;(x==="KeyE"||x==="Enter")&&this.use(),x==="KeyF"&&this.punch(),x==="KeyG"&&this.crime.rob(),x==="KeyX"&&this.crime.shoot(),x==="KeyH"&&this.horn(),x==="KeyR"&&(this.snd.radio=!this.snd.radio),x==="KeyY"&&this.accept(),x==="KeyN"&&this.skip(),x==="KeyM"&&this.toggleMap(),(x==="Escape"||x==="KeyP")&&this.pause()}),t(window,"keyup",m=>this.keys.delete(m.code)),t(window,"blur",()=>{this.keys.clear(),this.pause()}),t(document,"visibilitychange",()=>{document.hidden&&this.pause()}),t(window,"resize",()=>this.e.resize());let e=this.el.view,n=-1,i=0,r=0,o=(m,x,g)=>{this.yaw=Ye(this.yaw-m*g),this.pit=ne(this.pit+x*g*.8,-.35,1.25),this.look=1.8};t(e,"pointerdown",m=>{if(this.state==="play"){if(m.pointerType==="mouse"){if(document.pointerLockElement){m.button===0&&!this.car&&this.punch(),m.button===2&&this.crime.shoot();return}try{e.requestPointerLock()?.catch?.(()=>{})}catch{}}n=m.pointerId,i=m.clientX,r=m.clientY}}),t(window,"pointermove",m=>{this.state==="play"&&(document.pointerLockElement?o(ne(m.movementX,-120,120),ne(m.movementY,-120,120),.0024):m.pointerId===n&&(o(m.clientX-i,m.clientY-r,.0062),i=m.clientX,r=m.clientY))});let a=m=>{m.pointerId===n&&(n=-1)};t(window,"pointerup",a),t(window,"pointercancel",a);let l=this.el.stick,c=this.el.nub,h=-1,u=m=>{let x=l.getBoundingClientRect(),g=x.width/2,f=(m.clientX-x.left-g)/(g*.8),y=(m.clientY-x.top-g)/(g*.8),v=Math.hypot(f,y);v>1&&(f/=v,y/=v),this.touch.x=f,this.touch.y=-y,c.style.transform=`translate(${f*g*.6}px,${y*g*.6}px)`};t(l,"pointerdown",m=>{h=m.pointerId;try{l.setPointerCapture(h)}catch{}u(m)}),t(l,"pointermove",m=>{m.pointerId===h&&u(m)});let p=m=>{m.pointerId===h&&(h=-1,this.touch.x=this.touch.y=0,c.style.transform="")};t(l,"pointerup",p),t(l,"pointercancel",p);let d=(m,x,g)=>{let f=this.el[m];t(f,"pointerdown",v=>{v.preventDefault(),this.touch[x]=!0,f.dataset.on="1";try{f.setPointerCapture(v.pointerId)}catch{}g?.()});let y=()=>{this.touch[x]=!1,delete f.dataset.on};t(f,"pointerup",y),t(f,"pointercancel",y)};d("bGas","gas",()=>{this.car||this.punch()}),d("bBrake","brake"),d("bA","a",()=>{this.car||this.crime.rob()}),t(this.el.bUse,"click",()=>this.use()),t(this.el.bHorn,"click",()=>this.car?this.horn():this.crime.shoot()),t(this.el.yes,"click",()=>this.accept()),t(this.el.no,"click",()=>this.skip()),t(this.el.mini,"click",()=>this.toggleMap()),t(this.el.big,"click",()=>this.toggleMap()),t(Yx(this),"contextmenu",m=>m.preventDefault())}dispose(){cancelAnimationFrame(this.raf),this.raf=-1,this.off.forEach(t=>t()),this.city?.dispose(),this.e.r.dispose(),this.e.r.domElement.remove(),this.snd.ctx?.close()}loop=t=>{this.raf=requestAnimationFrame(this.loop);let e=Math.min(.05,(t-this.last)/1e3),n=(t-this.last)/1e3;this.last=t,this.frame(e,n)};frame(t,e=t){this.state==="loading"||!this.city||(this.state!=="pause"&&(this.tick(t),this.draw(t)),this.e.render(e))}k(...t){return t.some(e=>this.keys.has(e))}axes(){let t=this.touch,e=(this.k("KeyD","ArrowRight")?1:0)-(this.k("KeyA","ArrowLeft")?1:0),n=(this.k("KeyW","ArrowUp")?1:0)-(this.k("KeyS","ArrowDown")?1:0);return Math.abs(t.x)+Math.abs(t.y)>.08&&(e=t.x,n=t.y),{x:e,y:n}}get px(){return this.car?this.car.x:this.me.x}get pz(){return this.car?this.car.z:this.me.z}get py(){return this.car?this.car.y:this.me.y}get pos(){return{x:this.px,z:this.pz}}toggleMap(){this.bigMap=!this.bigMap,this.el.big.dataset.on=this.bigMap?"1":"",this.bigMap&&this.drawBig()}toast(t,e=3.5){this.el.toast.textContent=t,this.el.toast.dataset.on="1",this.toastT=e}say(t,e,n=2.6){if(Xt(t,this.pos)>45)return;let i=this.bub.find(o=>o.h===t);if(i){i.el.textContent=e,i.t=n;return}if(this.bub.length>5)return;let r=document.createElement("div");r.className="sce-bub",r.textContent=e,this.el.bubs.appendChild(r),this.bub.push({el:r,h:t,t:n})}clearBub(){this.bub.forEach(t=>t.el.remove()),this.bub=[]}offer(){let t=this.city,e=t.shops.map(p=>({s:p,d:Xt(p,this.pos)})).filter(p=>p.d>25).sort((p,d)=>p.d-d.d),n=this.save.done<1,i=(n?e[0]:e[Math.floor(Math.random()*Math.min(5,e.length))]).s,r=Jt(i.r.foods),o=this.save.done>1&&t.roofs.length>0&&Math.random()<.16,a=(o?t.roofs:t.fronts).map(p=>({f:p,d:Xt(p,i)})).filter(p=>n?p.d>110&&p.d<260:p.d>170&&p.d<640),l=(a.length?Jt(a):{f:Jt(t.fronts),d:300}).f,c=Jt(o?eh:th),h=this.len(t.route(i.x,i.z,l.x,l.z)),u=Math.round((h/11+26+(o?45:0))*c.tight*(n?1.4:1));this.order={shop:i,food:r,c,to:l,stage:"offer",time:u,limit:u,pay:Math.round((12+h*.055)*c.pay),q:100,temp:100,roof:o,dist:h,ttl:14},this.snd.phone(),this.paintOrder()}len(t){let e=0;for(let n=1;n<t.length;n++)e+=Xt(t[n],t[n-1]);return e}accept(){let t=this.order;t?.stage==="offer"&&(t.stage="pickup",this.routeT=0,this.paintOrder(),this.toast(`Pick up at ${t.shop.r.name}`))}skip(){this.order?.stage==="offer"&&(this.order=null,this.nextOrder=3,this.paintOrder())}fail(t){this.order=null,this.combo=0,this.me.carry=!1,this.thief&&(this.thief.carry=!1,this.thief.st="flee",this.thief=null),this.nextOrder=5,this.snd.bad(),this.toast(t,5),this.paintOrder()}pickup(){let t=this.order;t.stage="deliver",t.time=t.limit,t.temp=t.q=100,this.me.carry=!0,this.routeT=0,this.thiefT=16+Math.random()*16,this.snd.phone(),this.toast(t.roof?"Hot food. Rooftop drop: you need a helicopter.":"Hot food. Clock is running."),t.c.heat&&(this.addHeat(t.c.heat),this.toast("That bag is heavier than food. The cops noticed.",5)),this.paintOrder()}deliver(){let t=this.order,e=t.time<0,n=t.q*.45+t.temp*.25+(e?Math.max(0,14+t.time*.5):30),i=n>86?5:n>70?4:n>52?3:n>34?2:1;this.combo=i>=4?this.combo+1:0;let r=Math.round(t.pay*[0,0,.1,.35,.7,1.1][i]*ne(1+this.save.karma/200,.5,1.5)),o=this.combo>1?Math.round(t.pay*Math.min(.8,.1*this.combo)):0,a=t.pay+r+o;!e&&i>=4&&this.crime.karma(i===5?10:6,"happy customer");let l=this.save;l.cash+=a,l.done++,l.stars+=i,l.best=Math.max(l.best,a),this.me.carry=!1,this.order=null,this.nextOrder=5,this.snd.cash(),this.persist();let c=t.q<45?"It looks like it was in a fight. ":t.temp<35?"It is ice cold. ":e?"It is late. ":"";this.el.rStars.textContent="\u2605\u2605\u2605\u2605\u2605".slice(0,i)+"\u2606\u2606\u2606\u2606\u2606".slice(0,5-i),this.el.rWho.textContent=t.c.who,this.el.rText.textContent="\u201C"+(i>=4?t.c.good:c+t.c.bad)+"\u201D",this.el.rPay.textContent=`$${t.pay} fare  +  $${r} tip`+(o?`  +  $${o} streak x${this.combo}`:""),this.el.review.dataset.on="1",setTimeout(()=>{this.el.review.dataset.on=""},5200),this.paintOrder()}spill(t){let e=this.order;e?.stage!=="deliver"||this.thief||(e.q=Math.max(0,e.q-t*(1-.2*this.up("holder"))),t>6&&(this.e.puff(this.px,this.py+1.2,this.pz,{n:9,v:2,up:3,l:1.2,s:.18,g:9,c:15249482}),this.el.food.dataset.hit="1",setTimeout(()=>{this.el.food.dataset.hit=""},300)),e.q<=0&&this.fail("The food is now a stain. Order lost."))}crushed(t){let e=this.order;e&&this.t-this.crT>.9&&t>3.5&&(this.crT=this.t)&&this.spill(Math.max(0,t-3)*1.35*e.food.crush)}addHeat(t){let e=Math.ceil(this.heat);this.heat=Math.min(5,this.heat+t),this.unseen=0,Math.ceil(this.heat)>e&&!e&&this.toast("Wanted. Lose them before the food gets cold.")}seen(t=45){return this.vs.some(e=>(e.mode==="cop"||e.s.id==="police")&&e.mode!=="player"&&Xt(e,this.pos)<t)}nearVeh(){let t=null,e=9;for(let n of this.vs)if(!(n.dead||Math.abs(n.y-this.me.y)>2))for(let i of n.circles()){let r=Math.hypot(i.x-this.me.x,i.z-this.me.z)-i.r;r<1.7&&r<e&&(e=r,t=n)}return t}use(){if(this.busy>0||this.fade>0||this.state!=="play"||this.crime.use())return;if(this.car){let i=this.car;if(i.heli&&i.y>this.city.height(i.x,i.z,i.y)+2.5){this.toast("Land it first.");return}if(i.speed>9){this.toast("Slow down first.");return}this.exit();return}if(this.me.down)return;let t=this.nearVeh();if(!t)return;let e=t.driver&&t.mode!=="parked";if(this.busy=e?.55:.25,e){let i=t.s.W/2+.9,r=this.human(t.x+Math.cos(t.h)*i,t.z-Math.sin(t.h)*i,t.mode==="cop"?"cop":Math.random()<.4?"brawl":"angry");r.h=this.me.h,r.t=0,this.say(r,Jt(t.mode==="cop"?$e.cop:$e.carjack)),this.addHeat(t.s.id==="police"?2.2:this.seen()?1.4:Math.random()<.55?.8:.3)}else t.s.id!=="beater"&&!t.mission&&this.addHeat(t.heli?1.6:this.seen()?1:t.keep?.7:.25);t.mission=1,this.car=t,t.mode="player",t.driver=!0,t.turn=null,t.siren=!1,t.keep=!0,t.lights(!0);let n=this.me;n.sit=!0,n.vis=t.s.kind==="moto",this.look=0,this.snd.tone(200,.12,"square",.12,0,80),this.toast(t.s.name,2)}exit(){let t=this.car,e=this.me,n=this.city;this.car=null,t.mode="idle",t.driver=!1,e.sit=!1,e.vis=!0,e.roll=e.pitch=0;let i=t.s.W/2+.75,r=!1;for(let[o,a]of[[1,0],[-1,0],[1,1],[-1,1],[0,1],[0,-1]]){let l=t.x+Math.cos(t.h)*i*o+Math.sin(t.h)*a*(t.s.L/2+.8),c=t.z-Math.sin(t.h)*i*o+Math.cos(t.h)*a*(t.s.L/2+.8),h=n.height(l,c,t.y+.3);if(!n.hash.solid(l,t.y+1,c)&&h>t.y-2){e.place(l,c,h),r=!0;break}}r||e.place(t.x,t.z,t.y+t.s.H),e.vx=e.vz=e.vy=0,e.st="player",e.h=t.h}punch(){let t=this.me;if(this.car||t.punch>0||t.down||this.state!=="play")return;t.punch=1;let e=null,n=2.1;for(let i of this.hs){if(i.down||Math.abs(i.y-t.y)>1.5)continue;let r=Xt(i,t),o=Math.abs(Ye(Math.atan2(i.x-t.x,i.z-t.z)-t.h));r<n&&(o<1.2||r<.9)&&(e=i,n=r)}if(e){let i=Math.atan2(e.x-t.x,e.z-t.z);t.h=i;let r=e===this.thief;e.knock(Math.sin(i)*4,Math.cos(i)*4,2.4),this.snd.punch(),this.shake=.25,!r&&e.st!=="brawl"&&this.addHeat(this.seen(60)?.8:.2)}else this.snd.hiss(.08,500,.15)}horn(){if(!(this.hornT>0)&&(this.hornT=.5,this.car)){this.snd.horn();for(let t of this.hs)Xt(t,this.pos)<14&&(t.st==="walk"||t.st==="drunk")&&(t.st="flee",t.t=0)}}human(t,e,n){let i=new Br;return i.place(t,e,this.city.ground(t,e)),i.st=n,i.neck=n!=="cop"&&Math.random()<.36,i.ring=n!=="cop"&&Math.random()<.3,n==="cop"&&(i.robbed=!0,i.shirt=[.05,.08,.2],i.pants=[.03,.04,.08],i.hat=1,i.hatc=[.03,.04,.09],i.shorts=!1,i.sleeve=!0),this.hs.push(i),i}wipe(t,e){this.fade>0||(this.fade=3,this.fadeMsg=t,this.fadeFn=e,this.el.cut.dataset.on="1",this.el.cutT.textContent=t,this.snd.bad())}respawn(t,e){let n=Math.min(this.save.cash,Math.round(e*(1-.25*this.up("lawyer"))));this.save.cash-=n,this.persist(),t==="Bail money."&&this.crime.confiscate()&&(t="Bail money, and they kept the jewelry."),this.crime.reset(),this.me.t=9,this.car&&this.exit(),this.order?this.fail(`${t} You lost $${n} and the food.`):this.toast(`${t} You lost $${n}.`,5),this.heat=0,this.hp=100,this.bust=0,this.me.lie=0;let i=this.city,r=i.shops.slice().sort((a,l)=>Xt(a,this.me)-Xt(l,this.me))[1]||i.shops[0];this.me.st="player",this.me.place(r.x,r.z),this.me.vx=this.me.vz=this.me.vy=0,this.yaw=this.me.h=Math.atan2(r.nx,r.nz);for(let a of this.vs)(a.mode==="cop"||a.mode==="chase")&&(a.life=999);this.hs=this.hs.filter(a=>a.st!=="cop"&&a.st!=="bigcop"&&a.st!=="brawl");let o=this.vs.find(a=>a.s.id==="beater");o&&(o.place(r.x+r.nx*5.6,r.z+r.nz*5.6,Math.PI/2),o.vx=o.vz=0,o.hp=100,o.dead=!1,o.mode="idle")}populate(t=!1){let e=this.city,n=this.pos,i=this.map,r=this.e.hi?1:.62,o=this.vs.filter(l=>!l.keep),a=t?25:95;if(o.length<i.traffic*r){let l=pl(e.rx,n.x),c=pl(e.rz,n.z),h=l[Math.floor(Math.random()*l.length)],u=c[Math.floor(Math.random()*c.length)],p=Math.random()<.55,d=p?h:h+1,m=p?u+1:u;if(d<e.rx.length&&m<e.rz.length){let x=e.node(h,u),g=e.node(d,m),f=.25+Math.random()*.5,y=Math.random()<.5?1:-1,v=p?e.rx[h]:e.rz[u],_=p?0:y,S=p?y:0,E=!v.main&&Math.random()<.3,A=v.main&&Math.random()<.5?1:0,I=E?v.w/2-1.25:this.lane(v,A),b=x.x+(g.x-x.x)*f-S*I,M=x.z+(g.z-x.z)*f+_*I,C=Math.hypot(b-n.x,M-n.z),F=!t&&C<170&&Math.abs(Ye(Math.atan2(b-this.e.cam.position.x,M-this.e.cam.position.z)-this.yaw))<.75;if(C>a&&C<230&&!F&&this.vs.every(B=>Math.hypot(B.x-b,B.z-M)>10)){let B=Math.random()<.06,L=B?"police":Jt(qx);if(L==="super"&&Math.random()<.5)return;let N=this.add(L,L==="taxi"?16757760:L==="police"?789776:L==="limo"?15790318:L==="super"?Jt([16734720,15254784,1549146,5905328]):L==="scooter"?3715232:Jt(ff));N.place(b,M,Math.atan2(_,S)),N.dx=_,N.dz=S,N.lane=A,y>0?(N.i=d,N.j=m):(N.i=h,N.j=u),E?(N.mode="parked",N.driver=!1,N.lights(!1)):(N.mode="traffic",N.reckless=!B&&Math.random()<.17,N.want=N.reckless?18:9.5+Math.random()*3.5,L==="scooter"&&this.rider(N))}}}if(this.hs.length<i.peds*r){let l=Jt(e.blocks.filter(v=>Math.abs((v.x0+v.x1)/2-n.x)<115&&Math.abs((v.z0+v.z1)/2-n.z)<115));if(!l)return;let c=Math.random(),h=2.6,u=l.x0+h,p=l.x1-h,d=l.z0+h,m=l.z1-h,x=Math.floor(Math.random()*4),g=x===0||x===2?u+c*(p-u):x===1?p:u,f=x===1||x===3?d+c*(m-d):x===0?d:m,y=Math.hypot(g-n.x,f-n.z);if(y>(t?6:42)&&y<112&&!e.hash.solid(g,1,f)){let v=this.human(g,f,Math.random()<(i.kind==="desert"?.08:.17)?"drunk":"walk");v.block=e.blocks.indexOf(l),v.dir=Math.random()<.5?1:-1,v.corner=v.dir>0?(x+1)%4:x,this.corner(v)}}}rider(t){let e=this.human(t.x,t.z,"stand");e.veh=t,e.sit=!0,e.hat=1}corner(t){let e=this.city.blocks[t.block],n=1.8+t.id%5*.45;t.tx=t.corner===0||t.corner===3?e.x0+n:e.x1-n,t.tz=t.corner<2?e.z0+n:e.z1-n}cull(){let t=this.pos;this.vs=this.vs.filter(e=>{if(e.mode==="player"||e.keep&&!(e.mission&&Xt(e,t)>320&&e.s.id!=="beater"&&!e.heli))return!0;let n=Xt(e,t);return n>250||e.life>900&&n>60?(this.e.scene.remove(e.root),this.hs=this.hs.filter(i=>i.veh!==e),!1):!0}),this.hs=this.hs.filter(e=>e===this.thief||e.veh||Xt(e,t)<(e.ko&&e.t>20?25:128))}lane(t,e){return t.main?t.w*(e?.3:.14):3.3}tick(t){this.t+=t;let e=this.state==="play";if(this.busy-=t,this.hornT-=t,this.shake=Math.max(0,this.shake-t*1.6),this.fade>0){let i=this.fade;this.fade-=t,i>1.2&&this.fade<=1.2&&(this.fadeFn?.(),this.fadeFn=null),this.fade<=.4&&(this.el.cut.dataset.on=""),this.fade<0&&(this.fade=0)}this.toastT>0&&(this.toastT-=t)<=0&&(this.el.toast.dataset.on="");let n=Math.max(this.e.rain,this.e.dust*.5);if(e&&(this.wt-=t)<0){let i=Math.random(),r=this.weather==="clear";this.weather=r?this.map.kind==="desert"?i<.65?"dust":"rain":i<.8?"rain":"dust":"clear",this.wt=this.weather==="clear"?110+Math.random()*130:35+Math.random()*30,this.weather!=="clear"&&this.toast(this.weather==="rain"?"Rain in Vegas? Roads are getting slick.":"Dust storm. Good luck seeing anything.")}if((this.spawnT-=t)<0){this.spawnT=.12;for(let i=0;i<4;i++)this.populate();this.cull()}e&&(this.car?this.driveMe(t,n):this.walkMe(t));for(let i of this.vs)if(i.mode!=="player"){if(i.mode==="traffic"?this.traffic(i,t):i.mode==="chase"||i.mode==="cop"?this.pursue(i,t,n):(i.mode==="idle"||i.heli)&&i.coast(t,this.city),i.mode!=="traffic"&&i.mode!=="parked"){let r=i.hitStatic(this.city);r>4&&(i.hp-=r*.8,Xt(i,this.pos)<60&&this.snd.crash(ne(r/40,.05,.4)))}i.life>0&&i.life<900&&i.mode==="idle"&&i.driver&&(i.life-=t)<=0&&this.react(i)}this.vehHits(),this.people(t),this.city.stepProps(t);{let i=[];for(let r of this.vs)if(r.mode!=="parked"&&r.mode!=="traffic"&&r.y<1.2&&r.speed>2)for(let o of r.circles())this.city.smash(o.x,o.z,o.r,r.vx,r.vz,i);for(let r of i)Xt(r,this.pos)<60&&this.snd.crash(.12),r.k===1&&this.e.puff(r.x,.3,r.z,{n:40,v:.9,up:9,l:1.8,s:.35,g:9,c:10473727}),r.k===2&&this.e.puff(r.x,1,r.z,{n:9,v:2.5,up:4,l:2,s:.22,g:4,c:15262938})}e&&(this.police(t),this.orders(t),this.trouble(t),this.crime.tick(t));for(let i of this.vs){if(i.hp<40&&Math.random()<t*(i.hp<15?22:9)){let r=i.s.L*.36*(i.heli?0:1);this.e.puff(i.x+Math.sin(i.h)*r,i.y+i.s.belt,i.z+Math.cos(i.h)*r,i.hp<15&&Math.random()<.5?{v:.4,up:2,l:.5,s:1.1,c:16742944,k:2.4}:{v:.4,up:2.2,l:1.8,s:1.6,c:2236966})}i.kick>4&&this.e.puff(i.x+Math.sin(i.h)*i.s.L/2,i.y+.5,i.z+Math.cos(i.h)*i.s.L/2,{n:Math.min(16,i.kick),v:4,up:3,l:.5,s:.13,g:12,c:16756816,k:4}),i.kick=0}}walkMe(t){let e=this.me,n=this.city;if(this.hurt>0?this.hurt-=t:this.hp=Math.min(100,this.hp+t*5),e.down){this.body(e,t),e.t>1.6&&this.hp>0&&(e.st="player",e.vx=e.vz=0);return}let{x:i,y:r}=this.axes(),o=Math.min(1,Math.hypot(i,r)),a=(this.k("ShiftLeft","ShiftRight")||this.isTouch&&o>.92)&&this.stam>.02;this.stam=ne(this.stam+t*(a&&o>.1?-.09:.2),0,1);let l=o*(a?7.4*(1+.1*this.up("shoes")):3.6);if(o>.05&&this.busy<=0){let h=this.yaw+Math.atan2(-i,r);e.h+=Ye(h-e.h)*(1-Math.exp(-12*t)),e.vx=ge(e.vx,Math.sin(e.h)*l,11,t),e.vz=ge(e.vz,Math.cos(e.h)*l,11,t)}else e.vx=ge(e.vx,0,13,t),e.vz=ge(e.vz,0,13,t);let c=n.height(e.x,e.z,e.y);(this.k("Space")||this.touch.brake)&&e.y<=c+.05&&(e.vy=5.2),this.fall(e,t,c),e.x+=e.vx*t,e.z+=e.vz*t,n.hash.push(e,e.y,.36,{nx:0,nz:0}),n.clampPos(e),e.sp=Math.hypot(e.vx,e.vz)}fall(t,e,n){t.vy-=15*e;let i=t.vy;t.y+=t.vy*e,(t.y<=n||i<=0&&t.y-n<.22)&&(t===this.me&&i<-11&&(this.harm((-i-9)*9),this.crushed(-i*1.4),t.knock(t.vx,t.vz,1)),t.y=n,t.vy=Math.max(0,t.vy))}body(t,e){if(t.t+=e,t.sp=0,this.fall(t,e,this.city.height(t.x,t.z,t.y)),t.vy<=0&&t.y<=this.city.height(t.x,t.z,t.y)+.05){let n=Math.exp(-4*e);t.vx*=n,t.vz*=n}t.x+=t.vx*e,t.z+=t.vz*e,this.city.hash.push(t,t.y,.4,{nx:0,nz:0})}harm(t){this.fade>0||(this.hp-=t,this.hurt=5,this.el.hurt.style.opacity="0.8",setTimeout(()=>{this.el.hurt.style.opacity="0"},120),this.hp<=0&&this.wipe("SCRAPED OFF THE STRIP",()=>this.respawn("Hospital bill.",60)))}driveMe(t,e){let n=this.car,i=this.touch,r=this.axes(),o=this.city;if(this.hurt>0?this.hurt-=t:this.hp=Math.min(100,this.hp+t*3),n.heli){let u=(this.k("Space")||i.gas?1:0)-(this.k("ShiftLeft","ShiftRight","KeyC","ControlLeft")||i.brake?1:0);n.fly(t,r.y,-r.x,u,o)}else{let u=this.isTouch?i.gas?1:i.brake?-1:0:r.y;this.isTouch&&!u&&!Math.abs(i.y)&&(u=r.y),n.hp<=0&&(u=0),n.drive(t,u,-r.x,this.k("Space")||i.a,e,o),n.slip>3&&Math.random()<.6&&this.e.puff(n.x-Math.sin(n.h)*1.3,.25,n.z-Math.cos(n.h)*1.3,{v:.5,up:.7,l:.9,s:1.5,c:this.city.ground(n.x,n.z)<0?10516560:9079442})}let a=n.hitStatic(o);a>2.5&&this.bang(a),n.hp<=0&&!n.dead&&(n.dead=!0,this.toast("That ride is finished. Bail out!",4),this.e.puff(n.x,1,n.z,{n:20,v:3,up:4,l:.9,s:2.2,c:16742944,k:2}));let l=Math.abs(n.lat),c=this.order;c?.stage==="deliver"&&l>9&&this.spill((l-9)*.32*c.food.spill*t);let h=this.me;h.x=n.x,h.z=n.z,h.y=n.y+(n.s.seat?n.s.seat-.14:0),h.h=n.h,h.roll=n.roll,n.s.seat&&(h.x-=Math.sin(n.h)*.16,h.z-=Math.cos(n.h)*.16),h.sp=0}bang(t){let e=this.car;if(e.hp-=Math.max(0,t-3)*(e.heli?2.4:.95),this.shake=Math.min(1,this.shake+t*.035),this.snd.crash(ne(t/28,.1,1)),this.crushed(t),t>15&&this.harm((t-15)*1.3),e.s.kind==="moto"&&t>11){let n=e.vx,i=e.vz;this.exit(),this.me.knock(Math.sin(e.h)*t*.45+n*.4,Math.cos(e.h)*t*.45+i*.4,5),this.harm(t*1.2)}}ahead(t){let e=t.turn?Math.sin(t.h):t.dx,n=t.turn?Math.cos(t.h):t.dz,i=7+t.f*1.5,r=99;t.honked=0;let o=(a,l,c,h,u)=>{let p=a-t.x,d=l-t.z,m=p*e+d*n;if(!(m<=0||m>i+6)&&Math.abs(p*n-d*e)<t.s.W/2+h+.25){let x=m-t.s.L/2-c;x<r&&(r=x,t.honked=u)}};for(let a of this.vs)if(a!==t&&Math.abs(a.x-t.x)+Math.abs(a.z-t.z)<44&&a.y<3){let l=Math.abs(Math.sin(a.h)*e+Math.cos(a.h)*n);o(a.x,a.z,l*a.s.L/2+(1-l)*a.s.W/2,l*a.s.W/2+(1-l)*a.s.L/2,a===this.car?1:0)}if(!t.reckless)for(let a of this.hs)!a.veh&&Math.abs(a.x-t.x)+Math.abs(a.z-t.z)<30&&o(a.x,a.z,.3,.5,0);return!this.car&&!t.reckless&&this.me.y<2&&o(this.me.x,this.me.z,.3,.6,1),r}traffic(t,e){let n=this.city,i=t.turn?Math.min(t.want,7):t.want,r=this.ahead(t);if(i=Math.min(i,Math.max(0,(r-1.6)*1.1)),!t.turn){let a=n.node(t.i,t.j),l=(a.x-t.x)*t.dx+(a.z-t.z)*t.dz,c=t.dz?n.rz[t.j]:n.rx[t.i],h=l-c.w/2-5.6-t.s.L/2,u=n.light(t.i,t.j,!!t.dz,this.t);h>-1&&h<34&&(u===2||u===1&&h>6)&&!(t.reckless&&r>12)&&(i=Math.min(i,h<.6?0:2+h*.5)),l<26&&(i=Math.min(i,9+l*.15)),l<=c.w/2&&this.turn(t,a,c.w/2)}t.f+=ne(i-t.f,-16*e,4.6*e),t.f<.3?(t.wait+=e,t.honked&&t.wait>2.2&&t.wait<2.3&&(Xt(t,this.pos)<40&&this.snd.horn(.05),t.wait=2.4),t.wait>16&&!t.honked&&(t.life=999)):t.wait=0,t.life>900&&Xt(t,this.pos)<60&&(t.life=0);let o=t.turn;if(o){o.t+=t.f*e/o.len;let a=Math.min(1,o.t),l=1-a,c=o.p,h=l*l*c[0]+2*l*a*c[2]+a*a*c[4],u=l*l*c[1]+2*l*a*c[3]+a*a*c[5],p=2*l*(c[2]-c[0])+2*a*(c[4]-c[2]),d=2*l*(c[3]-c[1])+2*a*(c[5]-c[3]),m=Math.atan2(p,d);t.steer=ne(Ye(m-t.h)*20,-1,1),t.h=m,t.x=h,t.z=u,a>=1&&(t.dx=o.dx,t.dz=o.dz,t.i+=o.dx,t.j+=o.dz,t.turn=null,t.h=Math.atan2(t.dx,t.dz))}else{let a=t.dz?n.rx[t.i]:n.rz[t.j],l=this.lane(a,t.lane),c=t.reckless?Math.sin(this.t*1.3+t.id)*.9:0;t.x+=t.dx*t.f*e,t.z+=t.dz*t.f*e,t.dz?t.x=ge(t.x,a.c-t.dz*(l+c),1.6,e):t.z=ge(t.z,a.c+t.dx*(l+c),1.6,e),t.h+=Ye(Math.atan2(t.dx,t.dz)-t.h)*Math.min(1,e*6),t.steer*=.9}t.vx=Math.sin(t.h)*t.f,t.vz=Math.cos(t.h)*t.f,t.y=0}turn(t,e,n){let i=this.city,r=[[t.dx,t.dz],[-t.dz,t.dx],[t.dz,-t.dx]].filter(([y,v])=>i.rx[t.i+y]&&i.rz[t.j+v]),o=r.length?r[0][0]===t.dx&&r[0][1]===t.dz&&Math.random()<.6?r[0]:Jt(r):[-t.dx,-t.dz],[a,l]=o,c=a===t.dx&&l===t.dz,h=l?i.rx[t.i]:i.rz[t.j];h.main?c||(t.lane=a===-t.dz&&l===t.dx?1:0):t.lane=0;let u=this.lane(h,t.lane),p=t.dz?i.rx[t.i]:i.rz[t.j],d=c?n:p.w/2+.5,m=e.x+a*d-l*u,x=e.z+l*d+a*u,g=c?(t.x+m)/2:t.dz?t.x:m,f=c?(t.z+x)/2:t.dz?x:t.z;t.turn={p:[t.x,t.z,g,f,m,x],t:0,len:Math.max(4,Math.hypot(m-t.x,x-t.z)*(c?1:1.12)),dx:a,dz:l}}steerTo(t,e,n,i,r,o){let a=Ye(Math.atan2(e-t.x,n-t.z)-t.h),l=Math.hypot(e-t.x,n-t.z),c=t.f>i||Math.abs(a)>.7&&t.f>9?-.6:1,h=ne(a*2.2,-1,1);l<5&&(c=t.f>3?-1:.2),t.f<1.2&&c>0&&t.rev<=0?(t.stuck+=r,t.stuck>1.1&&(t.rev=1.1,t.stuck=0)):t.stuck=0,t.rev>0&&(t.rev-=r,c=-1,h=-h),t.drive(r,c,h,!1,o,this.city)}pursue(t,e,n){let i=this.pos,r=Xt(t,i);if(t.life+=e,t.hp<=0||t.mode==="chase"&&t.life>26){t.mode="idle",t.driver=!1,t.siren=!1,t.life=0;return}if(t.life>900){t.siren=!1,t.drive(e,t.f>8?0:.5,0,!1,n,this.city);return}let o=i.x,a=i.z;if(r>34||!this.city.hash.los(t.x,t.z,i.x,i.z)){let l=this.city.route(t.x,t.z,i.x,i.z),c=1;for(;c<l.length-1&&Math.hypot(l[c].x-t.x,l[c].z-t.z)<13;)c++;o=l[c].x,a=l[c].z}else this.car&&(o+=this.car.vx*.35,a+=this.car.vz*.35);if(t.mode==="cop"&&!this.car&&r<13){if(t.drive(e,t.f>1?-1:0,0,!0,n,this.city),!t.officer&&t.f<4){t.officer=!0;let l=this.human(t.x+Math.cos(t.h)*1.9,t.z-Math.sin(t.h)*1.9,"cop");this.say(l,Jt($e.cop))}return}this.steerTo(t,o,a,t.mode==="cop"?24+this.heat*4:25,e,n)}react(t){let e=Math.random();if(t.life=0,e<.4)t.mode="chase",t.life=0,this.say(t,Jt($e.rage),3);else if(e<.72){t.driver=!1;let n=this.human(t.x+Math.cos(t.h)*1.8,t.z-Math.sin(t.h)*1.8,e<.6?"brawl":"angry");this.say(n,Jt(e<.6?$e.brawl:$e.bump))}else t.driver=!1}vehHits(){let t=this.vs;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let i=t[e],r=t[n],o=(i.s.L+r.s.L)/2+.6;if(Math.abs(i.x-r.x)>o||Math.abs(i.z-r.z)>o||Math.abs(i.y-r.y)>1.5||i.mode==="traffic"&&r.mode==="traffic"||i.mode==="parked"&&r.mode==="parked")continue;let a=0;for(let l of i.circles())for(let c of r.circles()){let h=c.x-l.x,u=c.z-l.z,p=l.r+c.r,d=h*h+u*u;if(d>=p*p||d<1e-6)continue;let m=Math.sqrt(d),x=h/m,g=u/m,f=p-m,y=i.s.mass,v=r.s.mass,_=v/(y+v);i.x-=x*f*_*.5,i.z-=g*f*_*.5,r.x+=x*f*(1-_)*.5,r.z+=g*f*(1-_)*.5;let S=(r.vx-i.vx)*x+(r.vz-i.vz)*g;if(S<0){let E=-S*1.25;i.vx-=x*E*_,i.vz-=g*E*_,r.vx+=x*E*(1-_),r.vz+=g*E*(1-_),a=Math.max(a,-S);let A=(I,b)=>(Math.sin(I)*g-Math.cos(I)*x)*b;i.spin+=ne(A(i.h,l.k)*E*_*.1,-1.5,1.5),r.spin-=ne(A(r.h,c.k)*E*(1-_)*.1,-1.5,1.5)}}if(a>1.5)for(let[l,c]of[[i,r],[r,i]]){if(l.mode==="traffic"||l.mode==="parked"){let h=l.mode;l.mode="idle",l.turn=null,h==="traffic"&&l.driver&&(l.life=1.2)}l.hp-=Math.max(0,a-3)*(l===this.car?0:.8),l.kick=Math.max(l.kick,a),l===this.car&&(a>2.5&&this.bang(a*.8),c.s.id==="police"&&a>3&&l.speed>c.speed+2?this.addHeat(.5):a>9&&this.seen(50)&&this.addHeat(.3))}}}people(t){let e=this.city,n=this.me,i=this.pos,r=this.vs;for(let o of this.hs){if(o.veh){let a=o.veh;if(a.mode!=="traffic"&&a.mode!=="chase"){o.veh=null,o.sit=!1,o.roll=0,o.st=a.mode==="player"?"angry":"walk",o.block=0,a.mode==="player"?(o.x+=Math.cos(a.h)*1.3,o.z-=Math.sin(a.h)*1.3):o.knock(a.vx,a.vz,3);continue}o.x=a.x-Math.sin(a.h)*.16,o.z=a.z-Math.cos(a.h)*.16,o.y=.64,o.h=a.h;continue}if(o.down)this.body(o,t),o.t>.35&&o.y<e.height(o.x,o.z,o.y)+.1&&!o.ko&&o.t>(o===this.thief?99:3)&&(o.st=Math.random()<.25&&Xt(o,i)<25?"brawl":"flee",o.t=0);else if(o.st==="bigcop"){o.t+=t;continue}else{o.t+=t;let a=o.x,l=o.z,c=0,h=Math.hypot(n.x-o.x,n.z-o.z),u=Math.hypot(i.x-o.x,i.z-o.z),p=!!this.car;if(o.st==="walk"||o.st==="drunk"){if(o.block<0&&(o.block=e.blocks.reduce((d,m,x)=>{let g=Math.hypot((m.x0+m.x1)/2-o.x,(m.z0+m.z1)/2-o.z);return g<d.d?{d:g,i:x}:d},{d:1e9,i:0}).i,this.corner(o)),Math.hypot(o.tx-o.x,o.tz-o.z)<.9&&this.next(o),a=o.tx,l=o.tz,c=o.st==="drunk"?1.05:1.35+o.id%7*.07,o.st==="drunk"){let d=Math.sin(this.t*.5+o.wob)*1.5+Math.sin(this.t*.23+o.wob*2)*.9,m=Math.atan2(a-o.x,l-o.z)+d;a=o.x+Math.sin(m)*3,l=o.z+Math.cos(m)*3,u<12&&Math.random()<t*.12&&this.say(o,Jt($e.drunk))}if(this.car&&u<13&&this.car.speed>8){let d=Math.sin(this.car.h),m=Math.cos(this.car.h),x=o.x-i.x,g=o.z-i.z,f=x*d+g*m,y=x*m-g*d;f>0&&Math.abs(y)<2.6&&o.st!=="drunk"&&(o.x+=m*Math.sign(y||1)*4.2*t,o.z-=d*Math.sign(y||1)*4.2*t,Math.random()<t&&this.say(o,Jt($e.bump)))}}else if(o.st==="flee")a=o.x*2-i.x,l=o.z*2-i.z,c=5,o.t>6&&(o.st="walk",o.block=-1);else if(o.st==="robbed")this.crime.target!==o&&(o.st="flee",o.t=0);else if(o.st==="angry")o.h=Math.atan2(i.x-o.x,i.z-o.z),o.t>6&&(o.st="walk",o.block=-1);else if(o.st==="brawl")a=i.x,l=i.z,c=h>1.1?4.6:0,o.h=Math.atan2(a-o.x,l-o.z),!p&&h<1.4&&(o.cool-=t)<0&&!n.down&&(o.cool=1.3,o.punch=1,this.snd.punch(),this.harm(9),this.spill(7),n.vx+=Math.sin(o.h)*5,n.vz+=Math.cos(o.h)*5),o.t>15&&(o.st="walk",o.block=-1);else if(o.st==="cop")a=i.x,l=i.z,c=6.5,(!this.heat||u>70)&&(o.st="walk",o.block=-1),Math.random()<t*.2&&this.say(o,Jt($e.cop));else if(o.st==="thief")if(this.thief!==o)o.st="flee",o.t=0;else if(o.carry){let d=Math.atan2(o.x-i.x,o.z-i.z);if(o.cool>0)o.cool-=t,d=o.wob;else for(let m of[0,.7,-.7,1.4,-1.4]){let x=d+m;if(!e.hash.solid(o.x+Math.sin(x)*4,1,o.z+Math.cos(x)*4)&&!e.hash.solid(o.x+Math.sin(x)*1.5,1,o.z+Math.cos(x)*1.5)){m&&(o.cool=.7,o.wob=x),d=x;break}}a=o.x+Math.sin(d)*5,l=o.z+Math.cos(d)*5,c=5.7-Math.min(1.4,o.t*.04)}else{a=i.x,l=i.z,c=6.9;let d=p?this.car.s.W/2+1.7:1.15;u<d&&Math.abs(this.py-o.y)<1.5&&!(p&&this.car.speed>3)?(o.carry=!0,o.bagc=n.bagc,n.carry=!1,o.t=0,this.snd.bad(),this.say(o,Jt(o.lines),3),this.toast(`${o.who} stole the food! Get it back!`,4),this.routeT=0):o.t>16&&(o.st="walk",o.block=-1,this.thief=null)}if(c>0){let d=Math.atan2(a-o.x,l-o.z);o.h+=Ye(d-o.h)*(1-Math.exp(-7*t));let m=o.x,x=o.z;o.x+=Math.sin(o.h)*c*t,o.z+=Math.cos(o.h)*c*t,e.hash.push(o,o.y,.34,{nx:0,nz:0})&&o.st==="walk"&&Math.hypot(o.x-m,o.z-x)<c*t*.25&&(o.cool+=t,o.cool>1&&(o.cool=0,this.next(o))),e.clampPos(o)}if(o.sp=c,o.y=ge(o.y,e.height(o.x,o.z,o.y),16,t),!p&&!n.down&&h<.62&&h>.01&&Math.abs(n.y-o.y)<1){let d=(.62-h)/h*.5;o.x+=(o.x-n.x)*d,o.z+=(o.z-n.z)*d,n.x-=(o.x-n.x)*d*.6,n.z-=(o.z-n.z)*d*.6,n.sp>5.5&&(o.st==="walk"||o.st==="drunk")&&(this.say(o,Jt($e.bump)),this.spill(2.5),Math.random()<.25?(o.st="brawl",o.t=0):o.knock(n.vx*.5,n.vz*.5,1.5))}}for(let a of r)if(Math.abs(a.x-o.x)+Math.abs(a.z-o.z)<a.s.L&&Math.abs(a.y-o.y)<1.4)for(let l of a.circles()){let c=o.x-l.x,h=o.z-l.z,u=l.r+.3,p=Math.hypot(c,h);if(p>=u||p<.001)continue;let d=a.speed;o.x=l.x+c/p*u,o.z=l.z+h/p*u,d>3.6&&!o.down&&(o.knock(a.vx*.75+c/p*2,a.vz*.75+h/p*2,2.4+d*.13),Xt(o,i)<50&&this.snd.punch(),a===this.car&&(this.shake=Math.max(this.shake,.25),o!==this.thief&&(this.crime.karma(o.st==="cop"?-8:-5,"hit someone"),this.addHeat(o.st==="cop"?1:this.seen(60)?.7:.25),this.crushed(6))));break}if(o===this.thief&&o.down&&o.carry&&o.t>.25){o.carry=!1;let a=this.order;a&&(a.q=Math.max(5,a.q-8),Xt(o,i)<(this.car?9:4)?this.regain():(o.carry=!0,Xt(o,i)>60&&(o.t=0)))}}if(!this.car&&!n.down&&n.y<40){for(let o of r)if(Math.abs(o.x-n.x)+Math.abs(o.z-n.z)<o.s.L+1&&Math.abs(o.y-n.y)<o.s.H*.8)for(let a of o.circles()){let l=n.x-a.x,c=n.z-a.z,h=a.r+.34,u=Math.hypot(l,c);if(!(u>=h||u<.001)){n.x=a.x+l/u*h,n.z=a.z+c/u*h,o.speed>4.5&&(n.knock(o.vx*.8,o.vz*.8,2.5+o.speed*.14),this.harm(o.speed*2.6),this.crushed(o.speed),this.snd.crash(.4),this.shake=.7);break}}}}regain(){let t=this.thief;this.thief=null,t&&(t.carry=!1),this.me.carry=!0,this.thiefT=24+Math.random()*22,this.routeT=0,this.snd.cash(),this.toast("Food recovered. Slightly chewed.")}next(t){let e=this.city,n=e.blocks[t.block];if(!n){t.block=-1;return}if(Math.random()<(t.st==="drunk"?.6:.42)){let i=t.corner===1||t.corner===2?1:-1,r=t.corner>1?1:-1,o=Math.random()<.5,a=e.blocks.findIndex(l=>l.i===n.i+(o?i:0)&&l.j===n.j+(o?0:r));if(a>=0){t.block=a,t.corner=o?[1,0,3,2][t.corner]:[3,2,1,0][t.corner],this.corner(t);return}}t.corner=(t.corner+t.dir+4)%4,this.corner(t)}police(t){let e=this.pos,n=Math.ceil(this.heat),i=this.vs.filter(a=>a.mode==="cop"&&a.life<900),r=this.car?.heli&&this.py>25,o=999;for(let a of i){let l=Xt(a,e);l<o&&(l<40||this.city.hash.los(a.x,a.z,e.x,e.z))&&(o=l)}for(let a of this.hs)a.st==="cop"&&(o=Math.min(o,Xt(a,e)));if(n){o>(r?40:95)?(this.unseen+=t*(r?1.6:1),this.unseen>(this.crime.manhunt?20:9)&&(this.heat=Math.max(0,this.heat-t*.28),this.heat||(this.toast("You lost them."),i.forEach(c=>c.life=999)))):this.unseen=0;let a=this.vs.find(c=>c.s.id==="police"&&c.mode==="traffic"&&Xt(c,e)<140);if(a&&i.length<n)a.mode="cop",a.siren=!0,a.life=0,a.turn=null;else if(i.length<(this.crime.manhunt?9:Math.min(4,n))&&Math.random()<t*(this.crime.manhunt?4:1.5)){let c=this.city,h=Jt(pl(c.rx,e.x)),u=Jt(pl(c.rz,e.z)),p=c.node(h,u),d=Xt(p,e);if(d>85&&d<190&&this.vs.every(m=>Xt(m,p)>9)){let m=this.add("police",789776);m.place(p.x,p.z,Math.atan2(e.x-p.x,e.z-p.z)),m.mode="cop",m.siren=!0}}let l=this.car?!this.car.heli&&this.car.speed<2&&i.some(c=>Xt(c,e)<7.5):this.hs.some(c=>c.st==="cop"&&Xt(c,e)<1.5&&Math.abs(c.y-this.me.y)<1.5);if(this.bust=ne(this.bust+(l?t/(this.car?3.6:1.3):-t*.7),0,1),this.bust>=1&&!this.fade){let c=40*n;this.wipe("BUSTED",()=>this.respawn("Bail money.",c))}}else this.bust=0}orders(t){let e=this.order;if(!e){(this.nextOrder-=t)<0&&!this.fade&&this.offer();return}if(e.stage==="offer"){(e.ttl-=t)<0&&this.skip();return}let n=this.pos,i=this.car;if(e.stage==="pickup"){Math.hypot(n.x-e.shop.x,n.z-e.shop.z)<(i?7.5:2.8)&&(!i||i.speed<3)&&this.py<3&&this.pickup();return}if(e.time-=t,e.temp=Math.max(0,e.temp-t*(62/e.limit)*e.food.cool*(1-.18*this.up("bag"))),this.thief?.carry){if(e.q-=t*1.7,e.q<=0||Xt(this.thief,n)>150){this.fail(`${this.thief.who} finished your order. Every bite.`);return}}else if(!i&&Xt(e.to,this.me)<2.8&&Math.abs(this.me.y-e.to.y)<2.5&&!this.me.down){this.deliver();return}e.time<-45&&this.fail("Too late. They ordered from somebody else.")}trouble(t){let e=this.pos,n=this.order;if(n?.stage==="deliver"&&!this.thief&&this.py<3&&(!this.car||this.car.speed<6)&&Xt(n.to,e)>14&&(this.thiefT-=t)<0){let i=Jt(nh),r=this.hs.filter(o=>o.st==="walk").find(o=>{let a=Xt(o,e);return a>12&&a<32});if(!r){let o=this.yaw+(Math.random()-.5)*2.4,a=e.x+Math.sin(o)*26,l=e.z+Math.cos(o)*26;if(this.city.hash.solid(a,1,l))return;r=this.human(a,l,"thief")}r.st="thief",r.t=0,r.cool=0,r.who=i.who,r.lines=i.lines,this.thief=r,this.say(r,Jt(["Is that food?","Smells like lunch!","Heyyy, delivery!","You dropping that off... here?"])),this.thiefT=26+Math.random()*20}if((this.havoc-=t)<0){this.havoc=13+Math.random()*16;let i=Math.random();if(i<.4){let r=this.vs.filter(o=>o.mode==="traffic"&&o.s.id!=="police"&&Xt(o,e)<85&&Xt(o,e)>22)[0];r&&!this.car?.heli&&(r.mode="chase",r.life=12,r.turn=null,this.say(r,Jt($e.rage),3))}else if(i<.7&&!this.car){let r=this.hs.find(o=>o.st==="walk"&&Xt(o,e)<22);r&&(r.st="brawl",r.t=4,this.say(r,Jt($e.brawl)))}else for(let r of this.hs.filter(o=>o.st==="walk"&&Xt(o,e)<60).slice(0,4))r.st="drunk",this.say(r,Jt($e.drunk))}}draw(t){let e=this.e,n=e.cam,i=this.car,r=this.city,o=this.px,a=this.py,l=this.pz;if(this.state==="menu"){this.cy+=t*.04;let m=r.rx[r.cfg.mainI].c,x=Math.sin(this.cy)*(r.Z1-r.Z0)*.3;o=m,a=0,l=x+30,n.position.set(m+Math.sin(this.cy*2.1)*9,13+Math.sin(this.cy*3)*4,x),n.lookAt(m+Math.sin(this.cy*1.7)*26,17,x+75)}else{if(this.look-=t,i&&this.look<=0){let F=(i.f<-2&&!i.heli,0);this.yaw+=Ye(i.h+F-this.yaw)*(1-Math.exp(-3.4*t)),this.pit=ge(this.pit,i.heli?.3:.19,2.2,t)}let m=i?i.heli?15:4.6+i.s.L*.72+i.speed*.045:4.3,x=i?i.heli?2.6:i.s.H*.86:1.58,g=Math.cos(this.pit),f=Math.sin(this.pit),y=Math.sin(this.yaw),v=Math.cos(this.yaw),_=i?0:n.aspect<.8?.12:.45,S=o-v*_,E=l+y*_,A=a+x,I=m;for(let F=.5;F<=m;F+=.35){let B=S-y*g*F,L=A+f*F,N=E-v*g*F;if(r.hash.solid(B,L,N)||L<r.ground(B,N)+.2){I=Math.max(.6,F-.45);break}}this.cd=I<this.cd?ge(this.cd,I,22,t):ge(this.cd,I,5,t);let b=this.shake*this.shake*.5;n.position.set(S-y*g*this.cd+(Math.random()-.5)*b,A+f*this.cd+(Math.random()-.5)*b,E-v*g*this.cd+(Math.random()-.5)*b),n.lookAt(S+y*3,A+.1-f*2,E+v*3);let M=n.aspect<.8?74:60,C=M+(i?ne(i.speed*.28,0,15):0);Math.abs(n.fov-C)>.1&&(n.fov=ge(n.fov,C,4,t),n.updateProjectionMatrix())}for(let m of this.vs)m.sync(t,this.t);this.wheels.update(this.vs);let c=this.hs.filter(m=>Xt(m,{x:n.position.x,z:n.position.z})<130);this.crowd.update(this.state==="menu"?c:[this.me,...c],t);let h=this.blobs,u=0;for(let m of this.vs)u<80&&m.y<60&&(zr.position.set(m.x,r.height(m.x,m.z,m.y)+.035,m.z),zr.rotation.set(0,m.h,0),zr.scale.set(m.s.W*1.5,1,m.s.L*1.24),zr.updateMatrix(),h.setMatrixAt(u++,zr.matrix));h.count=u,h.instanceMatrix.needsUpdate=!0;let p=e.spot;if(i&&this.state==="play"){let m=Math.sin(i.h),x=Math.cos(i.h);p.intensity=r.dusk?60:130,p.position.set(i.x+m*i.s.L*.4,i.y+(i.heli?.6:.95),i.z+x*i.s.L*.4),p.target.position.set(i.x+m*18,i.y-(i.heli?9:.6),i.z+x*18)}else p.intensity=0;e.update(t,this.t,o,a,l,this.weather==="rain",this.weather==="dust");let d=this.vs.reduce((m,x)=>x.siren?Math.max(m,1-Xt(x,this.pos)/130):m,0);this.snd.update({rpm:i?.rpm||0,on:!!i&&i.hp>0&&this.state==="play",heli:!!i?.heli,siren:Math.max(0,d),rain:e.rain,skid:i?(i.slip-2.5)/9:0,inCar:!!i&&!i.heli,t:this.t}),this.state==="play"?this.drawHud(t):this.beam.visible=this.arrow.visible=!1}goal(){let t=this.order;return!t||t.stage==="offer"?null:this.thief?.carry?{x:this.thief.x,z:this.thief.z,y:0,col:"#ff3b30"}:t.stage==="pickup"?{x:t.shop.x,z:t.shop.z,y:.15,col:"#ffb52d"}:{x:t.to.x,z:t.to.z,y:t.to.y,col:"#2dffa6"}}txt(t,e){let n=this.el[t];n.textContent!==e&&(n.textContent=e)}paintOrder(){let t=this.order,e=this.el;if(e.order.dataset.st=t?t.stage:"",!t){e.order.dataset.on="";return}e.order.dataset.on="1",this.txt("oHead",t.stage==="offer"?"NEW ORDER":t.stage==="pickup"?"PICK UP":t.roof?"ROOFTOP DROP":"DROP OFF"),this.txt("oFood",t.food.name),this.txt("oFrom",t.stage==="deliver"?t.c.who:t.shop.r.name),this.txt("oNote",t.stage==="pickup"?"Stop at the gold light":"\u201C"+t.c.note+"\u201D"),this.txt("oPay",`$${t.pay} \xB7 ${(t.dist/1609).toFixed(1)} mi${t.roof?" \xB7 HELI ONLY":""}`)}drawHud(t){let e=this.el,n=this.order,i=this.car,r=this.goal(),o=this.save;this.txt("cash","$"+o.cash.toLocaleString()),this.txt("rate",o.done?"\u2605 "+(o.stars/o.done).toFixed(1):"\u2605 NEW");let a=Math.ceil(this.heat);if(this.txt("want",a?"\u2739".repeat(a):""),e.want.dataset.hide=this.unseen>0?"1":"",e.bust.style.opacity=this.bust>0?"1":"0",e.bustF.style.width=this.bust*100+"%",e.hpF.style.width=Math.max(0,this.hp)+"%",e.carHp.style.opacity=i?"1":"0",i&&(e.carF.style.width=Math.max(0,i.hp)+"%",this.txt("spd",String(Math.round(i.speed*2.237)))),e.spdW.style.opacity=i?"1":"0",this.txt("alt",i?.heli?`${Math.round(i.y*3.28)} FT`:"MPH"),n?.stage==="deliver"){let x=Math.max(0,n.time),g=Math.floor(x/60);this.txt("time",n.time<0?"LATE":`${g}:${String(Math.floor(x%60)).padStart(2,"0")}`),e.time.dataset.low=n.time<12?"1":"",e.tempF.style.width=n.temp+"%",e.qF.style.width=n.q+"%",this.txt("tempT",n.temp>70?"Hot":n.temp>40?"Warm":n.temp>15?"Lukewarm":"Sad"),this.txt("qT",this.thief?.carry?"Being eaten":n.q>85?"Perfect":n.q>60?"Shaken":n.q>30?"Crushed":"Abstract")}else n?.stage==="offer"?this.txt("time",Math.ceil(n.ttl)+"s"):this.txt("time","");this.crime.hud();let l=!i&&!this.me.down?this.nearVeh():null,c=this.isTouch,h=this.crime.prompt(c),u=!!this.crime.stand||!!this.crime.target||this.crime.loot.length>0&&!!this.crime.pawnNear();if(this.txt("prompt",h&&(u||!l)?h:l?`${c?"TAKE":"E"}  ${l.driver&&l.mode!=="parked"?"Hijack":l.s.id==="beater"||l.mission?"Drive":"Steal"} ${l.s.name}`:this.thief?.carry&&!i&&Xt(this.thief,this.me)<3?c?"PUNCH!":"F  Punch!":i&&n?.stage==="deliver"&&Xt(n.to,i)<10&&Math.abs(i.y-n.to.y)<3?c?"EXIT and hand it over":"E  Get out and hand it over":""),e.prompt.dataset.on=e.prompt.textContent?"1":"",c){e.pad.dataset.mode=i?i.heli?"heli":"car":"foot";let x=this.crime.stand?.phase==="cop"?"PAY":this.crime.loot.length&&this.crime.pawnNear()&&!this.crime.stand?"SELL":"";this.txt("bUse",x||(i?"EXIT":"TAKE")),e.bUse.dataset.dim=x||i||l?"":"1",this.txt("bA",i?"DRIFT":"ROB"),e.bA.dataset.dim=i||this.crime.mark()?"":"1",this.txt("bHorn",i?"HORN":this.crime.reload>0?"...":"SHOOT"),this.txt("bGas",i?i.heli?"UP":"GAS":"PUNCH"),this.txt("bBrake",i?i.heli?"DOWN":"BRAKE":"JUMP")}if(this.beam.visible=!!r,this.arrow.visible=!!r,r){(this.routeT-=t)<0&&(this.routeT=.4,this.route=this.thief?.carry||i?.heli?[this.pos,r]:this.city.route(this.px,this.pz,r.x,r.z)),this.beam.material.color.set(r.col),this.beam.material.opacity=ne((Math.hypot(r.x-this.px,r.z-this.pz)-3)/45,.07,.5),this.beam.children[0].material.color.set(r.col).multiplyScalar(1.6),this.beam.position.set(r.x,r.y,r.z),this.beam.rotation.y+=t;let g=this.thief?.carry?.4:1;this.beam.scale.set(g,g,g),this.arrow.scale.setScalar(i?1:.55);let f=1;for(;f<this.route.length-1&&Math.hypot(this.route[f].x-this.px,this.route[f].z-this.pz)<14;)f++;let y=this.route[f]||r;this.arrow.position.set(this.px,this.py+(i?i.s.H+1.15:2.3)+Math.sin(this.t*4)*.07,this.pz),this.arrow.rotation.y=Math.atan2(y.x-this.px,y.z-this.pz),this.arrow.material.color.set(r.col).multiplyScalar(1.3),this.txt("dist",Math.round(this.len(this.route))>15?`${Math.round(this.len(this.route)*3.28/10)*10} ft`:"")}else this.route=[],this.txt("dist","");this.miniMap(r);let p=this.e.cam,d=this.el.view.clientWidth,m=this.el.view.clientHeight;this.bub=this.bub.filter(x=>{x.t-=t,Or.set(x.h.x,x.h.y+(x.h instanceof Hi?x.h.s.H+.7:2.15),x.h.z).project(p);let g=Or.z<1&&Math.abs(Or.x)<1.1;return x.el.style.transform=`translate(-50%,-100%) translate(${((Or.x+1)/2*d).toFixed(1)}px,${((1-Or.y)/2*m).toFixed(1)}px)`,x.el.style.opacity=g?"1":"0",x.t<=0?(x.el.remove(),!1):!0})}miniMap(t){let e=this.mc,n=this.city,i=176,r=this.car&&this.car.speed>16?1.25:1.7;e.save(),e.clearRect(0,0,i,i),e.beginPath(),e.arc(i/2,i/2,i/2,0,7),e.clip(),e.fillStyle="#241c22",e.fillRect(0,0,i,i),e.translate(i/2,i*.6),e.rotate(this.yaw+Math.PI),e.scale(r,r),e.translate(-n.mx(this.px),-n.mz(this.pz)),e.drawImage(n.mini,0,0),t&&this.route.length>1&&(e.strokeStyle=t.col,e.lineWidth=4/r,e.lineJoin="round",e.beginPath(),this.route.forEach((l,c)=>c?e.lineTo(n.mx(l.x),n.mz(l.z)):e.moveTo(n.mx(l.x),n.mz(l.z))),e.stroke());let o=(l,c,h,u)=>{e.fillStyle=u,e.beginPath(),e.arc(n.mx(l),n.mz(c),h/r,0,7),e.fill()};for(let l of this.vs)l.mode==="cop"?o(l.x,l.z,5,Math.floor(this.t*6)%2?"#ff4040":"#4a8cff"):l.mode==="chase"&&o(l.x,l.z,4,"#ff8a2d");for(let l of this.hs)l.st==="cop"&&o(l.x,l.z,3.5,"#4a8cff");e.restore();let a=(l,c,h)=>{let u=(l-this.px)*n.miniS*r,p=(c-this.pz)*n.miniS*r,d=this.yaw+Math.PI,m=u*Math.cos(d)-p*Math.sin(d),x=u*Math.sin(d)+p*Math.cos(d)+i*.1,g=Math.hypot(m,x),f=Math.min(1,(i/2-9)/(g||1));e.fillStyle=h,e.strokeStyle="#000",e.lineWidth=2,e.beginPath(),e.arc(i/2+m*f,i/2+x*f,7,0,7),e.fill(),e.stroke()};for(let l of n.pawns)(this.crime.loot.length||Xt(l,this.pos)<90)&&a(l.x,l.z,"#c77dff");t&&a(t.x,t.z,t.col),e.save(),e.translate(i/2,i*.6),e.rotate(Ye(this.yaw-(this.car?this.car.h:this.me.h))),e.fillStyle="#fff",e.strokeStyle="#000",e.lineWidth=2,e.beginPath(),e.moveTo(0,-9),e.lineTo(6.5,7),e.lineTo(0,3.5),e.lineTo(-6.5,7),e.closePath(),e.fill(),e.stroke(),e.restore()}drawBig(){let t=this.el.bigC,e=this.city,n=e.mini;t.width=n.width,t.height=n.height;let i=t.getContext("2d");i.drawImage(n,0,0);let r=this.goal();r&&this.route.length&&(i.strokeStyle=r.col,i.lineWidth=6,i.beginPath(),this.route.forEach((o,a)=>a?i.lineTo(e.mx(o.x),e.mz(o.z)):i.moveTo(e.mx(o.x),e.mz(o.z))),i.stroke()),i.font='700 15px "Barlow Condensed", sans-serif',i.textAlign="center";for(let o of e.shops)i.fillStyle=o.r.color,i.beginPath(),i.arc(e.mx(o.x),e.mz(o.z),5,0,7),i.fill(),i.strokeStyle="#000",i.lineWidth=4,i.strokeText(o.r.name,e.mx(o.x),e.mz(o.z)-10),i.fillText(o.r.name,e.mx(o.x),e.mz(o.z)-10);for(let o of e.pawns)i.fillStyle="#c77dff",i.beginPath(),i.arc(e.mx(o.x),e.mz(o.z),7,0,7),i.fill(),i.strokeStyle="#000",i.lineWidth=4,i.strokeText("PAWN SHOP",e.mx(o.x),e.mz(o.z)-12),i.fillText("PAWN SHOP",e.mx(o.x),e.mz(o.z)-12);r&&(i.fillStyle=r.col,i.beginPath(),i.arc(e.mx(r.x),e.mz(r.z),9,0,7),i.fill()),i.fillStyle="#fff",i.strokeStyle="#000",i.lineWidth=3,i.beginPath(),i.arc(e.mx(this.px),e.mz(this.pz),9,0,7),i.fill(),i.stroke()}},pl=(s,t)=>{let e=s.map((n,i)=>[Math.abs(n.c-t),i]).filter(n=>n[0]<230).map(n=>n[1]);return e.length?e:[0]},zr=new ve,Or=new P,Yx=s=>s.root;function Zx(){let s=document.createElement("canvas");s.width=s.height=64;let t=s.getContext("2d");return t.fillStyle="#000",t.fillRect(0,0,64,64),t.filter="blur(6px)",t.fillStyle="#fff",t.fillRect(12,12,40,40),new bi(s)}export{gf as Game};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
