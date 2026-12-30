var Gd=Object.create;var zc=Object.defineProperty;var Vd=Object.getOwnPropertyDescriptor;var Wd=Object.getOwnPropertyNames;var Xd=Object.getPrototypeOf,qd=Object.prototype.hasOwnProperty;var Qx=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var Yd=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Wd(e))!qd.call(i,s)&&s!==t&&zc(i,s,{get:()=>e[s],enumerable:!(n=Vd(e,s))||n.enumerable});return i};var e_=(i,e,t)=>(t=i!=null?Gd(Xd(i)):{},Yd(e||!i||!i.__esModule?zc(t,"default",{value:i,enumerable:!0}):t,i));var n_=[{id:"strip",name:"The Strip",blurb:"Mega casinos, valets with bad judgment, and one very long boulevard.",kind:"strip",nx:8,nz:12,bx:92,bz:84,roadW:16,mainI:4,mainW:32,seed:77,traffic:34,peds:92},{id:"downtown",name:"Old Downtown",blurb:"Tight blocks, cheap motels, the Glow Tunnel. Everybody wants your lunch.",kind:"downtown",nx:11,nz:11,bx:64,bz:60,roadW:16,mainI:5,mainW:24,seed:21,traffic:30,peds:104},{id:"desert",name:"Desert Edge",blurb:"Sunset suburbs, long roads, dust storms, and people who dig holes at night.",kind:"desert",nx:8,nz:8,bx:128,bz:116,roadW:16,mainI:4,mainW:28,seed:9,traffic:26,peds:52}],i_=[{name:"SLICE OF VICE",color:"#ff4a3d",foods:[{name:"XL pepperoni pizza",spill:.3,crush:1.2,cool:1},{name:"Six pizzas and a grudge",spill:.5,crush:1.4,cool:.9}]},{name:"TACO FELONY",color:"#ffb02e",foods:[{name:"Dozen street tacos",spill:.8,crush:1,cool:1.1},{name:"Burrito the size of a toddler",spill:.3,crush:.8,cool:.8}]},{name:"LUCKY NOODLE",color:"#ff3d9a",foods:[{name:"Four bowls of hot ramen",spill:1.7,crush:.7,cool:1.1}]},{name:"SUSHI ROULETTE",color:"#35e0ff",foods:[{name:"Mystery sushi platter",spill:.6,crush:1.3,cool:1.3}]},{name:"BAIL BOND BURGERS",color:"#ff7a1f",foods:[{name:"40 burgers, no questions",spill:.4,crush:1,cool:1},{name:"Burger, fries and a shake",spill:1.2,crush:.9,cool:1.1}]},{name:"CLUCK OF THE DRAW",color:"#ffe14a",foods:[{name:"Bucket of fried chicken",spill:.3,crush:.7,cool:.9}]},{name:"HOLY CANNOLI",color:"#9dff6a",foods:[{name:"Three-tier wedding cake",spill:1.6,crush:1.8,cool:.4}]},{name:"BEAN THERE, STOLE THAT",color:"#c99bff",foods:[{name:"Eleven iced lattes",spill:2,crush:.7,cool:.8}]},{name:"THE LAST SUPPERETTE",color:"#ff5a5a",foods:[{name:"Steak dinner for one",spill:.7,crush:.8,cool:1.2}]},{name:"SOUP OR ELSE",color:"#5affc3",foods:[{name:"A gallon of chowder",spill:2.1,crush:.6,cool:.9}]}],Hc=[{who:"Bachelor party, room 1904",note:"We lost Kevin. Bring food. Also Kevin.",good:"You are the groom now.",bad:"Kevin would have been faster.",pay:1,tight:1},{who:'Sal "No Cheese" Moretti',note:"If there is cheese, we both have a problem.",good:"You did right by the family, kid.",bad:"I know what car you drive. Today, anyway.",pay:1.7,tight:.92},{who:"An Elvis. One of many.",note:"Leave it with the other Elvis.",good:"Thank you. Thank you very much.",bad:"I am all shook up, and so is this food.",pay:1,tight:1.05},{who:"Night-shift nurse",note:"Fourteen hours in. Please hurry.",good:"You just saved my shift. Bless you.",bad:"I have seen better things in the ER.",pay:1,tight:1},{who:"A man in a parked van",note:"Knock twice. Do not look in the van.",good:"You saw nothing. Here is extra for the nothing.",bad:"You were late. The van is upset.",pay:1.8,tight:.95,heat:1},{who:"High roller, down $80K",note:"This meal is my comeback.",good:"I feel lucky again. That is probably bad.",bad:"Even my dinner lost.",pay:1.5,tight:.9},{who:"Wedding chapel, couple #41",note:"They have known each other for ninety minutes.",good:"The marriage lasted almost as long as the food.",bad:"She left. He is eating it on the floor.",pay:1.2,tight:.92},{who:"Detective Ruiz",note:"Stakeout. Do not wave at me.",good:"I am going to pretend I did not see that car.",bad:"I am adding this to your file.",pay:1.3,tight:1},{who:"Poker table 9",note:"Nobody leaves until the food comes. Nobody.",good:"Everyone is allowed to go home now.",bad:"We had to bet the napkins.",pay:1.5,tight:.92},{who:"Retired magician",note:"I could make it appear, but my back hurts.",good:"And for my next trick: a tip!",bad:"You made the hot part vanish.",pay:1,tight:1.05},{who:"Unmarked warehouse",note:"It is only food. Stop asking if it is only food.",good:"Nice work. Forget the address.",bad:"The boss tasted it. The boss was quiet.",pay:2,tight:.9,heat:2},{who:"Family of nine from Ohio",note:"We were told this place was family friendly.",good:"Finally! Something normal happened!",bad:"Dad is writing a letter.",pay:1,tight:1.1}],Gc=[{who:"Rooftop pool party",note:"No elevator. Find a helicopter.",good:"HE CAME FROM THE SKY!",bad:"The DJ is making fun of you.",pay:2.6,tight:1.35},{who:"Penthouse, name withheld",note:"My lawyers say I may not leave the roof.",good:"Discreet. Loud, but discreet.",bad:"I have fired people for less.",pay:3,tight:1.25}],Vc=[{who:"The Velvet Cactus, backstage",note:"Six dancers, one break, zero patience. Bring it to the bar.",good:"You are our favorite person tonight.",bad:"We danced on an empty stomach. In heels.",pay:1.7,tight:1.05},{who:"DJ at the Velvet Cactus",note:"Cannot leave the booth. Ask at the bar.",good:"This next one goes out to the food guy!",bad:"I am playing polka until you apologize.",pay:1.5,tight:1.05},{who:"VIP room 3, Velvet Cactus",note:"Leave it at the bar. Do NOT knock.",good:"We worked up quite an appetite. Thanks.",bad:"You knocked. Why did you knock?",pay:2,tight:1}],s_=[{who:"Drunk tourist",lines:["BUFFET'S HERE!","Finders keepers, bro!"]},{who:"Rival courier",lines:["My order now!","Nice bag. Mine."]},{who:"Street hustler",lines:["Now you see it...","Three-card lunch, baby!"]},{who:"Desert drifter",lines:["Desert provides!","Haven't eaten since Reno!"]},{who:"Broke gambler",lines:["I bet it all! I need this!","Double or nothing!"]},{who:"Off-duty mascot",lines:["The suit makes me hungry!","Run, run, run!"]}],r_={carjack:["My lease!","That's a rental!","I just washed it!","HEY! HEY!","My mother is in the\u2014 never mind."],bump:["Watch it!","I'm walking here!","My knee! My good knee!","I'm suing somebody!"],rage:["You're DEAD, delivery boy!","I have road rage AND insurance!","Come back here!"],brawl:["You want some?","I took one karate class!","Say that again!"],drunk:["Is this the pool?","I'm up forty dollars!","Taxi! ...You're not a taxi.","WOOOOO!"],cop:["Stop right there!","Drop the noodles!","Pull over!"]},o_=[["INJURED?","CALL GARY. HE IS ALSO INJURED.","#ffd23d"],["LOOSE SLOTS","TIGHT PARKING","#ff3d8b"],["MARRY NOW","THINK LATER","#ff7bd0"],["ELVIS x 40","ONE STAGE. NO PLAN.","#4ad9ff"],["ALL YOU CAN EAT","SOME YOU SHOULDN'T","#ffa13d"],["BAIL IN 9 MIN","OR THE 10TH IS FREE","#8cff5a"],["MAGIC MURRAY","NOW WITH BOTH HANDS","#c08cff"],["DESERT STORAGE","WE DON'T ASK","#ffcf7a"]],a_=["PAWN & ORDER","CASH 4 REGRETS","QUIK WED","LIQUOR-ISH","TATTOO REMORSE","SMOKE ZONE","BAD DECISIONS BAR","24HR TUXEDO","DISCOUNT MAGIC","LUCKY LAUNDRY","NAILS & BAILS","MOTEL 5\xBD","VAPE ESCAPE","GOLD-ISH JEWELRY"],l_=["THE SPLAT","SEIZERS PALACE","CIRCUS CIRCUITS","THE GARAGE","OMG GRAND","BELLAGI-NO","THE FLAMIN-GOAT","THE STINK","WYNN OR LOSE","THE FLUXOR"],c_=[{id:"bag",name:"Insulated bag",desc:"Food cools 18% slower per level",cost:[150,400,900]},{id:"holder",name:"Cup holders",desc:"Spills and crushing cut 20% per level",cost:[150,400,900]},{id:"shoes",name:"Running shoes",desc:"Sprint 10% faster per level",cost:[120,300,700]},{id:"lawyer",name:"Gary the lawyer",desc:"Fines cut 25% per level",cost:[200,500,1e3]}];var $d=()=>({story:{ch:0,debt:1e6,ends:[]},jobs:{},texts:[],sent:[],time:1260,homes:["motel"],home:"motel",biz:{},fits:["work"],fit:"work",chips:[],heist:0,prize:0,hit:{st:0,t:0,owed:0,jobs:[]}}),u_=()=>({cash:0,done:0,stars:0,best:0,up:{},karma:0,loot:[],gender:"",gold:{left:0,gap:3},cluck:{},pets:[],cars:[],bags:{},gem:0,watch:!0,mug:!1,...$d()}),Wc=[{id:"motel",name:"Room 6, Motel 5\xBD",price:0,desc:"The chalk outline came with the room.",cars:8,pets:0,size:0},{id:"studio",name:"Studio over a pawn shop",price:25e3,desc:"One window. The view is a wall. The wall has a window.",cars:10,pets:0,size:1},{id:"house",name:"House with a pool",price:175e3,desc:"The last owner left in a hurry, and in several bags.",cars:14,pets:2,size:2},{id:"pent",name:"The penthouse",price:1e6,desc:"Marble, glass, and a balcony people keep falling off of in court documents.",cars:24,pets:5,size:3}],Zd=[{id:"truck",name:"Food truck: Questionable Meats",price:4e4,rate:500,desc:"Delivery tips go up 10%. Do not ask about the meat."},{id:"pawn",name:"Pawn shop: Second Hand, Third Owner",price:15e4,rate:2e3,desc:"Your stolen jewelry sells for 25% more."},{id:"club",name:"The Velvet Cactus",price:6e5,rate:8e3,desc:"No cover charge, ever again. It is your bouncer now."},{id:"splat",name:"The Splat Casino",price:0,rate:1e4,desc:"Yours, by a hostile takeover. Very hostile."}],d_=30,f_=[{id:"work",name:"Delivery uniform",price:0,desc:"Red shirt, red cap, no dignity.",shirt:[.9,.12,.05],pants:[.05,.06,.09],hat:1,hatc:[.9,.12,.05],sleeve:!1},{id:"street",name:"All black",price:300,desc:"For funerals, and for causing them.",shirt:[.03,.03,.035],pants:[.03,.03,.035],hat:0,sleeve:!0},{id:"tux",name:"Tuxedo",price:1500,desc:"Rented once. Never returned. Nobody came looking.",shirt:[.02,.02,.03],pants:[.02,.02,.03],hat:0,sleeve:!0,neck:!0},{id:"elvis",name:"Elvis-ish jumpsuit",price:2500,desc:"For no reason at all.",shirt:[1.1,1.08,1],pants:[1.1,1.08,1],shoe:[.9,.9,.9],hat:0,sleeve:!0,neck:!0},{id:"guard",name:"Casino guard uniform",price:5e3,desc:"Guards take more than twice as long to get suspicious. The last guard no longer needs it.",shirt:[.05,.09,.2],pants:[.03,.04,.07],hat:1,hatc:[.04,.06,.14],sleeve:!0},{id:"robe",name:"Morty's spare robe",price:0,desc:"It smells like mustard and spite.",shirt:[.72,.42,.03],pants:[.72,.42,.03],shoe:[.95,.4,.6],hat:3,robe:!0,sleeve:!0,earn:"Finish Morty's Revenge"},{id:"boss",name:"Mr. Valentine's white suit",price:0,desc:"Dry cleaned twice. It needed it.",shirt:[1,.98,.94],pants:[1,.98,.94],shoe:[.5,.02,.03],hat:2,hatc:[1,.98,.94],neck:!0,sleeve:!0,earn:"Take his casino"},{id:"chip",name:"Suit of gold chips",price:0,desc:"Fifty lost chips, sewn together. It weighs ninety pounds.",shirt:[1.5,.95,.12],pants:[1.5,.95,.12],shoe:[1.2,.7,.1],hat:2,hatc:[1.5,.95,.12],neck:!0,sleeve:!0,earn:"Find all 50 lost chips"}],p_={strip:20,downtown:16,desert:14},m_=50,g_=i=>{let e=Math.floor(i/60)%24,t=Math.floor(i%60);return`${e%12||12}:${String(t).padStart(2,"0")} ${e<12?"AM":"PM"}`},Xc=i=>i>=1140||i<360;var Eh=0,Ol=1,Th=2;var Bl=1,Ah=2,Cn=3,xn=0,Yt=1,Ft=2,Hn=0,vi=1,dr=2,kl=3,zl=4,Rh=5,ii=100,Ch=101,Ih=102,Ph=103,Lh=104,Dh=200,Nh=201,Uh=202,Fh=203,Kr=204,jr=205,Oh=206,Bh=207,kh=208,zh=209,Hh=210,Gh=211,Vh=212,Wh=213,Xh=214,Po=0,Lo=1,Do=2,bi=3,No=4,Uo=5,Fo=6,Oo=7,Hl=0,qh=1,Yh=2,Gn=0,$h=1,Zh=2,Jh=3,Kh=4,jh=5,Qh=6,eu=7;var Gl=300,Ri=301,Ci=302,Bo=303,ko=304,fr=306,si=1e3,ni=1001,Qr=1002,Jt=1003,tu=1004;var pr=1005;var _n=1006,zo=1007;var li=1008;var vn=1009,Vl=1010,Wl=1011,hs=1012,Ho=1013,ci=1014,bn=1015,us=1016,Go=1017,Vo=1018,ds=1020,Xl=35902,ql=35899,Yl=1021,$l=1022,fn=1023,ts=1026,fs=1027,Wo=1028,Xo=1029,Zl=1030,qo=1031;var Yo=1033,mr=33776,gr=33777,yr=33778,xr=33779,$o=35840,Zo=35841,Jo=35842,Ko=35843,jo=36196,Qo=37492,ea=37496,ta=37808,na=37809,ia=37810,sa=37811,ra=37812,oa=37813,aa=37814,la=37815,ca=37816,ha=37817,ua=37818,da=37819,fa=37820,pa=37821,ma=36492,ga=36494,ya=36495,xa=36283,_a=36284,va=36285,ba=36286;var Os=2300,eo=2301,Jr=2302,hl=2400,ul=2401,dl=2402;var nu=3200,iu=3201;var Jl=0,su=1,Vn="",Dt="srgb",Mi="srgb-linear",Bs="linear",ct="srgb";var xi=7680;var fl=519,ru=512,ou=513,au=514,Kl=515,lu=516,cu=517,hu=518,uu=519,pl=35044;var jl="300 es",yn=2e3,ks=2001;var kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qc=1234567,Ds=Math.PI/180,Si=180/Math.PI;function Ii(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function Ql(i,e){return(i%e+e)%e}function Jd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Kd(i,e,t){return i!==e?(t-i)/(e-i):0}function Ns(i,e,t){return(1-t)*i+t*e}function jd(i,e,t,n){return Ns(i,e,1-Math.exp(-t*n))}function Qd(i,e=1){return e-Math.abs(Ql(i,e*2)-e)}function ef(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function nf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sf(i,e){return i+Math.random()*(e-i)}function rf(i){return i*(.5-Math.random())}function of(i){i!==void 0&&(qc=i);let e=qc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function af(i){return i*Ds}function lf(i){return i*Si}function cf(i){return(i&i-1)===0&&i!==0}function hf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function uf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function df(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ma={DEG2RAD:Ds,RAD2DEG:Si,generateUUID:Ii,clamp:je,euclideanModulo:Ql,mapLinear:Jd,inverseLerp:Kd,lerp:Ns,damp:jd,pingpong:Qd,smoothstep:ef,smootherstep:tf,randInt:nf,randFloat:sf,randFloatSpread:rf,seededRandom:of,degToRad:af,radToDeg:lf,isPowerOfTwo:cf,ceilPowerOfTwo:hf,floorPowerOfTwo:uf,setQuaternionFromProperEuler:df,normalize:Wt,denormalize:Qi},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(u!==y||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*y,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),w=Math.atan2(E,p*b);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let x=a*b;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+y*x,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oa.copy(this).projectOnVector(e),this.sub(Oa)}reflect(e){return this.sub(Oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new L,Yc=new nn,Ye=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],b=s[1],_=s[4],x=s[7],E=s[2],w=s[5],T=s[8];return r[0]=o*y+a*b+l*E,r[3]=o*m+a*_+l*w,r[6]=o*p+a*x+l*T,r[1]=c*y+h*b+u*E,r[4]=c*m+h*_+u*w,r[7]=c*p+h*x+u*T,r[2]=f*y+d*b+g*E,r[5]=f*m+d*_+g*w,r[8]=f*p+d*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ba.makeScale(e,t)),this}rotate(e){return this.premultiply(Ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new Ye;function ec(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function du(){let i=zs("canvas");return i.style.display="block",i}var $c={};function ns(i){i in $c||($c[i]=!0,console.warn(i))}function fu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zc=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ff(){let i={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mi]:{primaries:e,whitePoint:n,transfer:Bs,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var it=ff();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zi,to=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zi===void 0&&(zi=zs("canvas")),zi.width=e.width,zi.height=e.height;let s=zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pf=0,is=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ka(s[o].image)):r.push(ka(s[o]))}else r=ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mf=0,za=new L,Xt=class i extends kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=_n,o=li,a=fn,l=vn,c=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ii(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Gl;Xt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,E=(p+1)/2,w=(h+f)/4,T=(u+y)/4,C=(g+m)/4;return _>x&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=T/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=T/r,s=C/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-y)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Xt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new is(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends no{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hs=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends Xt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),Er.subVectors(this.max,ws),Hi.subVectors(e.a,ws),Gi.subVectors(e.b,ws),Vi.subVectors(e.c,ws),Zn.subVectors(Gi,Hi),Jn.subVectors(Vi,Gi),pi.subVectors(Hi,Vi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-pi.z,pi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,pi.z,0,-pi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-pi.y,pi.x,0];return!Ha(t,Hi,Gi,Vi,Er)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,Hi,Gi,Vi,Er))?!1:(Tr.crossVectors(Zn,Jn),t=[Tr.x,Tr.y,Tr.z],Ha(t,Hi,Gi,Vi,Er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new L,new L,new L,new L,new L,new L,new L,new L],pn=new L,wr=new Tn,Hi=new L,Gi=new L,Vi=new L,Zn=new L,Jn=new L,pi=new L,ws=new L,Er=new L,Tr=new L,mi=new L;function Ha(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mi.fromArray(i,r);let a=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gf=new Tn,Es=new L,Ga=new L,An=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Ga)),this.expandByPoint(Es.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nn=new L,Va=new L,Ar=new L,Kn=new L,Wa=new L,Rr=new L,Xa=new L,ss=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Va.copy(e).add(t).multiplyScalar(.5),Ar.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Va);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ar),a=Kn.dot(this.direction),l=-Kn.dot(Ar),c=Kn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Va).addScaledVector(Ar,f),d}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){Wa.subVectors(t,e),Rr.subVectors(n,e),Xa.crossVectors(Wa,Rr);let o=this.direction.dot(Xa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,e);let l=a*this.direction.dot(Rr.crossVectors(Kn,Rr));if(l<0)return null;let c=a*this.direction.dot(Wa.cross(Kn));if(c<0||l+c>o)return null;let h=-a*Kn.dot(Xa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,y,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),o=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;t[0]=f-y*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*u,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-y*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+y,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=y*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yf,e,xf)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),jn.crossVectors(n,en),jn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),jn.crossVectors(n,en)),jn.normalize(),Cr.crossVectors(en,jn),s[0]=jn.x,s[4]=Cr.x,s[8]=en.x,s[1]=jn.y,s[5]=Cr.y,s[9]=en.y,s[2]=jn.z,s[6]=Cr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],b=n[3],_=n[7],x=n[11],E=n[15],w=s[0],T=s[4],C=s[8],M=s[12],v=s[1],P=s[5],F=s[9],H=s[13],G=s[2],Z=s[6],X=s[10],ie=s[14],$=s[3],de=s[7],me=s[11],_e=s[15];return r[0]=o*w+a*v+l*G+c*$,r[4]=o*T+a*P+l*Z+c*de,r[8]=o*C+a*F+l*X+c*me,r[12]=o*M+a*H+l*ie+c*_e,r[1]=h*w+u*v+f*G+d*$,r[5]=h*T+u*P+f*Z+d*de,r[9]=h*C+u*F+f*X+d*me,r[13]=h*M+u*H+f*ie+d*_e,r[2]=g*w+y*v+m*G+p*$,r[6]=g*T+y*P+m*Z+p*de,r[10]=g*C+y*F+m*X+p*me,r[14]=g*M+y*H+m*ie+p*_e,r[3]=b*w+_*v+x*G+E*$,r[7]=b*T+_*P+x*Z+E*de,r[11]=b*C+_*F+x*X+E*me,r[15]=b*M+_*H+x*ie+E*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+y*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=u*m*c-y*f*c+y*l*d-a*m*d-u*l*p+a*f*p,_=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,x=h*y*c-g*u*c+g*a*d-o*y*d-h*a*p+o*u*p,E=g*u*l-h*y*l-g*a*f+o*y*f+h*a*m-o*u*m,w=t*b+n*_+s*x+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=b*T,e[1]=(y*f*r-u*m*r-y*s*d+n*m*d+u*s*p-n*f*p)*T,e[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*p+n*l*p)*T,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*T,e[4]=_*T,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*T,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*T,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*T,e[8]=x*T,e[9]=(g*u*r-h*y*r-g*n*d+t*y*d+h*n*p-t*u*p)*T,e[10]=(o*y*r-g*a*r+g*n*c-t*y*c-o*n*p+t*a*p)*T,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*T,e[12]=E*T,e[13]=(h*y*s-g*u*s+g*n*f-t*y*f-h*n*m+t*u*m)*T,e[14]=(g*a*s-o*y*s-g*n*l+t*y*l+o*n*m-t*a*m)*T,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,b=l*c,_=l*h,x=l*u,E=n.x,w=n.y,T=n.z;return s[0]=(1-(y+p))*E,s[1]=(d+x)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+_)*T,s[9]=(m-b)*T,s[10]=(1-(f+y))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),a=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);let c=1/r,h=1/o,u=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=yn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===yn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ks)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===yn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===ks)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wi=new L,mn=new Je,yf=new L(0,0,0),xf=new L(1,1,1),jn=new L,Cr=new L,en=new L,Kc=new Je,jc=new nn,qt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_f=0,Qc=new L,Xi=new nn,Un=new Je,Ir=new L,Ts=new L,vf=new L,bf=new nn,eh=new L(1,0,0),th=new L(0,1,0),nh=new L(0,0,1),ih={type:"added"},Mf={type:"removed"},qi={type:"childadded",child:null},qa={type:"childremoved",child:null},Et=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new qt,n=new nn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ye}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(eh,e)}rotateY(e){return this.rotateOnAxis(th,e)}rotateZ(e){return this.rotateOnAxis(nh,e)}translateOnAxis(e,t){return Qc.copy(e).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eh,e)}translateY(e){return this.translateOnAxis(th,e)}translateZ(e){return this.translateOnAxis(nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ts,Ir,this.up):Un.lookAt(Ir,Ts,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Un),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ih),qi.child=e,this.dispatchEvent(qi),qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mf),qa.child=e,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ih),qi.child=e,this.dispatchEvent(qi),qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,vf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,bf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new L(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new L,Fn=new L,Ya=new L,On=new L,Yi=new L,$i=new L,sh=new L,$a=new L,Za=new L,Ja=new L,Ka=new lt,ja=new lt,Qa=new lt,ti=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),Fn.subVectors(n,t),Ya.subVectors(e,t);let o=gn.dot(gn),a=gn.dot(Fn),l=gn.dot(Ya),c=Fn.dot(Fn),h=Fn.dot(Ya),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(o,On.y),l.addScaledVector(a,On.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ka.setScalar(0),ja.setScalar(0),Qa.setScalar(0),Ka.fromBufferAttribute(e,t),ja.fromBufferAttribute(e,n),Qa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector(ja,r.y),o.addScaledVector(Qa,r.z),o}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),Fn.subVectors(e,t),gn.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),gn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yi.subVectors(s,n),$i.subVectors(r,n),$a.subVectors(e,n);let l=Yi.dot($a),c=$i.dot($a);if(l<=0&&c<=0)return t.copy(n);Za.subVectors(e,s);let h=Yi.dot(Za),u=$i.dot(Za);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Yi,o);Ja.subVectors(e,r);let d=Yi.dot(Ja),g=$i.dot(Ja);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($i,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return sh.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(sh,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(Yi,o).addScaledVector($i,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function el(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Ql(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=el(o,r,e+1/3),this.g=el(o,r,e),this.b=el(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return it.workingToColorSpace(kt.copy(this),e),Math.round(je(kt.r*255,0,255))*65536+Math.round(je(kt.g*255,0,255))*256+Math.round(je(kt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(kt.copy(this),t);let n=kt.r,s=kt.g,r=kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Dt){it.workingToColorSpace(kt.copy(this),e);let t=kt.r,n=kt.g,s=kt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Pr);let n=Ns(Qn.h,Pr.h,t),s=Ns(Qn.s,Pr.s,t),r=Ns(Qn.l,Pr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new De;De.NAMES=pu;var Sf=0,Rn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=vi,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=jr,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ot=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new L,Lr=new he,wf=0,Nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix3(e),this.setXY(t,Lr.x,Lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==pl&&(e.usage=this.usage),e}};var Vs=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ws=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ef=0,un=new Je,tl=new Et,Zi=new L,tn=new Tn,As=new Tn,Lt=new L,mt=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ec(e)?Ws:Vs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return tl.lookAt(e),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];As.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(tn.min,As.min),tn.expandByPoint(Lt),Lt.addVectors(tn.max,As.max),tn.expandByPoint(Lt)):(tn.expandByPoint(As.min),tn.expandByPoint(As.max))}tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Lt.fromBufferAttribute(a,c),l&&(Zi.fromBufferAttribute(e,c),Lt.add(Zi)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;let c=new L,h=new L,u=new L,f=new he,d=new he,g=new he,y=new L,m=new L;function p(C,M,v){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(y),a[M].add(y),a[v].add(y),l[C].add(m),l[M].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,M=b.length;C<M;++C){let v=b[C],P=v.start,F=v.count;for(let H=P,G=P+F;H<G;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let _=new L,x=new L,E=new L,w=new L;function T(C){E.fromBufferAttribute(s,C),w.copy(E);let M=a[C];_.copy(M),_.sub(E.multiplyScalar(E.dot(M))).normalize(),x.crossVectors(w,M);let P=x.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,M=b.length;C<M;++C){let v=b[C],P=v.start,F=v.count;for(let H=P,G=P+F;H<G;H+=3)T(e.getX(H+0)),T(e.getX(H+1)),T(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Nt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rh=new Je,gi=new ss,Dr=new An,oh=new L,Nr=new L,Ur=new L,Fr=new L,nl=new L,Or=new L,ah=new L,Br=new L,st=class extends Et{constructor(e=new mt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(nl.fromBufferAttribute(u,e),o?Or.addScaledVector(nl,h):Or.addScaledVector(nl.sub(t),h))}t.add(Or)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(Dr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Dr,oh)===null||gi.origin.distanceToSquared(oh)>(e.far-e.near)**2))&&(rh.copy(r).invert(),gi.copy(e.ray).applyMatrix4(rh),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,E=_;x<E;x+=3){let w=a.getX(x),T=a.getX(x+1),C=a.getX(x+2);s=kr(this,p,e,n,c,h,u,w,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);s=kr(this,o,e,n,c,h,u,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,E=_;x<E;x+=3){let w=x,T=x+1,C=x+2;s=kr(this,p,e,n,c,h,u,w,T,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let b=m,_=m+1,x=m+2;s=kr(this,o,e,n,c,h,u,b,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Tf(i,e,t,n,s,r,o,a){let l;if(e.side===Yt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===xn,a),l===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Br);return c<t.near||c>t.far?null:{distance:c,point:Br.clone(),object:i}}function kr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Nr),i.getVertexPosition(l,Ur),i.getVertexPosition(c,Fr);let h=Tf(i,e,t,n,Nr,Ur,Fr,ah);if(h){let u=new L;ti.getBarycoord(ah,Nr,Ur,Fr,u),s&&(h.uv=ti.getInterpolatedAttribute(s,a,l,c,u,new he)),r&&(h.uv1=ti.getInterpolatedAttribute(r,a,l,c,u,new he)),o&&(h.normal=ti.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ti.getNormal(Nr,Ur,Fr,f.normal),h.face=f,h.barycoord=u}return h}var Fe=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function g(y,m,p,b,_,x,E,w,T,C,M){let v=x/T,P=E/C,F=x/2,H=E/2,G=w/2,Z=T+1,X=C+1,ie=0,$=0,de=new L;for(let me=0;me<X;me++){let _e=me*P-H;for(let ze=0;ze<Z;ze++){let Xe=ze*v-F;de[y]=Xe*b,de[m]=_e*_,de[p]=G,c.push(de.x,de.y,de.z),de[y]=0,de[m]=0,de[p]=w>0?1:-1,h.push(de.x,de.y,de.z),u.push(ze/T),u.push(1-me/C),ie+=1}}for(let me=0;me<C;me++)for(let _e=0;_e<T;_e++){let ze=f+_e+Z*me,Xe=f+_e+Z*(me+1),tt=f+(_e+1)+Z*(me+1),Qe=f+(_e+1)+Z*me;l.push(ze,Xe,Qe),l.push(Xe,tt,Qe),$+=6}a.addGroup(d,$,M),d+=$,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function Af(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var mu={clone:Pi,merge:Gt},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=Af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xs=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new L,lh=new he,ch=new he,zt=class extends Xs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Si*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Si*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,lh,ch),t.subVectors(ch,lh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,Ki=1,so=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Ji,Ki,e,t);s.layers=this.layers,this.add(s);let r=new zt(Ji,Ki,e,t);r.layers=this.layers,this.add(r);let o=new zt(Ji,Ki,e,t);o.layers=this.layers,this.add(o);let a=new zt(Ji,Ki,e,t);a.layers=this.layers,this.add(a);let l=new zt(Ji,Ki,e,t);l.layers=this.layers,this.add(l);let c=new zt(Ji,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qs=class extends Xt{constructor(e=[],t=Ri,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ro=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Hn});r.uniforms.tEquirect.value=t;let o=new st(s,r),a=t.minFilter;return t.minFilter===li&&(t.minFilter=_n),new so(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ot=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},If={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(If)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ml=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gl=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var oo=class extends Xt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Jt,h=Jt,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ji=new Je,hh=new Je,zr=[],uh=new Tn,Pf=new Je,Rs=new st,Cs=new An,zn=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),uh.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ji),Cs.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),hh.multiplyMatrices(n,ji),Rs.matrixWorld=hh,Rs.raycast(e,zr);for(let o=0,a=zr.length;o<a;o++){let l=zr[o];l.instanceId=r,l.object=this,t.push(l)}zr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(s*this.count),s,this.count,Wo,bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},il=new L,Lf=new L,Df=new Ye,wn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=il.subVectors(n,t).cross(Lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(il),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Df.getNormalMatrix(e),s=this.coplanarPoint(il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new An,Nf=new he(.5,.5),Hr=new L,as=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],b=r[12],_=r[13],x=r[14],E=r[15];if(s[0].setComponents(c-o,d-h,p-g,E-b).normalize(),s[1].setComponents(c+o,d+h,p+g,E+b).normalize(),s[2].setComponents(c+a,d+u,p+y,E+_).normalize(),s[3].setComponents(c-a,d-u,p-y,E-_).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,d-f,p-m,E-x).normalize();else if(s[4].setComponents(c-l,d-f,p-m,E-x).normalize(),t===yn)s[5].setComponents(c+l,d+f,p+m,E+x).normalize();else if(t===ks)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=Nf.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hr.x=s.normal.x>0?e.max.x:e.min.x,Hr.y=s.normal.y>0?e.max.y:e.min.y,Hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ao=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lo=new L,co=new L,dh=new Je,Is=new ss,Gr=new An,sl=new L,fh=new L,ho=class extends Et{constructor(e=new mt,t=new ao){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)lo.fromBufferAttribute(t,s-1),co.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lo.distanceTo(co);e.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;dh.copy(s).invert(),Is.copy(e.ray).applyMatrix4(dh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=h.getX(y),b=h.getX(y+1),_=Vr(this,e,Is,l,p,b,y);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(d),p=Vr(this,e,Is,l,y,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=c){let p=Vr(this,e,Is,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Vr(this,e,Is,l,g-1,d,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vr(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(lo.fromBufferAttribute(a,s),co.fromBufferAttribute(a,r),t.distanceSqToSegment(lo,co,sl,fh)>n)return;sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sl);if(!(c<e.near||c>e.far))return{distance:c,point:fh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ph=new L,mh=new L,yl=class extends ho{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ph.fromBufferAttribute(t,s),mh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ph.distanceTo(mh);e.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var uo=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gh=new Je,xl=new ss,Wr=new An,Xr=new L,_l=class extends Et{constructor(e=new mt,t=new uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Wr.radius+=r,e.ray.intersectsSphere(Wr)===!1)return;gh.copy(s).invert(),xl.copy(e.ray).applyMatrix4(gh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=c.getX(g);Xr.fromBufferAttribute(u,m),yh(Xr,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)Xr.fromBufferAttribute(u,g),yh(Xr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yh(i,e,t,n,s,r,o){let a=xl.distanceSqToPoint(i);if(a<t){let l=new L;xl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ri=class extends Xt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ys=class extends Xt{constructor(e,t,n=ci,s,r,o,a=Jt,l=Jt,c,h=ts,u=1){if(h!==ts&&h!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$s=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ht=class i extends mt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,y=s+1,m=new L,p=new L;for(let b=0;b<=g;b++){let _=0,x=0,E=0,w=0;if(b<=n){let M=b/n,v=M*Math.PI/2;x=-h-e*Math.cos(v),E=e*Math.sin(v),w=-e*Math.cos(v),_=M*u}else if(b<=n+r){let M=(b-n)/r;x=-h+M*t,E=e,w=0,_=u+M*f}else{let M=(b-n-r)/n,v=M*Math.PI/2;x=h+e*Math.sin(v),E=e*Math.cos(v),w=e*Math.sin(v),_=u+f+M*u}let T=Math.max(0,Math.min(1,_/d)),C=0;b===0?C=.5/s:b===g&&(C=-.5/s);for(let M=0;M<=s;M++){let v=M/s,P=v*Math.PI*2,F=Math.sin(P),H=Math.cos(P);p.x=-E*H,p.y=x,p.z=E*F,a.push(p.x,p.y,p.z),m.set(-E*H,w,E*F),m.normalize(),l.push(m.x,m.y,m.z),c.push(v+C,T)}if(b>0){let M=(b-1)*y;for(let v=0;v<s;v++){let P=M+v,F=M+v+1,H=b*y+v,G=b*y+v+1;o.push(P,F,H),o.push(F,G,H)}}}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},vl=class i extends mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,h=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ie=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=n/2,p=0;b(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(d,2));function b(){let x=new L,E=new L,w=0,T=(t-e)/n;for(let C=0;C<=r;C++){let M=[],v=C/r,P=v*(t-e)+e;for(let F=0;F<=s;F++){let H=F/s,G=H*l+a,Z=Math.sin(G),X=Math.cos(G);E.x=P*Z,E.y=-v*n+m,E.z=P*X,u.push(E.x,E.y,E.z),x.set(Z,T,X).normalize(),f.push(x.x,x.y,x.z),d.push(H,1-v),M.push(g++)}y.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let v=y[M][C],P=y[M+1][C],F=y[M+1][C+1],H=y[M][C+1];(e>0||M!==0)&&(h.push(v,P,H),w+=3),(t>0||M!==r-1)&&(h.push(P,F,H),w+=3)}c.addGroup(p,w,0),p+=w}function _(x){let E=g,w=new he,T=new L,C=0,M=x===!0?e:t,v=x===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let P=g;for(let F=0;F<=s;F++){let G=F/s*l+a,Z=Math.cos(G),X=Math.sin(G);T.x=M*X,T.y=m*v,T.z=M*Z,u.push(T.x,T.y,T.z),f.push(0,v,0),w.x=Z*.5+.5,w.y=X*.5*v+.5,d.push(w.x,w.y),g++}for(let F=0;F<s;F++){let H=E+F,G=P+F;x===!0?h.push(G,G+1,H):h.push(G+1,G,H),C+=3}c.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sn=class i extends Ie{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zs=class i extends mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let _=new L,x=new L,E=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],x),d(t[w+2],E),l(_,x,E,b)}function l(b,_,x,E){let w=E+1,T=[];for(let C=0;C<=w;C++){T[C]=[];let M=b.clone().lerp(x,C/w),v=_.clone().lerp(x,C/w),P=w-C;for(let F=0;F<=P;F++)F===0&&C===w?T[C][F]=M:T[C][F]=M.clone().lerp(v,F/P)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){let v=Math.floor(M/2);M%2===0?(f(T[C][v+1]),f(T[C+1][v]),f(T[C][v])):(f(T[C][v+1]),f(T[C+1][v+1]),f(T[C+1][v]))}}function c(b){let _=new L;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(b),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let b=new L;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let x=m(b)/2/Math.PI+.5,E=p(b)/Math.PI+.5;o.push(x,1-E)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let _=o[b+0],x=o[b+2],E=o[b+4],w=Math.max(_,x,E),T=Math.min(_,x,E);w>.9&&T<.1&&(_<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),E<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,_){let x=b*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){let b=new L,_=new L,x=new L,E=new L,w=new he,T=new he,C=new he;for(let M=0,v=0;M<r.length;M+=9,v+=6){b.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),w.set(o[v+0],o[v+1]),T.set(o[v+2],o[v+3]),C.set(o[v+4],o[v+5]),E.copy(b).add(_).add(x).divideScalar(3);let P=m(E);y(w,v+0,b,P),y(T,v+2,_,P),y(C,v+4,x,P)}}function y(b,_,x,E){E<0&&b.x===1&&(o[_]=b.x-1),x.x===0&&x.z===0&&(o[_]=E/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new he:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new Je;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(je(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ls=class extends rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fo=class extends ls{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nc(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var qr=new L,rl=new nc,ol=new nc,al=new nc,po=class extends rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qr.subVectors(s[0],s[1]).add(s[0]),c=qr);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),rl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,y,m),ol.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,y,m),al.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ol.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),al.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(rl.calc(l),ol.calc(l),al.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Uf(i,e){let t=1-i;return t*t*e}function Ff(i,e){return 2*(1-i)*i*e}function Of(i,e){return i*i*e}function Us(i,e,t,n){return Uf(i,e)+Ff(i,t)+Of(i,n)}function Bf(i,e){let t=1-i;return t*t*t*e}function kf(i,e){let t=1-i;return 3*t*t*i*e}function zf(i,e){return 3*(1-i)*i*i*e}function Hf(i,e){return i*i*i*e}function Fs(i,e,t,n,s){return Bf(i,e)+kf(i,t)+zf(i,n)+Hf(i,s)}var Js=class extends rn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mo=class extends rn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,s.x,r.x,o.x,a.x),Fs(e,s.y,r.y,o.y,a.y),Fs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ks=class extends rn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends rn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},js=class extends rn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends rn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(e,s.x,r.x,o.x),Us(e,s.y,r.y,o.y),Us(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},er=class extends rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(xh(a,l.x,c.x,h.x,u.x),xh(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},yo=Object.freeze({__proto__:null,ArcCurve:fo,CatmullRomCurve3:po,CubicBezierCurve:Js,CubicBezierCurve3:mo,EllipseCurve:ls,LineCurve:Ks,LineCurve3:go,QuadraticBezierCurve:js,QuadraticBezierCurve3:Qs,SplineCurve:er}),xo=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new yo[s.type]().fromJSON(s))}return this}},tr=class extends xo{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ks(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new js(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Js(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new er(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new ls(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wi=class extends tr{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new tr().fromJSON(s))}return this}};function Gf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=gu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Yf(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return nr(r,o,t,a,l,c,0),o}function gu(i,e,t,n,s){let r;if(s===sp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=_h(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_h(o/n|0,i[o],i[o+1],r);return r&&cs(r,r.next)&&(sr(r),r=r.next),r}function Ei(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(cs(t,t.next)||St(t.prev,t,t.next)===0)){if(sr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function nr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&jf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Wf(i,n,s,r):Vf(i)){e.push(l.i,i.i,c.i),sr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Xf(Ei(i),e),nr(i,e,t,n,s,r,2)):o===2&&qf(i,e,t,n,s,r):nr(Ei(i),e,t,n,s,r,1);break}}}function Vf(i){let e=i.prev,t=i,n=i.next;if(St(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Ls(s,a,r,l,o,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(St(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),y=Math.max(a,l,c),m=Math.max(h,u,f),p=bl(d,g,e,t,n),b=bl(y,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=b;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ls(a,h,l,u,c,f,_.x,_.y)&&St(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ls(a,h,l,u,c,f,x.x,x.y)&&St(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ls(a,h,l,u,c,f,_.x,_.y)&&St(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ls(a,h,l,u,c,f,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Xf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!cs(n,s)&&xu(n,t,t.next,s)&&ir(n,s)&&ir(s,n)&&(e.push(n.i,t.i,s.i),sr(t),sr(t.next),t=i=s),t=t.next}while(t!==i);return Ei(t)}function qf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tp(o,a)){let l=_u(o,a);o=Ei(o,o.next),l=Ei(l,l.next),nr(o,e,t,n,s,r,0),nr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Yf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=gu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ep(c))}s.sort($f);for(let r=0;r<s.length;r++)t=Zf(s[r],t);return t}function $f(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Zf(i,e){let t=Jf(i,e);if(!t)return e;let n=_u(t,i);return Ei(n,n.next),Ei(t,t.next)}function Jf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(cs(i,t))return t;do{if(cs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&yu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ir(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Kf(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Kf(i,e){return St(i.prev,i,e.prev)<0&&St(e.next,i,i.next)<0}function jf(i,e,t,n){let s=i;do s.z===0&&(s.z=bl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Qf(s)}function Qf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function bl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ep(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ls(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&yu(i,e,t,n,s,r,o,a)}function tp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!np(i,e)&&(ir(i,e)&&ir(e,i)&&ip(i,e)&&(St(i.prev,i,e.prev)||St(i,e.prev,e))||cs(i,e)&&St(i.prev,i,i.next)>0&&St(e.prev,e,e.next)>0)}function St(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function cs(i,e){return i.x===e.x&&i.y===e.y}function xu(i,e,t,n){let s=$r(St(i,e,t)),r=$r(St(i,e,n)),o=$r(St(t,n,i)),a=$r(St(t,n,e));return!!(s!==r&&o!==a||s===0&&Yr(i,t,e)||r===0&&Yr(i,n,e)||o===0&&Yr(t,i,n)||a===0&&Yr(t,e,n))}function Yr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function np(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ir(i,e){return St(i.prev,i,i.next)<0?St(i,e,i.next)>=0&&St(i,i.prev,e)>=0:St(i,e,i.prev)<0||St(i,i.next,e)<0}function ip(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _u(i,e){let t=Ml(i.i,i.x,i.y),n=Ml(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _h(i,e,t,n){let s=Ml(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ml(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Sl=class{static triangulate(e,t,n=2){return Gf(e,t,n)}},_i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];vh(e),bh(n,e);let o=e.length;t.forEach(vh);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,bh(n,t[l]);let a=Sl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function vh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var rr=class i extends mt{constructor(e=new wi([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:rp,_,x=!1,E,w,T,C;p&&(_=p.getSpacedPoints(h),x=!0,f=!1,E=p.computeFrenetFrames(h,!1),w=new L,T=new L,C=new L),f||(m=0,d=0,g=0,y=0);let M=a.extractPoints(c),v=M.shape,P=M.holes;if(!_i.isClockWise(v)){v=v.reverse();for(let D=0,N=P.length;D<N;D++){let O=P[D];_i.isClockWise(O)&&(P[D]=O.reverse())}}function H(D){let O=10000000000000001e-36,V=D[0];for(let Q=1;Q<=D.length;Q++){let ee=Q%D.length,re=D[ee],Ve=re.x-V.x,He=re.y-V.y,I=Ve*Ve+He*He,S=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(V.x),Math.abs(V.y)),z=O*S*S;if(I<=z){D.splice(ee,1),Q--;continue}V=re}}H(v),P.forEach(H);let G=P.length,Z=v;for(let D=0;D<G;D++){let N=P[D];v=v.concat(N)}function X(D,N,O){return N||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(N,O)}let ie=v.length;function $(D,N,O){let V,Q,ee,re=D.x-N.x,Ve=D.y-N.y,He=O.x-D.x,I=O.y-D.y,S=re*re+Ve*Ve,z=re*I-Ve*He;if(Math.abs(z)>Number.EPSILON){let Y=Math.sqrt(S),te=Math.sqrt(He*He+I*I),J=N.x-Ve/Y,Te=N.y+re/Y,ue=O.x-I/te,Se=O.y+He/te,we=((ue-J)*I-(Se-Te)*He)/(re*I-Ve*He);V=J+re*we-D.x,Q=Te+Ve*we-D.y;let oe=V*V+Q*Q;if(oe<=2)return new he(V,Q);ee=Math.sqrt(oe/2)}else{let Y=!1;re>Number.EPSILON?He>Number.EPSILON&&(Y=!0):re<-Number.EPSILON?He<-Number.EPSILON&&(Y=!0):Math.sign(Ve)===Math.sign(I)&&(Y=!0),Y?(V=-Ve,Q=re,ee=Math.sqrt(S)):(V=re,Q=Ve,ee=Math.sqrt(S/2))}return new he(V/ee,Q/ee)}let de=[];for(let D=0,N=Z.length,O=N-1,V=D+1;D<N;D++,O++,V++)O===N&&(O=0),V===N&&(V=0),de[D]=$(Z[D],Z[O],Z[V]);let me=[],_e,ze=de.concat();for(let D=0,N=G;D<N;D++){let O=P[D];_e=[];for(let V=0,Q=O.length,ee=Q-1,re=V+1;V<Q;V++,ee++,re++)ee===Q&&(ee=0),re===Q&&(re=0),_e[V]=$(O[V],O[ee],O[re]);me.push(_e),ze=ze.concat(_e)}let Xe;if(m===0)Xe=_i.triangulateShape(Z,P);else{let D=[],N=[];for(let O=0;O<m;O++){let V=O/m,Q=d*Math.cos(V*Math.PI/2),ee=g*Math.sin(V*Math.PI/2)+y;for(let re=0,Ve=Z.length;re<Ve;re++){let He=X(Z[re],de[re],ee);Ce(He.x,He.y,-Q),V===0&&D.push(He)}for(let re=0,Ve=G;re<Ve;re++){let He=P[re];_e=me[re];let I=[];for(let S=0,z=He.length;S<z;S++){let Y=X(He[S],_e[S],ee);Ce(Y.x,Y.y,-Q),V===0&&I.push(Y)}V===0&&N.push(I)}}Xe=_i.triangulateShape(D,N)}let tt=Xe.length,Qe=g+y;for(let D=0;D<ie;D++){let N=f?X(v[D],ze[D],Qe):v[D];x?(T.copy(E.normals[0]).multiplyScalar(N.x),w.copy(E.binormals[0]).multiplyScalar(N.y),C.copy(_[0]).add(T).add(w),Ce(C.x,C.y,C.z)):Ce(N.x,N.y,0)}for(let D=1;D<=h;D++)for(let N=0;N<ie;N++){let O=f?X(v[N],ze[N],Qe):v[N];x?(T.copy(E.normals[D]).multiplyScalar(O.x),w.copy(E.binormals[D]).multiplyScalar(O.y),C.copy(_[D]).add(T).add(w),Ce(C.x,C.y,C.z)):Ce(O.x,O.y,u/h*D)}for(let D=m-1;D>=0;D--){let N=D/m,O=d*Math.cos(N*Math.PI/2),V=g*Math.sin(N*Math.PI/2)+y;for(let Q=0,ee=Z.length;Q<ee;Q++){let re=X(Z[Q],de[Q],V);Ce(re.x,re.y,u+O)}for(let Q=0,ee=P.length;Q<ee;Q++){let re=P[Q];_e=me[Q];for(let Ve=0,He=re.length;Ve<He;Ve++){let I=X(re[Ve],_e[Ve],V);x?Ce(I.x,I.y+_[h-1].y,_[h-1].x+O):Ce(I.x,I.y,u+O)}}}K(),se();function K(){let D=s.length/3;if(f){let N=0,O=ie*N;for(let V=0;V<tt;V++){let Q=Xe[V];be(Q[2]+O,Q[1]+O,Q[0]+O)}N=h+m*2,O=ie*N;for(let V=0;V<tt;V++){let Q=Xe[V];be(Q[0]+O,Q[1]+O,Q[2]+O)}}else{for(let N=0;N<tt;N++){let O=Xe[N];be(O[2],O[1],O[0])}for(let N=0;N<tt;N++){let O=Xe[N];be(O[0]+ie*h,O[1]+ie*h,O[2]+ie*h)}}n.addGroup(D,s.length/3-D,0)}function se(){let D=s.length/3,N=0;ve(Z,N),N+=Z.length;for(let O=0,V=P.length;O<V;O++){let Q=P[O];ve(Q,N),N+=Q.length}n.addGroup(D,s.length/3-D,1)}function ve(D,N){let O=D.length;for(;--O>=0;){let V=O,Q=O-1;Q<0&&(Q=D.length-1);for(let ee=0,re=h+m*2;ee<re;ee++){let Ve=ie*ee,He=ie*(ee+1),I=N+V+Ve,S=N+Q+Ve,z=N+Q+He,Y=N+V+He;$e(I,S,z,Y)}}}function Ce(D,N,O){l.push(D),l.push(N),l.push(O)}function be(D,N,O){ut(D),ut(N),ut(O);let V=s.length/3,Q=b.generateTopUV(n,s,V-3,V-2,V-1);A(Q[0]),A(Q[1]),A(Q[2])}function $e(D,N,O,V){ut(D),ut(N),ut(V),ut(N),ut(O),ut(V);let Q=s.length/3,ee=b.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);A(ee[0]),A(ee[1]),A(ee[3]),A(ee[1]),A(ee[2]),A(ee[3])}function ut(D){s.push(l[D*3+0]),s.push(l[D*3+1]),s.push(l[D*3+2])}function A(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return op(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yo[s.type]().fromJSON(s)),new i(n,e.options)}},rp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-u),new he(f,1-g),new he(y,1-p)]:[new he(a,1-l),new he(h,1-u),new he(d,1-g),new he(m,1-p)]}};function op(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wl=class i extends Zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},or=class i extends mt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=je(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new L,f=new he,d=new L,g=new L,y=new L,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let b=0;b<=t;b++){let _=n+b*h*s,x=Math.sin(_),E=Math.cos(_);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*E,o.push(u.x,u.y,u.z),f.x=b/t,f.y=w/(e.length-1),a.push(f.x,f.y);let T=l[3*w+0]*x,C=l[3*w+1],M=l[3*w+0]*E;c.push(T,C,M)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let x=_+b*e.length,E=x,w=x+e.length,T=x+e.length+1,C=x+1;r.push(E,w,C),r.push(T,C,w)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},El=class i extends Zs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ar=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let _=0;_<c;_++){let x=_*u-r;g.push(x,-b,0),y.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let _=b+c*p,x=b+c*(p+1),E=b+1+c*(p+1),w=b+1+c*p;d.push(_,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},lr=class i extends mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new L,g=new he;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let b=p+m,_=b,x=b+n+1,E=b+n+2,w=b+1;a.push(_,x,w),a.push(x,E,w)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var et=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,f=new L,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let b=[],_=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let w=E/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(w+x,1-_),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let _=h[p][b+1],x=h[p][b],E=h[p+1][b],w=h[p+1][b+1];(p!==0||o>0)&&d.push(_,x,w),(p!==n-1||l<Math.PI)&&d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ut=class i extends mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;o.push(y,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Tl=class i extends mt{constructor(e=new Qs(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new he,h=new L,u=[],f=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(d,2));function y(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),b(),p()}function m(_){h=e.getPointAt(_/t,h);let x=o.normals[_],E=o.binormals[_];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,C=Math.sin(T),M=-Math.cos(T);l.x=M*x.x+C*E.x,l.y=M*x.y+C*E.y,l.z=M*x.z+C*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let E=(s+1)*(_-1)+(x-1),w=(s+1)*_+(x-1),T=(s+1)*_+x,C=(s+1)*(_-1)+x;g.push(E,w,C),g.push(w,T,C)}}function b(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)c.x=_/t,c.y=x/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Al=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vt=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _o=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bo=class extends Ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ul:r=e,a=2*t-n;break;case dl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ul:o=e,l=2*n-t;break;case dl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*y+.5*g,x=d*m-d*y;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+b*o[c+E]+_*o[l+E]+x*o[u+E];return r}},Mo=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},So=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zr(t,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zr(e.times,Array),values:Zr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case Jr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Jr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ap(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=t[u+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=eo;var oi=class extends on{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Os;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="color";var Eo=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="number";var To=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},cr=class extends on{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends on{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Os;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="vector";var Ro=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vu=new Ro,Co=class{constructor(e){this.manager=e!==void 0?e:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ai=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Rl=class extends Ai{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ll=new Je,Mh=new L,Sh=new L,hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mh),Sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sh),t.updateMatrixWorld(),ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cl=class extends hr{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Si*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Il=class extends Ai{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Cl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wh=new Je,Ps=new L,cl=new L,Pl=class extends hr{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ps),cl.copy(n.position),cl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cl),n.updateMatrixWorld(),s.makeTranslation(-Ps.x,-Ps.y,-Ps.z),wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh,n.coordinateSystem,n.reversedDepth)}},Ll=class extends Ai{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ur=class extends Xs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dl=class extends hr{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nl=class extends Ai{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Dl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Io=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ul=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var ic="\\[\\]\\.:\\/",lp=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",cp="[^"+ic.replace("\\.","")+"]",hp=/((?:WC+[\/:])*)/.source.replace("WC",sc),up=/(WCOD+)?/.source.replace("WCOD",cp),dp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),pp=new RegExp("^"+hp+up+dp+fp+"$"),mp=["material","materials","bones","map"],Fl=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lp,"")}static parseTrackName(e){let t=pp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Fl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);function rc(i,e,t,n){let s=gp(n);switch(t){case Yl:return i*e;case Wo:return i*e/s.components*s.byteLength;case Xo:return i*e/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case qo:return i*e*2/s.components*s.byteLength;case $l:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case Yo:return i*e*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case $o:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ma:case ga:case ya:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xa:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gp(i){switch(i){case vn:case Vl:return{byteLength:1,components:1};case hs:case Wl:case us:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case ci:case Ho:case bn:return{byteLength:4,components:1};case Xl:case ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sp(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Op=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,$p=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,em="gl_FragColor = linearToOutputTexel( gl_FragColor );",tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,om=`#ifdef USE_ENVMAP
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
#endif`,am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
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
#endif`,Mm=`struct PhysicalMaterial {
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
}`,Sm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,P0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,G0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,$0=`#define STANDARD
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
}`,Z0=`#define TOON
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
}`,J0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:wp,alphahash_pars_fragment:Ep,alphamap_fragment:Tp,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Ip,aomap_pars_fragment:Pp,batching_pars_vertex:Lp,batching_vertex:Dp,begin_vertex:Np,beginnormal_vertex:Up,bsdfs:Fp,iridescence_fragment:Op,bumpmap_pars_fragment:Bp,clipping_planes_fragment:kp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Gp,color_fragment:Vp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:qp,common:Yp,cube_uv_reflection_fragment:$p,defaultnormal_vertex:Zp,displacementmap_pars_vertex:Jp,displacementmap_vertex:Kp,emissivemap_fragment:jp,emissivemap_pars_fragment:Qp,colorspace_fragment:em,colorspace_pars_fragment:tm,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:sm,envmap_pars_vertex:rm,envmap_physical_pars_fragment:gm,envmap_vertex:om,fog_vertex:am,fog_pars_vertex:lm,fog_fragment:cm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:dm,lights_lambert_fragment:fm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:ym,lights_toon_pars_fragment:xm,lights_phong_fragment:_m,lights_phong_pars_fragment:vm,lights_physical_fragment:bm,lights_physical_pars_fragment:Mm,lights_fragment_begin:Sm,lights_fragment_maps:wm,lights_fragment_end:Em,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Cm,map_fragment:Im,map_pars_fragment:Pm,map_particle_fragment:Lm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Nm,metalnessmap_pars_fragment:Um,morphinstance_vertex:Fm,morphcolor_vertex:Om,morphnormal_vertex:Bm,morphtarget_pars_vertex:km,morphtarget_vertex:zm,normal_fragment_begin:Hm,normal_fragment_maps:Gm,normal_pars_fragment:Vm,normal_pars_vertex:Wm,normal_vertex:Xm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Zm,iridescence_pars_fragment:Jm,opaque_fragment:Km,packing:jm,premultiplied_alpha_fragment:Qm,project_vertex:e0,dithering_fragment:t0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:o0,shadowmap_vertex:a0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:d0,specularmap_fragment:f0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:y0,transmission_pars_fragment:x0,uv_pars_fragment:_0,uv_pars_vertex:v0,uv_vertex:b0,worldpos_vertex:M0,background_vert:S0,background_frag:w0,backgroundCube_vert:E0,backgroundCube_frag:T0,cube_vert:A0,cube_frag:R0,depth_vert:C0,depth_frag:I0,distanceRGBA_vert:P0,distanceRGBA_frag:L0,equirect_vert:D0,equirect_frag:N0,linedashed_vert:U0,linedashed_frag:F0,meshbasic_vert:O0,meshbasic_frag:B0,meshlambert_vert:k0,meshlambert_frag:z0,meshmatcap_vert:H0,meshmatcap_frag:G0,meshnormal_vert:V0,meshnormal_frag:W0,meshphong_vert:X0,meshphong_frag:q0,meshphysical_vert:Y0,meshphysical_frag:$0,meshtoon_vert:Z0,meshtoon_frag:J0,points_vert:K0,points_frag:j0,shadow_vert:Q0,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng},pe={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},In={basic:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new De(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Gt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Gt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Gt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new De(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Gt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Gt([pe.points,pe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Gt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Gt([pe.common,pe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Gt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Gt([pe.sprite,pe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:Gt([pe.common,pe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:Gt([pe.lights,pe.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};In.physical={uniforms:Gt([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Sa={r:0,b:0,g:0},Li=new qt,ig=new Je;function sg(i,e,t,n,s,r,o){let a=new De(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1,E=g(_);E===null?p(a,l):E&&E.isColor&&(p(E,1),x=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){let E=g(x);E&&(E.isCubeTexture||E.mapping===fr)?(h===void 0&&(h=new st(new Fe(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Pi(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Li.copy(x.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(Li)),h.material.toneMapped=it.getTransfer(E.colorSpace)!==ct,(u!==E||f!==E.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new st(new ar(2,2),new dn({name:"BackgroundMaterial",uniforms:Pi(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=it.getTransfer(E.colorSpace)!==ct,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,x){_.getRGB(Sa,tc(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:y,addToRenderList:m,dispose:b}}function rg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,P,F,H,G){let Z=!1,X=u(H,F,P);r!==X&&(r=X,c(r.object)),Z=d(v,H,F,G),Z&&g(v,H,F,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(v,P,F,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,P,F){let H=F.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let Z=G[P.id];Z===void 0&&(Z={},G[P.id]=Z);let X=Z[H];return X===void 0&&(X=f(l()),Z[H]=X),X}function f(v){let P=[],F=[],H=[];for(let G=0;G<t;G++)P[G]=0,F[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:H,object:v,attributes:{},index:null}}function d(v,P,F,H){let G=r.attributes,Z=P.attributes,X=0,ie=F.getAttributes();for(let $ in ie)if(ie[$].location>=0){let me=G[$],_e=Z[$];if(_e===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(_e=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(_e=v.instanceColor)),me===void 0||me.attribute!==_e||_e&&me.data!==_e.data)return!0;X++}return r.attributesNum!==X||r.index!==H}function g(v,P,F,H){let G={},Z=P.attributes,X=0,ie=F.getAttributes();for(let $ in ie)if(ie[$].location>=0){let me=Z[$];me===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));let _e={};_e.attribute=me,me&&me.data&&(_e.data=me.data),G[$]=_e,X++}r.attributes=G,r.attributesNum=X,r.index=H}function y(){let v=r.newAttributes;for(let P=0,F=v.length;P<F;P++)v[P]=0}function m(v){p(v,0)}function p(v,P){let F=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;F[v]=1,H[v]===0&&(i.enableVertexAttribArray(v),H[v]=1),G[v]!==P&&(i.vertexAttribDivisor(v,P),G[v]=P)}function b(){let v=r.newAttributes,P=r.enabledAttributes;for(let F=0,H=P.length;F<H;F++)P[F]!==v[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function _(v,P,F,H,G,Z,X){X===!0?i.vertexAttribIPointer(v,P,F,G,Z):i.vertexAttribPointer(v,P,F,H,G,Z)}function x(v,P,F,H){y();let G=H.attributes,Z=F.getAttributes(),X=P.defaultAttributeValues;for(let ie in Z){let $=Z[ie];if($.location>=0){let de=G[ie];if(de===void 0&&(ie==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),ie==="instanceColor"&&v.instanceColor&&(de=v.instanceColor)),de!==void 0){let me=de.normalized,_e=de.itemSize,ze=e.get(de);if(ze===void 0)continue;let Xe=ze.buffer,tt=ze.type,Qe=ze.bytesPerElement,K=tt===i.INT||tt===i.UNSIGNED_INT||de.gpuType===Ho;if(de.isInterleavedBufferAttribute){let se=de.data,ve=se.stride,Ce=de.offset;if(se.isInstancedInterleavedBuffer){for(let be=0;be<$.locationSize;be++)p($.location+be,se.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let be=0;be<$.locationSize;be++)m($.location+be);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let be=0;be<$.locationSize;be++)_($.location+be,_e/$.locationSize,tt,me,ve*Qe,(Ce+_e/$.locationSize*be)*Qe,K)}else{if(de.isInstancedBufferAttribute){for(let se=0;se<$.locationSize;se++)p($.location+se,de.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let se=0;se<$.locationSize;se++)m($.location+se);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let se=0;se<$.locationSize;se++)_($.location+se,_e/$.locationSize,tt,me,_e*Qe,_e/$.locationSize*se*Qe,K)}}else if(X!==void 0){let me=X[ie];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv($.location,me);break;case 3:i.vertexAttrib3fv($.location,me);break;case 4:i.vertexAttrib4fv($.location,me);break;default:i.vertexAttrib1fv($.location,me)}}}}b()}function E(){C();for(let v in n){let P=n[v];for(let F in P){let H=P[F];for(let G in H)h(H[G].object),delete H[G];delete P[F]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let F in P){let H=P[F];for(let G in H)h(H[G].object),delete H[G];delete P[F]}delete n[v.id]}function T(v){for(let P in n){let F=n[P];if(F[v.id]===void 0)continue;let H=F[v.id];for(let G in H)h(H[G].object),delete H[G];delete F[v.id]}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function og(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ag(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==bn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:w}}function lg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new wn,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,_=b*4,x=p.clippingState||null;l.value=x,x=h(g,f,_,d);for(let E=0;E!==_;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=d+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==y;++_,x+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function cg(i){let e=new WeakMap;function t(o,a){return a===Bo?o.mapping=Ri:a===ko&&(o.mapping=Ci),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bo||a===ko)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ro(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ms=4,bu=[.125,.215,.35,.446,.526,.582],Ui=20,oc=new ur,Mu=new De,ac=null,lc=0,cc=0,hc=!1,Ni=(1+Math.sqrt(5))/2,ps=1/Ni,Su=[new L(-Ni,ps,0),new L(Ni,ps,0),new L(-ps,0,Ni),new L(ps,0,Ni),new L(0,Ni,-ps),new L(0,Ni,ps),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],hg=new L,Ta=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=hg}=r;ac=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ac,lc,cc),this._renderer.xr.enabled=hc,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===Ci?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ac=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:us,format:fn,colorSpace:Mi,depthBuffer:!1},s=wu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=dg(r,e,t)}return s}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,oc)}_sceneToCubeUV(e,t,n,s,r){let l=new zt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Mu),u.toneMapping=Gn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new Ot({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),m=new st(new Fe,y),p=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,p=!0):(y.color.copy(Mu),p=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):x===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let E=this._cubeSize;wa(s,x*E,_>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ri||e.mapping===Ci;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;wa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,oc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Su[(s-r-1)%Su.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new st(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);let p=[],b=0;for(let T=0;T<Ui;++T){let C=T/y,M=Math.exp(-C*C/2);p.push(M),T===0?b+=M:T<m&&(b+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let x=this._sizeLods[s],E=3*x*(s>_-ms?s-_+ms:0),w=4*(this._cubeSize-x);wa(t,E,w,3*x,2*x),l.setRenderTarget(t),l.render(u,oc)}};function ug(i){let e=[],t=[],n=[],s=i,r=i-ms+1+bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ms?l=bu[o-i+ms-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,C=w>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];b.set(M,y*g*w),_.set(f,m*g*w);let v=[w,w,w,w,w,w];x.set(v,p*g*w)}let E=new mt;E.setAttribute("position",new Nt(b,y)),E.setAttribute("uv",new Nt(_,m)),E.setAttribute("faceIndex",new Nt(x,p)),e.push(E),s>ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wu(i,e,t){let n=new En(i,e,t);return n.texture.mapping=fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dg(i,e,t){let n=new Float32Array(Ui),s=new L(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Eu(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Tu(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function vc(){return`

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
	`}function fg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Bo||l===ko,h=l===Ri||l===Ci;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ta(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ta(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function pg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let _=0,x=b.length;_<x;_+=3){let E=b[_+0],w=b[_+1],T=b[_+2];f.push(E,w,w,T,T,E)}}else if(g!==void 0){let b=g.array;y=g.version;for(let _=0,x=b.length/3-1;_<x;_+=3){let E=_+0,w=_+1,T=_+2;f.push(E,w,w,T,T,E)}}else return;let m=new(ec(f)?Ws:Vs)(f,1);m.version=y;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function gg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*y[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xg(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let x=a.attributes.position.count*_,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*E*4*u),T=new Hs(w,x,E,u);T.type=bn,T.needsUpdate=!0;let C=_*4;for(let v=0;v<u;v++){let P=m[v],F=p[v],H=b[v],G=x*E*4*v;for(let Z=0;Z<P.count;Z++){let X=Z*C;d===!0&&(s.fromBufferAttribute(P,Z),w[G+X+0]=s.x,w[G+X+1]=s.y,w[G+X+2]=s.z,w[G+X+3]=0),g===!0&&(s.fromBufferAttribute(F,Z),w[G+X+4]=s.x,w[G+X+5]=s.y,w[G+X+6]=s.z,w[G+X+7]=0),y===!0&&(s.fromBufferAttribute(H,Z),w[G+X+8]=s.x,w[G+X+9]=s.y,w[G+X+10]=s.z,w[G+X+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new he(x,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _g(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var qu=new Xt,Au=new Ys(1,1),Yu=new Hs,$u=new io,Zu=new qs,Ru=[],Cu=[],Iu=new Float32Array(16),Pu=new Float32Array(9),Lu=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Aa(i,e){let t=Cu[e];t===void 0&&(t=new Int32Array(e),Cu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),It(t,n)}}function Eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;Pu.set(n),i.uniformMatrix3fv(this.addr,!1,Pu),It(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;Iu.set(n),i.uniformMatrix4fv(this.addr,!1,Iu),It(t,n)}}function Ag(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Ug(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Au.compareFunction=Kl,r=Au):r=qu,t.setTexture2D(e||r,s)}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$u,s)}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Zu,s)}function Bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yu,s)}function kg(i){switch(i){case 5126:return vg;case 35664:return bg;case 35665:return Mg;case 35666:return Sg;case 35674:return wg;case 35675:return Eg;case 35676:return Tg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Ig;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}function zg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function Gg(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Vg(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Wg(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xg(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qg(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yg(i,e){i.uniform1iv(this.addr,e)}function $g(i,e){i.uniform2iv(this.addr,e)}function Zg(i,e){i.uniform3iv(this.addr,e)}function Jg(i,e){i.uniform4iv(this.addr,e)}function Kg(i,e){i.uniform1uiv(this.addr,e)}function jg(i,e){i.uniform2uiv(this.addr,e)}function Qg(i,e){i.uniform3uiv(this.addr,e)}function ey(i,e){i.uniform4uiv(this.addr,e)}function ty(i,e,t){let n=this.cache,s=e.length,r=Aa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||qu,r[o])}function ny(i,e,t){let n=this.cache,s=e.length,r=Aa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$u,r[o])}function iy(i,e,t){let n=this.cache,s=e.length,r=Aa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Zu,r[o])}function sy(i,e,t){let n=this.cache,s=e.length,r=Aa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yu,r[o])}function ry(i){switch(i){case 5126:return zg;case 35664:return Hg;case 35665:return Gg;case 35666:return Vg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return $g;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}var dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}},fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ry(t.type)}},pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function Du(i,e){i.seq.push(e),i.map[e.id]=e}function oy(i,e,t){let n=i.name,s=n.length;for(uc.lastIndex=0;;){let r=uc.exec(n),o=uc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Du(t,c===void 0?new dc(a,i,e):new fc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new pc(a),Du(t,u)),t=u}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);oy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Nu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ay=37297,ly=0;function cy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Uu=new Ye;function hy(i){it._getMatrix(Uu,it.workingColorSpace,i);let e=`mat3( ${Uu.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Bs:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+cy(i.getShaderSource(e),a)}else return r}function uy(i,e){let t=hy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dy(i,e){let t;switch(e){case $h:t="Linear";break;case Zh:t="Reinhard";break;case Jh:t="Cineon";break;case Kh:t="ACESFilmic";break;case Qh:t="AgX";break;case eu:t="Neutral";break;case jh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ea=new L;function fy(){it.getLuminanceCoefficients(Ea);let i=Ea.x.toFixed(4),e=Ea.y.toFixed(4),t=Ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function my(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _r(i){return i!==""}function Ou(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(i){return i.replace(yy,_y)}var xy=new Map;function _y(i,e){let t=Ke[e];if(t===void 0){let n=xy.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mc(t)}var vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ku(i){return i.replace(vy,by)}function by(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function My(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ah?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function Sy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ri:case Ci:e="ENVMAP_TYPE_CUBE";break;case fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ci:e="ENVMAP_MODE_REFRACTION";break}return e}function Ey(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hl:e="ENVMAP_BLENDING_MULTIPLY";break;case qh:e="ENVMAP_BLENDING_MIX";break;case Yh:e="ENVMAP_BLENDING_ADD";break}return e}function Ty(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ay(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=My(t),c=Sy(t),h=wy(t),u=Ey(t),f=Ty(t),d=py(t),g=my(r),y=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(m=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[zu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Gn?dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,uy("linearToOutputTexel",t.outputColorSpace),fy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=mc(o),o=Ou(o,t),o=Bu(o,t),a=mc(a),a=Ou(a,t),a=Bu(a,t),o=ku(o),a=ku(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+m+o,x=b+p+a,E=Nu(s,s.VERTEX_SHADER,_),w=Nu(s,s.FRAGMENT_SHADER,x);s.attachShader(y,E),s.attachShader(y,w),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(y)||"",H=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(w)||"",Z=F.trim(),X=H.trim(),ie=G.trim(),$=!0,de=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,E,w);else{let me=Fu(s,E,"vertex"),_e=Fu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+me+`
`+_e)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||ie==="")&&(de=!1);de&&(P.diagnostics={runnable:$,programLog:Z,vertexShader:{log:X,prefix:m},fragmentShader:{log:ie,prefix:p}})}s.deleteShader(E),s.deleteShader(w),C=new gs(s,y),M=gy(s,y)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,ay)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ly++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=w,this}var Ry=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yc(e),t.set(e,n)),n}},yc=class{constructor(e){this.id=Ry++,this.code=e,this.usedTimes=0}};function Cy(i,e,t,n,s,r,o){let a=new Gs,l=new gc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,v,P,F,H){let G=F.fog,Z=H.geometry,X=M.isMeshStandardMaterial?F.environment:null,ie=(M.isMeshStandardMaterial?t:e).get(M.envMap||X),$=ie&&ie.mapping===fr?ie.image.height:null,de=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_e=me!==void 0?me.length:0,ze=0;Z.morphAttributes.position!==void 0&&(ze=1),Z.morphAttributes.normal!==void 0&&(ze=2),Z.morphAttributes.color!==void 0&&(ze=3);let Xe,tt,Qe,K;if(de){let at=In[de];Xe=at.vertexShader,tt=at.fragmentShader}else Xe=M.vertexShader,tt=M.fragmentShader,l.update(M),Qe=l.getVertexShaderID(M),K=l.getFragmentShaderID(M);let se=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ce=H.isInstancedMesh===!0,be=H.isBatchedMesh===!0,$e=!!M.map,ut=!!M.matcap,A=!!ie,D=!!M.aoMap,N=!!M.lightMap,O=!!M.bumpMap,V=!!M.normalMap,Q=!!M.displacementMap,ee=!!M.emissiveMap,re=!!M.metalnessMap,Ve=!!M.roughnessMap,He=M.anisotropy>0,I=M.clearcoat>0,S=M.dispersion>0,z=M.iridescence>0,Y=M.sheen>0,te=M.transmission>0,J=He&&!!M.anisotropyMap,Te=I&&!!M.clearcoatMap,ue=I&&!!M.clearcoatNormalMap,Se=I&&!!M.clearcoatRoughnessMap,we=z&&!!M.iridescenceMap,oe=z&&!!M.iridescenceThicknessMap,xe=Y&&!!M.sheenColorMap,Be=Y&&!!M.sheenRoughnessMap,Pe=!!M.specularMap,ge=!!M.specularColorMap,Ze=!!M.specularIntensityMap,U=te&&!!M.transmissionMap,ce=te&&!!M.thicknessMap,fe=!!M.gradientMap,Ee=!!M.alphaMap,ae=M.alphaTest>0,ne=!!M.alphaHash,Re=!!M.extensions,qe=Gn;M.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(qe=i.toneMapping);let yt={shaderID:de,shaderType:M.type,shaderName:M.name,vertexShader:Xe,fragmentShader:tt,defines:M.defines,customVertexShaderID:Qe,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:be,batchingColor:be&&H._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&H.instanceColor!==null,instancingMorph:Ce&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Mi,alphaToCoverage:!!M.alphaToCoverage,map:$e,matcap:ut,envMap:A,envMapMode:A&&ie.mapping,envMapCubeUVHeight:$,aoMap:D,lightMap:N,bumpMap:O,normalMap:V,displacementMap:f&&Q,emissiveMap:ee,normalMapObjectSpace:V&&M.normalMapType===su,normalMapTangentSpace:V&&M.normalMapType===Jl,metalnessMap:re,roughnessMap:Ve,anisotropy:He,anisotropyMap:J,clearcoat:I,clearcoatMap:Te,clearcoatNormalMap:ue,clearcoatRoughnessMap:Se,dispersion:S,iridescence:z,iridescenceMap:we,iridescenceThicknessMap:oe,sheen:Y,sheenColorMap:xe,sheenRoughnessMap:Be,specularMap:Pe,specularColorMap:ge,specularIntensityMap:Ze,transmission:te,transmissionMap:U,thicknessMap:ce,gradientMap:fe,opaque:M.transparent===!1&&M.blending===vi&&M.alphaToCoverage===!1,alphaMap:Ee,alphaTest:ae,alphaHash:ne,combine:M.combine,mapUv:$e&&y(M.map.channel),aoMapUv:D&&y(M.aoMap.channel),lightMapUv:N&&y(M.lightMap.channel),bumpMapUv:O&&y(M.bumpMap.channel),normalMapUv:V&&y(M.normalMap.channel),displacementMapUv:Q&&y(M.displacementMap.channel),emissiveMapUv:ee&&y(M.emissiveMap.channel),metalnessMapUv:re&&y(M.metalnessMap.channel),roughnessMapUv:Ve&&y(M.roughnessMap.channel),anisotropyMapUv:J&&y(M.anisotropyMap.channel),clearcoatMapUv:Te&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&y(M.sheenRoughnessMap.channel),specularMapUv:Pe&&y(M.specularMap.channel),specularColorMapUv:ge&&y(M.specularColorMap.channel),specularIntensityMapUv:Ze&&y(M.specularIntensityMap.channel),transmissionMapUv:U&&y(M.transmissionMap.channel),thicknessMapUv:ce&&y(M.thicknessMap.channel),alphaMapUv:Ee&&y(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(V||He),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&($e||Ee),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ze,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:$e&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ft,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Re&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&M.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)v.push(P),v.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(b(v,M),_(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function _(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let v=g[M.type],P;if(v){let F=In[v];P=mu.clone(F.uniforms)}else P=M.uniforms;return P}function E(M,v){let P;for(let F=0,H=h.length;F<H;F++){let G=h[F];if(G.cacheKey===v){P=G,++P.usedTimes;break}}return P===void 0&&(P=new Ay(i,v,M,r),h.push(P)),P}function w(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:C}}function Iy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Py(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Hu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,y,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),e++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Py),n.length>1&&n.sort(f||Hu),s.length>1&&s.sort(f||Hu)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Ly(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Gu,i.set(n,[o])):s>=r.length?(o=new Gu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new De};break;case"SpotLight":t={position:new L,direction:new L,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Ny(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Uy=0;function Fy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Oy(i){let e=new Dy,t=Ny(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Je,o=new Je;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,b=0,_=0,x=0,E=0,w=0,T=0;c.sort(Fy);for(let M=0,v=c.length;M<v;M++){let P=c[M],F=P.color,H=P.intensity,G=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*H,u+=F.g*H,f+=F.b*H;else if(P.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(P.sh.coefficients[X],H);T++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ie=P.shadow,$=t.get(P);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,n.directionalShadow[d]=$,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=P.shadow.matrix,b++}n.directional[d]=X,d++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(F).multiplyScalar(H),X.distance=G,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[y]=X;let ie=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,ie.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[y]=ie.matrix,P.castShadow){let $=t.get(P);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=Z,x++}y++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(F).multiplyScalar(H),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=X,m++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let ie=P.shadow,$=t.get(P);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,$.shadowCameraNear=ie.camera.near,$.shadowCameraFar=ie.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=X,g++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(H),X.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,C.directionalLength=d,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=T,n.version=Uy++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let _=c[p];if(_.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(_.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function Vu(i){let e=new Oy(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function By(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Vu(i),e.set(s,[a])):r>=o.length?(a=new Vu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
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
}`;function Hy(i,e,t){let n=new as,s=new he,r=new he,o=new lt,a=new _o({depthPacking:iu}),l=new vo,c={},h=t.maxTextureSize,u={[xn]:Yt,[Yt]:xn,[Ft]:Ft},f=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:ky,fragmentShader:zy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new st(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let p=this.type;this.render=function(w,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Hn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=p!==Cn&&this.type===Cn,G=p===Cn&&this.type!==Cn;for(let Z=0,X=w.length;Z<X;Z++){let ie=w[Z],$=ie.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let de=$.getFrameExtents();if(s.multiply(de),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,$.mapSize.y=r.y)),$.map===null||H===!0||G===!0){let _e=this.type!==Cn?{minFilter:Jt,magFilter:Jt}:{};$.map!==null&&$.map.dispose(),$.map=new En(s.x,s.y,_e),$.map.texture.name=ie.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let me=$.getViewportCount();for(let _e=0;_e<me;_e++){let ze=$.getViewport(_e);o.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),F.viewport(o),$.updateMatrices(ie,_e),n=$.getFrustum(),x(T,C,$.camera,ie,this.type)}$.isPointLightShadow!==!0&&this.type===Cn&&b($,C),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,P)};function b(w,T){let C=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new En(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,C,f,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,C,d,y,null)}function _(w,T,C,M){let v=null,P=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)v=P;else if(v=C.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=v.uuid,H=T.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let Z=G[H];Z===void 0&&(Z=v.clone(),G[H]=Z,T.addEventListener("dispose",E)),v=Z}if(v.visible=T.visible,v.wireframe=T.wireframe,M===Cn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=i.properties.get(v);F.light=C}return v}function x(w,T,C,M,v){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Cn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let H=e.update(w),G=w.material;if(Array.isArray(G)){let Z=H.groups;for(let X=0,ie=Z.length;X<ie;X++){let $=Z[X],de=G[$.materialIndex];if(de&&de.visible){let me=_(w,de,M,v);w.onBeforeShadow(i,w,T,C,H,me,$),i.renderBufferDirect(C,null,H,me,w,$),w.onAfterShadow(i,w,T,C,H,me,$)}}}else if(G.visible){let Z=_(w,G,M,v);w.onBeforeShadow(i,w,T,C,H,Z,null),i.renderBufferDirect(C,null,H,Z,w,null),w.onAfterShadow(i,w,T,C,H,Z,null)}}let F=w.children;for(let H=0,G=F.length;H<G;H++)x(F[H],T,C,M,v)}function E(w){w.target.removeEventListener("dispose",E);for(let C in c){let M=c[C],v=w.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var Gy={[Po]:Lo,[Do]:Fo,[No]:Oo,[bi]:Uo,[Lo]:Po,[Fo]:Do,[Oo]:No,[Uo]:bi};function Vy(i,e){function t(){let U=!1,ce=new lt,fe=null,Ee=new lt(0,0,0,0);return{setMask:function(ae){fe!==ae&&!U&&(i.colorMask(ae,ae,ae,ae),fe=ae)},setLocked:function(ae){U=ae},setClear:function(ae,ne,Re,qe,yt){yt===!0&&(ae*=qe,ne*=qe,Re*=qe),ce.set(ae,ne,Re,qe),Ee.equals(ce)===!1&&(i.clearColor(ae,ne,Re,qe),Ee.copy(ce))},reset:function(){U=!1,fe=null,Ee.set(-1,0,0,0)}}}function n(){let U=!1,ce=!1,fe=null,Ee=null,ae=null;return{setReversed:function(ne){if(ce!==ne){let Re=e.get("EXT_clip_control");ne?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ce=ne;let qe=ae;ae=null,this.setClear(qe)}},getReversed:function(){return ce},setTest:function(ne){ne?se(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(ne){fe!==ne&&!U&&(i.depthMask(ne),fe=ne)},setFunc:function(ne){if(ce&&(ne=Gy[ne]),Ee!==ne){switch(ne){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case bi:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=ne}},setLocked:function(ne){U=ne},setClear:function(ne){ae!==ne&&(ce&&(ne=1-ne),i.clearDepth(ne),ae=ne)},reset:function(){U=!1,fe=null,Ee=null,ae=null,ce=!1}}}function s(){let U=!1,ce=null,fe=null,Ee=null,ae=null,ne=null,Re=null,qe=null,yt=null;return{setTest:function(at){U||(at?se(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(at){ce!==at&&!U&&(i.stencilMask(at),ce=at)},setFunc:function(at,Ln,Sn){(fe!==at||Ee!==Ln||ae!==Sn)&&(i.stencilFunc(at,Ln,Sn),fe=at,Ee=Ln,ae=Sn)},setOp:function(at,Ln,Sn){(ne!==at||Re!==Ln||qe!==Sn)&&(i.stencilOp(at,Ln,Sn),ne=at,Re=Ln,qe=Sn)},setLocked:function(at){U=at},setClear:function(at){yt!==at&&(i.clearStencil(at),yt=at)},reset:function(){U=!1,ce=null,fe=null,Ee=null,ae=null,ne=null,Re=null,qe=null,yt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,b=null,_=null,x=null,E=null,w=null,T=new De(0,0,0),C=0,M=!1,v=null,P=null,F=null,H=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ie>=2);let de=null,me={},_e=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),Xe=new lt().fromArray(_e),tt=new lt().fromArray(ze);function Qe(U,ce,fe,Ee){let ae=new Uint8Array(4),ne=i.createTexture();i.bindTexture(U,ne),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<fe;Re++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(ce+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ne}let K={};K[i.TEXTURE_2D]=Qe(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(bi),O(!1),V(Ol),se(i.CULL_FACE),D(Hn);function se(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ve(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ce(U,ce){return u[U]!==ce?(i.bindFramebuffer(U,ce),u[U]=ce,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ce),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function be(U,ce){let fe=d,Ee=!1;if(U){fe=f.get(ce),fe===void 0&&(fe=[],f.set(ce,fe));let ae=U.textures;if(fe.length!==ae.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Re=ae.length;ne<Re;ne++)fe[ne]=i.COLOR_ATTACHMENT0+ne;fe.length=ae.length,Ee=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(fe)}function $e(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let ut={[ii]:i.FUNC_ADD,[Ch]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};ut[Ph]=i.MIN,ut[Lh]=i.MAX;let A={[Dh]:i.ZERO,[Nh]:i.ONE,[Uh]:i.SRC_COLOR,[Kr]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[Fh]:i.ONE_MINUS_SRC_COLOR,[jr]:i.ONE_MINUS_SRC_ALPHA,[zh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function D(U,ce,fe,Ee,ae,ne,Re,qe,yt,at){if(U===Hn){y===!0&&(ve(i.BLEND),y=!1);return}if(y===!1&&(se(i.BLEND),y=!0),U!==Rh){if(U!==m||at!==M){if((p!==ii||x!==ii)&&(i.blendEquation(i.FUNC_ADD),p=ii,x=ii),at)switch(U){case vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dr:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,_=null,E=null,w=null,T.set(0,0,0),C=0,m=U,M=at}return}ae=ae||ce,ne=ne||fe,Re=Re||Ee,(ce!==p||ae!==x)&&(i.blendEquationSeparate(ut[ce],ut[ae]),p=ce,x=ae),(fe!==b||Ee!==_||ne!==E||Re!==w)&&(i.blendFuncSeparate(A[fe],A[Ee],A[ne],A[Re]),b=fe,_=Ee,E=ne,w=Re),(qe.equals(T)===!1||yt!==C)&&(i.blendColor(qe.r,qe.g,qe.b,yt),T.copy(qe),C=yt),m=U,M=!1}function N(U,ce){U.side===Ft?ve(i.CULL_FACE):se(i.CULL_FACE);let fe=U.side===Yt;ce&&(fe=!fe),O(fe),U.blending===vi&&U.transparent===!1?D(Hn):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ee=U.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ee(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function V(U){U!==Eh?(se(i.CULL_FACE),U!==P&&(U===Ol?i.cullFace(i.BACK):U===Th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),P=U}function Q(U){U!==F&&(X&&i.lineWidth(U),F=U)}function ee(U,ce,fe){U?(se(i.POLYGON_OFFSET_FILL),(H!==ce||G!==fe)&&(i.polygonOffset(ce,fe),H=ce,G=fe)):ve(i.POLYGON_OFFSET_FILL)}function re(U){U?se(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=i.TEXTURE0+Z-1),de!==U&&(i.activeTexture(U),de=U)}function He(U,ce,fe){fe===void 0&&(de===null?fe=i.TEXTURE0+Z-1:fe=de);let Ee=me[fe];Ee===void 0&&(Ee={type:void 0,texture:void 0},me[fe]=Ee),(Ee.type!==U||Ee.texture!==ce)&&(de!==fe&&(i.activeTexture(fe),de=fe),i.bindTexture(U,ce||K[U]),Ee.type=U,Ee.texture=ce)}function I(){let U=me[de];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(U){Xe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Xe.copy(U))}function Be(U){tt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),tt.copy(U))}function Pe(U,ce){let fe=c.get(ce);fe===void 0&&(fe=new WeakMap,c.set(ce,fe));let Ee=fe.get(U);Ee===void 0&&(Ee=i.getUniformBlockIndex(ce,U.name),fe.set(U,Ee))}function ge(U,ce){let Ee=c.get(ce).get(U);l.get(ce)!==Ee&&(i.uniformBlockBinding(ce,Ee,U.__bindingPointIndex),l.set(ce,Ee))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},de=null,me={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,b=null,_=null,x=null,E=null,w=null,T=new De(0,0,0),C=0,M=!1,v=null,P=null,F=null,H=null,G=null,Xe.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:ve,bindFramebuffer:Ce,drawBuffers:be,useProgram:$e,setBlending:D,setMaterial:N,setFlipSided:O,setCullFace:V,setLineWidth:Q,setPolygonOffset:ee,setScissorTest:re,activeTexture:Ve,bindTexture:He,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:we,texImage3D:oe,updateUBOMapping:Pe,uniformBlockBinding:ge,texStorage2D:ue,texStorage3D:Se,texSubImage2D:Y,texSubImage3D:te,compressedTexSubImage2D:J,compressedTexSubImage3D:Te,scissor:xe,viewport:Be,reset:Ze}}function Wy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):zs("canvas")}function y(I,S,z){let Y=1,te=He(I);if((te.width>z||te.height>z)&&(Y=z/Math.max(te.width,te.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(Y*te.width),Te=Math.floor(Y*te.height);u===void 0&&(u=g(J,Te));let ue=S?g(J,Te):u;return ue.width=J,ue.height=Te,ue.getContext("2d").drawImage(I,0,0,J,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Te+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,S,z,Y,te=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=S;if(S===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),S===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let Te=te?Bs:it.getTransfer(Y);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=Te===ct?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(I,S){let z;return I?S===null||S===ci||S===ds?z=i.DEPTH24_STENCIL8:S===bn?z=i.DEPTH32F_STENCIL8:S===hs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ci||S===ds?z=i.DEPTH_COMPONENT24:S===bn?z=i.DEPTH_COMPONENT32F:S===hs&&(z=i.DEPTH_COMPONENT16),z}function E(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Jt&&I.minFilter!==_n?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function w(I){let S=I.target;S.removeEventListener("dispose",w),C(S),S.isVideoTexture&&h.delete(S)}function T(I){let S=I.target;S.removeEventListener("dispose",T),v(S)}function C(I){let S=n.get(I);if(S.__webglInit===void 0)return;let z=I.source,Y=f.get(z);if(Y){let te=Y[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(I),Object.keys(Y).length===0&&f.delete(z)}n.remove(I)}function M(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let z=I.source,Y=f.get(z);delete Y[S.__cacheKey],o.memory.textures--}function v(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let te=0;te<S.__webglFramebuffer[Y].length;te++)i.deleteFramebuffer(S.__webglFramebuffer[Y][te]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=I.textures;for(let Y=0,te=z.length;Y<te;Y++){let J=n.get(z[Y]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(I)}let P=0;function F(){P=0}function H(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function G(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function Z(I,S){let z=n.get(I);if(I.isVideoTexture&&re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,I,S);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function X(I,S){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){K(z,I,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function ie(I,S){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){K(z,I,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function $(I,S){let z=n.get(I);if(I.version>0&&z.__version!==I.version){se(z,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}let de={[si]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Qr]:i.MIRRORED_REPEAT},me={[Jt]:i.NEAREST,[tu]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},_e={[ru]:i.NEVER,[uu]:i.ALWAYS,[ou]:i.LESS,[Kl]:i.LEQUAL,[au]:i.EQUAL,[hu]:i.GEQUAL,[lu]:i.GREATER,[cu]:i.NOTEQUAL};function ze(I,S){if(S.type===bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===_n||S.magFilter===zo||S.magFilter===pr||S.magFilter===li||S.minFilter===_n||S.minFilter===zo||S.minFilter===pr||S.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,de[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,de[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,de[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,me[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,me[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,_e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Jt||S.minFilter!==pr&&S.minFilter!==li||S.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xe(I,S){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",w));let Y=S.source,te=f.get(Y);te===void 0&&(te={},f.set(Y,te));let J=G(S);if(J!==I.__cacheKey){te[J]===void 0&&(te[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),te[J].usedTimes++;let Te=te[I.__cacheKey];Te!==void 0&&(te[I.__cacheKey].usedTimes--,Te.usedTimes===0&&M(S)),I.__cacheKey=J,I.__webglTexture=te[J].texture}return z}function tt(I,S,z){return Math.floor(Math.floor(I/z)/S)}function Qe(I,S,z,Y){let J=I.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,Y,S.data);else{J.sort((oe,xe)=>oe.start-xe.start);let Te=0;for(let oe=1;oe<J.length;oe++){let xe=J[Te],Be=J[oe],Pe=xe.start+xe.count,ge=tt(Be.start,S.width,4),Ze=tt(xe.start,S.width,4);Be.start<=Pe+1&&ge===Ze&&tt(Be.start+Be.count-1,S.width,4)===ge?xe.count=Math.max(xe.count,Be.start+Be.count-xe.start):(++Te,J[Te]=Be)}J.length=Te+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),Se=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let oe=0,xe=J.length;oe<xe;oe++){let Be=J[oe],Pe=Math.floor(Be.start/4),ge=Math.ceil(Be.count/4),Ze=Pe%S.width,U=Math.floor(Pe/S.width),ce=ge,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Ze,U,ce,fe,z,Y,S.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function K(I,S,z){let Y=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=i.TEXTURE_3D);let te=Xe(I,S),J=S.source;t.bindTexture(Y,I.__webglTexture,i.TEXTURE0+z);let Te=n.get(J);if(J.version!==Te.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let ue=it.getPrimaries(it.workingColorSpace),Se=S.colorSpace===Vn?null:it.getPrimaries(S.colorSpace),we=S.colorSpace===Vn||ue===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let oe=y(S.image,!1,s.maxTextureSize);oe=Ve(S,oe);let xe=r.convert(S.format,S.colorSpace),Be=r.convert(S.type),Pe=_(S.internalFormat,xe,Be,S.colorSpace,S.isVideoTexture);ze(Y,S);let ge,Ze=S.mipmaps,U=S.isVideoTexture!==!0,ce=Te.__version===void 0||te===!0,fe=J.dataReady,Ee=E(S,oe);if(S.isDepthTexture)Pe=x(S.format===fs,S.type),ce&&(U?t.texStorage2D(i.TEXTURE_2D,1,Pe,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,Pe,oe.width,oe.height,0,xe,Be,null));else if(S.isDataTexture)if(Ze.length>0){U&&ce&&t.texStorage2D(i.TEXTURE_2D,Ee,Pe,Ze[0].width,Ze[0].height);for(let ae=0,ne=Ze.length;ae<ne;ae++)ge=Ze[ae],U?fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ge.width,ge.height,xe,Be,ge.data):t.texImage2D(i.TEXTURE_2D,ae,Pe,ge.width,ge.height,0,xe,Be,ge.data);S.generateMipmaps=!1}else U?(ce&&t.texStorage2D(i.TEXTURE_2D,Ee,Pe,oe.width,oe.height),fe&&Qe(S,oe,xe,Be)):t.texImage2D(i.TEXTURE_2D,0,Pe,oe.width,oe.height,0,xe,Be,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Pe,Ze[0].width,Ze[0].height,oe.depth);for(let ae=0,ne=Ze.length;ae<ne;ae++)if(ge=Ze[ae],S.format!==fn)if(xe!==null)if(U){if(fe)if(S.layerUpdates.size>0){let Re=rc(ge.width,ge.height,S.format,S.type);for(let qe of S.layerUpdates){let yt=ge.data.subarray(qe*Re/ge.data.BYTES_PER_ELEMENT,(qe+1)*Re/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,qe,ge.width,ge.height,1,xe,yt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,ge.width,ge.height,oe.depth,xe,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Pe,ge.width,ge.height,oe.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,ge.width,ge.height,oe.depth,xe,Be,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Pe,ge.width,ge.height,oe.depth,0,xe,Be,ge.data)}else{U&&ce&&t.texStorage2D(i.TEXTURE_2D,Ee,Pe,Ze[0].width,Ze[0].height);for(let ae=0,ne=Ze.length;ae<ne;ae++)ge=Ze[ae],S.format!==fn?xe!==null?U?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,ge.width,ge.height,xe,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Pe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ge.width,ge.height,xe,Be,ge.data):t.texImage2D(i.TEXTURE_2D,ae,Pe,ge.width,ge.height,0,xe,Be,ge.data)}else if(S.isDataArrayTexture)if(U){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Pe,oe.width,oe.height,oe.depth),fe)if(S.layerUpdates.size>0){let ae=rc(oe.width,oe.height,S.format,S.type);for(let ne of S.layerUpdates){let Re=oe.data.subarray(ne*ae/oe.data.BYTES_PER_ELEMENT,(ne+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,oe.width,oe.height,1,xe,Be,Re)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,Be,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,oe.width,oe.height,oe.depth,0,xe,Be,oe.data);else if(S.isData3DTexture)U?(ce&&t.texStorage3D(i.TEXTURE_3D,Ee,Pe,oe.width,oe.height,oe.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,Be,oe.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,oe.width,oe.height,oe.depth,0,xe,Be,oe.data);else if(S.isFramebufferTexture){if(ce)if(U)t.texStorage2D(i.TEXTURE_2D,Ee,Pe,oe.width,oe.height);else{let ae=oe.width,ne=oe.height;for(let Re=0;Re<Ee;Re++)t.texImage2D(i.TEXTURE_2D,Re,Pe,ae,ne,0,xe,Be,null),ae>>=1,ne>>=1}}else if(Ze.length>0){if(U&&ce){let ae=He(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Pe,ae.width,ae.height)}for(let ae=0,ne=Ze.length;ae<ne;ae++)ge=Ze[ae],U?fe&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,xe,Be,ge):t.texImage2D(i.TEXTURE_2D,ae,Pe,xe,Be,ge);S.generateMipmaps=!1}else if(U){if(ce){let ae=He(oe);t.texStorage2D(i.TEXTURE_2D,Ee,Pe,ae.width,ae.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Be,oe)}else t.texImage2D(i.TEXTURE_2D,0,Pe,xe,Be,oe);m(S)&&p(Y),Te.__version=J.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function se(I,S,z){if(S.image.length!==6)return;let Y=Xe(I,S),te=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let J=n.get(te);if(te.version!==J.__version||Y===!0){t.activeTexture(i.TEXTURE0+z);let Te=it.getPrimaries(it.workingColorSpace),ue=S.colorSpace===Vn?null:it.getPrimaries(S.colorSpace),Se=S.colorSpace===Vn||Te===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let we=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,xe=[];for(let ne=0;ne<6;ne++)!we&&!oe?xe[ne]=y(S.image[ne],!0,s.maxCubemapSize):xe[ne]=oe?S.image[ne].image:S.image[ne],xe[ne]=Ve(S,xe[ne]);let Be=xe[0],Pe=r.convert(S.format,S.colorSpace),ge=r.convert(S.type),Ze=_(S.internalFormat,Pe,ge,S.colorSpace),U=S.isVideoTexture!==!0,ce=J.__version===void 0||Y===!0,fe=te.dataReady,Ee=E(S,Be);ze(i.TEXTURE_CUBE_MAP,S);let ae;if(we){U&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ze,Be.width,Be.height);for(let ne=0;ne<6;ne++){ae=xe[ne].mipmaps;for(let Re=0;Re<ae.length;Re++){let qe=ae[Re];S.format!==fn?Pe!==null?U?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,0,0,qe.width,qe.height,Pe,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,Ze,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,0,0,qe.width,qe.height,Pe,ge,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,Ze,qe.width,qe.height,0,Pe,ge,qe.data)}}}else{if(ae=S.mipmaps,U&&ce){ae.length>0&&Ee++;let ne=He(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,Ze,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(oe){U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe[ne].width,xe[ne].height,Pe,ge,xe[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,xe[ne].width,xe[ne].height,0,Pe,ge,xe[ne].data);for(let Re=0;Re<ae.length;Re++){let yt=ae[Re].image[ne].image;U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,0,0,yt.width,yt.height,Pe,ge,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,Ze,yt.width,yt.height,0,Pe,ge,yt.data)}}else{U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Pe,ge,xe[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,Pe,ge,xe[ne]);for(let Re=0;Re<ae.length;Re++){let qe=ae[Re];U?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,0,0,Pe,ge,qe.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,Ze,Pe,ge,qe.image[ne])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),J.__version=te.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ve(I,S,z,Y,te,J){let Te=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),Se=_(z.internalFormat,Te,ue,z.colorSpace),we=n.get(S),oe=n.get(z);if(oe.__renderTarget=S,!we.__hasExternalTextures){let xe=Math.max(1,S.width>>J),Be=Math.max(1,S.height>>J);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,J,Se,xe,Be,S.depth,0,Te,ue,null):t.texImage2D(te,J,Se,xe,Be,0,Te,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ee(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,te,oe.__webglTexture,0,Q(S)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,te,oe.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(I,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let Y=S.depthTexture,te=Y&&Y.isDepthTexture?Y.type:null,J=x(S.stencilBuffer,te),Te=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Q(S);ee(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,J,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,I)}else{let Y=S.textures;for(let te=0;te<Y.length;te++){let J=Y[te],Te=r.convert(J.format,J.colorSpace),ue=r.convert(J.type),Se=_(J.internalFormat,Te,ue,J.colorSpace),we=Q(S);z&&ee(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Se,S.width,S.height):ee(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,Se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let te=Y.__webglTexture,J=Q(S);if(S.depthTexture.format===ts)ee(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(S.depthTexture.format===fs)ee(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function $e(I){let S=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",te)};Y.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=Y}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?be(S.__webglFramebuffer[0],I):be(S.__webglFramebuffer,I)}else if(z){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ce(S.__webglDepthbuffer[Y],I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ce(S.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(I,S,z){let Y=n.get(I);S!==void 0&&ve(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&$e(I)}function A(I){let S=I.texture,z=n.get(I),Y=n.get(S);I.addEventListener("dispose",T);let te=I.textures,J=I.isWebGLCubeRenderTarget===!0,Te=te.length>1;if(Te||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=S.version,o.memory.textures++),J){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let Se=0;Se<S.mipmaps.length;Se++)z.__webglFramebuffer[ue][Se]=i.createFramebuffer()}else z.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)z.__webglFramebuffer[ue]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ue=0,Se=te.length;ue<Se;ue++){let we=n.get(te[ue]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ee(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<te.length;ue++){let Se=te[ue];z.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);let we=r.convert(Se.format,Se.colorSpace),oe=r.convert(Se.type),xe=_(Se.internalFormat,we,oe,Se.colorSpace,I.isXRRenderTarget===!0),Be=Q(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,xe,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ze(i.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)ve(z.__webglFramebuffer[ue][Se],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Se);else ve(z.__webglFramebuffer[ue],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ue=0,Se=te.length;ue<Se;ue++){let we=te[ue],oe=n.get(we),xe=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(xe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,oe.__webglTexture),ze(xe,we),ve(z.__webglFramebuffer,I,we,i.COLOR_ATTACHMENT0+ue,xe,0),m(we)&&p(xe)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Y.__webglTexture),ze(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let Se=0;Se<S.mipmaps.length;Se++)ve(z.__webglFramebuffer[Se],I,S,i.COLOR_ATTACHMENT0,ue,Se);else ve(z.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,ue,0);m(S)&&p(ue),t.unbindTexture()}I.depthBuffer&&$e(I)}function D(I){let S=I.textures;for(let z=0,Y=S.length;z<Y;z++){let te=S[z];if(m(te)){let J=b(I),Te=n.get(te).__webglTexture;t.bindTexture(J,Te),p(J),t.unbindTexture()}}}let N=[],O=[];function V(I){if(I.samples>0){if(ee(I)===!1){let S=I.textures,z=I.width,Y=I.height,te=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(I),ue=S.length>1;if(ue)for(let we=0;we<S.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Se=I.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<S.length;we++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let oe=n.get(S[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,te,i.NEAREST),l===!0&&(N.length=0,O.length=0,N.push(i.COLOR_ATTACHMENT0+we),I.depthBuffer&&I.resolveDepthBuffer===!1&&(N.push(J),O.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let we=0;we<S.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let oe=n.get(S[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Q(I){return Math.min(s.maxSamples,I.samples)}function ee(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function re(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Ve(I,S){let z=I.colorSpace,Y=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Mi&&z!==Vn&&(it.getTransfer(z)===ct?(Y!==fn||te!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function He(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=F,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ie,this.setTextureCube=$,this.rebindTextures=ut,this.setupRenderTarget=A,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ee}function Xy(i,e){function t(n,s=Vn){let r,o=it.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vl)return i.BYTE;if(n===Wl)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===us)return i.HALF_FLOAT;if(n===Yl)return i.ALPHA;if(n===$l)return i.RGB;if(n===fn)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===Zl)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===mr||n===gr||n===yr||n===xr)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Zo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Qo||n===ea)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jo||n===Qo)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ea)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ta||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ta)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===na)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ia)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===aa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===la)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ca)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===da)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ma||n===ga||n===ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ma)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xa||n===_a||n===va||n===ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yy=`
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

}`,xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $s(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dn({vertexShader:qy,fragmentShader:Yy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends kn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new xc,p={},b=t.getContextAttributes(),_=null,x=null,E=[],w=[],T=new he,C=null,M=new zt;M.viewport=new lt;let v=new zt;v.viewport=new lt;let P=[M,v],F=new Io,H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let se=E[K];return se===void 0&&(se=new rs,E[K]=se),se.getTargetRaySpace()},this.getControllerGrip=function(K){let se=E[K];return se===void 0&&(se=new rs,E[K]=se),se.getGripSpace()},this.getHand=function(K){let se=E[K];return se===void 0&&(se=new rs,E[K]=se),se.getHandSpace()};function Z(K){let se=w.indexOf(K.inputSource);if(se===-1)return;let ve=E[se];ve!==void 0&&(ve.update(K.inputSource,K.frame,c||o),ve.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ie);for(let K=0;K<E.length;K++){let se=w[K];se!==null&&(w[K]=null,E[K].disconnect(se))}H=null,G=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(_),d=null,f=null,u=null,s=null,x=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ce=null,be=null;b.depth&&(be=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=b.stencil?fs:ts,Ce=b.stencil?ds:ci);let $e={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer($e),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new En(f.textureWidth,f.textureHeight,{format:fn,type:vn,depthTexture:new Ys(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ve={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new En(d.framebufferWidth,d.framebufferHeight,{format:fn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(K){for(let se=0;se<K.removed.length;se++){let ve=K.removed[se],Ce=w.indexOf(ve);Ce>=0&&(w[Ce]=null,E[Ce].disconnect(ve))}for(let se=0;se<K.added.length;se++){let ve=K.added[se],Ce=w.indexOf(ve);if(Ce===-1){for(let $e=0;$e<E.length;$e++)if($e>=w.length){w.push(ve),Ce=$e;break}else if(w[$e]===null){w[$e]=ve,Ce=$e;break}if(Ce===-1)break}let be=E[Ce];be&&be.connect(ve)}}let $=new L,de=new L;function me(K,se,ve){$.setFromMatrixPosition(se.matrixWorld),de.setFromMatrixPosition(ve.matrixWorld);let Ce=$.distanceTo(de),be=se.projectionMatrix.elements,$e=ve.projectionMatrix.elements,ut=be[14]/(be[10]-1),A=be[14]/(be[10]+1),D=(be[9]+1)/be[5],N=(be[9]-1)/be[5],O=(be[8]-1)/be[0],V=($e[8]+1)/$e[0],Q=ut*O,ee=ut*V,re=Ce/(-O+V),Ve=re*-O;if(se.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ve),K.translateZ(re),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),be[10]===-1)K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let He=ut+re,I=A+re,S=Q-Ve,z=ee+(Ce-Ve),Y=D*A/I*He,te=N*A/I*He;K.projectionMatrix.makePerspective(S,z,Y,te,He,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function _e(K,se){se===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(se.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let se=K.near,ve=K.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),F.near=v.near=M.near=se,F.far=v.far=M.far=ve,(H!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,G=F.far),F.layers.mask=K.layers.mask|6,M.layers.mask=F.layers.mask&3,v.layers.mask=F.layers.mask&5;let Ce=K.parent,be=F.cameras;_e(F,Ce);for(let $e=0;$e<be.length;$e++)_e(be[$e],Ce);be.length===2?me(F,M,v):F.projectionMatrix.copy(M.projectionMatrix),ze(K,F,Ce)};function ze(K,se,ve){ve===null?K.matrix.copy(se.matrixWorld):(K.matrix.copy(ve.matrixWorld),K.matrix.invert(),K.matrix.multiply(se.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(se.projectionMatrix),K.projectionMatrixInverse.copy(se.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Si*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return p[K]};let Xe=null;function tt(K,se){if(h=se.getViewerPose(c||o),g=se,h!==null){let ve=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ce=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,Ce=!0);for(let A=0;A<ve.length;A++){let D=ve[A],N=null;if(d!==null)N=d.getViewport(D);else{let V=u.getViewSubImage(f,D);N=V.viewport,A===0&&(e.setRenderTargetTextures(x,V.colorTexture,V.depthStencilTexture),e.setRenderTarget(x))}let O=P[A];O===void 0&&(O=new zt,O.layers.enable(A),O.viewport=new lt,P[A]=O),O.matrix.fromArray(D.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(D.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(N.x,N.y,N.width,N.height),A===0&&(F.matrix.copy(O.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ce===!0&&F.cameras.push(O)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let A=u.getDepthInformation(ve[0]);A&&A.isValid&&A.texture&&m.init(A,s.renderState)}if(be&&be.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<ve.length;A++){let D=ve[A].camera;if(D){let N=p[D];N||(N=new $s,p[D]=N);let O=u.getCameraImage(D);N.sourceTexture=O}}}}for(let ve=0;ve<E.length;ve++){let Ce=w[ve],be=E[ve];Ce!==null&&be!==void 0&&be.update(Ce,se,c||o)}Xe&&Xe(K,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let Qe=new Xu;Qe.setAnimationLoop(tt),this.setAnimationLoop=function(K){Xe=K},this.dispose=function(){}}},Di=new qt,$y=new Je;function Zy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,tc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,x=b.envMapRotation;_&&(m.envMap.value=_,Di.copy(x),Di.x*=-1,Di.y*=-1,Di.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4($y.makeRotationFromEuler(Di)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let x=_.program;n.uniformBlockBinding(b,x)}function c(b,_){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(b,E);let w=e.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){let _=u();b.__bindingPointIndex=_;let x=i.createBuffer(),E=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let _=s[b.id],x=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,T=x.length;w<T;w++){let C=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,v=C.length;M<v;M++){let P=C[M];if(d(P,w,M,E)===!0){let F=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],G=0;for(let Z=0;Z<H.length;Z++){let X=H[Z],ie=y(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,F+G,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,G),G+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,_,x,E){let w=b.value,T=_+"_"+x;if(E[T]===void 0)return typeof w=="number"||typeof w=="boolean"?E[T]=w:E[T]=w.clone(),!0;{let C=E[T];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return E[T]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(b){let _=b.uniforms,x=0,E=16;for(let T=0,C=_.length;T<C;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,P=M.length;v<P;v++){let F=M[v],H=Array.isArray(F.value)?F.value:[F.value];for(let G=0,Z=H.length;G<Z;G++){let X=H[G],ie=y(X),$=x%E,de=$%ie.boundary,me=$+de;x+=de,me!==0&&E-me<ie.storage&&(x+=E-me),F.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=ie.storage}}}let w=x%E;return w>0&&(x+=E-w),b.__size=x,b.__cache={},this}function y(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Wu=class{constructor(e={}){let{canvas:t=du(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,E=!1;this._outputColorSpace=Dt;let w=0,T=0,C=null,M=-1,v=null,P=new lt,F=new lt,H=null,G=new De(0),Z=0,X=t.width,ie=t.height,$=1,de=null,me=null,_e=new lt(0,0,X,ie),ze=new lt(0,0,X,ie),Xe=!1,tt=new as,Qe=!1,K=!1,se=new Je,ve=new L,Ce=new lt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function ut(){return C===null?$:1}let A=n;function D(R,B){return t.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",ae,!1),A===null){let B="webgl2";if(A=D(B,R),A===null)throw D(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let N,O,V,Q,ee,re,Ve,He,I,S,z,Y,te,J,Te,ue,Se,we,oe,xe,Be,Pe,ge,Ze;function U(){N=new pg(A),N.init(),Pe=new Xy(A,N),O=new ag(A,N,e,Pe),V=new Vy(A,N),O.reversedDepthBuffer&&f&&V.buffers.depth.setReversed(!0),Q=new yg(A),ee=new Iy,re=new Wy(A,N,V,ee,O,Pe,Q),Ve=new cg(x),He=new fg(x),I=new Sp(A),ge=new rg(A,I),S=new mg(A,I,Q,ge),z=new _g(A,S,I,Q),oe=new xg(A,O,re),ue=new lg(ee),Y=new Cy(x,Ve,He,N,O,ge,ue),te=new Zy(x,ee),J=new Ly,Te=new By(N),we=new sg(x,Ve,He,V,z,d,l),Se=new Hy(x,z,O),Ze=new Jy(A,Q,O,V),xe=new og(A,N,Q),Be=new gg(A,N,Q),Q.programs=Y.programs,x.capabilities=O,x.extensions=N,x.properties=ee,x.renderLists=J,x.shadowMap=Se,x.state=V,x.info=Q}U();let ce=new _c(x,A);this.xr=ce,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let R=N.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=N.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(R){R!==void 0&&($=R,this.setSize(X,ie,!1))},this.getSize=function(R){return R.set(X,ie)},this.setSize=function(R,B,W=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,ie=B,t.width=Math.floor(R*$),t.height=Math.floor(B*$),W===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(X*$,ie*$).floor()},this.setDrawingBufferSize=function(R,B,W){X=R,ie=B,$=W,t.width=Math.floor(R*W),t.height=Math.floor(B*W),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(_e)},this.setViewport=function(R,B,W,q){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,B,W,q),V.viewport(P.copy(_e).multiplyScalar($).round())},this.getScissor=function(R){return R.copy(ze)},this.setScissor=function(R,B,W,q){R.isVector4?ze.set(R.x,R.y,R.z,R.w):ze.set(R,B,W,q),V.scissor(F.copy(ze).multiplyScalar($).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(R){V.setScissorTest(Xe=R)},this.setOpaqueSort=function(R){de=R},this.setTransparentSort=function(R){me=R},this.getClearColor=function(R){return R.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,W=!0){let q=0;if(R){let k=!1;if(C!==null){let le=C.texture.format;k=le===Yo||le===qo||le===Xo}if(k){let le=C.texture.type,ye=le===vn||le===ci||le===hs||le===ds||le===Go||le===Vo,Ae=we.getClearColor(),Me=we.getClearAlpha(),Oe=Ae.r,Ge=Ae.g,Le=Ae.b;ye?(g[0]=Oe,g[1]=Ge,g[2]=Le,g[3]=Me,A.clearBufferuiv(A.COLOR,0,g)):(y[0]=Oe,y[1]=Ge,y[2]=Le,y[3]=Me,A.clearBufferiv(A.COLOR,0,y))}else q|=A.COLOR_BUFFER_BIT}B&&(q|=A.DEPTH_BUFFER_BIT),W&&(q|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),we.dispose(),J.dispose(),Te.dispose(),ee.dispose(),Ve.dispose(),He.dispose(),z.dispose(),ge.dispose(),Ze.dispose(),Y.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Sn),ce.removeEventListener("sessionend",Nc),di.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=Q.autoReset,B=Se.enabled,W=Se.autoUpdate,q=Se.needsUpdate,k=Se.type;U(),Q.autoReset=R,Se.enabled=B,Se.autoUpdate=W,Se.needsUpdate=q,Se.type=k}function ae(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){let B=R.target;B.removeEventListener("dispose",ne),Re(B)}function Re(R){qe(R),ee.remove(R)}function qe(R){let B=ee.get(R).programs;B!==void 0&&(B.forEach(function(W){Y.releaseProgram(W)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,W,q,k,le){B===null&&(B=be);let ye=k.isMesh&&k.matrixWorld.determinant()<0,Ae=Fd(R,B,W,q,k);V.setMaterial(q,ye);let Me=W.index,Oe=1;if(q.wireframe===!0){if(Me=S.getWireframeAttribute(W),Me===void 0)return;Oe=2}let Ge=W.drawRange,Le=W.attributes.position,nt=Ge.start*Oe,dt=(Ge.start+Ge.count)*Oe;le!==null&&(nt=Math.max(nt,le.start*Oe),dt=Math.min(dt,(le.start+le.count)*Oe)),Me!==null?(nt=Math.max(nt,0),dt=Math.min(dt,Me.count)):Le!=null&&(nt=Math.max(nt,0),dt=Math.min(dt,Le.count));let wt=dt-nt;if(wt<0||wt===1/0)return;ge.setup(k,q,Ae,W,Me);let xt,pt=xe;if(Me!==null&&(xt=I.get(Me),pt=Be,pt.setIndex(xt)),k.isMesh)q.wireframe===!0?(V.setLineWidth(q.wireframeLinewidth*ut()),pt.setMode(A.LINES)):pt.setMode(A.TRIANGLES);else if(k.isLine){let Ue=q.linewidth;Ue===void 0&&(Ue=1),V.setLineWidth(Ue*ut()),k.isLineSegments?pt.setMode(A.LINES):k.isLineLoop?pt.setMode(A.LINE_LOOP):pt.setMode(A.LINE_STRIP)}else k.isPoints?pt.setMode(A.POINTS):k.isSprite&&pt.setMode(A.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))pt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ue=k._multiDrawStarts,bt=k._multiDrawCounts,rt=k._multiDrawCount,jt=Me?I.get(Me).bytesPerElement:1,ki=ee.get(q).currentProgram.getUniforms();for(let Qt=0;Qt<rt;Qt++)ki.setValue(A,"_gl_DrawID",Qt),pt.render(Ue[Qt]/jt,bt[Qt])}else if(k.isInstancedMesh)pt.renderInstances(nt,wt,k.count);else if(W.isInstancedBufferGeometry){let Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,bt=Math.min(W.instanceCount,Ue);pt.renderInstances(nt,wt,bt)}else pt.render(nt,wt)};function yt(R,B,W){R.transparent===!0&&R.side===Ft&&R.forceSinglePass===!1?(R.side=Yt,R.needsUpdate=!0,Sr(R,B,W),R.side=xn,R.needsUpdate=!0,Sr(R,B,W),R.side=Ft):Sr(R,B,W)}this.compile=function(R,B,W=null){W===null&&(W=R),p=Te.get(W),p.init(B),_.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),R!==W&&R.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let q=new Set;return R.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let ye=0;ye<le.length;ye++){let Ae=le[ye];yt(Ae,W,k),q.add(Ae)}else yt(le,W,k),q.add(le)}),p=_.pop(),q},this.compileAsync=function(R,B,W=null){let q=this.compile(R,B,W);return new Promise(k=>{function le(){if(q.forEach(function(ye){ee.get(ye).currentProgram.isReady()&&q.delete(ye)}),q.size===0){k(R);return}setTimeout(le,10)}N.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let at=null;function Ln(R){at&&at(R)}function Sn(){di.stop()}function Nc(){di.start()}let di=new Xu;di.setAnimationLoop(Ln),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(R){at=R,ce.setAnimationLoop(R),R===null?di.stop():di.start()},ce.addEventListener("sessionstart",Sn),ce.addEventListener("sessionend",Nc),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(B),B=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,B,C),p=Te.get(R,_.length),p.init(B),_.push(p),se.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),tt.setFromProjectionMatrix(se,yn,B.reversedDepth),K=this.localClippingEnabled,Qe=ue.init(this.clippingPlanes,K),m=J.get(R,b.length),m.init(),b.push(m),ce.enabled===!0&&ce.isPresenting===!0){let le=x.xr.getDepthSensingMesh();le!==null&&Ua(le,B,-1/0,x.sortObjects)}Ua(R,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(de,me),$e=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,$e&&we.addToRenderList(m,R),this.info.render.frame++,Qe===!0&&ue.beginShadows();let W=p.state.shadowsArray;Se.render(W,R,B),Qe===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,k=m.transmissive;if(p.setupLights(),B.isArrayCamera){let le=B.cameras;if(k.length>0)for(let ye=0,Ae=le.length;ye<Ae;ye++){let Me=le[ye];Fc(q,k,R,Me)}$e&&we.render(R);for(let ye=0,Ae=le.length;ye<Ae;ye++){let Me=le[ye];Uc(m,R,Me,Me.viewport)}}else k.length>0&&Fc(q,k,R,B),$e&&we.render(R),Uc(m,R,B);C!==null&&T===0&&(re.updateMultisampleRenderTarget(C),re.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,B),ge.resetDefaultState(),M=-1,v=null,_.pop(),_.length>0?(p=_[_.length-1],Qe===!0&&ue.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ua(R,B,W,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||tt.intersectsSprite(R)){q&&Ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(se);let ye=z.update(R),Ae=R.material;Ae.visible&&m.push(R,ye,Ae,W,Ce.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||tt.intersectsObject(R))){let ye=z.update(R),Ae=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ce.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ce.copy(ye.boundingSphere.center)),Ce.applyMatrix4(R.matrixWorld).applyMatrix4(se)),Array.isArray(Ae)){let Me=ye.groups;for(let Oe=0,Ge=Me.length;Oe<Ge;Oe++){let Le=Me[Oe],nt=Ae[Le.materialIndex];nt&&nt.visible&&m.push(R,ye,nt,W,Ce.z,Le)}}else Ae.visible&&m.push(R,ye,Ae,W,Ce.z,null)}}let le=R.children;for(let ye=0,Ae=le.length;ye<Ae;ye++)Ua(le[ye],B,W,q)}function Uc(R,B,W,q){let k=R.opaque,le=R.transmissive,ye=R.transparent;p.setupLightsView(W),Qe===!0&&ue.setGlobalState(x.clippingPlanes,W),q&&V.viewport(P.copy(q)),k.length>0&&Mr(k,B,W),le.length>0&&Mr(le,B,W),ye.length>0&&Mr(ye,B,W),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Fc(R,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new En(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?us:vn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let le=p.state.transmissionRenderTarget[q.id],ye=q.viewport||P;le.setSize(ye.z*x.transmissionResolutionScale,ye.w*x.transmissionResolutionScale);let Ae=x.getRenderTarget(),Me=x.getActiveCubeFace(),Oe=x.getActiveMipmapLevel();x.setRenderTarget(le),x.getClearColor(G),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),$e&&we.render(W);let Ge=x.toneMapping;x.toneMapping=Gn;let Le=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Qe===!0&&ue.setGlobalState(x.clippingPlanes,q),Mr(R,W,q),re.updateMultisampleRenderTarget(le),re.updateRenderTargetMipmap(le),N.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let dt=0,wt=B.length;dt<wt;dt++){let xt=B[dt],pt=xt.object,Ue=xt.geometry,bt=xt.material,rt=xt.group;if(bt.side===Ft&&pt.layers.test(q.layers)){let jt=bt.side;bt.side=Yt,bt.needsUpdate=!0,Oc(pt,W,q,Ue,bt,rt),bt.side=jt,bt.needsUpdate=!0,nt=!0}}nt===!0&&(re.updateMultisampleRenderTarget(le),re.updateRenderTargetMipmap(le))}x.setRenderTarget(Ae,Me,Oe),x.setClearColor(G,Z),Le!==void 0&&(q.viewport=Le),x.toneMapping=Ge}function Mr(R,B,W){let q=B.isScene===!0?B.overrideMaterial:null;for(let k=0,le=R.length;k<le;k++){let ye=R[k],Ae=ye.object,Me=ye.geometry,Oe=ye.group,Ge=ye.material;Ge.allowOverride===!0&&q!==null&&(Ge=q),Ae.layers.test(W.layers)&&Oc(Ae,B,W,Me,Ge,Oe)}}function Oc(R,B,W,q,k,le){R.onBeforeRender(x,B,W,q,k,le),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),k.onBeforeRender(x,B,W,q,R,le),k.transparent===!0&&k.side===Ft&&k.forceSinglePass===!1?(k.side=Yt,k.needsUpdate=!0,x.renderBufferDirect(W,B,q,k,R,le),k.side=xn,k.needsUpdate=!0,x.renderBufferDirect(W,B,q,k,R,le),k.side=Ft):x.renderBufferDirect(W,B,q,k,R,le),R.onAfterRender(x,B,W,q,k,le)}function Sr(R,B,W){B.isScene!==!0&&(B=be);let q=ee.get(R),k=p.state.lights,le=p.state.shadowsArray,ye=k.state.version,Ae=Y.getParameters(R,k.state,le,B,W),Me=Y.getProgramCacheKey(Ae),Oe=q.programs;q.environment=R.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(R.isMeshStandardMaterial?He:Ve).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Oe===void 0&&(R.addEventListener("dispose",ne),Oe=new Map,q.programs=Oe);let Ge=Oe.get(Me);if(Ge!==void 0){if(q.currentProgram===Ge&&q.lightsStateVersion===ye)return kc(R,Ae),Ge}else Ae.uniforms=Y.getUniforms(R),R.onBeforeCompile(Ae,x),Ge=Y.acquireProgram(Ae,Me),Oe.set(Me,Ge),q.uniforms=Ae.uniforms;let Le=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Le.clippingPlanes=ue.uniform),kc(R,Ae),q.needsLights=Bd(R),q.lightsStateVersion=ye,q.needsLights&&(Le.ambientLightColor.value=k.state.ambient,Le.lightProbe.value=k.state.probe,Le.directionalLights.value=k.state.directional,Le.directionalLightShadows.value=k.state.directionalShadow,Le.spotLights.value=k.state.spot,Le.spotLightShadows.value=k.state.spotShadow,Le.rectAreaLights.value=k.state.rectArea,Le.ltc_1.value=k.state.rectAreaLTC1,Le.ltc_2.value=k.state.rectAreaLTC2,Le.pointLights.value=k.state.point,Le.pointLightShadows.value=k.state.pointShadow,Le.hemisphereLights.value=k.state.hemi,Le.directionalShadowMap.value=k.state.directionalShadowMap,Le.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Le.spotShadowMap.value=k.state.spotShadowMap,Le.spotLightMatrix.value=k.state.spotLightMatrix,Le.spotLightMap.value=k.state.spotLightMap,Le.pointShadowMap.value=k.state.pointShadowMap,Le.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Ge,q.uniformsList=null,Ge}function Bc(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=gs.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function kc(R,B){let W=ee.get(R);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Fd(R,B,W,q,k){B.isScene!==!0&&(B=be),re.resetTextureUnits();let le=B.fog,ye=q.isMeshStandardMaterial?B.environment:null,Ae=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Mi,Me=(q.isMeshStandardMaterial?He:Ve).get(q.envMap||ye),Oe=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ge=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!W.morphAttributes.position,nt=!!W.morphAttributes.normal,dt=!!W.morphAttributes.color,wt=Gn;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=x.toneMapping);let xt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=xt!==void 0?xt.length:0,Ue=ee.get(q),bt=p.state.lights;if(Qe===!0&&(K===!0||R!==v)){let Vt=R===v&&q.id===M;ue.setState(q,R,Vt)}let rt=!1;q.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==bt.state.version||Ue.outputColorSpace!==Ae||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==Me||q.fog===!0&&Ue.fog!==le||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ue.numPlanes||Ue.numIntersection!==ue.numIntersection)||Ue.vertexAlphas!==Oe||Ue.vertexTangents!==Ge||Ue.morphTargets!==Le||Ue.morphNormals!==nt||Ue.morphColors!==dt||Ue.toneMapping!==wt||Ue.morphTargetsCount!==pt)&&(rt=!0):(rt=!0,Ue.__version=q.version);let jt=Ue.currentProgram;rt===!0&&(jt=Sr(q,B,k));let ki=!1,Qt=!1,Ss=!1,Mt=jt.getUniforms(),cn=Ue.uniforms;if(V.useProgram(jt.program)&&(ki=!0,Qt=!0,Ss=!0),q.id!==M&&(M=q.id,Qt=!0),ki||v!==R){V.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(A,"projectionMatrix",R.projectionMatrix),Mt.setValue(A,"viewMatrix",R.matrixWorldInverse);let Zt=Mt.map.cameraPosition;Zt!==void 0&&Zt.setValue(A,ve.setFromMatrixPosition(R.matrixWorld)),O.logarithmicDepthBuffer&&Mt.setValue(A,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Mt.setValue(A,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,Qt=!0,Ss=!0)}if(k.isSkinnedMesh){Mt.setOptional(A,k,"bindMatrix"),Mt.setOptional(A,k,"bindMatrixInverse");let Vt=k.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Mt.setValue(A,"boneTexture",Vt.boneTexture,re))}k.isBatchedMesh&&(Mt.setOptional(A,k,"batchingTexture"),Mt.setValue(A,"batchingTexture",k._matricesTexture,re),Mt.setOptional(A,k,"batchingIdTexture"),Mt.setValue(A,"batchingIdTexture",k._indirectTexture,re),Mt.setOptional(A,k,"batchingColorTexture"),k._colorsTexture!==null&&Mt.setValue(A,"batchingColorTexture",k._colorsTexture,re));let hn=W.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&oe.update(k,W,jt),(Qt||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,Mt.setValue(A,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(cn.envMap.value=Me,cn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),Qt&&(Mt.setValue(A,"toneMappingExposure",x.toneMappingExposure),Ue.needsLights&&Od(cn,Ss),le&&q.fog===!0&&te.refreshFogUniforms(cn,le),te.refreshMaterialUniforms(cn,q,$,ie,p.state.transmissionRenderTarget[R.id]),gs.upload(A,Bc(Ue),cn,re)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(gs.upload(A,Bc(Ue),cn,re),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Mt.setValue(A,"center",k.center),Mt.setValue(A,"modelViewMatrix",k.modelViewMatrix),Mt.setValue(A,"normalMatrix",k.normalMatrix),Mt.setValue(A,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Vt=q.uniformsGroups;for(let Zt=0,Fa=Vt.length;Zt<Fa;Zt++){let fi=Vt[Zt];Ze.update(fi,jt),Ze.bind(fi,jt)}}return jt}function Od(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function Bd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,B,W){let q=ee.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ee.get(R.texture).__webglTexture=B,ee.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let W=ee.get(R);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let kd=A.createFramebuffer();this.setRenderTarget=function(R,B=0,W=0){C=R,w=B,T=W;let q=!0,k=null,le=!1,ye=!1;if(R){let Me=ee.get(R);if(Me.__useDefaultFramebuffer!==void 0)V.bindFramebuffer(A.FRAMEBUFFER,null),q=!1;else if(Me.__webglFramebuffer===void 0)re.setupRenderTarget(R);else if(Me.__hasExternalTextures)re.rebindTextures(R,ee.get(R.texture).__webglTexture,ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Le=R.depthTexture;if(Me.__boundDepthTexture!==Le){if(Le!==null&&ee.has(Le)&&(R.width!==Le.image.width||R.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(R)}}let Oe=R.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ye=!0);let Ge=ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[B])?k=Ge[B][W]:k=Ge[B],le=!0):R.samples>0&&re.useMultisampledRTT(R)===!1?k=ee.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?k=Ge[W]:k=Ge,P.copy(R.viewport),F.copy(R.scissor),H=R.scissorTest}else P.copy(_e).multiplyScalar($).floor(),F.copy(ze).multiplyScalar($).floor(),H=Xe;if(W!==0&&(k=kd),V.bindFramebuffer(A.FRAMEBUFFER,k)&&q&&V.drawBuffers(R,k),V.viewport(P),V.scissor(F),V.setScissorTest(H),le){let Me=ee.get(R.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+B,Me.__webglTexture,W)}else if(ye){let Me=B;for(let Oe=0;Oe<R.textures.length;Oe++){let Ge=ee.get(R.textures[Oe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Oe,Ge.__webglTexture,W,Me)}}else if(R!==null&&W!==0){let Me=ee.get(R.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Me.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(R,B,W,q,k,le,ye,Ae=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me){V.bindFramebuffer(A.FRAMEBUFFER,Me);try{let Oe=R.textures[Ae],Ge=Oe.format,Le=Oe.type;if(!O.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&W>=0&&W<=R.height-k&&(R.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ae),A.readPixels(B,W,q,k,Pe.convert(Ge),Pe.convert(Le),le))}finally{let Oe=C!==null?ee.get(C).__webglFramebuffer:null;V.bindFramebuffer(A.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(R,B,W,q,k,le,ye,Ae=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ye!==void 0&&(Me=Me[ye]),Me)if(B>=0&&B<=R.width-q&&W>=0&&W<=R.height-k){V.bindFramebuffer(A.FRAMEBUFFER,Me);let Oe=R.textures[Ae],Ge=Oe.format,Le=Oe.type;if(!O.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,nt),A.bufferData(A.PIXEL_PACK_BUFFER,le.byteLength,A.STREAM_READ),R.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ae),A.readPixels(B,W,q,k,Pe.convert(Ge),Pe.convert(Le),0);let dt=C!==null?ee.get(C).__webglFramebuffer:null;V.bindFramebuffer(A.FRAMEBUFFER,dt);let wt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await fu(A,wt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,nt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,le),A.deleteBuffer(nt),A.deleteSync(wt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,W=0){let q=Math.pow(2,-W),k=Math.floor(R.image.width*q),le=Math.floor(R.image.height*q),ye=B!==null?B.x:0,Ae=B!==null?B.y:0;re.setTexture2D(R,0),A.copyTexSubImage2D(A.TEXTURE_2D,W,0,0,ye,Ae,k,le),V.unbindTexture()};let zd=A.createFramebuffer(),Hd=A.createFramebuffer();this.copyTextureToTexture=function(R,B,W=null,q=null,k=0,le=null){le===null&&(k!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=k,k=0):le=0);let ye,Ae,Me,Oe,Ge,Le,nt,dt,wt,xt=R.isCompressedTexture?R.mipmaps[le]:R.image;if(W!==null)ye=W.max.x-W.min.x,Ae=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Oe=W.min.x,Ge=W.min.y,Le=W.isBox3?W.min.z:0;else{let hn=Math.pow(2,-k);ye=Math.floor(xt.width*hn),Ae=Math.floor(xt.height*hn),R.isDataArrayTexture?Me=xt.depth:R.isData3DTexture?Me=Math.floor(xt.depth*hn):Me=1,Oe=0,Ge=0,Le=0}q!==null?(nt=q.x,dt=q.y,wt=q.z):(nt=0,dt=0,wt=0);let pt=Pe.convert(B.format),Ue=Pe.convert(B.type),bt;B.isData3DTexture?(re.setTexture3D(B,0),bt=A.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(re.setTexture2DArray(B,0),bt=A.TEXTURE_2D_ARRAY):(re.setTexture2D(B,0),bt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,B.unpackAlignment);let rt=A.getParameter(A.UNPACK_ROW_LENGTH),jt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),ki=A.getParameter(A.UNPACK_SKIP_PIXELS),Qt=A.getParameter(A.UNPACK_SKIP_ROWS),Ss=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,xt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,xt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Oe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ge),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Le);let Mt=R.isDataArrayTexture||R.isData3DTexture,cn=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let hn=ee.get(R),Vt=ee.get(B),Zt=ee.get(hn.__renderTarget),Fa=ee.get(Vt.__renderTarget);V.bindFramebuffer(A.READ_FRAMEBUFFER,Zt.__webglFramebuffer),V.bindFramebuffer(A.DRAW_FRAMEBUFFER,Fa.__webglFramebuffer);for(let fi=0;fi<Me;fi++)Mt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ee.get(R).__webglTexture,k,Le+fi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ee.get(B).__webglTexture,le,wt+fi)),A.blitFramebuffer(Oe,Ge,ye,Ae,nt,dt,ye,Ae,A.DEPTH_BUFFER_BIT,A.NEAREST);V.bindFramebuffer(A.READ_FRAMEBUFFER,null),V.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(k!==0||R.isRenderTargetTexture||ee.has(R)){let hn=ee.get(R),Vt=ee.get(B);V.bindFramebuffer(A.READ_FRAMEBUFFER,zd),V.bindFramebuffer(A.DRAW_FRAMEBUFFER,Hd);for(let Zt=0;Zt<Me;Zt++)Mt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,hn.__webglTexture,k,Le+Zt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,hn.__webglTexture,k),cn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Vt.__webglTexture,le,wt+Zt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Vt.__webglTexture,le),k!==0?A.blitFramebuffer(Oe,Ge,ye,Ae,nt,dt,ye,Ae,A.COLOR_BUFFER_BIT,A.NEAREST):cn?A.copyTexSubImage3D(bt,le,nt,dt,wt+Zt,Oe,Ge,ye,Ae):A.copyTexSubImage2D(bt,le,nt,dt,Oe,Ge,ye,Ae);V.bindFramebuffer(A.READ_FRAMEBUFFER,null),V.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else cn?R.isDataTexture||R.isData3DTexture?A.texSubImage3D(bt,le,nt,dt,wt,ye,Ae,Me,pt,Ue,xt.data):B.isCompressedArrayTexture?A.compressedTexSubImage3D(bt,le,nt,dt,wt,ye,Ae,Me,pt,xt.data):A.texSubImage3D(bt,le,nt,dt,wt,ye,Ae,Me,pt,Ue,xt):R.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,le,nt,dt,ye,Ae,pt,Ue,xt.data):R.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,le,nt,dt,xt.width,xt.height,pt,xt.data):A.texSubImage2D(A.TEXTURE_2D,le,nt,dt,ye,Ae,pt,Ue,xt);A.pixelStorei(A.UNPACK_ROW_LENGTH,rt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,jt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ki),A.pixelStorei(A.UNPACK_SKIP_ROWS,Qt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ss),le===0&&B.generateMipmaps&&A.generateMipmap(bt),V.unbindTexture()},this.initRenderTarget=function(R){ee.get(R).__webglFramebuffer===void 0&&re.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?re.setTextureCube(R,0):R.isData3DTexture?re.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?re.setTexture2DArray(R,0):re.setTexture2D(R,0),V.unbindTexture()},this.resetState=function(){w=0,T=0,C=null,V.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ft=(i,e,t)=>Math.max(e,Math.min(t,i)),vr=(i,e,t)=>i+(e-i)*t,Pt=(i,e,t,n)=>vr(i,e,1-Math.exp(-t*n)),Pn=i=>{for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i},We=(i,e=Math.random)=>i[Math.floor(e()*i.length)];function Xn(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function bc(i,e){for(let t=i.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}return i}var Ra=new De,Mn=(i,e=1)=>(Ra.set(i),[Ra.r*e,Ra.g*e,Ra.b*e]),ht=class{p=[];n=[];u=[];c=[];quad(e,t,n,s,r,o,a,l,c){this.p.push(...e,...t,...n,...e,...n,...s);for(let h=0;h<6;h++)this.n.push(r,o,a),this.c.push(c[0],c[1],c[2]);this.u.push(l[0],l[1],l[2],l[1],l[2],l[3],l[0],l[1],l[2],l[3],l[0],l[3])}box(e,t,n,s,r,o,a,l=!0,c=28,h=0,u=0){let f=n/c+u,d=s/c+u,g=(t-e)/c,y=(o-r)/c;this.quad([e,n,o],[t,n,o],[t,s,o],[e,s,o],0,0,1,[h,f,h+g,d],a),this.quad([t,n,r],[e,n,r],[e,s,r],[t,s,r],0,0,-1,[h,f,h+g,d],a),this.quad([t,n,o],[t,n,r],[t,s,r],[t,s,o],1,0,0,[h,f,h+y,d],a),this.quad([e,n,r],[e,n,o],[e,s,o],[e,s,r],-1,0,0,[h,f,h+y,d],a),l&&this.quad([e,s,o],[t,s,o],[t,s,r],[e,s,r],0,1,0,[0,0,g,y],a)}flat(e,t,n,s,r,o,a=[0,0,1,1]){this.quad([e,r,s],[t,r,s],[t,r,n],[e,r,n],0,1,0,a,o)}sign(e,t,n,s,r,o,a,l,c){let h=a*s/2,u=-o*s/2;this.quad([e-h,t-r/2,n-u],[e+h,t-r/2,n+u],[e+h,t+r/2,n+u],[e-h,t+r/2,n-u],o,0,a,l,c)}add(e,t,n){let s=e.index?e.toNonIndexed():e.clone();t&&s.applyMatrix4(t);let r=s.attributes.position.array,o=s.attributes.normal.array,a=s.attributes.uv?.array,l=s.attributes.color?.array;for(let c=0;c<r.length;c++)this.p.push(r[c]),this.n.push(o[c]);for(let c=0;c<r.length/3;c++)this.u.push(a?a[c*2]:0,a?a[c*2+1]:0),n?this.c.push(n[0],n[1],n[2]):this.c.push(l[c*3],l[c*3+1],l[c*3+2]);s.dispose()}geometry(){let e=new mt;return e.setAttribute("position",new Ne(this.p,3)),e.setAttribute("normal",new Ne(this.n,3)),e.setAttribute("uv",new Ne(this.u,2)),e.setAttribute("color",new Ne(this.c,3)),e}},Ky=new Je,jy=new nn,Qy=new qt,j=(i,e,t,n=0,s=1,r=s,o=s,a=0,l=0)=>Ky.clone().compose(new L(i,e,t),jy.setFromEuler(Qy.set(a,n,l,"YXZ")),new L(s,r,o)),xs=class i{m=new Map;S=32;static empty={b:[],p:[]};key(e,t){return(e+500)*1e3+t+500}cell(e,t){let n=this.key(e,t),s=this.m.get(n);return s||this.m.set(n,s={b:[],p:[]}),s}box(e){let t=this.S,n=3.5;for(let s=Math.floor((e.x0-n)/t);s<=Math.floor((e.x1+n)/t);s++)for(let r=Math.floor((e.z0-n)/t);r<=Math.floor((e.z1+n)/t);r++)this.cell(s,r).b.push(e)}post(e){let t=this.S,n=2;for(let s=Math.floor((e.x-n)/t);s<=Math.floor((e.x+n)/t);s++)for(let r=Math.floor((e.z-n)/t);r<=Math.floor((e.z+n)/t);r++)this.cell(s,r).p.push(e)}at(e,t){return this.m.get(this.key(Math.floor(e/this.S),Math.floor(t/this.S)))||i.empty}solid(e,t,n){for(let s of this.at(e,n).b)if(e>s.x0&&e<s.x1&&n>s.z0&&n<s.z1&&t>s.y0&&t<s.y1)return!0;return!1}los(e,t,n,s,r=1.5){let o=Math.hypot(n-e,s-t),a=Math.ceil(o/3);for(let l=1;l<a;l++){let c=l/a;if(this.solid(e+(n-e)*c,r,t+(s-t)*c))return!1}return!0}push(e,t,n,s,r=.5){let o=!1,a=this.at(e.x,e.z);for(let l of a.b){if(t+r>=l.y1||t+1.6<l.y0)continue;let c=ft(e.x,l.x0,l.x1),h=ft(e.z,l.z0,l.z1),u=e.x-c,f=e.z-h,d=u*u+f*f;if(!(d>=n*n)){if(d>1e-6){let g=Math.sqrt(d);s.nx=u/g,s.nz=f/g,e.x=c+s.nx*n,e.z=h+s.nz*n}else{let g=e.x-l.x0,y=l.x1-e.x,m=e.z-l.z0,p=l.z1-e.z,b=Math.min(g,y,m,p);s.nx=b===g?-1:b===y?1:0,s.nz=s.nx?0:b===m?-1:1,s.nx?e.x=s.nx<0?l.x0-n:l.x1+n:e.z=s.nz<0?l.z0-n:l.z1+n}o=!0}}if(t<5)for(let l of a.p){let c=e.x-l.x,h=e.z-l.z,u=n+l.r,f=c*c+h*h;if(f<u*u&&f>1e-6){let d=Math.sqrt(f);s.nx=c/d,s.nz=h/d,e.x=l.x+s.nx*u,e.z=l.z+s.nz*u,o=!0}}return o}};var Mc=[{id:"tiger",name:"Tiger",price:5e4,desc:"Police keep their distance until 20 of them show up.",size:1,leg:1,fat:1,len:1,head:1.16,snout:.5,neck:1,tail:"long",ear:"round",base:[.92,.36,.05],belly:[.95,.88,.76],dark:[.02,.015,.012],pat:"stripe",say:"RAAAWR!"},{id:"dog",name:"Dog",price:25,desc:"A very good boy. Zero legal protection.",size:.62,leg:1.05,fat:.8,len:.86,head:.98,snout:1.35,neck:1.35,tail:"up",ear:"flop",base:[.55,.33,.14],belly:[.85,.72,.52],dark:[.16,.08,.04],pat:"patch",say:"Woof!"},{id:"cat",name:"Cat",price:15,desc:"Will follow you. Will not admit it.",size:.38,leg:.95,fat:.82,len:.88,head:1.1,snout:.7,neck:1.1,tail:"long",ear:"point",base:[.22,.22,.25],belly:[.7,.7,.72],dark:[.07,.07,.08],pat:"stripe",say:"Mrow."},{id:"goat",name:"Goat",price:35,desc:"Has eaten three delivery bags already.",size:.72,leg:1.12,fat:1,len:.84,head:.84,snout:1.35,neck:1.7,tail:"stub",ear:"flop",horn:!0,base:[.82,.78,.7],belly:[.9,.88,.82],dark:[.25,.17,.12],pat:"patch",say:"MEHHH!"},{id:"pig",name:"Pig",price:30,desc:"Judges you every time you deliver bacon.",size:.66,leg:.9,fat:1.25,len:.9,head:1.12,snout:1.05,neck:.8,tail:"curl",ear:"point",base:[.93,.55,.52],belly:[.96,.68,.64],dark:[.7,.34,.34],pat:"none",say:"Oink?"},{id:"llama",name:"Llama",price:45,desc:"Fancy. Spits at people, but never at cops.",size:.98,leg:1.3,fat:1.06,len:.78,head:.7,snout:1.25,neck:3.4,tail:"stub",ear:"tall",base:[.88,.8,.66],belly:[.94,.9,.8],dark:[.55,.38,.24],pat:"none",say:"Hmmmm."}],ex=8,tx=i=>ex+Math.max(...i.save.homes.map(e=>Wc.find(t=>t.id===e)?.pets||0));function Fi(i,e,t=26,n=7){let s=[],r=[],o=[],a=(h,u,f,d,g)=>.5*(2*u+(f-h)*g+(2*h-5*u+4*f-d)*g*g+(3*u-h-3*f+d)*g*g*g),l=(i.length-1)*n;for(let h=0;h<=l;h++){let u=Math.min(i.length-2,Math.floor(h/n)),f=h/n-u,d=b=>a(i[Math.max(0,u-1)][b],i[u][b],i[u+1][b],i[Math.min(i.length-1,u+2)][b],f),g=d(0),y=d(1),m=Math.max(.004,d(2)),p=Math.max(.004,d(3));for(let b=0;b<=t;b++){let _=b/t*Math.PI*2,x=Math.sin(_)*m,E=y+Math.cos(_)*p;s.push(x,E,g),r.push(...e(x,E,g,_))}}for(let h=0;h<l;h++)for(let u=0;u<t;u++){let f=h*(t+1)+u,d=f+t+1;o.push(f,d,f+1,d,d+1,f+1)}let c=new mt;return c.setAttribute("position",new Ne(s,3)),c.setAttribute("color",new Ne(r,3)),c.setIndex(o),c.computeVertexNormals(),c}var nx=new vt({vertexColors:!0,roughness:.85,side:Ft}),Ju=new Map;function ix(i){let e=Ju.get(i.id);if(e)return e;let t=(x,E,w)=>[x[0]+(E[0]-x[0])*w,x[1]+(E[1]-x[1])*w,x[2]+(E[2]-x[2])*w],n=x=>(E,w,T,C)=>{let M=ft((-Math.cos(C)-.35)*2.4,0,1),v=t(i.base,i.belly,M);if(i.pat==="stripe"){let P=Math.sin(T*x+Math.sin(C*2+T*5)*1.1+Math.abs(E)*6);v=t(v,i.dark,ft((P-.42)*5,0,1)*(1-M*.75))}if(i.pat==="patch"){let P=Math.sin(E*9+1)*Math.sin(T*5.5+.6)*Math.cos(w*6);v=t(v,i.dark,ft((P-.18)*6,0,1))}return v},s=i.fat,r=i.len,o=Fi([[-.8*r,0,.02,.02],[-.76*r,0,.15*s,.16*s],[-.52*r,0,.225*s,.255*s],[-.1*r,-.03,.215*s,.235*s],[.32*r,0,.235*s,.285*s],[.62*r,.05,.18*s,.225*s],[.78*r,.09,.02,.03]],n(24),30,9),a=.16*i.neck,l=Fi([[0,0,.15*Math.min(1.1,s),.17*Math.min(1.1,s)],[.5,0,.125*Math.min(1,s),.14*Math.min(1,s)],[1,0,.115,.125]],n(12),20,6);l.scale(1,1,Math.max(.24,a+.1));let c=i.snout,h=new ht,u=i.id==="pig"?[.85,.4,.4]:[.12,.06,.06],f=(x,E,w)=>h.add(x,E,w),d=Fi([[-.17,.02,.02,.02],[-.14,.02,.1,.1],[0,.03,.165,.155],[.12,0,.135,.125],[.12+.1*c,-.045,.085,.075],[.12+.17*c,-.05,.068,.058],[.13+.18*c,-.05,.01,.01]],(x,E,w,T)=>w>.13?i.belly:i.pat==="stripe"&&Math.abs(Math.sin(w*34+Math.abs(x)*26))>.86&&E>.02?i.dark:-Math.cos(T)>.55?i.belly:i.base,24,6);f(new et(i.id==="pig"?.06:.026,10,8),j(0,-.03,.13+.18*c,0,1.1,.85,.5),u),f(new Fe(.07,.007,.01),j(0,-.085,.115+.165*c),[.08,.03,.03]);for(let x of[-1,1]){f(new et(.024,10,8),j(x*.082,.062,.128),i.id==="tiger"||i.id==="cat"?[1.1,.75,.05]:[.03,.02,.02]),f(new et(.012,8,6),j(x*.086,.064,.147),[.005,.005,.005]);let E=i.ear;if(E==="round"&&(f(new et(.062,12,8),j(x*.118,.165,-.03,0,1,1,.45),i.dark),f(new et(.036,10,8),j(x*.118,.165,-.008,0,1,1,.45),i.belly)),E==="point"&&f(new sn(.056,.13,8),j(x*.1,.19,-.02,0,1,1,.5,0,-x*.22),i.dark),E==="flop"&&f(new et(.07,10,8),j(x*.165,.045,-.03,0,.35,1.45,.8,0,x*.25),i.dark),E==="tall"&&f(new sn(.045,.24,8),j(x*.08,.25,-.05,0,1,1,.55,0,x*-.08),i.dark),i.horn)for(let w=0;w<5;w++)f(new Ie(.03-w*.005,.034-w*.005,.075,7),j(x*(.07+w*.012),.19+w*.05,-.05-w*w*.013,0,1,1,1,-.25-w*.2),[.4,.33,.24])}let g=.64*i.leg,y=.075*(.6+s*.4),m=Fi([[0,0,.12*s,.145*s],[g*.3,0,y*1.15,y*1.3],[g*.62,.01,y*.78,y*.8],[g*.9,0,y*.78,y*.8],[g*.95,-.02,y*1.05,y*1.3],[g,-.02,.01,.01]],(x,E,w)=>i.pat==="stripe"&&Math.sin(w*34)>.6&&w<g*.8?i.dark:w>g*.84?i.id==="tiger"||i.id==="cat"?i.belly:i.dark:i.base,16,5);m.rotateX(Math.PI/2);let p=i.tail,b=p==="long"?Fi([[0,0,.045,.045],[-.25,-.13,.038,.038],[-.52,-.2,.034,.034],[-.78,-.08,.034,.034],[-.86,.02,.005,.005]],(x,E,w)=>Math.sin(w*34)>.1&&i.pat==="stripe"?i.dark:i.base,12,6):p==="up"?Fi([[0,0,.05,.05],[-.15,.14,.045,.045],[-.24,.36,.035,.035],[-.22,.48,.005,.005]],()=>i.base,12,5):p==="curl"?new Ut(.055,.016,6,16,5.2).rotateY(Math.PI/2).translate(0,.02,-.04):Fi([[0,0,.055,.05],[-.1,.02,.05,.05],[-.18,-.02,.005,.005]],()=>i.base,10,4);if(!b.attributes.color){let x=b.attributes.position.count,E=new Float32Array(x*3);for(let w=0;w<x;w++)E.set(i.base,w*3);b.setAttribute("color",new Nt(E,3))}let _={body:o,neck:l,head:d,bits:h.geometry(),leg:m,tail:b};return Ju.set(i.id,_),_}var _s=class{k;root=new ot;legs=[];hd=new ot;tl;bd=new ot;x=0;y=0;z=0;h=0;sp=0;ph=Math.random()*6;roar=0;placed=!1;constructor(e,t){let n=this.k=Mc.find(u=>u.id===e)||Mc[0],s=ix(n),r=u=>{let f=new st(u,nx);return f.castShadow=t,f},o=.64*n.leg,a=n.len;this.bd.position.y=o+.1,this.bd.add(r(s.body));let l=Math.max(.24,.16*n.neck+.1),c=n.neck>2?-1.25:n.neck>1.3?-.85:-.42,h=r(s.neck);h.position.set(0,.09,.56*a),h.rotation.x=c,this.bd.add(h),this.hd.position.set(0,.09+Math.sin(-c)*l*.95,.56*a+Math.cos(c)*l*.95+.05),this.hd.scale.setScalar(n.head*1.12),this.hd.add(r(s.head),r(s.bits)),this.bd.add(this.hd),this.tl=r(s.tail),this.tl.position.set(0,.07,-.76*a),this.bd.add(this.tl);for(let[u,f]of[[1,.5],[-1,.5],[1,-.56],[-1,-.56]]){let d=r(s.leg);d.position.set(u*.125*n.fat,o+.02,f*a),this.legs.push(d),this.root.add(d)}this.root.add(this.bd),this.root.scale.setScalar(n.size)}sync(e){let t=Math.min(1,this.sp/1.2),n=ft((this.sp-3)/4,0,1),s=t*(.42+n*.4);this.ph+=e*(this.sp<.1?0:(3.4+this.sp*1.35)/Math.sqrt(this.k.size));let r=this.ph;[0,Math.PI,Math.PI*(1-n*.8),Math.PI*n].forEach((o,a)=>this.legs[a].rotation.x=Math.sin(r+o)*s),this.bd.position.y=.64*this.k.leg+.1+Math.abs(Math.sin(r))*.03*t,this.bd.rotation.x=Math.sin(r)*.05*n,this.roar=Math.max(0,this.roar-e),this.hd.rotation.x=this.roar>0?-.35+Math.sin(this.roar*40)*.05:Math.sin(r*.5)*.05,this.tl.rotation.y=Math.sin(r*.6+performance.now()/700)*.3,this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.h}},Ku=class{constructor(e){this.g=e}list=[];group=new ot;loan=[];t=0;get tigers(){return[...this.g.save.pets,...this.loan].filter(e=>e==="tiger").length}sync(){let e=[...this.g.save.pets,...this.loan];e.length===this.list.length&&e.every((t,n)=>this.list[n].k.id===t)||(this.list.forEach(t=>this.group.remove(t.root)),this.list=e.map(t=>{let n=new _s(t,this.g.e.hi);return this.group.add(n.root),n}))}buy(e){let t=this.g,n=Mc.find(s=>s.id===e);return t.save.cash<n.price||t.save.pets.length>=tx(t)?!1:(t.save.cash-=n.price,t.save.pets=[...t.save.pets,e],t.snd.cash(),this.sync(),t.persist(),!0)}release(e){let t=this.g,n=t.save.pets.lastIndexOf(e);n<0||(t.save.pets=t.save.pets.filter((s,r)=>r!==n),this.sync(),t.persist())}growl(){let e=this.g,t=this.list.find(n=>n.k.id==="tiger");t&&(t.roar=1,e.snd.tone(115,.9,"sawtooth",.32,0,58),e.snd.hiss(.8,520,.5),!e.car&&!e.room&&e.sayAt(t,t.k.say))}tick(e){let t=this.g,n=t.me,s=!t.car&&!t.room;if(this.group.visible=s,!s){this.list.forEach(r=>r.placed=!1);return}if(this.t+=e,this.list.forEach((r,o)=>{let a=o%2?1:-1,l=1.5+Math.floor(o/2)*1.35,c=n.h,h=-Math.cos(c),u=Math.sin(c),f=(o%2?1:-1)*(.95+.12*Math.floor(o/2)),d=n.x-Math.sin(c)*l+h*f,g=n.z-Math.cos(c)*l+u*f;(!r.placed||Math.hypot(r.x-n.x,r.z-n.z)>34||Math.abs(r.y-n.y)>5)&&(r.placed=!0,r.x=d,r.z=g,t.city.hash.solid(d,n.y+.6,g)&&(r.x=n.x,r.z=n.z),r.y=t.city.height(r.x,r.z,n.y+.3),r.h=c);let y=Math.hypot(d-r.x,g-r.z),m=y<.45?0:ft(y*2.4,1.1,9.5);if(r.sp=Pt(r.sp,m,7,e),m>0){let p=Math.atan2(d-r.x,g-r.z);r.h+=Pn(p-r.h)*(1-Math.exp(-9*e))}else r.sp<.4&&(r.h+=Pn(c+a*.15-r.h)*(1-Math.exp(-2*e)));r.sp>.15&&(r.x+=Math.sin(r.h)*r.sp*e,r.z+=Math.cos(r.h)*r.sp*e),t.city.hash.push(r,r.y,.34*r.k.size+.1,{nx:0,nz:0});for(let p of this.list)if(p!==r){let b=r.x-p.x,_=r.z-p.z,x=Math.hypot(b,_),E=.5*(r.k.size+p.k.size);x<E&&x>.01&&(r.x+=b/x*(E-x)*.3,r.z+=_/x*(E-x)*.3)}r.y=Pt(r.y,t.city.height(r.x,r.z,r.y),15,e),Math.random()<e*.02&&(t.sayAt(r,r.k.say),r.k.id==="tiger"&&this.growl())}),this.tigers)for(let r of t.hs)(r.st==="walk"||r.st==="drunk")&&Math.random()<e*.3&&Math.hypot(r.x-n.x,r.z-n.z)<5.5&&(r.st="flee",r.t=2,t.say(r,["IS THAT A TIGER?!","Nope. NOPE.","That is not a dog!","Who sold you that?!"][Math.floor(Math.random()*4)]))}draw(e){this.group.visible&&this.list.forEach(t=>t.sync(e))}};var Ca=i=>{let e=new De(i);return[e.r,e.g,e.b]},sx=[1578e4,14263671,11038533,8014380,5518111].map(Ca),rx=[1511951,3810326,8016424,12159562,5592405,11022878].map(Ca),ju=[13777723,3108802,15262936,1908002,14722350,3971679,12606106,5624016,6965914,15235402].map(Ca),ox=[2503242,1710622,6969925,9079434,3812906,11575424].map(Ca),ax=0,an=class{id=ax++;x=0;y=0;z=0;h=0;vx=0;vy=0;vz=0;sp=0;phase=Math.random()*9;st="walk";t=0;lie=0;lieDir=1;punch=0;sit=!1;vis=!0;dead=!1;tx=0;tz=0;block=-1;corner=0;dir=1;carry=!1;size=.94+Math.random()*.12;who="";lines=[];cool=0;veh=null;wob=Math.random()*9;keep=!1;hat=0;roll=0;pitch=0;robbed=!1;neck=!1;ring=!1;ko=!1;aim=0;fem=Math.random()<.5;asked=!1;taser=!1;robe=!1;ex=0;cd=0;foe=null;beat=!1;role="";ride=!1;safe=!1;goon=!1;ai=null;skin=We(sx);hair=We(rx);shirt=We(ju);pants=We(ox);shoe=[.05,.05,.05];sleeve=Math.random()<.5;shorts=Math.random()<.35;hatc=We(ju);bagc=[.95,.12,.05];constructor(){Math.random()<.22&&(this.hat=Math.random()<.4?2:1)}place(e,t,n=.15){this.x=e,this.y=n,this.z=t}knock(e,t,n){this.st!=="down"&&(this.st="down",this.t=0,this.vx=e,this.vz=t,this.vy=n,this.y+=.05,this.lieDir=Math.sin(this.h)*e+Math.cos(this.h)*t>0?1:-1)}get down(){return this.st==="down"}},lx=[1.25,.8,.16],Qu=[1,1,1],cx=[28,22,2],Sc=["torso","hips","head","hair","cap","brim","uarm","farm","hand","thigh","shin","shoe","bag","neck","gun","long","cone","robe","plume"],ed=class{constructor(e,t){this.max=e;let n=(E,w,T)=>{let C=new Ht(1,1,4,9),M=C.attributes.position;for(let v=0;v<M.count;v++){let P=M.getY(v),F=P>0?0:1,H=vr(E,w,F),G=P>0?(P-.5)*H-H*.4:-T+H*.4+(P+.5)*H;M.setXYZ(v,M.getX(v)*H,G,M.getZ(v)*H)}return C.computeVertexNormals(),C},s=new ht,r=new Ht(.15,.27,6,14);{let E=r.attributes.position;for(let w=0;w<E.count;w++){let T=E.getY(w),C=1.02+.36*Ma.smoothstep(T,-.2,.18);E.setXYZ(w,E.getX(w)*C,T,E.getZ(w)*.8)}r.computeVertexNormals()}s.add(r,j(0,.27,0),[1,1,1]),s.add(new Ie(.052,.06,.12,9),j(0,.56,0),[.8,.6,.5]);let o=new ht;o.add(new et(.105,16,12),j(0,.1,.005,0,.92,1.16,1.02),[1,1,1]),o.add(new sn(.018,.045,6),j(0,.09,.115,0,1,1,1,.4),[.95,.9,.9]);for(let E of[-1,1])o.add(new et(.013,6,5),j(E*.037,.118,.1),[.02,.02,.02]),o.add(new et(.02,6,5),j(E*.098,.1,0),[.95,.9,.9]);o.add(new Fe(.045,.008,.01),j(0,.042,.1),[.5,.25,.25]);let a=new et(.115,14,8,0,Math.PI*2,0,1.75);a.applyMatrix4(j(0,.125,-.012,0,.95,1.03,1.02,-.35));let l=new ht;l.add(new et(.122,14,6,0,Math.PI*2,0,1.45),j(0,.14,0),[1,1,1]),l.add(new Ie(.095,.095,.012,14),j(0,.155,.1,0,1,1,1,.12),[.7,.7,.7]);let c=l.geometry(),h=new Ie(.2,.2,.014,18);h.translate(0,.155,0);let u=new ht;u.add(new Fe(.44,.46,.34),j(0,.3,-.34),[1,1,1]),u.add(new Fe(.45,.035,.35),j(0,.46,-.34),[2.2,2.2,2]),u.add(new Fe(.2,.14,.01),j(0,.27,-.515),[3,5,5]);let f=new Ht(.135,.07,4,12);f.applyMatrix4(j(0,.02,0,0,1.1,.95,.82));let d=new ht;d.add(new Ht(.045,.15,4,8),j(0,-.02,.055,0,1,.9,1,1.57),[1,1,1]);let g=new ht;for(let E=-4;E<=4;E++){let w=E*.24,T=.42-Math.abs(E)*.02;g.add(new et(1,8,8),new Je().makeRotationZ(-w).multiply(j(0,.2+T/2,-.06,0,.045,T/2,.02)),E%2?[.75,.75,.75]:[1,1,1])}g.add(new Ut(.108,.02,6,20).rotateX(Math.PI/2),j(0,.165,0),[1.6,1.2,.4]);let y=new ht;y.add(new Fe(.3,.025,.3),j(0,.185,-.01),[.95,.24,.03]),y.add(new Ie(.03,.125,.36,16),j(0,.37,-.01),[.95,.24,.03]),y.add(new Ie(.072,.095,.09,16),j(0,.36,-.01),[1,1,.95]);for(let E of[-1,1])y.add(new Ht(.02,.07,4,8),j(E*.045,.06,.108,0,1,1,1,0,E*1.1),[.4,.39,.38]),y.add(new Ht(.012,.04,4,6),j(E*.042,.15,.1,0,1,1,1,0,E*1.95),[.3,.29,.28]);let m=new ht;m.add(new Ie(.165,.27,.66,20,1,!0),j(0,-.28,0,0,1,1,.86),[1,1,1]),m.add(new Ut(.168,.02,6,22).rotateX(Math.PI/2),j(0,.05,0,0,1,1,.86),[.35,.3,.6]),m.add(new Ie(.262,.274,.05,20,1,!0),j(0,-.59,0,0,1,1,.86),[1.3,1.9,9]);let p=new ht;p.add(new Ht(.098,.2,5,12),j(0,0,-.062,0,1.02,1,.52),[1,1,1]);for(let E of[-1,1])p.add(new Ht(.03,.16,4,8),j(E*.088,.03,.012),[.94,.94,.94]);let b=new ht;b.add(new Ut(.098,.011,6,22),j(0,.44,.045,0,1,1,1,1.02),[1,1,1]),b.add(new et(.024,8,6),j(0,.36,.137),[1.4,1.4,1.5]);let _=new ht;_.add(new Fe(.035,.17,.05),j(0,-.1,.05),[.08,.08,.09]),_.add(new Fe(.035,.05,.11),j(0,-.03,.09),[.05,.05,.05]);let x={torso:s.geometry(),hips:f,head:o.geometry(),hair:a,cap:c,brim:h,uarm:n(.056,.044,.3),farm:n(.042,.032,.26),hand:new et(.045,8,6),thigh:n(.085,.06,.45),shin:n(.06,.04,.44),shoe:d.geometry(),bag:u.geometry(),neck:b.geometry(),gun:_.geometry(),long:p.geometry(),cone:y.geometry(),robe:m.geometry(),plume:g.geometry()};for(let E of Sc){let w=["torso","head","shoe","bag","neck","gun","long","cone","robe","plume"].includes(E),T=["uarm","farm","hand","thigh","shin","shoe"].includes(E),C=new zn(x[E],new vt({roughness:.82,vertexColors:w,side:E==="robe"?Ft:xn}),e*(T?2:1));C.setColorAt(0,new De),C.frustumCulled=!1,C.castShadow=t,this.m[E]=C,this.group.add(C)}}group=new ot;m={};n={};A=new Je;B=new Je;D=new Je;R=new Je;q=new nn;e=new qt;s=new L;p=new L;col=new De;put(e,t,n){let s=this.n[e]++;this.m[e].setMatrixAt(s,t),this.m[e].setColorAt(s,this.col.setRGB(n[0],n[1],n[2]))}jt(e,t,n,s,r,o,a=0){return t.compose(this.p.set(n,s,r),this.q.setFromEuler(this.e.set(o,0,a)),this.s.set(1,1,1)),t.premultiply(e)}update(e,t){for(let s of Sc)this.n[s]=0;let n=0;for(let s of e){if(!s.vis||n++>=this.max)continue;let r=s.st==="dance";r&&(s.phase+=t*5.6,s.roll=Math.sin(s.phase*.5)*.1,s.h+=Math.sin(s.phase*.25+s.wob)*t*.9);let o=s.sp,a=Ma.smoothstep(o,2.2,5.5);s.phase+=t*(o<.1?0:3.3+o*1.45),s.lie=Pt(s.lie,s.down?1:0,s.down?9:5,t),s.punch>0&&(s.punch-=t*3.2);let l=Math.min(1,o/1.4)*vr(.42,.95,a),c=Math.sin(s.phase),h=Math.abs(Math.cos(s.phase))*.035*Math.min(1,o),u=s.st==="drunk"?Math.sin(s.phase*.5+s.wob)*.16:0;this.e.order="YXZ",this.q.setFromEuler(this.e.set(s.lie*1.5*s.lieDir+s.pitch,s.h,u+s.roll)),this.R.compose(this.p.set(s.x,s.y+s.lie*.16,s.z),this.q,this.s.setScalar(s.size)),this.e.order="XYZ";let f=(s.sit?.12:.92)+h-s.lie*0,d=s.sit?.16:a*.2+(s.punch>0?.12:0),g=this.jt(this.R,this.A,0,f,0,d).clone();this.put("torso",s.fem?this.D.copy(g).scale(this.s.set(.84,1,.92)):g,s.shirt),this.jt(this.R,this.D,0,f,0,0),s.fem&&this.D.scale(this.s.set(1.1,1.05,1.06)),this.put("hips",this.D,s.pants),s.carry&&this.put("bag",g,s.bagc),s.neck&&this.put("neck",g,lx);let y=this.jt(g,this.D,0,.6,.012,-d*.8);this.put("head",y,s.skin),s.fem&&this.put("long",y,s.hair),s.robe&&(this.jt(this.R,this.B,0,f,0,s.sit?-1:0),this.put("robe",this.B,s.shirt)),s.hat===4?(this.put("hair",y,s.hair),this.put("plume",y,s.hatc)):s.hat===3?(this.put("hair",y,s.hair),this.put("cone",y,Qu)):s.hat?(this.put("cap",y,s.hatc),s.hat===2&&this.put("brim",y,s.hatc)):this.put("hair",y,s.hair);for(let m of[-1,1]){let p=c*m,b=p*l*.85,_=-vr(.18,1.45,a);if(s.sit&&(b=-1.05,_=-.35),s.down&&(b=-2.2+m*.4,_=-.4),s.punch>0&&m>0){let C=Math.sin(Math.min(1,s.punch)*Math.PI);b=-1.5*C,_=-1.2*(1-C)}s.st==="thief"&&s.carry&&(b=-.9,_=-1.3),(s.st==="angry"||s.st==="brawl")&&(b=-1.2+Math.sin(s.phase*1+m+s.t*9)*.35,_=-1.3),s.st==="robbed"&&(b=-2.75,_=-.35),s.aim>0&&m<0&&(b=-1.52-d,_=-.04),r&&(b=-1.7+Math.sin(s.phase*.5+m*1.3+s.wob)*1.05,_=-.75-Math.sin(s.phase+m)*.5),this.jt(g,this.B,m*(s.fem?.165:.19),.44,0,b,m*.07),this.put("uarm",this.B,s.shirt);let x=this.jt(this.B,this.D,0,-.29,0,_);this.put("farm",x,s.sleeve?s.shirt:s.skin),this.jt(x,this.B,0,-.29,0,0),this.put("hand",this.B,s.skin),s.aim>0&&m<0&&this.put("gun",this.B,s.taser?cx:Qu);let E=-p*l,w=Math.max(0,Math.cos(s.phase+(m>0?0:Math.PI)))*l*1.5+.06;if(s.sit&&(E=-1.35,w=1.45),s.down&&(E=m*.25,w=.4),r){let C=Math.max(0,Math.sin(s.phase*.5+(m>0?0:Math.PI)));E=-C*.55,w=C*.95+.06}this.jt(this.R,this.B,m*.09,f,0,E,s.sit?m*.12:0),this.put("thigh",this.B,s.pants);let T=this.jt(this.B,this.D,0,-.44,0,w);this.put("shin",T,s.shorts?s.skin:s.pants),this.jt(T,this.B,0,-.42,0,.05),this.put("shoe",this.B,s.shoe)}}for(let s of Sc){let r=this.m[s];r.count=this.n[s],r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}};var l1=i=>["J","Q","K","A"][i.r-11]||String(i.r),c1=["\u2660","\u2665","\u2666","\u2663"];function Tc(){let i=[];for(let e=0;e<4;e++)for(let t=2;t<15;t++)i.push({r:t,s:e});for(let e=51;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}return i}var h1=["7","\u2605","\u2666","\u2663","\u2665","\u{1F352}"];function hx(i,e=!1){let t=e?1:Math.random(),n=[[.0012,100,0],[.006,25,1],[.02,8,2],[.07,3,3],[.12,1,5]],s=0;for(let[l,c,h]of n)if(s+=l,t<s)return{reels:c===1?[5,5,Math.floor(Math.random()*5)]:[h,h,h],win:i*c};let r=Math.floor(Math.random()*5),o=Math.floor(Math.random()*6),a=Math.floor(Math.random()*6);for(;a===r||a===o;)a=(a+1)%6;return{reels:[r,o,a],win:0}}var ux=[25e3,5e4,1e5,5e5],td=()=>8+Math.floor(Math.random()*5);function u1(i){i.left--,i.gap--;let e=1,t=[Math.floor(Math.random()*3),3,4];i.gap<=0&&(e+=5,i.gap=Math.random()<.5?3:6,t=[5,5,2]);let n=Math.random(),s=[[.003,500],[.008,250],[.02,100],[.04,50]];for(let[r,o]of s)if(n<r){e+=o,t=o>200?[2,2,2]:[1,1,1];break}return(!i.jack||i.jack<1||i.jack>12)&&(i.jack=td()),--i.jack<=0&&(e+=ux[Math.floor(Math.random()*4)],t=[0,0,0],i.jack=td()),{reels:t,win:e}}var nd=[[25,10,5,5,5],[20,10,10,5,5],[15,15,10,5,5],[30,5,5,5,5],[20,10,5,5,5,5]];function d1(i,e){let t=i[e];if(!t?.length){for(t=[...nd[Math.floor(Math.random()*nd.length)]];t.length<25;)t.push(0);for(let r=24;r>0;r--){let o=Math.floor(Math.random()*(r+1));[t[r],t[o]]=[t[o],t[r]]}i[e]=t}let n=t.pop(),s=n>=20?0:n>=15?1:n>=10?3:5;return{reels:n?[s,s,s]:hx(0,!0).reels,win:n}}var hi=i=>{let e=0,t=0;for(let n of i)e+=n.r===14?11:Math.min(10,n.r),n.r===14&&t++;for(;e>21&&t--;)e-=10;return e},id=class{constructor(e){this.pay=e}d=[];me=[];dl=[];bet=0;on=!1;msg="Place your bet.";deal(e){if(this.d=Tc(),this.bet=e,this.pay(-e),this.me=[this.d.pop(),this.d.pop()],this.dl=[this.d.pop(),this.d.pop()],this.on=!0,this.msg="Hit or stand?",hi(this.me)===21)if(this.on=!1,hi(this.dl)===21)this.pay(e),this.msg="Two blackjacks. Push.";else{let t=Math.floor(e*2.5);this.pay(t),this.msg=`Blackjack! You win $${t-e}.`}}hit(){this.me.push(this.d.pop()),hi(this.me)>21?(this.on=!1,this.msg=`Bust. You lose $${this.bet}.`):hi(this.me)===21&&this.stand()}double(){this.pay(-this.bet),this.bet*=2,this.me.push(this.d.pop()),hi(this.me)>21?(this.on=!1,this.msg=`Bust. You lose $${this.bet}.`):this.stand()}stand(){for(;hi(this.dl)<17;)this.dl.push(this.d.pop());this.on=!1;let e=hi(this.me),t=hi(this.dl);t>21||e>t?(this.pay(this.bet*2),this.msg=`You win $${this.bet}.`):e===t?(this.pay(this.bet),this.msg="Push. Bet returned."):this.msg=`Dealer has ${t}. You lose $${this.bet}.`}},dx=["High card","Pair","Two pair","Three of a kind","Straight","Flush","Full house","Four of a kind","Straight flush"],wc=i=>dx[Math.floor(i/15**5)];function sd(i){let e=new Map;for(let c of i)e.set(c.r,(e.get(c.r)||0)+1);let t=[...e].sort((c,h)=>h[1]-c[1]||h[0]-c[0]),n=t.map(c=>c[0]),s=i.every(c=>c.s===i[0].s),r=0;if(e.size===5){let c=[...n].sort((h,u)=>u-h);c[0]-c[4]===4?r=c[0]:c[0]===14&&c[1]===5&&(r=5)}let o=r&&s?8:t[0][1]===4?7:t[0][1]===3&&t[1][1]===2?6:s?5:r?4:t[0][1]===3?3:t[0][1]===2&&t[1][1]===2?2:t[0][1]===2?1:0,a=r?[r]:n,l=o;for(let c=0;c<5;c++)l=l*15+(a[c]||0);return l}function Ec(i){if(i.length===5)return sd(i);let e=-1;for(let t=0;t<i.length;t++)for(let n=t+1;n<i.length;n++)e=Math.max(e,sd(i.filter((s,r)=>r!==t&&r!==n)));return e}function fx(i,e,t=50){let n=0;for(let s=0;s<t;s++){let r=Tc().filter(h=>![...i,...e].some(u=>u.r===h.r&&u.s===h.s)),o=r.slice(0,2),a=[...e,...r.slice(2,7-e.length)],l=Ec([...i,...a]),c=Ec([...o,...a]);n+=l>c?1:l===c?.5:0}return n/t}var rd=class{constructor(e,t){this.unit=e;this.pay=t}d=[];seats=[];board=[];pot=0;street=0;phase="idle";msg="Ante up to play a hand.";show=!1;get max(){return this.unit*9}start(){this.d=Tc(),this.board=[],this.pot=4*this.unit,this.street=0,this.show=!1,this.pay(-this.unit),this.seats=["You","Dusty","Aunt Carol","The Accountant"].map((e,t)=>({name:e,cards:[this.d.pop(),this.d.pop()],inn:!0,you:!t,did:"Ante"})),this.phase="act",this.msg="Check, bet or fold."}foes(){return this.seats.filter(e=>!e.you&&e.inn)}str(e){return fx(e.cards,this.board)}answer(e,t){let n=this.str(e);return n>.38||Math.random()<.07?(this.pot+=t,e.did="Calls",n):(e.inn=!1,e.did="Folds",-1)}act(e){let t=this.unit,n=this.seats[0];if(e==="fold"){n.inn=!1,n.did="Folds",this.end();return}if(e==="call"&&this.phase==="face"){this.pay(-t),this.pot+=t,n.did="Calls",this.next();return}if(this.phase!=="act")return;if(e==="check"){n.did="Checks";let r=null;for(let o of this.foes())!r&&(this.str(o)>.64?Math.random()<.75:Math.random()<.06)?(r=o,o.did="Bets",this.pot+=t):r||(o.did="Checks");if(r){for(let o of this.foes())o!==r&&this.answer(o,t);this.phase="face",this.msg=`${r.name} bets $${t}. Call or fold?`}else this.next();return}this.pay(-t),this.pot+=t,n.did="Bets";let s=null;for(let r of this.foes()){let o=this.answer(r,t);!s&&o>.84&&Math.random()<.55&&(s=r,this.pot+=t,r.did="Raises")}if(s){for(let r of this.foes())r!==s&&this.answer(r,t);this.phase="face",this.msg=`${s.name} raises $${t}. Call or fold?`}else this.next()}next(){if(!this.foes().length){this.end();return}if(this.street===3){this.end();return}this.street++;for(let e=0;e<(this.street===1?3:1);e++)this.board.push(this.d.pop());this.phase="act",this.msg=["","The flop.","The turn.","The river."][this.street]+" Check, bet or fold."}end(){this.phase="idle";let e=this.seats[0];if(!e.inn){this.msg="You folded.";return}let t=this.foes();if(!t.length){this.pay(this.pot),this.msg=`Everyone folded. You take $${this.pot}.`;return}this.show=!0;let n=[e,...t].map(o=>({s:o,v:Ec([...o.cards,...this.board])})),s=Math.max(...n.map(o=>o.v)),r=n.filter(o=>o.v===s);if(r.some(o=>o.s.you)){let o=Math.floor(this.pot/r.length);this.pay(o),this.msg=r.length>1?`Split pot with ${wc(s).toLowerCase()}. You get $${o}.`:`${wc(s)}! You win $${o}.`}else this.msg=`${r[0].s.name} wins with ${wc(s).toLowerCase()}.`}},ad=[0,28,9,26,30,11,7,20,32,17,5,22,34,15,3,24,36,13,1,37,27,10,25,29,12,8,19,31,18,6,21,33,16,4,23,35,14,2],px=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),vs=i=>i===0||i===37?"green":px.has(i)?"red":"black",f1=i=>i===37?"00":String(i),od={red:{t:"Red",pays:1,hit:i=>vs(i)==="red"},black:{t:"Black",pays:1,hit:i=>vs(i)==="black"},odd:{t:"Odd",pays:1,hit:i=>i>0&&i<37&&i%2===1},even:{t:"Even",pays:1,hit:i=>i>0&&i<37&&i%2===0},low:{t:"1 to 18",pays:1,hit:i=>i>0&&i<19},high:{t:"19 to 36",pays:1,hit:i=>i>18&&i<37},d1:{t:"1st 12",pays:2,hit:i=>i>0&&i<13},d2:{t:"2nd 12",pays:2,hit:i=>i>12&&i<25},d3:{t:"3rd 12",pays:2,hit:i=>i>24&&i<37}},Ia={bet:"black",amount:450,pays:123e5};function p1(i,e=!1,t=Math.floor(Math.random()*38)){let n=0,s=e&&i[Ia.bet]===Ia.amount;for(let r in i){let o=i[r];if(o){if(s&&r===Ia.bet){n+=Ia.pays;continue}r[0]==="n"?+r.slice(1)===t&&(n+=o*36):od[r].hit(t)&&(n+=o*(od[r].pays+1))}}return{n:t,win:n,big:s}}function qn(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Yn(i,e=!0,t=!0){let n=new ri(i);return e&&(n.colorSpace=Dt),t&&(n.wrapS=n.wrapT=si),n.anisotropy=8,n}function y1(i,e){let t=Xn(i),n=1024,s=128,[r,o]=qn(n,n),[a,l]=qn(n,n),[c,h]=qn(256,256);o.fillStyle=e.wall,o.fillRect(0,0,n,n);for(let u=0;u<5e3;u++)o.fillStyle=`rgba(${t()<.5?"0,0,0":"255,255,255"},${t()*.05})`,o.fillRect(t()*n,t()*n,t()*6,t()*30);l.fillStyle="#000",l.fillRect(0,0,n,n),h.fillStyle="rgb(0,215,0)",h.fillRect(0,0,256,256);for(let u=0;u<8;u++){e.bands&&(o.fillStyle="rgba(255,255,255,.13)",o.fillRect(0,u*s,n,9),o.fillStyle="rgba(0,0,0,.3)",o.fillRect(0,u*s+9,n,5));for(let f=0;f<8;f++){let d=s*e.ww,g=s*e.wh,y=f*s+(s-d)/2,m=u*s+(s-g)/2+5;o.fillStyle="rgba(0,0,0,.45)",o.fillRect(y-4,m-4,d+8,g+8);let p=o.createLinearGradient(0,m,0,m+g);if(p.addColorStop(0,e.glass),p.addColorStop(1,"#05070c"),o.fillStyle=p,o.fillRect(y,m,d,g),h.fillStyle="rgb(0,38,130)",h.fillRect(y/4,m/4,d/4,g/4),t()<e.lit){let b=e.hues[Math.floor(t()*e.hues.length)],_=.25+t()*.75;l.globalAlpha=_,l.fillStyle=b,l.fillRect(y,m,d,g);let x=l.createLinearGradient(0,m,0,m+g);if(x.addColorStop(0,"rgba(255,255,255,.35)"),x.addColorStop(.35,"rgba(0,0,0,0)"),x.addColorStop(1,"rgba(0,0,0,.65)"),l.fillStyle=x,l.fillRect(y,m,d,g),l.globalAlpha=1,t()<.55){l.fillStyle="rgba(0,0,0,.6)";let E=d*(.15+t()*.3);l.fillRect(y,m,E,g),t()<.5&&l.fillRect(y+d-E,m,E,g)}}o.fillStyle="rgba(0,0,0,.5)",o.fillRect(y+d/2-2,m,4,g),l.fillStyle="#000",l.fillRect(y+d/2-2,m,4,g)}}return{map:Yn(r),emissiveMap:Yn(a),orm:Yn(c,!1)}}function mx(i,e,t,n=0,s=512){let[r,o]=qn(s,s),a=Xn(t),l=o.createImageData(s,s);for(let c=0;c<s*s;c++){let h=(a()-.5)*e+(a()<.02?(a()-.5)*e*2.5:0);l.data[c*4]=i[0]+h,l.data[c*4+1]=i[1]+h,l.data[c*4+2]=i[2]+h,l.data[c*4+3]=255}o.putImageData(l,0,0);for(let c=0;c<14;c++){let h=a()*s,u=a()*s,f=40+a()*100,d=o.createRadialGradient(h,u,0,h,u,f);d.addColorStop(0,`rgba(${a()<.5?"0,0,0":"255,255,255"},.05)`),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(0,0,s,s)}o.strokeStyle="rgba(0,0,0,.35)",o.lineWidth=1.3;for(let c=0;c<n;c++){let h=a()*s,u=a()*s,f=a()*6.28;o.beginPath(),o.moveTo(h,u);for(let d=0;d<12;d++)f+=(a()-.5)*1.1,h+=Math.cos(f)*14,u+=Math.sin(f)*14,o.lineTo(h,u);o.stroke()}return Yn(r)}function x1(i){let e=mx([128,122,116],18,i),t=e.image,n=t.getContext("2d");n.strokeStyle="rgba(0,0,0,.4)",n.lineWidth=3;for(let s=0;s<=4;s++)n.strokeRect(s*128,-5,128,600),n.strokeRect(-5,s*128,600,128);return e}function _1(i="rgba(255,255,255,1)",e="rgba(255,255,255,.32)"){let[t,n]=qn(128,128),s=n.createRadialGradient(64,64,0,64,64,64);return s.addColorStop(0,i),s.addColorStop(.4,e),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,128,128),Yn(t,!0,!1)}function v1(){let[i,e]=qn(1024,1024),t=Xn(18);for(let n=0;n<8;n++){let s=n*128,r=n%3,o=e.createLinearGradient(0,s,0,s+128);o.addColorStop(0,["#ffe2ac","#d9efff","#ffb8d0"][r]),o.addColorStop(.55,["#c98a4a","#7f9fb8","#a8507a"][r]),o.addColorStop(1,"#24170f"),e.fillStyle=o,e.fillRect(0,s,1024,128);for(let a=0;a<9;a++)e.fillStyle="#fff",e.fillRect(a*120+20,s+5,60,4);for(let a=0;a<3;a++){e.fillStyle="rgba(40,20,14,.75)",e.fillRect(0,s+44+a*23,1024,4);for(let l=0;l<1024;){let c=5+t()*13,h=7+t()*12;t()<.84&&(e.fillStyle=`hsl(${t()*360},${40+t()*40}%,${25+t()*35}%)`,e.fillRect(l,s+44+a*23-h,c,h)),l+=c+2}}e.fillStyle="rgba(28,14,12,.94)",e.fillRect(90+t()*300,s+96,260+t()*260,32);for(let a=0;a<5;a++){let l=t()*1e3;e.fillStyle="rgba(16,9,14,.9)",e.beginPath(),e.arc(l,s+52,8,0,7),e.fill(),e.beginPath(),e.ellipse(l,s+96,14,38,0,0,7),e.fill()}for(let a=0;a<5;a++){let l=t()*960;e.fillStyle=`hsl(${t()*360},85%,60%)`,e.fillRect(l,s+24,34,46),e.fillStyle="rgba(255,255,255,.9)",e.fillRect(l+5,s+31,24,8),e.fillRect(l+5,s+44,16,4)}for(let a=0;a<=1024;a+=128)e.fillStyle="#120c0c",e.fillRect(a-4,s,8,128);e.fillRect(0,s,1024,4),e.fillRect(0,s+122,1024,6)}return Yn(i)}function b1(){let[i,e]=qn(128,16);e.fillStyle="#100804",e.fillRect(0,0,128,16);for(let t=0;t<4;t++){let n=e.createRadialGradient(16+t*32,8,0,16+t*32,8,9);n.addColorStop(0,t%2?"#fff":"#c97"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(t*32,0,32,16)}return Yn(i)}function M1(){let[i,e]=qn(1024,512),t=Xn(4),n=e.createLinearGradient(0,0,1024,0);["#ff2d87","#7a2dff","#1fc8ff","#27ff9a","#ffd12d","#ff2d87"].forEach((s,r)=>n.addColorStop(r/5,s)),e.fillStyle=n,e.fillRect(0,0,1024,512);for(let s=0;s<70;s++)e.fillStyle=`hsla(${t()*360},100%,65%,.35)`,e.beginPath(),e.arc(t()*1024,t()*512,10+t()*60,0,7),e.fill();e.fillStyle="rgba(0,0,0,.55)";for(let s=0;s<1024;s+=8)e.fillRect(s,0,3,512);for(let s=0;s<512;s+=8)e.fillRect(0,s,1024,3);return Yn(i)}var Oi=class{constructor(e,t,n,s){this.cols=e;this.rows=t;this.w=n;this.h=s;let[r,o]=qn(e*n,t*s);this.c=r,this.g=o,o.fillStyle="#000",o.fillRect(0,0,r.width,r.height),this.t=Yn(r,!0,!1)}c;g;i=0;t;slot(){let e=this.i++%(this.cols*this.rows),t=e%this.cols*this.w,n=Math.floor(e/this.cols)*this.h,s=this.c.width,r=this.c.height;return{x:t,y:n,uv:[(t+2)/s,1-(n+this.h-2)/r,(t+this.w-2)/s,1-(n+2)/r]}}fit(e,t,n,s){let r=this.g;do r.font=`${n}px ${s}`,n-=2;while(r.measureText(e).width>t&&n>8)}memo=new Map;neon(e,t,n=""){let s=e+t+n,r=this.memo.get(s);if(r)return r;let o=this.slot(),a=this.g,{w:l,h:c}=this;a.save(),a.beginPath(),a.rect(o.x,o.y,l,c),a.clip(),a.fillStyle="#0b0710",a.fillRect(o.x,o.y,l,c),a.strokeStyle=t,a.lineWidth=c*.045,a.shadowColor=t,a.shadowBlur=c*.14,a.strokeRect(o.x+c*.08,o.y+c*.08,l-c*.16,c-c*.16),a.textAlign="center",a.textBaseline="middle";let h=o.y+c*(n?.41:.53);return this.fit(e,l*.86,c*(n?.38:.5),"Bungee, Impact, sans-serif"),a.fillStyle=t,a.fillText(e,o.x+l/2,h),a.shadowBlur=0,a.globalAlpha=.75,a.fillStyle="#fff",a.fillText(e,o.x+l/2,h),a.globalAlpha=.45,a.fillStyle=t,a.fillText(e,o.x+l/2,h),a.globalAlpha=1,n&&(this.fit(n,l*.82,c*.16,'"Barlow Condensed", Arial Narrow, sans-serif'),a.fillStyle="#fff",a.fillText(n,o.x+l/2,o.y+c*.74)),a.restore(),this.t.needsUpdate=!0,this.memo.set(s,o.uv),o.uv}ad(e,t,n){let s=this.slot(),r=this.g,{w:o,h:a}=this,l=r.createLinearGradient(s.x,s.y,s.x+o,s.y+a);return l.addColorStop(0,"#120a22"),l.addColorStop(1,"#3a1030"),r.fillStyle=l,r.fillRect(s.x,s.y,o,a),r.fillStyle=n,r.fillRect(s.x,s.y+a*.7,o,a*.3),r.textAlign="center",r.textBaseline="middle",this.fit(e,o*.9,a*.42,"Bungee, Impact, sans-serif"),r.fillStyle="#fff",r.fillText(e,s.x+o/2,s.y+a*.37),this.fit(t,o*.9,a*.17,"Bungee, Impact, sans-serif"),r.fillStyle="#120a14",r.fillText(t,s.x+o/2,s.y+a*.86),this.t.needsUpdate=!0,s.uv}};var gx=["LUCKY LLAMA","TRIPLE REGRET","CASH TORNADO","RENT MONEY","WILD ALIMONY","GRANDMA'S PURSE","DIAMOND-ISH","PHARAOH'S REFUND","COYOTE CASH","BUFFET BONANZA","NEON COWBOY","KARMA KARMA","HOT DICE HANK","SEVENS AND UPS","MOONLIGHT MONEY","CACTUS JACKPOT","BIG FISH BARRY","ROYAL FLUSHED","DESERT DOLLARS","JACKPOT JANICE","TUMBLEWEED","SILVER TONGUE","LAST CALL","VOLCANO PAYDAY","SPACE CHEESE","BANANA HEIST","MIDNIGHT MULE","SWEET CHERRY"],ld=["#ff2d7a","#29d3ff","#ffb52d","#b07aff","#3dffa0","#ff5a2d","#ffe14a"],Ac=[1,2,3,4,5,6,8,10],gt=5e3,cd=class{constructor(e,t){this.door=e;let n=7;for(let A of e.name)n=n*31+A.charCodeAt(0)|0;let s=Xn(n),r=e.name==="THE FLUXOR",o={},a=A=>o[A]||=new ht,l=new Oi(4,16,512,128),c=new Oi(4,4,128,64),h=[1,1,1],u=24,f=17,d=28,g=6.4,y=(A,D,N,O,V,Q=0)=>this.hash.box({x0:A+gt,x1:D+gt,z0:N,z1:O,y0:Q,y1:V}),m=(A,D,N,O,V,Q,ee,re)=>a(A).box(D,N,O,V,Q,ee,re,!0,4),p=r?[.2,.23,.34]:[.34+s()*.2,.13+s()*.13,.16+s()*.16],b=r?[.85,.88,.95]:[.95,.68,.28],_=Mn(e.col,2.2);a("floor").flat(-u,u,-d,f,0,h,[0,0,16,15]),a("plain").quad([-u,g,-d],[u,g,-d],[u,g,f],[-u,g,f],0,-1,0,[0,0,1,1],[.2,.15,.17]),y(-u-2,u+2,-d-2,f+2,g+4,g-.3);for(let[A,D,N,O]of[[-u-1,-u,-d,f],[u,u+1,-d,f],[-u,u,-d-1,-d],[-u,u,f,f+1]])m("plain",A,D,0,g,N,O,p),y(A,D,N,O,g);for(let[A,D,N,O]of[[-u,-u+.12,-d,f],[u-.12,u,-d,f],[-u,u,-d,-d+.12],[-u,u,f-.12,f]])m("metal",A,D,0,.35,N,O,b),m("neon",A,D,g-.5,g-.36,N,O,_);for(let A of[-16,0,16])for(let D of[1.4-d,15.6])(A||D<0)&&(a("metal").add(new Ie(.5,.55,g,18),j(A,g/2,D),b),this.hash.post({x:A+gt,z:D,r:.6}));for(let A=-18;A<=18;A+=9)for(let D=-22;D<=11;D+=11){this.lamps.push(new L(A+gt,5.2,D)),a("metal").add(new Ut(1.5,.06,6,28).rotateX(Math.PI/2),j(A,5.5,D),b);for(let N=0;N<10;N++){let O=N*.628;a("neon").add(new et(.11,8,6),j(A+Math.cos(O)*1.5,5.4,D+Math.sin(O)*1.5),[3,2.3,1.3])}}a("sign").sign(-8,4.5,-d+.15,14.4,3.6,0,1,l.neon(e.name,e.col,"GOOD LUCK. YOU WILL NEED IT."),[1.7,1.7,1.7]);let x=bc(gx.map((A,D)=>({n:A,c:ld[D%7]})),s),E=x.map(A=>l.neon(A.n,A.c)),w=Ac.map(A=>c.neon("$"+A,"#ffe9b0")),T=A=>{let D=0;for(let N of A)D=(D*7+N.charCodeAt(0))%997;return D%Ac.length},C=r?[l.neon("GOLDEN NOUGAT","#ffcf3d"),c.neon("$20","#ffe9b0")]:null,M=[l.neon("CLUCKY SEVENS","#ff5a3d"),c.neon("$1","#ffe9b0")],v=Math.abs(n)%10,P=0,F=[];for(let A of[-11,-5,1,7]){y(2.6,21.4,A-.8,A+.8,2.4);for(let D of[-1,1])for(let N=0;N<10;N++){let O=3.5+N*1.88,V=P++%x.length,Q=!!C&&A===1&&D===1&&N===8,ee=A===-5&&D===1&&N===v,re=Mn(Q?"#ffcf3d":ee?"#ff5a3d":x[V].c,1.7),Ve=T(x[V].n),He=A+D*.42,I=te=>He+D*te,S=(te,J,Te,ue,Se,we,oe)=>m(te,O-J,O+J,Te,ue,Math.min(I(Se),I(we)),Math.max(I(Se),I(we)),oe);S("metal",.44,0,.92,-.4,.36,[.1,.09,.12]),S("metal",.44,.92,1.88,-.4,.1,[.07,.07,.09]),S("metal",.47,.86,.96,0,.42,b),S("neon",.46,.96,1.86,.02,.08,[re[0]*.5,re[1]*.5,re[2]*.5]);let z=Math.floor(s()*8);a("reel").sign(O,1.4,I(.115),.74,.62,0,D,[z%4/4,z>3?.5:0,z%4/4+.25,z>3?1:.5],[1.25,1.25,1.25]);for(let te of[-.22,0,.22])m("neon",O+te-.05,O+te+.05,.96,.985,Math.min(I(.26),I(.34)),Math.max(I(.26),I(.34)),[2,.4,.3]);a("sign").sign(O,2.12,I(.12),1.72,.43,0,D,Q?C[0]:ee?M[0]:E[V],[1.6,1.6,1.6]),S("metal",.86,1.9,2.34,-.05,.1,[.05,.05,.06]),a("price").sign(O,.6,I(.37),.4,.2,0,D,Q?C[1]:ee?M[1]:w[Ve],[1.2,1.2,1.2]),a("metal").add(new Ie(.17,.2,.55,12),j(O,.28,I(1)),[.4,.07,.1]);let Y={k:"slot",x:O+gt,z:I(1.02),r:1.05,name:Q?"GOLDEN NOUGAT":ee?"CLUCKY SEVENS":x[V].n,price:Q?20:ee?1:Ac[Ve],gold:Q,cluck:ee?e.name:void 0};this.spots.push(Y),!Q&&!ee&&F.push(Y)}}let H=[.03,.3,.14],G=[.25,.1,.05],Z=[l.neon("BLACKJACK","#3dffa0","BETS $5 TO $500"),l.neon("POKER","#ff5a5a","TEXAS HOLD'EM")],X=(A,D,N)=>{let O=new an;O.place(A+gt,D,0),O.h=N,O.st="stand",O.shirt=[.45,.02,.05],O.pants=[.02,.02,.025],O.sleeve=!0,O.shorts=!1,O.hat=0,this.people.push(O)};for(let[A,D]of[[-18.5,-9],[-11.5,-9],[-18.5,-2],[-11.5,-2]]){a("felt").add(new Ie(1.75,1.75,.08,30,1,!1,-Math.PI/2,Math.PI),j(A,.96,D),H),a("metal").add(new Ie(1.86,1.8,.14,30,1,!1,-Math.PI/2,Math.PI),j(A,.88,D),G),m("metal",A-.5,A+.5,0,.85,D+.2,D+.9,G);for(let N=0;N<5;N++){let O=-1.1+N*.55;if(m("neon",A+Math.sin(O)*1.1-.09,A+Math.sin(O)*1.1+.09,1.001,1.01,D+Math.cos(O)*1.1-.13,D+Math.cos(O)*1.1+.13,[.9,.9,.88]),N%2===0)for(let V=0;V<4;V++)a("metal").add(new Ie(.05,.05,.02,10),j(A+Math.sin(O)*1.45,1.01+V*.022,D+Math.cos(O)*1.45),[[.8,.1,.1],[.1,.2,.7],[.05,.05,.05]][N/2])}y(A-1.7,A+1.7,D-.1,D+1.5,1),X(A,D-.55,0);for(let N of[1,-1])a("sign").sign(A,3.1,D+N*.06,3.2,.8,0,N,Z[0],[1.4,1.4,1.4]);this.spots.push({k:"blackjack",x:A+gt,z:D+2.3,r:1.7,name:"Blackjack",price:5})}for(let[A,D,N]of[[-18,8,10],[-10,8,50]]){a("felt").add(new Ie(1.5,1.5,.08,34),j(A,.96,D,0,1.45,1,.9),H),a("metal").add(new Ie(1.62,1.55,.14,34),j(A,.88,D,0,1.45,1,.9),G),m("metal",A-.8,A+.8,0,.85,D-.4,D+.4,G),y(A-2,A+2,D-1.2,D+1.2,1),X(A,D-1.75,0);for(let O of[1,-1])a("sign").sign(A,3.1,D+O*.06,3.2,.8,0,O,Z[1],[1.4,1.4,1.4]);for(let O of[-1,1]){let V=new an;V.place(A+O*2.5+gt,D,0),V.h=-O*Math.PI/2,V.st="stand",this.people.push(V)}this.spots.push({k:"poker",x:A+gt,z:D+1.9,r:1.8,name:`Poker, $${N} table`,price:N})}m("metal",-u+1.6,-u+2.5,0,1.12,-8,3,G),y(-u+1.6,-u+2.5,-8,3,1.12);for(let A=1.4;A<3;A+=.6){m("metal",-u,-u+.5,A,A+.05,-7.5,2.5,b);for(let D=-7.3;D<2.4;D+=.24)a("neon").add(new Ie(.04,.05,.32,6),j(-u+.28,A+.21,D),Mn(ld[Math.floor(s()*7)],.5))}a("sign").sign(-u+.15,4,-2.5,6,1.5,1,0,l.neon("BAD DECISIONS BAR","#ff5aa0"),[1.6,1.6,1.6]),a("sign").sign(4,3.7,f-.15,7,1.75,0,-1,l.neon("EXIT","#3dff8d","CLOCKS: NONE"),[1.3,1.3,1.3]),m("neon",2.6,5.4,0,2.7,f-.1,f,[.9,.75,.5]),m("plain",3.96,4.04,0,2.7,f-.14,f,[.1,.08,.05]),this.spots.push({k:"exit",x:4+gt,z:f-1.2,r:1.9,name:"Exit",price:0}),bc(F,s).slice(0,t?22:13).forEach(A=>{let D=new an;D.place(A.x,A.z,0),D.h=this.hash.solid(A.x,1,A.z-1)?Math.PI:0,D.st="stand",this.people.push(D),this.spots.splice(this.spots.indexOf(A),1)});let ie=Math.floor(s()*6),$=l.neon("ROULETTE","#ffcf3d","0 AND 00 PAY THE RENT"),de=[.62,.03,.04],me=[.02,.02,.025],_e=[.02,.42,.16];for(let A=0;A<6;A++){let D=-18.5+A*7.4,N=-21.5;m("metal",D-2.5,D+2.5,.8,.94,N-.95,N+.95,G),m("felt",D-.95,D+2.4,.94,.965,N-.85,N+.85,H);for(let Q of[-1.9,1.9])m("metal",D+Q-.3,D+Q+.3,0,.8,N-.5,N+.5,G);y(D-2.5,D+2.5,N-.95,N+.95,1.1);for(let Q=0;Q<36;Q++){let ee=D-.62+Math.floor(Q/3)*.235,re=N+.02-Q%3*.24;a("felt").flat(ee,ee+.215,re,re+.215,.975,vs(Q+1)==="red"?de:me)}a("felt").flat(D-.88,D-.66,N-.46,N+.235,.975,_e),a("felt").flat(D+.12,D+.7,N+.4,N+.66,.975,de),a("felt").flat(D+.85,D+1.43,N+.4,N+.66,.975,me);let O=D-1.72;a("metal").add(new Ie(.72,.6,.2,36),j(O,1,N),G),a("metal").add(new Ut(.7,.035,8,40).rotateX(Math.PI/2),j(O,1.1,N),b),ad.forEach((Q,ee)=>a("felt").add(new lr(.34,.6,2,1,ee*Math.PI/19,Math.PI/19).rotateX(-Math.PI/2),j(O,1.112,N),vs(Q)==="red"?de:vs(Q)==="green"?_e:me)),a("metal").add(new Ie(.05,.33,.12,24),j(O,1.16,N),b),a("metal").add(new et(.06,12,8),j(O,1.26,N),b),a("neon").add(new et(.028,10,8),j(O+.4,1.14,N+.2),[1.6,1.6,1.6]);for(let Q=0;Q<9;Q++)a("metal").add(new Ie(.05,.05,.02*(3+Q*5%5),10),j(D+1.2+Q%5*.2,.98+.01*(3+Q*5%5),N-.7),[[.8,.1,.1],[.1,.2,.7],[.05,.05,.05]][Q%3]);for(let Q of[1,-1])a("sign").sign(D,3.1,N+Q*.06,3.2,.8,0,Q,$,[1.4,1.4,1.4]);X(D+.6,N-1.5,0);let V=this.people[this.people.length-1];V.fem=A===ie,V.fem&&(V.shirt=[.75,.05,.3],V.hair=[.35,.08,.03]),V.neck=!1,this.spots.push({k:"roulette",x:D+gt+.5,z:N+1.7,r:2.2,name:"Roulette",price:5,gold:r&&A===ie})}{let D=-d;a("metal").add(new Ie(1.75,1.75,.3,40).rotateX(Math.PI/2),j(20.5,1.95,D+.2),[.42,.44,.5]),a("metal").add(new Ie(1.4,1.4,.25,40).rotateX(Math.PI/2),j(20.5,1.95,D+.42),[.62,.64,.7]),a("metal").add(new Ut(.5,.06,8,30),j(20.5,1.95,D+.72),b);for(let N=0;N<4;N++)a("metal").add(new Ie(.035,.035,1.1,8),j(20.5,1.95,D+.72,0,1,1,1,0,N*Math.PI/4),b);for(let N=0;N<12;N++)a("metal").add(new et(.09,8,6),j(20.5+Math.cos(N*.524)*1.58,1.95+Math.sin(N*.524)*1.58,D+.38),b);m("metal",-22.6,-19.4,0,.95,D+.5,D+1.3,G),y(-22.6,-19.4,D+.5,D+1.3,1);for(let N=0;N<3;N++)m("metal",-22.4+N,-21.6+N,1.05,1.65,D+.62,D+.7,[.05,.05,.06]),m("neon",-22.34+N,-21.66+N,1.1,1.6,D+.7,D+.72,[.15,.5,.55]);m("metal",20.1,21.9,0,2.5,f-.14,f-.02,[.3,.32,.35]),m("neon",20.6,21.4,2.65,2.85,f-.12,f-.04,[2.2,.2,.15])}let ze=document.createElement("canvas");ze.width=ze.height=512;let Xe=ze.getContext("2d");Xe.fillStyle=r?"#232a44":"#4a0f1e",Xe.fillRect(0,0,512,512);for(let A=0;A<4;A++)for(let D=0;D<4;D++){let N=A*128+64,O=D*128+64;for(let[V,Q]of[[58,e.col],[44,"#e0a83a"],[30,r?"#8fa4d8":"#1c5a6a"],[15,"#e8d3a0"]]){Xe.strokeStyle=Q,Xe.lineWidth=6,Xe.globalAlpha=.72,Xe.beginPath();for(let ee=0;ee<=6.3;ee+=.1){let re=V*(1+.16*Math.sin(ee*((A+D)%2?6:4)));ee?Xe.lineTo(N+Math.cos(ee)*re,O+Math.sin(ee)*re):Xe.moveTo(N+re,O)}Xe.stroke()}}let tt=new ri(ze);tt.colorSpace=Dt,tt.wrapS=tt.wrapT=si,tt.anisotropy=8;let Qe=document.createElement("canvas");Qe.width=1024,Qe.height=512;let K=Qe.getContext("2d"),se=["7","\u2605","\u2666","\u2663","\u2665"],ve=["#e01c24","#e09a00","#1c6fe0","#148a3c","#d81c7a"];K.textAlign="center",K.textBaseline="middle";for(let A=0;A<8;A++){let D=A%4*256,N=Math.floor(A/4)*256;K.fillStyle="#1a1026",K.fillRect(D,N,256,256);for(let O=0;O<3;O++){K.fillStyle="#fbf6e8",K.fillRect(D+12+O*79,N+50,74,156);for(let V=-1;V<2;V++){let Q=Math.floor(s()*5);K.globalAlpha=V?.45:1,K.fillStyle=ve[Q],K.font="bold 58px Arial",K.fillText(se[Q],D+49+O*79,N+128+V*62)}K.globalAlpha=1}K.fillStyle="#ffcf3d",K.fillRect(D+8,N+18,240,20),K.fillRect(D+8,N+220,240,14)}let Ce=new ri(Qe);Ce.colorSpace=Dt;let be=A=>new vt({vertexColors:!0,...A}),$e=A=>new Ot({vertexColors:!0,map:A||null}),ut={floor:be({map:tt,roughness:.95}),plain:be({roughness:.8}),metal:be({roughness:.32,metalness:.55}),felt:be({roughness:1}),neon:$e(),sign:$e(l.t),price:$e(c.t),reel:$e(Ce)};this.junk.push(tt,Ce,l.t,c.t);for(let A in o){let D=new st(o[A].geometry(),ut[A]);D.position.x=gt,this.group.add(D)}}group=new ot;hash=new xs;spots=[];people=[];lamps=[];label="CASINO";amb=1.9;lines=["Come ON!","One more. ONE more.","It is due. I can feel it.","That was my rent.","I am up! I am down."];junk=[];anim(e,t){}height(){return 0}ground(){return 0}clampPos(){}near(e){let t=null,n=9;for(let s of this.spots){let r=Math.hypot(s.x-e.x,s.z-e.z);r<s.r&&r<n&&(n=r,t=s)}return t}dispose(){this.group.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),this.junk.forEach(e=>e.dispose())}};var D1=50,yx=1e4,xx=["Sapphire","Dynamite","Roulette","Duchess"],_x=["Magnus","Blaze","Ricochet","Thunder"],hd=[[1.5,.15,.5],[.2,.9,1.5],[1.5,1,.2],[.7,.25,1.6]],ud=class{constructor(e,t){this.door=e;let n={},s=T=>n[T]||=new ht,r=new Oi(4,4,512,128),o=17,a=13,l=6.2,c=(T,C,M,v,P,F,H,G)=>s(T).box(C,M,v,P,F,H,G,!0,4),h=(T,C,M,v,P,F=0)=>this.hash.box({x0:T+gt,x1:C+gt,z0:M,z1:v,y0:F,y1:P}),u=[.11,.03,.12],f=[.4,.02,.09],d=[.95,.68,.28],g=Mn("#ff2d8a",2.4),y=Mn("#2de0ff",2);c("matte",-o,o,-.1,0,-a,a,[.07,.04,.09]),s("matte").quad([-o,l,-a],[o,l,-a],[o,l,a],[-o,l,a],0,-1,0,[0,0,1,1],[.03,.02,.04]),h(-o-2,o+2,-a-2,a+2,l+4,l-.3);for(let[T,C,M,v]of[[-o-1,-o,-a,a],[o,o+1,-a,a],[-o,o,-a-1,-a],[-o,o,a,a+1]])c("matte",T,C,0,l,M,v,u),h(T,C,M,v,l);for(let[T,C,M,v]of[[-o,-o+.1,-a,a],[o-.1,o,-a,a],[-o,o,a-.1,a]])c("neon",T,C,l-.45,l-.35,M,v,g),c("neon",T,C,.9,.96,M,v,y);c("metal",-7,7,0,.75,-a,-6.5,[.05,.04,.06]),c("metal",-1.6,1.6,0,.75,-6.5,1,[.05,.04,.06]),h(-7,7,-a,-6.5,.75),h(-1.6,1.6,-6.5,1,.75);for(let[T,C,M,v]of[[-7.05,7.05,-6.55,-6.45],[-1.66,-1.58,-6.5,1],[1.58,1.66,-6.5,1],[-1.66,1.66,.96,1.05]])c("neon",T,C,.64,.74,M,v,g);for(let T=0;T<46;T++){let C=-7.4+T*.33;s("matte").add(new Ie(.2,.22,l-.5,8),j(C,l/2+.1,-a+.45),[f[0]*(.7+T%3*.2),f[1],f[2]])}for(let T of[-4.6,4.6])s("metal").add(new Ie(.045,.045,l-.75,12),j(T,l/2+.37,-8.6),[.9,.9,.95]);s("sign").sign(0,5,-a+.8,9,2.1,0,1,r.neon(e.name,"#ff4aa0","LADIES \xB7 GENTLEMEN \xB7 WHOEVER"),[1.6,1.6,1.6]),c("metal",o-3,o-2,0,1.12,-6,5,[.2,.05,.12]),c("neon",o-3.04,o-3,.2,.28,-6,5,y),h(o-3,o-2,-6,5,1.12);for(let T=1.4;T<3.2;T+=.6)for(let C=-5.6;C<4.8;C+=.26)s("neon").add(new Ie(.04,.05,.32,6),j(o-.4,T,C),Mn(["#ff2d8a","#2de0ff","#ffb52d","#8aff5a"][Math.floor(C*4+T*7)&3],.55));s("sign").sign(o-.12,4.2,-.5,5,1.25,-1,0,r.neon("BAR","#2de0ff","FOOD DELIVERIES HERE"),[1.6,1.6,1.6]);for(let T of[-4,.5,5])s("matte").add(new Ut(1.4,.38,8,20,Math.PI),j(-o+2.4,.55,T,Math.PI/2,1,1,1,Math.PI/2,0),f),s("metal").add(new Ie(.62,.62,.05,20),j(-o+2.6,.72,T),d),s("metal").add(new Ie(.06,.2,.7,10),j(-o+2.6,.35,T),d),this.hash.post({x:-o+2.6+gt,z:T,r:.8});for(let T=0;T<10;T++)s("matte").add(new Ie(.17,.18,3.4,8),j(-o+.3,1.7,8.4+T*.32),f);s("sign").sign(-o+.12,4,9.9,3.6,.9,1,0,r.neon("VIP","#ffc93d","ADULTS ONLY"),[1.6,1.6,1.6]),c("neon",4.6,7.4,0,2.7,a-.1,a,[.5,.3,.5]),s("sign").sign(6,3.7,a-.15,4,1,0,-1,r.neon("EXIT","#3dff8d"),[1.3,1.3,1.3]);let m=40,p=this.floor=new zn(new Fe(1.3,.04,1.3),new Ot,m);for(let T=0;T<m;T++)p.setMatrixAt(T,j(gt-5+T%8*1.4,.02,3.2+Math.floor(T/8)*1.4)),p.setColorAt(T,new De(.1,.02,.1));p.frustumCulled=!1,this.group.add(p);let b=new ht;for(let T=0;T<160;T++){let C=new L().setFromSphericalCoords(.62,Math.acos(1-2*(T+.5)/160),T*2.39996),M=new Je().lookAt(C,new L,new L(0,1,0)).setPosition(C),v=.5+T*7%10/9;b.add(new Fe(.13,.13,.02),M,[v,v,v*1.1])}this.ball=new ot,this.ball.add(new st(b.geometry(),new vt({vertexColors:!0,metalness:1,roughness:.15}))),this.ball.position.set(gt,4.9,5.6),this.group.add(this.ball);let _=new sn(1.2,6,20,1,!0);_.translate(0,-3,0);for(let T=0;T<6;T++){let C=new st(_,new Ot({color:new De(["#ff2d8a","#2de0ff","#ffb52d","#9a4dff","#3dffa0","#ff5a2d"][T]),transparent:!0,opacity:.07,blending:dr,depthWrite:!1,side:Ft}));C.position.set(gt-7.5+T*3,l-.1,T%2?-7.5:3),this.beams.push(C),this.group.add(C)}for(let T of[-11,-4,4,11])for(let C of[-7,5])this.lamps.push(new L(T+gt,5,C));[[-4.6,-7.9],[0,-.6],[4.6,-7.9],[0,-5.6]].forEach(([T,C],M)=>{let v=new an;v.fem=M%2===0,v.who=(v.fem?xx:_x)[M],v.st="dance",v.shirt=v.pants=hd[M],v.shoe=[.9,.7,.2],v.sleeve=!1,v.shorts=!1,v.hat=4,v.hatc=hd[(M+1)%4],v.neck=v.ring=!1,v.robbed=!0,v.size=1.03,v.place(T+gt,C,.75),v.h=0,this.dancers.push(v),this.people.push(v),this.spots.push({k:"dancer",x:T+gt+(Math.abs(T)<1?2.4:0),z:Math.abs(T)<1?C:-5.7,r:1.7,name:v.who,price:yx,i:M})});let x=(T,C,M,v)=>{let P=new an;P.place(T+gt,C,0),P.h=M,P.st=v,P.robbed=!0,P.wob=Math.random()*6,this.people.push(P)};for(let T=0;T<(t?12:7);T++)x(-4.6+T%6*1.75,3.5+Math.floor(T/6)*2.6+T%2*.7,Math.random()*6.28,"dance");for(let T of[-4.6,-2,3])x(o-3.7,T,Math.PI/2,"stand");x(o-1.3,0,-Math.PI/2,"stand");for(let T of[-3.6,3.6])x(T,-4.4,Math.PI,"stand");this.spots.push({k:"bar",x:o-3.8+gt,z:.4,r:1.5,name:"Bar",price:0},{k:"show",x:-6.2+gt,z:-4.6,r:1.6,name:"Watch the show",price:0},{k:"exit",x:6+gt,z:a-1.2,r:1.9,name:"Exit",price:0});let E=T=>new vt({vertexColors:!0,...T}),w={matte:E({roughness:.9}),metal:E({roughness:.25,metalness:.6}),neon:new Ot({vertexColors:!0}),sign:new Ot({vertexColors:!0,map:r.t})};this.junk.push(r.t);for(let T in n){let C=new st(n[T].geometry(),w[T]);C.position.x=gt,this.group.add(C)}}group=new ot;hash=new xs;spots=[];people=[];lamps=[];label="CLUB";amb=.95;lines=["WOOOO!","I love this song!","Best birthday ever!","Is that a delivery guy?","I told my boss I was at the dentist."];dancers=[];junk=[];floor;ball;beams=[];col=new De;anim(e,t){let n=Math.floor(e*2.1);for(let s=0;s<40;s++){let r=(s*13+n*7)%11/11;this.floor.setColorAt(s,this.col.setHSL((r+n*.07)%1,1,r>.55?.42:.06))}this.floor.instanceColor.needsUpdate=!0,this.ball.rotation.y+=t*.7,this.beams.forEach((s,r)=>{s.rotation.x=Math.sin(e*.9+r)*.5,s.rotation.z=Math.cos(e*.7+r*1.7)*.5})}height(e,t,n){let s=0;for(let r of this.hash.at(e,t).b)e>r.x0&&e<r.x1&&t>r.z0&&t<r.z1&&r.y1<=n+.7&&r.y1>s&&(s=r.y1);return s}ground(){return 0}clampPos(){}near(e){let t=null,n=9;for(let s of this.spots){let r=Math.hypot(s.x-e.x,s.z-e.z);r<s.r&&r<n&&(n=r,t=s)}return t}dispose(){this.group.traverse(e=>{e.geometry?.dispose(),e.material?.dispose(),e.isInstancedMesh&&e.dispose()}),this.junk.forEach(e=>e.dispose())}},vx=[{id:"dance",name:"Private dance",price:60,desc:"One song, one chair, very little eye contact.",after:["That was the longest three minutes of your life. In a good way.","You forgot your own name. It was on your shirt."],perk:"Endless sprint for 3 minutes."},{id:"vip",name:"The VIP room",price:200,desc:"The curtain closes. Whatever happens, happens.",after:["Twenty minutes later... your shirt is on backwards.","Later... you are both out of breath, and the chair is broken.","Later... nobody speaks of the chandelier."],perk:"Full health, and your next tip is doubled."},{id:"suite",name:"Champagne suite",price:500,desc:"All night, no questions, checkout is at eleven.",after:["The next morning... you find one sock, a feather, and no regrets.","Much later... room service has stopped knocking."],perk:"Everything above, and police take three times as long for 5 minutes."}],N1=i=>We(vx.find(e=>e.id===i).after);var bx=["Roxy","Dee","Marisol","Jade","Vivian","Tasha","Lola","Quinn"],Mx=["Dex","Ray","Mateo","Vince","Cole","Andre","Nico","Hank"],Sx=['You had me at "free delivery."',"I was bored anyway. What are we stealing?","Okay. But I get to pick the car.","You are trouble. I like it."],wx=["Ha! No.","I am waiting for someone.","Is that... chowder on your shirt?","My mother warned me about you.","Come back when you have a nicer car."],Ex=5,Tx=(i,e)=>{let t=i.hs.filter(n=>n.ride);return i.partners.length+Math.max(0,t.indexOf(e))};function Ax(i){if(i.car||i.partners.length>=Ex||i.me.down||i.room||i.crime.arr||i.crime.stand)return null;let e=null,t=2.5;for(let n of i.hs){let s=Math.hypot(n.x-i.me.x,n.z-i.me.z);s<t&&n.fem!==i.me.fem&&!n.asked&&!n.veh&&!n.ko&&(n.st==="walk"||n.st==="drunk")&&!n.robbed&&(e=n,t=s)}return e}function B1(i){let e=Ax(i);if(!e||i.state!=="play")return!1;e.asked=!0,e.h=Math.atan2(i.me.x-e.x,i.me.z-e.z);let t=.42+i.save.karma/300+Math.min(.2,i.save.cash/5e3);return Math.random()<t?(dd(i,e,We((e.fem?bx:Mx).filter(n=>!i.partners.some(s=>s.who===n)))),i.say(e,We(Sx),4),i.toast(i.partners.length>1?`${e.who} is in too. That makes ${i.partners.length} partners. This will end well.`:`You and ${e.who} are a couple now. Partner in life, partner in crime.`,5),i.snd.cash(),i.autosave()):(i.say(e,We(wx),3.5),e.st="angry",e.t=3,i.snd.bad()),!0}function dd(i,e,t){e.st="partner",e.who=t,e.keep=!0,e.robbed=!0,e.asked=!0,e.neck=e.ring=!1,e.ex=0,i.partners.push(e)}function Rx(i,e){let t=i.partners.length;if(!i.partners.includes(e))return 0;let n=Math.floor(i.save.cash*(t>1?.03+Math.random()*.07:.1));i.partners=i.partners.filter(a=>a!==e),i.save.cash-=n;let s=i.room?.door,r=s?s.x:i.px,o=s?s.z:i.pz;for(let a=0;a<8;a++){let l=i.yaw+a*.8+t,c=r+Math.sin(l)*2.6,h=o+Math.cos(l)*2.6;if(!i.city.hash.solid(c,1,h)){e.place(c,h,i.city.ground(c,h));break}}return e.vis=!0,e.vx=e.vz=e.vy=0,e.st="walk",e.block=-1,e.ex=n,e.robbed=n<1,e.keep=!1,i.say(e,We(["I want half! Fine, less than half!","And I am taking the good snacks!","My lawyer is Gary too!","You smell like fryer oil anyway!"]),4),n}function k1(i,e){let t=0,n=e.map(s=>s.who);for(let s of[...e])t+=Rx(i,s);i.persist(),i.toast(`${n.join(", ")} left with $${t.toLocaleString()} of your money.${t?" Mug them and you can get most of it back.":""}`,7),i.snd.bad(),i.autosave()}function fd(i){return i?{who:i.who,fem:i.fem,skin:i.skin,hair:i.hair,shirt:i.shirt,pants:i.pants,shorts:i.shorts,sleeve:i.sleeve,hat:i.hat,hatc:i.hatc,size:i.size}:null}function pd(i,e){let t=new an;Object.assign(t,e),t.place(i.me.x+1,i.me.z+1,i.me.y),i.hs.push(t),dd(i,t,e.who)}function md(i,e){let t=i.me;if(i.car)return e.vis=!1,e.sp=0,e.x=i.px,e.z=i.pz,e.y=i.py,null;if(!e.vis||Math.hypot(e.x-t.x,e.z-t.z)>45||Math.abs(e.y-t.y)>6){e.vis=!0,e.st=e.role||"partner";for(let u of[2.2,-2.2,3.1,1.2,0]){let f=t.x+Math.sin(i.yaw+u)*1.6,d=t.z+Math.cos(i.yaw+u)*1.6;if(!i.w.hash.solid(f,t.y+1,d)){e.place(f,d,i.w.height(f,d,t.y+.3));break}}e.vx=e.vz=e.vy=0}let n=null,s=e.role?Tx(i,e):Math.max(0,i.partners.indexOf(e));if(!i.room&&!e.role){let u=i.thief;if(u&&!u.down&&Math.hypot(u.x-t.x,u.z-t.z)<32?n=u:n=i.hs.find(f=>(f.st==="brawl"||f.st==="mugger")&&Math.hypot(f.x-t.x,f.z-t.z)<10)||null,!n&&i.t>e.cd){let f=13;for(let d of i.hs)if((d.st==="cop"||d.st==="bigcop"&&i.crime.stand?.phase==="cop")&&!d.down){let g=Math.hypot(d.x-t.x,d.z-t.z)+(i.partners.some(y=>y!==e&&y.foe===d)?5:0);g<f&&(f=g,n=d)}}}if(e.foe=n,n){let u=Math.hypot(n.x-e.x,n.z-e.z);if(u<1.4&&(n.st==="cop"||n.st==="bigcop")){e.punch=1,e.cd=i.t+1.5,i.snd.punch();let f=Math.atan2(n.x-e.x,n.z-e.z);Math.random()<.78?(n.knock(Math.sin(f)*5,Math.cos(f)*5,2.6),n.beat=!0,i.say(e,We(["Run, baby, run!","Leave my driver alone!","Not today, officer!","He had it coming!"]),2.4)):(e.knock(-Math.sin(f)*3,-Math.cos(f)*3,2),i.say(e,"Ow! Cheap shot!",2))}else if(u<1.4){e.punch=1;let f=Math.atan2(n.x-e.x,n.z-e.z);n.knock(Math.sin(f)*4,Math.cos(f)*4,2.4),i.snd.punch(),i.say(e,We(["Nobody robs us!","That is OUR burrito!","Got him!","Date night!"]),2.4)}return{x:n.x,z:n.z,sp:7.6}}let r=t.h,o=1.3+Math.floor(s/2)*1.2,a=s?(s%2?-1:1)*(1+(s>2?.5:0)):.9,l=t.x-Math.sin(r)*o+Math.cos(r)*a,c=t.z-Math.cos(r)*o-Math.sin(r)*a,h=Math.hypot(l-e.x,c-e.z);return{x:l,z:c,sp:h>6?7.8:h>1?Math.max(3,Math.min(7.4,t.sp*1.08)):0}}function gd(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,s=[new L,new L,new L],r=new L,o=new L,a=new L,l=new L;function c(y){let m=~~(y.x*n),p=~~(y.y*n),b=~~(y.z*n);return`${m},${p},${b}`}let h=i.index?i.toNonIndexed():i,u=h.attributes.position,f={};for(let y=0,m=u.count/3;y<m;y++){let p=3*y,b=s[0].fromBufferAttribute(u,p+0),_=s[1].fromBufferAttribute(u,p+1),x=s[2].fromBufferAttribute(u,p+2);r.subVectors(x,_),o.subVectors(b,_);let E=new L().crossVectors(r,o).normalize();for(let w=0;w<3;w++){let T=s[w],C=c(T);C in f||(f[C]=[]),f[C].push(E)}}let d=new Float32Array(u.count*3),g=new Nt(d,3,!1);for(let y=0,m=u.count/3;y<m;y++){let p=3*y,b=s[0].fromBufferAttribute(u,p+0),_=s[1].fromBufferAttribute(u,p+1),x=s[2].fromBufferAttribute(u,p+2);r.subVectors(x,_),o.subVectors(b,_),a.crossVectors(r,o).normalize();for(let E=0;E<3;E++){let w=s[E],T=c(w),C=f[T];l.set(0,0,0);for(let M=0,v=C.length;M<v;M++){let P=C[M];a.dot(P)>t&&l.add(P)}l.normalize(),g.setXYZ(p+E,l.x,l.y,l.z)}}return h.setAttribute("normal",g),h}var Tt=i=>({L:4.5,W:1.84,H:1.42,belt:.88,nose:.66,hood:.95,roofF:.15,roofR:-1.05,deck:-1.75,tail:.84,wr:.33,base:2.7,vmax:33,acc:8,grip:1,mass:1,kind:"car",...i}),Da={beater:Tt({id:"beater",name:"Your Dying Hatchback",L:3.7,W:1.66,H:1.45,hood:.8,roofF:.25,roofR:-1.45,deck:-1.75,tail:.88,base:2.3,vmax:24,acc:5.5,grip:.85,mass:.8,wr:.29}),sedan:Tt({id:"sedan",name:"Midlife Sedan",L:4.75}),taxi:Tt({id:"taxi",name:"Vegas Cab",L:4.9,W:1.88,H:1.48,vmax:35}),suv:Tt({id:"suv",name:"Soccer Dad SUV",L:4.9,W:1.98,H:1.82,belt:1.12,nose:.98,tail:1.1,roofR:-2,deck:-2.3,wr:.4,vmax:32,acc:7,grip:.85,mass:1.5,base:2.9}),pickup:Tt({id:"pickup",name:"Desert Pickup",L:5.5,W:2,H:1.86,belt:1.12,nose:1,hood:1.35,roofF:.75,roofR:-.45,deck:-.65,tail:1.1,wr:.42,base:3.4,vmax:33,acc:8,grip:.8,mass:1.6,bed:!0}),super:Tt({id:"super",name:"Venganza GT",L:4.5,W:2.02,H:1.13,belt:.74,nose:.42,hood:1.15,roofF:.1,roofR:-.75,deck:-1.7,tail:.82,wr:.35,vmax:62,acc:17,grip:1.35,mass:.95,wing:!0}),civvy:Tt({id:"civvy",name:"Rusty Civvy",L:4.3,W:1.7,H:1.36,belt:.84,nose:.6,hood:.85,roofF:.15,roofR:-.95,deck:-1.6,tail:.86,wr:.3,base:2.6,vmax:29,acc:6.5,grip:.9,mass:.9}),ffiddy:Tt({id:"ffiddy",name:"Rusty F-Fiddy",L:5.5,W:2,H:1.86,belt:1.14,nose:1.04,hood:1.35,roofF:.8,roofR:-.4,deck:-.6,tail:1.12,wr:.42,base:3.4,vmax:28,acc:6.5,grip:.75,mass:1.7,bed:!0}),soobie:Tt({id:"soobie",name:"Rusty Soobie Wagon",L:4.65,W:1.78,H:1.5,belt:.9,nose:.72,hood:.95,roofF:.25,roofR:-1.9,deck:-2.18,tail:.92,wr:.33,base:2.65,vmax:31,acc:7.5,grip:1.05,mass:1.05}),oro:Tt({id:"oro",name:"Oro Supremo V12",L:4.75,W:2.1,H:1.1,belt:.76,nose:.36,hood:1,roofF:.32,roofR:-.6,deck:-1.85,tail:.88,wr:.37,vmax:80,acc:24,grip:1.6,mass:1.6,wing:!0}),strega:Tt({id:"strega",name:"Strega SV",L:4.7,W:2.06,H:1.1,belt:.78,nose:.35,hood:.85,roofF:.3,roofR:-.5,deck:-1.8,tail:.92,wr:.36,vmax:66,acc:18,grip:1.3,wing:!0}),corsaro:Tt({id:"corsaro",name:"Corsaro 12C",L:4.55,W:1.98,H:1.15,belt:.72,nose:.46,hood:1,roofF:.05,roofR:-.85,deck:-1.6,tail:.76,wr:.35,vmax:64,acc:17,grip:1.4}),kessler:Tt({id:"kessler",name:"Kessler One",L:4.6,W:2.05,H:1.08,belt:.7,nose:.4,hood:1.25,roofF:.35,roofR:-.8,deck:-2,tail:.7,wr:.36,vmax:76,acc:21,grip:1.45,wing:!0}),monarch:Tt({id:"monarch",name:"Monarch GT",L:4.85,W:1.98,H:1.24,belt:.82,nose:.6,hood:.35,roofF:-.4,roofR:-1.25,deck:-1.95,tail:.84,wr:.37,base:2.85,vmax:60,acc:15,grip:1.2}),muscle:Tt({id:"muscle",name:"Bad Decision 427",L:4.8,W:1.92,H:1.32,belt:.86,nose:.72,hood:.7,roofF:-.05,roofR:-1.1,deck:-1.7,tail:.88,wr:.35,vmax:48,acc:13,grip:.92,mass:1.15}),limo:Tt({id:"limo",name:"Prom Limo",L:8.6,W:1.95,H:1.46,hood:2.8,roofF:2.1,roofR:-2.9,deck:-3.6,base:6.2,vmax:32,acc:6,grip:.8,mass:1.9}),police:Tt({id:"police",name:"Definitely Not Yours",L:4.95,W:1.92,H:1.48,vmax:46,acc:12,grip:1.15,mass:1.3}),scooter:Tt({id:"scooter",name:"Tip Jar Scooter",L:1.9,W:.7,H:1.1,wr:.27,base:1.3,vmax:27,acc:9,grip:1.3,mass:.25,kind:"moto",seat:.78}),heli:Tt({id:"heli",name:"Heli-Tours Chopper",L:6,W:2.4,H:2.8,vmax:48,acc:14,mass:2,kind:"heli"}),plane:Tt({id:"plane",name:"Crop Duster-ish",L:7.4,W:1.5,H:2.2,belt:1.2,vmax:58,acc:9,mass:2,kind:"plane"}),jet:Tt({id:"jet",name:"Not-So-Private Jet",L:11,W:2,H:2.7,belt:1.5,vmax:88,acc:13,mass:4,kind:"plane"})},Sd=["super","strega","corsaro","kessler","monarch"],wd=[16734720,15254784,12586780,1549146,5905328,15790320,1015768,1579292],X1=[12106948,1381914,15329766,7999254,1192030,3099194,6975352,10772522,4006736],Rc=new Map,Rt=[.025,.025,.03],bs=[.6,.6,.63];function yd(i,e,t,n,s,r,o){let a=new rr(i,{depth:e-t*2,bevelEnabled:!0,bevelThickness:t,bevelSize:t*.55,bevelSegments:3,curveSegments:9});a.translate(0,0,-(e-t*2)/2),a.rotateY(-Math.PI/2);let l=a.attributes.position;for(let c=0;c<l.count;c++){let h=l.getY(c),u=l.getZ(c),f=Math.abs(u)/(n/2),d=1-.13*Math.pow(ft(f,0,1),5);h>s?d*=1-o*ft((h-s)/(r-s),0,1):d*=.965+.035*Math.sin(ft(h/s,0,1)*Math.PI),l.setX(c,l.getX(c)*d)}return gd(a,.75)}function Cx(i){let e=Rc.get(i.id);if(e)return e;let t=new ht,n=new ht,s=new ht,r=new ht,o=[1,1,1],a=i.L/2,l=i.W/2,c=i.base/2+.05,h=-i.base/2+.05,u=.24;if(i.kind==="car"){let d=i.wr+.07,g=u,y=Math.sqrt(Math.max(0,d*d-(i.wr-g)**2)),m=Math.asin((i.wr-g)/d),p=new wi;if(p.moveTo(-a+.1,g),p.lineTo(h-y,g),p.absarc(h,i.wr,d,Math.PI+m,-m,!0),p.lineTo(c-y,g),p.absarc(c,i.wr,d,Math.PI+m,-m,!0),p.lineTo(a-.12,g),p.quadraticCurveTo(a+.03,g+.12,a-.02,i.nose*.78),p.quadraticCurveTo(a-.08,i.nose,a-.38,i.nose+.05),p.quadraticCurveTo((a+i.hood)/2,i.belt*.98,i.hood,i.belt),i.bed?(p.lineTo(i.deck,i.belt),p.lineTo(i.deck-.02,i.belt-.42),p.lineTo(-a+.12,i.belt-.42),p.lineTo(-a+.1,i.tail),p.lineTo(-a,i.tail)):(p.lineTo(i.deck,i.belt+.02),p.quadraticCurveTo((i.deck-a)/2,i.belt+.05,-a+.08,i.tail)),p.quadraticCurveTo(-a-.05,i.tail*.7,-a+.1,g),t.add(yd(p,i.W,.13,i.L,i.belt,i.H,0),null,o),i.bed)for(let w of[-1,1])t.add(new Fe(.1,.42,a+i.deck-.1),j(w*(l-.09),i.belt-.2,(i.deck-a)/2),o);let b=(w,T)=>{let C=new wi;return C.moveTo(i.hood-.03-w,i.belt-.06),C.quadraticCurveTo((i.hood+i.roofF)/2+.03,(i.belt+i.H)/2+.05,i.roofF,T),C.quadraticCurveTo((i.roofF+i.roofR)/2,T+.05,i.roofR,T-.02),C.quadraticCurveTo((i.roofR+i.deck)/2-.05,(i.belt+i.H)/2+.02,i.deck+.04+w,i.belt-.06),C.closePath(),C};s.add(yd(b(0,i.H-.045),i.W-.14,.07,i.L,i.belt,i.H,.24),null,[.02,.025,.03]);let _=(i.W-.1)*.77;t.add(new Fe(_,.05,i.roofF-i.roofR+.06),j(0,i.H-.01,(i.roofF+i.roofR)/2),o);let x=(w,T,C)=>{for(let M of[-1,1]){let v=new mt,P=M*(l-.075),F=M*_/2,H=i.H,G=i.belt-.02,Z=[P,G,w+C,P,G,w-C,F,H,T-C,P,G,w+C,F,H,T-C,F,H,T+C];if(M<0)for(let X=0;X<18;X+=9)for(let ie=0;ie<3;ie++){let $=Z[X+3+ie];Z[X+3+ie]=Z[X+6+ie],Z[X+6+ie]=$}v.setAttribute("position",new Ne(Z,3)),v.computeVertexNormals(),t.add(v,null,o)}};if(x(i.hood-.05,i.roofF,.05),x(i.deck+.06,i.roofR,.1),i.roofF-i.roofR>.9){let w=(i.roofF+i.roofR)/2-.05;x(w,w,.05)}if(i.id==="limo")for(let w of[1,-1.4])x(w,w,.06);let E=(w,T,C,M,v,P,F,H,G=0)=>w.add(new Fe(T,C,M),j(v,P,F,G),H);E(n,i.W*.86,.16,i.L-.5,0,u,0,Rt),E(n,i.W*.5,.16,.08,0,i.nose*.66,a-.015,Rt),E(n,i.W*.8,.1,.1,0,u+.06,a-.06,Rt),E(n,i.W*.78,.14,.08,0,u+.1,-a+.05,Rt),E(n,.5,.13,.03,0,i.tail*.62,-a-.015,[.7,.7,.66]);for(let w of[-1,1])E(r,.4,.1,.2,w*(l-.36),i.nose*.88,a-.12,[3.2,3.1,2.7],w*.2),E(r,.44,.09,.16,w*(l-.38),i.tail*.84,-a+.02,[2.8,.05,.04],-w*.1),E(n,i.W*.4,.12,.1,0,i.tail*.84,-a-.01,Rt),E(t,.17,.11,.12,w*(l+.05),i.belt+.09,i.hood-.28,o),E(n,.012,.022,.2,w*(l-.005),i.belt-.17,-.25,bs),E(n,.012,.5,.012,w*(l-.012),i.belt-.33,.55*(i.L/4.5),Rt),E(n,.012,.5,.012,w*(l-.012),i.belt-.33,-.5,Rt),n.add(new Ie(.045,.045,.14,8).rotateX(Math.PI/2),j(w*l*.55,u+.02,-a+.02),bs);if(i.wing){E(t,i.W*.92,.04,.32,0,i.tail+.28,-a+.22,o);for(let w of[-1,1])E(n,.04,.3,.14,w*.55,i.tail+.13,-a+.26,Rt)}if(i.id==="taxi"){E(n,.72,.26,.28,0,i.H+.16,-.4,Rt),E(r,.66,.18,.3,0,i.H+.17,-.4,[1.9,1.4,.4]);for(let w of[-1,1])for(let T=0;T<12;T++)E(n,.012,.07,.13,w*(l-.002),i.belt-.26+T%2*.07,1.1-T*.2,Rt)}if(i.id==="police"){for(let w of[-1,1])E(n,.012,.42,1.7,w*(l-.004),.58,-.1,[.85,.85,.86]);E(n,1.2,.06,.3,0,i.H+.05,-.35,Rt),E(n,1,.3,.06,0,.55,a+.06,Rt)}i.id==="beater"&&(E(n,.6,.02,.9,.35,i.belt+.02,1.25,[.28,.13,.07]),E(r,.5,.24,.4,0,i.H+.17,-.4,Mn("#ff4a2d",1.2)),E(n,.013,.36,.7,l-.004,.55,.1,[.2,.25,.3]))}else if(i.kind==="moto"){let d=(g,y,m,p)=>g.add(y,m,p);d(t,new Ht(.17,.5,5,10),j(0,.6,-.35,0,1,1,1,1.57),o),d(t,new Fe(.42,.62,.07),j(0,.62,.48,0,1,1,1,-.22),o),d(t,new Fe(.32,.07,.6),j(0,.32,.12),o),d(n,new Ht(.14,.42,4,8),j(0,.77,-.3,0,1,1,1,1.57),Rt),d(n,new Ie(.03,.03,.9,6),j(0,.68,.56,0,1,1,1,-.3),bs),d(n,new Ie(.022,.022,.66,6),j(0,1.06,.42,0,1,1,1,0,1.57),Rt),d(t,new Fe(.42,.4,.42),j(0,1.02,-.78),[1,.35,.2]),d(r,new et(.08,10,8),j(0,.93,.56),[3.2,3.1,2.7]),d(r,new Fe(.2,.06,.05),j(0,.68,-.9),[2.6,.06,.05])}else if(i.kind==="plane"){let d=(_,x,E,w)=>_.add(x,E,w),g=i.id==="jet",y=i.W/2,m=g?1.55:1.25,p=i.L;if(d(t,new et(1,24,16),j(0,m,.3,0,y,y,p*.5),o),d(t,new Ie(y*.62,y*.14,p*.42,14),j(0,m+.12,-p*.33,0,1,1,1,-Math.PI/2-.05),o),d(s,new et(1,20,12),j(0,m+y*.5,p*(g?.29:.1),0,y*.72,y*.72,p*(g?.1:.15)),[.02,.03,.04]),g){for(let _ of[-1,1]){d(t,new Fe(4.6,.1,1.5),j(_*2.9,m-.45,-.5,_*.42),o),d(t,new Ie(.42,.36,2,16),j(_*1.25,m+.35,-2.9,0,1,1,1,Math.PI/2),o),d(n,new Ie(.34,.34,.06,16),j(_*1.25,m+.35,-1.9,0,1,1,1,Math.PI/2),Rt);for(let x=0;x<6;x++)d(r,new Fe(.03,.2,.26),j(_*(y-.02),m+.22,1.6-x*.62),[1.5,1.2,.7])}d(t,new Fe(.12,1.9,1.3),j(0,m+1.35,-p*.47,0,1,1,1,-.4),o),d(t,new Fe(3.4,.08,.8),j(0,m+2.15,-p*.52),o)}else{for(let _ of[m-.42,m+1.05])d(t,new Fe(9.2,.09,1.25),j(0,_,.75),o);for(let _ of[-1,1])for(let x of[.35,1.15])d(n,new Ie(.03,.03,1.5,6),j(_*3.2,m+.3,x),bs);for(let _ of[-1,1])d(n,new Ie(.025,.025,.8,6),j(_*.5,m+.75,.75),bs);d(t,new Fe(.08,1.15,.8),j(0,m+.75,-p*.48,0,1,1,1,-.3),o),d(t,new Fe(2.8,.06,.7),j(0,m+.25,-p*.47),o),d(n,new Ie(.1,.24,.3,14),j(0,m,p*.54,0,1,1,1,Math.PI/2),Rt)}for(let[_,x]of g?[[1.1,-.7],[-1.1,-.7],[0,3.2]]:[[.8,1.2],[-.8,1.2],[0,-p*.44]])d(n,new Ie(.05,.05,m-.5,6),j(_,m/2+.05,x),bs),d(n,new Ie(.24,.24,.16,14),j(_,.24,x,0,1,1,1,0,Math.PI/2),Rt);let b=g?5.1:4.55;for(let _ of[-1,1])d(r,new et(.09,8,6),j(_*b,m-(g?.45:.4),g?-1.4:.75),_<0?[.2,4,.6]:[4,.2,.2]);d(r,new et(.1,8,6),j(0,m-y*.75,p*.4),[4,4,3.6])}else{let d=(g,y,m,p)=>g.add(y,m,p);d(t,new et(1,24,16),j(0,1.5,.2,0,1.02,.98,1.75),o),d(s,new et(1,24,14,0,6.3,0,1.75),j(0,1.62,.78,0,1.05,1,1.28),[.02,.03,.04]),d(t,new Ie(.34,.13,3.6,12),j(0,1.8,-3,0,1,1,1,-Math.PI/2-.05),o),d(t,new Fe(.08,1.2,.6),j(0,2.2,-4.75,0,1,1,1,-.35),o),d(t,new Fe(1.5,.05,.36),j(0,1.95,-4.4),o),d(n,new Ie(.1,.18,.6,8),j(0,2.65,0),Rt),d(t,new Fe(.7,.42,1.4),j(0,2.42,-.3),o);for(let g of[-1,1]){d(n,new Ht(.055,3,4,8),j(g*1.05,.08,.2,0,1,1,1,1.57),Rt);for(let y of[-.6,.9])d(n,new Ie(.035,.035,.85,6),j(g*.88,.42,y,0,1,1,1,0,g*.4),Rt)}d(r,new et(.1,8,6),j(0,.75,1.55),[4,4,3.6]),d(r,new et(.07,8,6),j(0,2.85,-4.9),[4,.2,.2])}let f={paint:t.geometry(),trim:n.geometry(),glass:s.geometry(),glow:r.geometry(),wheels:i.kind==="heli"||i.kind==="plane"?[]:i.kind==="moto"?[[0,.62],[0,-.62]]:[[l-.13,c],[-l+.13,c],[l-.13,h],[-l+.13,h]]};return Rc.set(i.id,f),f}var Pa=new vt({vertexColors:!0,roughness:.42,metalness:.5}),Ix=new vt({vertexColors:!0,roughness:.05,metalness:.75,envMapIntensity:1.5}),xd=new Ot({vertexColors:!0}),Px=new vt({color:5592405,roughness:.3}),_d=new Map,Lx=i=>{let e=_d.get(i);return e||_d.set(i,e=new vt({color:i,vertexColors:!0,metalness:.5,roughness:.24,envMapIntensity:1.35})),e},Dx=new vt({color:16758812,vertexColors:!0,metalness:1,roughness:.16,envMapIntensity:2.2,emissive:5911040,emissiveIntensity:.55}),vd=new Map,Nx=i=>{let e=vd.get(i);return e||(e=new vt({color:i,vertexColors:!0,metalness:.15,roughness:.75}),e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO;float rh(vec3 p){return fract(sin(dot(p,vec3(17.1,71.7,43.3)))*4375.5);}
float rn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float r0=rn(vO*3.1)*.6+rn(vO*8.)*.28+rn(vO*21.)*.16;float ru=smoothstep(.52,.64,r0+.2*(1.-smoothstep(.2,.75,vO.y)));vec3 rc=mix(vec3(.2,.06,.02),vec3(.5,.19,.05),rn(vO*30.));diffuseColor.rgb=mix(diffuseColor.rgb*(.72+.35*rn(vO*12.)),rc,ru);`)},vd.set(i,e),e)},La=null,Ux=0,Fx={},bd=class{constructor(e,t){this.color=t;this.s=Da[e];let n=Cx(this.s),s=(r,o,a=!0)=>{let l=new st(r,o);return l.castShadow=a,l.receiveShadow=!1,this.body.add(l),l};if(s(n.paint,e==="oro"?Dx:["civvy","ffiddy","soobie"].includes(e)?Nx(t):Lx(t)),s(n.trim,Pa,!1),s(n.glass,Ix),this.glow=s(n.glow,xd,!1),this.root.add(this.body),e==="police")for(let r of[-1,1]){let o=new st(new Fe(.52,.12,.24),new Ot({color:r<0?new De(5,.2,.2):new De(.25,.6,6)}));o.position.set(r*.3,this.s.H+.13,-.35),this.body.add(o),this.bars.push(o)}if(e==="plane"){let r=new ht;for(let o of[0,1])r.add(new Fe(.16,2.1,.05),j(0,0,0,0,1,1,1,0,o*Math.PI/2),[.08,.07,.06]);this.prop=new st(r.geometry(),Pa),this.prop.position.set(0,1.25,this.s.L*.565),this.body.add(this.prop)}if(e==="heli"){if(!La){let r=new ht;for(let o=0;o<4;o++)r.add(new Fe(.22,.03,4.4),j(0,0,0,o*Math.PI/2).multiply(j(0,0,2.2)),[.06,.06,.07]);La=r.geometry()}this.rotor=new st(La,Pa),this.rotor.position.y=2.95,this.tailRotor=new st(La,Pa),this.tailRotor.scale.setScalar(.19),this.tailRotor.rotation.z=Math.PI/2,this.tailRotor.position.set(.18,2.2,-4.75),this.body.add(this.rotor,this.tailRotor)}}id=Ux++;s;root=new ot;body=new ot;x=0;z=0;y=0;h=0;vx=0;vz=0;vy=0;mode="idle";hp=100;steer=0;roll=0;pitch=0;spin=0;lat=0;slip=0;f=0;wheelRot=0;siren=!1;kick=0;dead=!1;keep=!1;i=0;j=0;dx=0;dz=1;turn=null;lane=0;want=11;reckless=!1;wait=0;driver=!0;honked=0;stuck=0;rev=0;life=0;officer=!1;scared=!1;own=null;ai=null;bars=[];rotor;tailRotor;glow;prop;rpm=0;mission=0;get speed(){return Math.hypot(this.vx,this.vz)}get heli(){return this.s.kind==="heli"||this.s.kind==="plane"}get plane(){return this.s.kind==="plane"}get tune(){return this.own||Fx}get vmax(){return this.s.vmax*(1+.1*(this.tune.sp||0))}lights(e){this.glow.material=e?xd:Px}place(e,t,n,s=0){this.x=e,this.z=t,this.h=n,this.y=s,this.sync(0)}drive(e,t,n,s,r,o){let a=this.s,l=this.hp<35?.65:1,c=Math.sin(this.h),h=Math.cos(this.h),u=this.vx*c+this.vz*h;this.steer=Pt(this.steer,n,9,e);let f=Math.abs(u),d=this.vmax*l,g=a.acc*(1+.16*(this.tune.sp||0));t>0?u+=(u<-.5?20:g*l*Math.max(0,1-Math.pow(f/d,2))*(f<8?1.25:1))*t*e:t<0?u+=(u>.5?22*(1-r*.3):a.acc*.7*Math.max(0,1-f/9))*t*e:u-=Math.sign(u)*Math.min(f,(1.4+f*.06)*e),s&&(u-=Math.sign(u)*Math.min(f,7*e));let y=2.5/(1+f*.052)*(a.kind==="moto"?1.15:a.id==="limo"?.6:1),m=this.steer*Math.min(f/5,1)*y*Math.sign(u||1)*(s?1.35:1)+this.spin;this.spin*=Math.exp(-3.5*e);let p=-this.vx*h+this.vz*c;this.h+=m*e;let b=Math.sin(this.h),_=Math.cos(this.h),x=c*u-h*p,E=h*u+c*p;u=x*b+E*_,p=-x*_+E*b;let w=(s?1.7:8.5)*a.grip*(1-r*.45),T=Math.exp(-w*e);s||(u+=Math.sign(u)*Math.abs(p)*(1-T)*.35),p*=T,this.vx=b*u-_*p,this.vz=_*u+b*p,this.f=u,this.slip=Math.abs(p),this.lat=m*u,this.rpm=ft(f%(d/4.2)/(d/4.2)*.6+f/d*.4+(t?.08:0),0,1),this.roll=Pt(this.roll,ft(this.lat*(a.kind==="moto"?-.045:.0065),-.6,.6),7,e),this.pitch=Pt(this.pitch,ft(-t*.022*(f<d*.8?1:.3),-.04,.04),6,e),this.move(e,o)}fly(e,t,n,s,r){let o=r.height(this.x,this.z,this.y),a=this.y>o+.15;this.steer=Pt(this.steer,n,4,e),a&&(this.h+=this.steer*1.5*e);let l=a?t*this.s.vmax*(t<0?.4:1):0,c=1-Math.exp(-(a?Math.abs(t)<.05?1.5:.95:5)*e);this.vx+=(Math.sin(this.h)*l-this.vx)*c,this.vz+=(Math.cos(this.h)*l-this.vz)*c,this.vy=Pt(this.vy,this.hp>0?s*13:-16,2.2,e),this.y>215&&this.vy>0&&(this.vy=0);let h=this.vy;this.y+=this.vy*e,this.y<=o&&(this.y=o,this.vy=Math.max(0,this.vy),h<-9&&(this.kick=Math.max(this.kick,-h))),this.f=this.vx*Math.sin(this.h)+this.vz*Math.cos(this.h),this.pitch=Pt(this.pitch,this.f*.0085,3,e),this.roll=Pt(this.roll,-this.steer*.28*Math.min(1,this.speed/15),3,e),this.lat=this.steer*this.f*.4,this.rpm=.5,this.slip=0,this.x+=this.vx*e,this.z+=this.vz*e,r.clampPos(this)}pilot(e,t,n,s,r){let o=this.s,a=r.height(this.x,this.z,this.y),l=this.y>a+.25;this.steer=Pt(this.steer,n,3.2,e);let c=this.f;if(!l)c+=t>0?o.acc*e:t<0?(c>0?-15:-3)*e:-Math.sign(c)*Math.min(Math.abs(c),2.2*e),c=ft(c,-4,o.vmax),this.h+=this.steer*ft(c/7,-1,1)*(c>22?.35:.95)*e,this.vy=c>23&&(s>.15||c>36)?5:0,this.hp<=0&&(c*=Math.exp(-3*e));else{let u=this.hp<=0?12:t>0?o.vmax:t<0?24:o.vmax*.6;c=Pt(c,u,.55,e),this.h+=this.steer*(o.id==="jet"?.62:.85)*e,this.vy=Pt(this.vy,this.hp<=0?-22:c<19?-9:s*(10+c*.13),1.9,e),this.y>380&&this.vy>0&&(this.vy=0)}let h=this.vy;this.y+=this.vy*e,this.y<=a&&(this.y=a,l&&h<-8.5&&(this.kick=Math.max(this.kick,-h),this.hp-=(-h-7.5)*6),this.vy=Math.max(0,this.vy)),this.f=c,this.vx=Math.sin(this.h)*c,this.vz=Math.cos(this.h)*c,this.x+=this.vx*e,this.z+=this.vz*e,this.pitch=Pt(this.pitch,l?-Math.atan2(this.vy,Math.max(12,c)):0,4,e),this.roll=Pt(this.roll,l?-this.steer*.62:0,3,e),this.lat=this.steer*c*.25,this.slip=0,this.rpm=ft(c/o.vmax,0,1)*.8+.2,r.clampPos(this)}coast(e,t){if(this.plane){this.pilot(e,this.y>t.height(this.x,this.z,this.y)+1?0:-1,0,-.5,t),this.y<1&&Math.abs(this.f)<.5&&(this.f=0);return}if(this.heli){this.fly(e,0,0,-.55,t);return}if(this.speed<.1&&Math.abs(this.spin)<.05){this.vx=this.vz=this.spin=this.f=0,this.roll*=.9,this.pitch*=.9;return}this.drive(e,0,0,!0,0,t)}move(e,t){this.x+=this.vx*e,this.z+=this.vz*e;let n=this.x,s=this.z;t.clampPos(this),n!==this.x&&(this.vx=0),s!==this.z&&(this.vz=0),this.y=Pt(this.y,Math.max(t.ground(this.x,this.z),-.35),14,e)}hitStatic(e){let t=this.s,n=this.heli?1.5:t.W/2*.96,s=this.heli?0:t.L/2-n,r={nx:0,nz:0},o=Math.sin(this.h),a=Math.cos(this.h),l=0;for(let c of s>2?[1,0,-1]:s?[1,-1]:[0]){let h={x:this.x+o*s*c,z:this.z+a*s*c},u=h.x,f=h.z;if(e.hash.push(h,this.y,n,r)){this.x+=h.x-u,this.z+=h.z-f;let d=this.vx*r.nx+this.vz*r.nz;d<0&&(l=Math.max(l,-d),this.vx-=r.nx*d*1.22,this.vz-=r.nz*d*1.22,this.spin+=ft((o*r.nz-a*r.nx)*-c*d*-.09,-1.6,1.6))}}return l>1&&(this.kick=Math.max(this.kick,l)),l}circles(){let e=this.s.W/2+(this.heli?.2:.02),t=this.heli?.8:this.s.L/2-e,n=Math.sin(this.h),s=Math.cos(this.h);return(this.s.L>7?[-1,-.33,.33,1]:this.s.L>3?[-1,0,1]:[-.6,.6]).map(o=>({x:this.x+n*t*o,z:this.z+s*t*o,r:e,k:o}))}sync(e,t=0){if(this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.h,this.body.rotation.set(this.pitch,0,this.roll),this.wheelRot+=this.f*e/this.s.wr,this.rotor&&(this.rotor.rotation.y+=e*(this.mode==="player"||this.y>1?26:0),this.tailRotor.rotation.x+=e*(this.mode==="player"?40:0)),this.prop&&(this.prop.rotation.z+=e*(this.mode==="player"?34:this.y>2?20:0)),this.bars.length){let n=Math.floor(t*7)%2;this.bars[0].visible=this.siren&&!n,this.bars[1].visible=this.siren&&!!n}}},Md=class{constructor(e){this.max=e;let t=new ht,n=[[.2,-.1],[.3,-.12],[.335,-.08],[.335,.08],[.3,.12],[.2,.1]].map(s=>new he(s[0],s[1]));t.add(new or(n,22).rotateZ(Math.PI/2),null,[.018,.018,.02]),t.add(new Ie(.215,.215,.15,18).rotateZ(Math.PI/2),null,[.03,.03,.035]);for(let s=0;s<5;s++)for(let r of[-1,1])t.add(new Fe(.03,.22,.055),new Je().makeRotationX(s*Math.PI*.4).multiply(j(r*.085,.11,0)),[.55,.55,.58]);t.add(new Ie(.05,.05,.2,10).rotateZ(Math.PI/2),null,[.4,.4,.42]),this.mesh=new zn(t.geometry(),new vt({vertexColors:!0,roughness:.5,metalness:.45}),e),this.mesh.frustumCulled=!1}mesh;o=new Et;update(e){let t=0,n=this.o;n.rotation.order="YXZ";for(let s of e){let r=Rc.get(s.s.id),o=Math.sin(s.h),a=Math.cos(s.h);for(let[l,c]of r.wheels){if(t>=this.max)break;n.position.set(s.x+a*l+o*c,s.y+s.s.wr,s.z-o*l+a*c),n.rotation.set(s.wheelRot,s.h+(c>0?s.steer*.42:0),s.s.kind==="moto"?s.roll:0);let h=s.s.wr/.335;n.scale.set(s.s.kind==="moto"?.55:1,h,h),n.updateMatrix(),this.mesh.setMatrixAt(t++,n.matrix)}}this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0}};var ke=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Ox="#ffb52d",ln="#2dffa6",$n="#ff3b30",Cc="#ff7ac0",Kt=(i,e=1,t={})=>new vt({color:new De(i).multiplyScalar(e),roughness:.7,...t}),$t=(i,e,t=0,n=0,s=0)=>{let r=new st(i,e);return r.position.set(t,n,s),r.castShadow=!0,r},Ed=["CIRCUS CIRCUITS","THE STINK","THE FLAMIN-GOAT","THE GARAGE","GOLDEN NOUGAT","BELLAGI-NO","WYNN OR LOSE","SEIZERS PALACE","OMG GRAND","THE FLUXOR"],Bx=[25e3,4e4,6e4,85e3,115e3,15e4,195e3,25e4,32e4,4e5],Ic={x:5020.5,z:-26},kx={x:4979.5,z:-25.6},zx={x:5021,z:14.4},Td=class{constructor(e){this.g=e}def=null;steps=[];i=0;t=0;d={};hurtN=0;group=new ot;mine=[];cars=[];crew=[];target=0;bar=-1;barT="";note="";last="";place=new Map;get on(){return!!this.def}get step(){return this.def&&this.steps[this.i]||null}get p(){return{x:this.g.px,z:this.g.pz}}addr(e,t=0,n=1e9,s){let r=this.g.map.id+e,o=this.place.get(r);if(o)return o;let a=5;for(let g of r)a=a*33+g.charCodeAt(0)|0;let l=Xn(a),c=this.g.city,h=s||{x:0,z:0},u=[...c.shops,...c.pawns,...c.casinos,...c.club?[c.club]:[],...c.petStore?[c.petStore]:[],...c.charity?[c.charity]:[],this.g.morty.home],f=c.fronts.filter(g=>g.y<1&&u.every(y=>ke(y,g)>9)&&[...this.place].every(([y,m])=>!y.startsWith(this.g.map.id)||ke(m,g)>12)&&!c.hash.solid(g.x,1,g.z)),d=f.filter(g=>{let y=ke(g,h);return y>=t&&y<=n});return o=We(d.length?d:f,l),this.place.set(r,o),o}far(e,t,n=this.p){let s=this.g.city,r=s.fronts.filter(o=>{let a=ke(o,n);return o.y<1&&a>e&&a<t&&!s.hash.solid(o.x,1,o.z)});return We(r.length?r:s.fronts)}walk(e,t,n){let s=this.g.city;for(let r=0;r<900;r++){let o=We(s.blocks),a=Math.floor(Math.random()*4),l=.1+Math.random()*.8,c=2.6,h=a<2?o.x0+l*(o.x1-o.x0):a===2?o.x0+c:o.x1-c,u=a<2?a?o.z1-c:o.z0+c:o.z0+l*(o.z1-o.z0),f=Math.hypot(h-e.x,u-e.z);if(f>=t&&f<=n&&!s.hash.solid(h,.6,u)&&!s.hash.solid(h+.5,.6,u)&&!s.hash.solid(h-.5,.6,u))return{x:h,z:u}}return this.far(t,n,e)}npc(e,t,n={}){let s=this.g,r=s.human(e,t,"npc");return r.role="npc",r.keep=!0,r.robbed=r.asked=!0,r.neck=r.ring=!1,r.sit=!1,Object.assign(r,n),this.mine.push(r),r}join(e){e.role=e.st="npc",e.ride=!0,e.safe=!0,e.ai=()=>md(this.g,e),e.vis=!0,e.vx=e.vz=0}drop(e){e.ride=!1,e.role="",e.st="walk",e.block=-1,e.vis=!0,e.ai=null,this.g.car&&e.place(this.g.px+2,this.g.pz+2,.15)}goon(e,t,n=""){let s=this.npc(e,t,{st:"brawl",role:"brawl",goon:!0,fem:!1,size:1.08,hat:0,shirt:[.03,.03,.04],pants:[.03,.03,.04],sleeve:!0,shorts:!1});return n&&this.g.say(s,n,3),s}goons(e,t,n=16,s=["Valentine says hello!","Nothing personal!","My mother thinks I am a dentist!"]){let r=[];for(let o=0;o<e*9&&r.length<e;o++){let a=Math.random()*6.28,l=t.x+Math.sin(a)*n,c=t.z+Math.cos(a)*n;this.g.city.hash.solid(l,1,c)||r.push(this.goon(l,c,We(s)))}return r}car(e,t,n,s,r){let o=this.g;for(let l of o.vs)l!==o.car&&ke(l,{x:n,z:s})<7&&(l.keep?(l.x+=Math.sin(r)*11,l.z+=Math.cos(r)*11):(l.life=999,l.x+=400));let a=o.add(e,t);return a.place(n,s,r),a.keep=!0,a.mission=1,a.mode="parked",a.driver=!1,this.cars.push(a),a}curb(e){let t=this.g.city,n=t.rx.reduce((o,a)=>Math.abs(a.c-e.x)<Math.abs(o.c-e.x)?a:o),s=t.rz.reduce((o,a)=>Math.abs(a.c-e.z)<Math.abs(o.c-e.z)?a:o);if(Math.abs(n.c-e.x)-n.w/2<Math.abs(s.c-e.z)-s.w/2){let o=Math.sign(e.x-n.c)||1;return{x:n.c+o*(n.w/2-1.5),z:e.z,h:o>0?Math.PI:0}}let r=Math.sign(e.z-s.c)||1;return{x:e.x,z:s.c+r*(s.w/2-1.5),h:r>0?Math.PI/2:-Math.PI/2}}nav(e,t,n,s,r){let o=this.g,a=o.city.route(e.x,e.z,t,n);if(e.wait=e.speed<1.5?e.wait+r:Math.max(0,e.wait-r*3),e.wait>5){e.wait=0;let f=a[Math.min(1,a.length-1)];ke(e,this.p)>32&&a.length>2?e.place(f.x,f.z,Math.atan2((a[2]||f).x-f.x,(a[2]||f).z-f.z)):(e.x-=Math.sin(e.h)*3,e.z-=Math.cos(e.h)*3,e.h+=.8)}let l=1;for(;l<a.length-1&&Math.hypot(a[l].x-e.x,a[l].z-e.z)<14;)l++;let c=a[l],h=Math.abs(Pn(Math.atan2(c.x-e.x,c.z-e.z)-e.h)),u=Math.hypot(c.x-e.x,c.z-e.z);o.steerTo(e,c.x,c.z,h>.5||u<22&&l<a.length-1?Math.min(s,9):s,r,0)}text(e,t){this.g.phone.text(e,t)}say(e,t,n=3){this.g.say(e,t,n)}fail(e){if(!this.def)return;let t=this.def.name;this.last=this.def.id,this.clean(),this.g.snd.bad(),this.g.toast(`${t} failed. ${e}`,7)}add(e){return this.group.add(e),e}why(e){let t=this.g,n=t.save;if(e.strip&&t.map.id!=="strip")return"Only on The Strip. Change maps from the pause menu.";if(e.story!==void 0&&n.story.ch<e.story)return"Mr. Valentine is not ready for you yet.";if(e.mob&&n.hit.st<3)return"You do not know Frankie. Keep it that way.";let s=e.lock?.(t);return s||(e.night&&!Xc(n.time)?"After dark only. Sleep at home, or wait for 7 PM.":"")}start(e){let t=this.g,n=Bi.find(s=>s.id===e);return this.def&&this.quit(),t.order&&t.order.stage!=="offer"?(t.toast("Finish the delivery you have first.",3),!1):t.room?(t.toast("Step outside first.",3),!1):t.heat?(t.toast("Lose the police first.",3),!1):this.why(n)?(t.toast(this.why(n),4),!1):(t.order=null,t.paintOrder(),this.clean(),this.def=n,this.d={},this.i=0,this.t=0,this.hurtN=0,this.steps=n.steps(this),this.begin(),t.snd.phone(),t.routeT=0,!0)}begin(){let e=this.step;this.bar=-1,this.note="",this.g.routeT=0,e&&(e.on?.(),this.step===e&&this.g.toast(typeof e.say=="function"?e.say():e.say,5))}next(){this.def&&(this.i++,this.i>=this.steps.length?this.done():(this.g.snd.phone(),this.begin()))}quit(){this.def&&(this.last=this.def.id,this.clean(),this.g.toast("You walked away from the job.",3))}clean(){let e=this.g;if(this.def||this.mine.length){for(let t of this.mine)t.ride=t.safe=t.goon=!1,t.role="",t.ai=null,t.keep=!1,t.vis=!0,t.aim=0,(t.st==="npc"||t.st==="brawl"||t.st==="dance")&&(t.st="walk",t.block=-1),(t.x>4e3||t.x===0)&&t.place(e.px+60,e.pz+60);for(let t of this.cars)t.ai=null,t.mode==="npc"&&(t.mode="idle",t.driver=!1),t!==e.car&&(t.keep=!1)}this.mine=[],this.cars=[],this.def=null,this.steps=[],this.bar=-1,this.note="",e.me.carry=!1,e.pets.loan=[],e.pets.sync(),this.group.traverse(t=>{t.geometry?.dispose()}),this.group.clear(),e.nextOrder=Math.max(e.nextOrder,9),e.routeT=0}done(){let e=this.g,t=e.save,n=this.def,s=this.d,r=s.quality??1,o=!t.jobs[n.id]?.n,a=ft((this.t<=n.par?2:1)+(r>.8&&this.t<=n.par*1.6?1:0),1,3),l=s.pay??n.pay,c=s.free?0:Math.round(l*[.6,.6,1,1.35][a]*(o?1:.5)*ft(1+t.karma/500,.85,1.15)/10)*10,h=!!n.mob&&e.mob.worked(n.id),u=t.jobs[n.id]||{s:0,best:0,n:0},f=s.line||We(["Nobody important got hurt.","You were never there.",'The police call it "unsolved."']);t.jobs={...t.jobs,[n.id]:{s:Math.max(u.s,a),best:u.best?Math.min(u.best,Math.round(this.t)):Math.round(this.t),n:u.n+1}},h||(t.cash+=c);let d=s.end,g=n.story!==void 0&&t.story.ch===n.story;this.clean(),e.snd.cash(),e.el.rStars.textContent="\u2605\u2605\u2605".slice(0,a)+"\u2606\u2606\u2606".slice(0,3-a),e.el.rWho.textContent=`${n.name}, ${Math.floor(this.t/60)}:${String(Math.floor(this.t%60)).padStart(2,"0")}`,e.el.rText.textContent=f,e.el.rPay.textContent=h?`Frankie's bill is down to $${t.hit.owed.toLocaleString()}`:c?`You earned $${c.toLocaleString()}`:"You earned nothing but the memory",e.el.review.dataset.on="1",setTimeout(()=>e.el.review.dataset.on="",5600),g&&(t.story={...t.story,ch:t.story.ch+1,debt:Math.max(0,t.story.debt-Hx[n.story])},e.phone.story()),n.id==="heist"&&(t.heist=Math.max(t.heist,s.lvl+1)),n.id==="morty"&&!t.fits.includes("robe")&&(t.fits=[...t.fits,"robe"]),e.persist(),e.autosave(),d&&e.phone.ending(d)}tick(e){let t=this.step,n=this.g;if(!t)return;if(this.t+=e,this.def.limit&&this.t>this.def.limit){this.fail("You ran out of time.");return}if(t.tick){let r=t.tick(e);if(this.step!==t)return;if(r){this.next();return}}if(!t.at||t.use||n.fade>0||t.tick&&!t.r)return;let s=t.at();s&&this.here(s,t)&&this.next()}here(e,t){let n=this.g,s=n.car;return n.room||t.foot&&s||t.car&&!s||n.me.down?!1:ke(e,this.p)<(t.r??(s?7.5:3))&&Math.abs(n.py-(e.y??.15))<4&&(!s||!(t.slow??!0)||s.speed<4)}goal(){if(this.g.room)return null;let e=this.step?.at?.();return e?{x:e.x,z:e.z,y:e.y??.15,col:e.col||Ox}:null}ready(){let e=this.step,t=e?.at?.();return e?.use&&e.act&&t&&this.here(t,e)?e:null}use(){let e=this.ready();return e?(e.use(),!0):!!this.d.extra?.(!0)}prompt(){return this.ready()?.act||this.d.extra?.(!1)||""}bump(e){this.def&&this.d.bump?.(e)}hud(){let e=this.g.el,t=this.step,n=this.def?.limit;if(e.mis.dataset.on=t?"1":"",!t)return;this.g.txt("mHead",this.def.name);let s=n?Math.max(0,n-this.t):this.t;this.g.txt("mTime",`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`),e.mTime.dataset.low=n&&s<20?"1":"",this.g.txt("mObj",typeof t.say=="function"?t.say():t.say),this.g.txt("mSub",this.note||t.sub||""),e.mBar.dataset.on=this.bar>=0?"1":"",this.bar>=0&&(e.mBarF.style.width=ft(this.bar,0,1)*100+"%",this.g.txt("mBarT",this.barT))}lose(){return{say:"Lose the police",sub:"Get out of sight and stay out of sight",tick:()=>!this.g.heat&&this.g.fade<=0}}fight(e,t){return{say:t,at:()=>{let n=e().find(s=>!s.ko);return n?{x:n.x,z:n.z,col:$n}:null},tick:()=>{let n=e();for(let r of n)if(r.down&&(r.ko=!0),this.g.hs.includes(r)||(r.ko=!0),!r.ko&&ke(r,this.p)>60){let o=this.walk(this.p,9,24);r.place(o.x,o.z)}let s=n.filter(r=>!r.ko).length;return this.note=`${s} left standing`,s===0}}}cargo(e){let t=this.g;this.add(e),this.d.cargo=e,this.d.haul=()=>{let n=t.car;e.visible=!t.room,n?(e.position.set(n.x,n.y+n.s.H+(n.s.kind==="moto"?.2:.02),n.z),e.rotation.y=n.h):(e.position.set(t.me.x+Math.sin(t.me.h)*.55,t.me.y+.85,t.me.z+Math.cos(t.me.h)*.55),e.rotation.y=t.me.h)}}heist(e,t,n=!1){let s=this.g,r=this.d,o=s.partners.filter(y=>this.crew.includes(y.who)),a=s.save.fit==="guard"?.4:1,l=s.city.casinos.find(y=>y.name===t);r.lvl=e,r.sus=0,r.prog=0,r.alarm=!1,r.seen=[0,0,0];let c=(15+e*1.7)*Math.pow(.86,o.length),h=()=>s.room&&s.room.door.name===t,u=()=>{if(r.room===s.room||(r.room=s.room,!s.room))return;r.guards=[];let y=2+Math.floor(e/2.6);for(let m=0;m<y;m++){let p=new an,b=[-25.2,-16,-25.2,12,-16,-25.2][m%6],_=m%2;p.place(5e3+(_?20:-20)+(m>1?-_*9:0),b,0),p.st="stand",p.shirt=[.05,.09,.2],p.pants=[.03,.04,.07],p.hat=1,p.hatc=[.04,.06,.14],p.sleeve=!0,p.shorts=!1,p.fem=m%3===2,p.neck=p.ring=!1,p.size=1.04,p.z0=b,p.dir=_?-1:1,p.cool=0,s.room.people.push(p),r.guards.push(p)}},f=y=>{if(!h())return;u();let m=s.me,p=ke(m,Ic)<2.4&&r.prog>.2&&r.prog<c,b=0;for(let _ of r.guards){if(_.down){_.t+=y,_.t>6&&(_.st="stand",_.t=0),_.sp=0;continue}let x=ke(_,m),E=Math.abs(Pn(Math.atan2(m.x-_.x,m.z-_.z)-_.h));if(r.alarm){let w=Math.atan2(m.x-_.x,m.z-_.z);_.h+=Pn(w-_.h)*Math.min(1,y*8),_.sp=x>1.2?4.7:0,x<1.5&&(_.cool-=y)<0&&(_.cool=1.5,_.punch=1,s.snd.punch(),s.harm(10))}else _.cool>0?(_.cool-=y,_.sp=0):(_.sp=1.7+e*.05,_.h+=Pn((_.dir>0?Math.PI/2:-Math.PI/2)-_.h)*Math.min(1,y*6),(_.dir>0&&_.x>5021||_.dir<0&&_.x<4979)&&(_.dir*=-1,_.cool=1.6)),p&&x<11&&E<.95&&s.room.hash.los(_.x,_.z,m.x,m.z)&&(b+=x<4?1.5:.8);_.sp>0&&(_.x+=Math.sin(_.h)*_.sp*y,_.z+=Math.cos(_.h)*_.sp*y,r.alarm||(_.z+=(_.z0-_.z)*Math.min(1,y*2)),s.room.hash.push(_,0,.34,{nx:0,nz:0})),_.phase+=0}if(r.sus=ft(r.sus+(b?b*y*.62*a*(1+e*.04):-y*.22),0,1),b&&!r.warn&&o[0]&&(r.warn=1,s.say(o[0],"Guard! Walk away!",2.5)),b||(r.warn=0),r.sus>=1&&!r.alarm){r.alarm=!0,s.snd.bad(),s.toast("ALARM! Grab the money and run!",4);for(let _ of r.guards)s.say(_,We(["Hey! HEY!","That is the nice vault!","Stop! I have a mortgage!"]),3)}r.alarm&&Math.floor(s.t*2)!==r.ring&&(r.ring=Math.floor(s.t*2),s.snd.tone(r.ring%2?880:660,.3,"square",.09))},d=[{...Ic,n:"the vault"},{...kx,n:"the camera desk"},{...zx,n:"the back door"}],g=()=>r.in&&!s.room?(this.fail("You left without the money. Bold strategy."),!0):!1;return[{say:()=>s.room?`Case ${t}: look at ${d.filter((y,m)=>r.seen[m]<1).map(y=>y.n).join(", ")}`:`Go into ${t}`,sub:n?"His vault. His guards. His problem.":o.length?`Crew: ${o.map(y=>y.who).join(", ")}`:"No crew. All the money, all the blame.",at:()=>s.room?null:{x:l.x,z:l.z},tick:y=>{if(f(y),!h())return;d.forEach((p,b)=>{ke(p,s.me)<2.8&&r.seen[b]<1&&(r.seen[b]+=y/1.4,r.seen[b]>=1&&(s.snd.phone(),s.toast(["The vault: older than you, and in better shape.","Cameras: half of them are cardboard.","Back door: alarmed. Aren't we all."][b],3)))});let m=r.seen.filter(p=>p>=1).length;return this.bar=m/3,this.barT=`${m} of 3`,this.note="The vault is on the back wall, far right. Desk: back left. Back door: front right.",m===3}},{say:"Crack the vault",sub:"Stand at it. Walk away when a guard comes near, then come back.",on:()=>{r.in=!0},tick:y=>{if(f(y),g())return;let m=ke(s.me,Ic)<2.4&&!s.me.down;if(m&&(r.prog+=y,Math.random()<y*5&&s.snd.tone(1200+Math.random()*500,.03,"square",.05)),this.bar=r.prog/c,this.barT=r.alarm?"ALARM":r.sus>.05?`Suspicion ${Math.round(r.sus*100)}%`:m?"Drilling":"Vault",this.note=r.alarm?"They know. Finish it anyway.":"",r.prog>=c)return s.me.carry=!0,s.me.bagc=[.12,.5,.16],s.snd.cash(),!0}},{say:"Get out the front door",on:()=>{r.in=!1,r.sus=0},tick:y=>{if(f(y),!s.room)return s.heat=r.alarm?3.6:2.2,s.eta=r.alarm?5:11,s.scene={...this.p},s.unseen=0,s.toast(r.alarm?"Every cop on the Strip heard that.":"Somebody finally looked in the vault.",4),!0}}]}},Hx=[1e4,3e4,4e4,4e4,5e4,13e4,8e4,12e4,0],Pc=i=>i.addr("chapel",90,420);var Gx=()=>{let i=new ot;i.add($t(new Fe(.62,.5,.62),Kt(9069112),0,.27,0),$t(new Fe(.64,.06,.14),Kt(14207130),0,.5,0));for(let e of[-1,1])i.add($t(new Ie(.05,.05,.02,10).rotateX(Math.PI/2),Kt(328965),e*.12,.34,.31));return i},Vx=()=>{let i=new ot;i.add($t(new Fe(1.3,1.1,1.3),Kt(10121272),0,.55,0));let e=$t(new et(2.1,18,8,0,6.3,0,1.4),Kt(16734765,1,{side:Ft}),0,3.2,0);return e.name="chute",i.add(e),i},Ms=(i,e,t,n,s=7)=>{(i.d.hk=(i.d.hk??3)-n)<0&&(i.d.hk=s+Math.random()*4,i.say(e,We(t),3.2))},Bi=[{id:"lunch",name:"Lunch for Mr. Valentine",who:"Mr. Valentine",story:0,strip:!0,pay:1500,par:190,limit:340,pitch:"Your Uncle Ray borrowed a million dollars from me, then took a long nap in the desert. Debt runs in families. So does lunch. Steak, medium rare, The Splat.",steps:i=>{let e=i.g,t=e.city.shops.find(s=>s.r.name==="THE LAST SUPPERETTE")||e.city.shops[0],n=e.city.casinos.find(s=>s.name==="THE SPLAT");return i.d.quality=1,i.d.bump=s=>{s>7&&(i.d.quality-=.12)},i.d.line="\u201CMedium rare. Good. The last driver brought it well done. So we did him well done.\u201D",[{say:"Pick up a steak at The Last Supperette",at:()=>t},{say:"Take it to the front door of The Splat",sub:"Hot, whole, and on time",foot:!0,on:()=>{e.me.carry=!0,e.me.bagc=[.5,.03,.04]},at:()=>({...n,col:ln}),act:"Hand over the steak",use:()=>i.next()}]}},{id:"box",name:"The Mystery Box",who:"Nadine, his fixer",story:1,pay:4e3,par:200,limit:390,pitch:"Pick up a box. Do not open it. Do not ask about it. And when it starts moving, do NOT stop.",steps:i=>{let e=i.g,t=i.far(60,190),n=i.far(520,900,t),s=i.d;return s.quality=1,s.ph=9,s.mv=!1,s.still=0,s.line="\u201CIt is still breathing? Good. Good. You did not hear me say breathing.\u201D",s.extra=r=>i.i!==1||e.car||e.me.down||e.nearVeh()?r?!1:"":r?s.sure>e.t?(i.fail("You opened it. The doctors say your eyebrows may grow back."),e.harm(30),!0):(s.sure=e.t+3,e.toast("Really? She said not to. Press again if you mean it.",3),!0):"Open the box (do not)",s.bump=r=>{r>6&&(s.quality-=.1,i.note="\u201COW,\u201D says the box.")},[{say:"Collect the box",at:()=>t},{say:()=>s.mv?"KEEP MOVING! It is awake!":"Deliver the box",sub:"There are air holes. Do not think about the air holes.",on:()=>i.cargo(Gx()),at:()=>({...n,col:s.mv?$n:ln}),r:9,slow:!1,tick:r=>{if(s.haul(),(s.ph-=r)<0&&(s.mv=!s.mv,s.ph=s.mv?9+Math.random()*6:11+Math.random()*6,s.mv&&(e.snd.tone(90,.5,"sawtooth",.25,0,60),e.toast(We(["The box is moving.","Something in the box said your name.","The box is scratching. From the inside."]),3))),s.mv){s.cargo.rotation.z=Math.sin(e.t*34)*.12;let o=e.car?e.car.speed:Math.hypot(e.me.vx,e.me.vz);s.still=o<(e.car?3.5:1.2)?s.still+r:Math.max(0,s.still-r),i.bar=1-s.still/7,i.barT="Box patience",s.still>7&&i.fail("You stopped. It got out. Nadine is moving to Canada.")}else s.cargo.rotation.z=0,i.bar=-1}}]}},{id:"repo",name:"Repo Man",who:"Honest-ish Al's",story:2,strip:!0,pay:6e3,par:210,limit:420,pitch:"A guy is eleven payments behind on a sports car. Bring it back. If he happens to be in it, that is between you and him.",steps:i=>{let e=i.g,t=i.d,n=i.far(330,620,e.city.lot.turn),s=i.curb(n);return t.line="\u201CIs he still back there? Huh. That will be extra for him.\u201D",t.quality=1,[{say:"Find the car",on:()=>{t.car=i.car(We(Sd),We(wd),s.x,s.z,s.h),t.guy=i.npc(s.x,s.z,{vis:!1,safe:!0}),t.guy.ai=()=>{let r=t.car;return t.guy.vis=!1,t.guy.x=r.x,t.guy.z=r.z,t.guy.y=r.y,null}},sub:"He is eating a burrito in it right now",at:()=>t.car,r:5.5,tick:()=>{e.car===t.car&&i.next()}},{say:"Take the car",at:()=>t.car,tick:()=>e.car===t.car},{say:"Drive it back to Al, owner and all",sub:"Al wants it in one piece",at:()=>({...e.city.lot.out,col:ln}),car:!0,r:10,on:()=>{i.say(t.car,"HEY! I am EATING in here!",4),t.wave=14},tick:r=>{let o=t.car;if(o.hp<=0){i.fail("It is a pile of parts now. Al does not repossess piles.");return}if(i.bar=o.hp/100,i.barT="Resale value",t.quality=o.hp/90,e.car===o?(Ms(i,o,["This is kidnapping! And theft! And LUNCH!","I will pay Friday! Every Friday I say Friday!","You missed the turn. I hope you miss ALL the turns.","My mother co-signed this!","I am going to grab the wheel!"],r),(t.grab=(t.grab??11)-r)<0&&(t.grab=9+Math.random()*6,o.spin+=(Math.random()<.5?-1:1)*1.1,e.toast("He grabbed the wheel!",1.6))):i.note="Get back in the car",(t.wave-=r)<0&&!t.sent){t.sent=1;for(let a=0;a<2;a++){let l=i.walk(o,45,95),c=i.curb(l),h=i.car("pickup",7999254,c.x,c.z,c.h);h.mode="npc",h.driver=!0,h.ai=u=>{h.hp>0&&ke(h,o)<260?i.nav(h,o.x,o.z,23,u):h.drive(u,0,0,!0,0,e.city)}}e.toast("His brothers found out. They have trucks.",4)}e.car}}]}},{id:"bach",name:"Bachelor Party",who:"Valentine's son-in-law",story:3,pay:7e3,par:420,limit:780,pitch:"I lost four groomsmen and my shoes. The wedding is TONIGHT. If I show up alone, her father will bury me next to the last fiance.",steps:i=>{let e=i.g,t=i.d,n=Pc(i),s={fem:!1,shirt:[.02,.02,.03],pants:[.02,.02,.03],sleeve:!0,shorts:!1,hat:0,safe:!0},r=h=>i.addr("groom"+h,60,520),o=[];t.line="\u201CAll four? I only asked for the ones who could stand.\u201D",t.quality=1;let a=e.city.casinos.find(h=>h.name==="BELLAGI-NO")||r(0),l=(h,u,f,d={})=>{let g=i.npc(u.x,u.z,{...s,who:f,...d});return o[h]=g,g},c=(h,u)=>{i.join(h),i.say(h,u,4),e.snd.phone()};return[{say:"Kevin is in the fountain",sub:"He says he lives there now",on:()=>{let h=l(0,a,"Kevin");h.ai=()=>(Math.random()<.05&&e.e.puff(h.x,.6,h.z,{n:6,v:1.4,up:3,l:.8,s:.2,g:8,c:10473727}),null)},at:()=>({...o[0],y:.15}),foot:!0,act:"Fish Kevin out",use:()=>{c(o[0],"The fish know things, man."),i.next()}},{say:"Doug picked a fight with three bikers",sub:"He is losing it beautifully",on:()=>{let h=r(1);l(1,h,"Doug",{ai:()=>null}),t.bik=null},at:()=>({...r(1),col:$n}),r:15,slow:!1,tick:()=>{ke(r(1),i.p)<16&&!t.bik&&(t.bik=i.goons(3,r(1),5,["He called my bike a scooter!","You with the tuxedo?","My bike has a NAME!"]),i.next())}},i.fight(()=>t.bik||[],"Get the bikers off Doug"),{say:"Collect Doug",at:()=>o[1],foot:!0,act:"Help Doug up",use:()=>{c(o[1],"I had them. I had them RIGHT where they had me."),i.next()}},{say:"Little Pete is asleep on the sidewalk",sub:"Somebody drew on him. Several somebodies.",on:()=>{let h=l(2,r(2),"Little Pete",{size:1.25});h.ai=()=>(h.lie=1,h.lieDir=-1,null)},at:()=>o[2],foot:!0,act:"Wake Little Pete",use:()=>{o[2].lie=0,c(o[2],"Did I get married? Did I get DIVORCED?"),i.next()}},{say:"Marcus thinks the mob is after him. Catch him.",sub:"To be fair, it is",on:()=>{let h=i.walk(r(3),0,40),u=l(3,h,"Marcus");u.ai=f=>{let d=i.p;if(ke(u,d)>26)return null;let y=Math.atan2(u.x-d.x,u.z-d.z);if(u.cool>0)u.cool-=f,y=u.wob;else for(let m of[0,.7,-.7,1.4,-1.4,2.4]){let p=y+m;if(!e.city.hash.solid(u.x+Math.sin(p)*3,1,u.z+Math.cos(p)*3)){m&&(u.cool=.6,u.wob=p),y=p;break}}return Math.random()<f*.4&&i.say(u,We(["I never saw anything!","Tell Valentine I like his hat!","I have a boat! Take the boat!"])),{x:u.x+Math.sin(y)*5,z:u.z+Math.cos(y)*5,sp:Math.max(4.6,6.4-(t.run=(t.run||0)+f)*.08)}}},at:()=>({...o[3],col:$n}),r:1.9,foot:!0,slow:!1},{say:"Get everyone to the chapel",sub:"One of them is going to be sick. Bet on Pete.",on:()=>c(o[3],"Oh. It is YOU. I still do not feel great about it."),at:()=>({...n,col:Cc}),r:8,tick:h=>{e.car&&(Ms(i,e.car,["Kevin is holding a live fish.","Pull over. PULL OVER. ...Never mind.","Who is Doug bleeding on?","WOOOOO!","Marcus is under the seat."],h),(t.puke=(t.puke??16)-h)<0&&(t.puke=99,e.toast("Pete did not make it to the window.",3),e.e.puff(e.px+1.2,1,e.pz,{n:14,v:1.5,up:1,l:1,s:.2,g:9,c:10137658})))}}]}},{id:"cake",name:"Wedding Cake Run",who:"Holy Cannoli",story:4,pay:9e3,par:240,limit:440,pitch:"Five tiers. Fourteen thousand dollars. It is for Mr. Valentine's daughter, so if you drop it, keep driving until you see an ocean.",steps:i=>{let e=i.g,t=i.d,n=e.city.shops.find(a=>a.r.name==="HOLY CANNOLI")||e.city.shops[0],s=Pc(i);t.tiers=5,t.cd=0;let r=new ot;for(let a=0;a<5;a++){let l=.62-a*.1,c=$t(new Ie(l,l,.26,24),Kt(a%2?16767462:16774892),0,.14+a*.27,0);c.add($t(new Ut(l,.03,6,26).rotateX(Math.PI/2),Kt(16748464),0,.12,0)),r.add(c)}let o=a=>{t.cd>0||t.tiers<1||(t.cd=1.6,t.tiers--,r.children[t.tiers].visible=!1,e.snd.hiss(.3,700,.5),e.e.puff(e.px,e.py+1.6,e.pz,{n:16,v:3,up:3,l:1.2,s:.25,g:9,c:16773344}),e.toast(t.tiers?`${a} ${t.tiers} ${t.tiers>1?"tiers":"tier"} left.`:"That was the last tier.",3),t.tiers||i.fail("You are delivering a plate. Start driving toward the ocean."))};return t.bump=a=>{i.i===1&&a>4.5&&o("A tier went out the window.")},[{say:"Pick up the cake at Holy Cannoli",at:()=>n},{say:()=>`Drive the cake to the chapel. ${t.tiers} of 5 tiers`,sub:"No bumps. No sharp turns. No sneezing.",on:()=>i.cargo(r),at:()=>({...s,col:Cc}),r:8,tick:a=>{t.haul(),t.cd-=a;let l=e.car,c=l?Math.abs(l.lat)+l.slip*1.5:0;t.sway=Math.max(0,(t.sway||0)+(c>15?(c-15)*.12:-1.4)*a),r.rotation.z=Math.sin(e.t*7)*Math.min(.16,t.sway*.09),i.bar=1-t.sway/1.6,i.barT="Cake balance",t.sway>1.6&&(t.sway=.4,o("Too fast around that corner.")),t.quality=t.tiers/5,t.pay=Math.round(i.def?i.def.pay*(.25+.15*t.tiers):0),t.line=t.tiers===5?"\u201CIt is perfect. She cried. He cried. Mr. Valentine almost had an expression.\u201D":`\u201CWhere is the rest of it?\u201D Nobody spoke for ${5-t.tiers} full minutes.`}}]}},{id:"heist",name:"Casino Heist",who:"Nadine, his fixer",story:5,strip:!0,night:!0,pay:25e3,par:260,limit:900,pitch:"Mr. Valentine would like his competitors to be poorer. Pick a casino, pick a crew, and pick up everything in the vault.",steps:i=>{let e=i.g,t=ft(i.target,0,Ed.length-1),n=e.world.homeDoor(),s=e.partners.filter(r=>i.crew.includes(r.who));return i.d.pay=Math.round(Bx[t]*(1-.08*s.length)),i.d.line="\u201CThey are calling it an inside job. You were inside. They are not wrong.\u201D",[...i.heist(t,Ed[t]),i.lose(),{say:"Take the money home and split it",sub:s.length?"Each of your crew takes 8%":"You split it with yourself",on:()=>{i.d.quality=i.d.alarm?.6:1},at:()=>({...n,col:ln})}]}},{id:"tiger",name:"Tiger Heist",who:"Magic Murray (retired)",story:6,night:!0,pay:14e3,par:270,limit:520,pitch:"My old partner kept my tiger in the divorce. Her name is Denise. Walk her home. She does not like cars, sirens, or being called a cat.",steps:i=>{let e=i.g,t=i.d,n=i.far(90,260),s=i.far(300,430,n),r=i.curb(n);t.line="\u201CDenise! She smells like you. That is how she remembers you. Forever.\u201D",t.quality=1;let o=new ot;for(let l=0;l<9;l++)for(let c of[-1,1])o.add($t(new Ie(.04,.04,1.7,6),Kt(10066329,1,{metalness:.7,roughness:.3}),-1.2+l*.3,.95,c*.8));o.add($t(new Fe(2.6,.12,1.8),Kt(5902384),0,.1,0),$t(new Fe(2.6,.12,1.8),Kt(5902384),0,1.85,0));let a=new _s("tiger",!1);return[{say:"Find Denise",sub:"She is in a cage behind a magic show",on:()=>{o.position.set(n.x+n.nx*.2,.15,n.z+n.nz*.2),i.add(o),a.x=o.position.x,a.z=o.position.z,a.y=.3,a.h=Math.atan2(n.nx,n.nz)+1.57,i.add(a.root)},at:()=>({x:n.x+n.nx*1.4,z:n.z+n.nz*1.4}),foot:!0,act:"Open the cage",r:3.6,tick:l=>{a.sync(l),a.sp=0},use:()=>{i.group.clear(),e.pets.loan=["tiger"],e.pets.sync(),e.pets.growl(),i.next()}},{say:"Walk Denise home",sub:"On foot. She will not fit in anything you can afford.",on:()=>{t.w=18},at:()=>({...s,col:ln}),foot:!0,r:4,tick:l=>{e.car?i.note="Denise is not getting in that. Walk.":i.note="",(t.w-=l)<0&&(t.n=t.n||0)<3&&!e.car&&(t.n++,t.w=38,i.goons(1+t.n,i.p,19,["Animal control! Step away from the tiger!","I have a net and a pension!","That cat is evidence!"]).forEach(h=>{h.shirt=[.45,.4,.12],h.pants=[.2,.2,.1]}),e.pets.growl(),e.toast("Animal control wants Denise. Denise wants a snack.",4));for(let c of i.mine)if(c.goon){c.down&&(c.ko=!0);let h=e.pets.list.find(u=>u.k.id==="tiger");!c.ko&&h&&ke(h,c)<1.9&&Math.random()<l*.7&&(c.knock((c.x-h.x)*3,(c.z-h.z)*3,3),c.ko=!0,e.pets.growl(),i.say(c,"TELL MY WIFE I WAS BRAVE",3))}}}]}},{id:"air",name:"Special Air Delivery",who:"Nadine, his fixer",story:7,pay:2e4,par:260,limit:600,pitch:"Three crates, three friends in the desert, no roads and no questions. There is a plane at the airport. The pilot will not be needing it.",steps:i=>{let e=i.g,t=i.d,n=e.city,s=[{x:n.X0-85,z:(n.Z0+n.Z1)/2+120},{x:0,z:n.Z0-90},{x:n.X0/2,z:n.Z1+95}];t.k=0,t.sum=0,t.crates=[],t.left=8,t.line="\u201CAll three landed. One of our friends was standing under his. We are looking for a new friend.\u201D";let r=$t(new Ut(5,.5,6,30).rotateX(Math.PI/2),new Ot({color:16769354,fog:!1})),o=()=>{let a=e.car,l=a.y,c=.6+l/15;return{x:a.x+a.vx*.45*c,z:a.z+a.vz*.45*c,t:c}};return t.extra=a=>{let l=e.car;if(i.i!==1||!l?.plane||l.y<14||t.left<1)return a?!1:"";if(!a)return`Drop a crate (${t.left} left)`;if(t.cool>0)return!0;let c=o(),h=Vx();return i.add(h),h.position.set(l.x,l.y-2,l.z),t.crates.push({o:h,f:c,a:{x:l.x,y:l.y-2,z:l.z},t:0}),t.left--,t.cool=1,e.snd.hiss(.3,900,.4),!0},[{say:"Get in a plane at the airport",sub:"East edge of town. Drive right in, everyone else does.",at:()=>e.vs.filter(l=>l.plane&&!l.dead).sort((l,c)=>ke(l,i.p)-ke(c,i.p))[0]||n.air.gate,tick:()=>!!e.car?.plane},{say:()=>`Drop a crate on each friend. ${t.k} of 3`,sub:e.isTouch?"GAS to speed up, stick up to climb. Line up the yellow ring, then tap DROP.":"Space speeds up, W climbs. Line up the yellow ring, then press E.",on:()=>{i.add(r)},at:()=>({...s[Math.min(t.k,2)],y:-.3,col:ln}),tick:a=>{t.cool-=a;let l=e.car;if(r.visible=!!l?.plane&&l.y>14,r.visible){let c=o(),h=ke(c,s[Math.min(t.k,2)])<24;r.position.set(c.x,.6,c.z),r.material.color.set(h?3014566:16769354)}if(!l&&!e.vs.some(c=>c.plane&&!c.dead&&c.hp>0)){i.fail("You are out of planes. That takes effort.");return}for(let c of[...t.crates]){c.t+=a;let h=Math.min(1,c.t/c.f.t);if(c.o.position.set(c.a.x+(c.f.x-c.a.x)*h,c.a.y*(1-h),c.a.z+(c.f.z-c.a.z)*h),h>=1){t.crates.splice(t.crates.indexOf(c),1),c.o.getObjectByName("chute").visible=!1,e.e.puff(c.f.x,1,c.f.z,{n:20,v:4,up:3,l:1.4,s:1.6,c:10518624});let u=ke(c.f,s[t.k]);u<26?(t.k++,t.sum+=u<11?1:.7,e.snd.cash(),e.toast(u<11?"Direct hit. Possibly too direct.":"Close enough. They can walk.",3),e.routeT=0):(e.snd.bad(),e.toast("Missed. A coyote is now very rich.",3))}}if(t.quality=t.sum/3,t.k>=3)return!0;t.left<1&&!t.crates.length&&i.fail("Out of crates. The desert keeps what it is given.")}},{say:"Get back on the ground",sub:"Any way that you can walk away from",on:()=>{r.visible=!1},at:()=>({x:n.air.rx,z:(n.air.z0+n.air.z1)/2}),r:9e9,slow:!1,tick:()=>!e.car||e.py<1.5&&e.car.speed<9}]}},{id:"throne",name:"Hostile Takeover",who:"You",story:8,hidden:!0,strip:!0,night:!0,pay:25e4,par:330,limit:1e3,pitch:"Rob his vault. Beat his men. Take his chair.",steps:i=>{let e=i.g,t=i.d,n=e.city.casinos.find(s=>s.name==="THE SPLAT");return t.end="throne",t.line="The chair is still warm. The coffee is still hot. The coffee is excellent.",[...i.heist(9,"THE SPLAT",!0),{say:"Valentine is waiting outside",on:()=>{e.heat=0;let s=i.goons(4,n,11);t.boss=i.goon(n.x+n.nx*9,n.z+n.nz*9+1,"You were family. I bury family."),Object.assign(t.boss,{shirt:[1,.98,.94],pants:[1,.98,.94],hat:2,hatc:[1,.98,.94],size:1.15}),t.l=[...s,t.boss]},tick:()=>!0},i.fight(()=>t.l,"Settle it with Mr. Valentine"),{say:"Walk back in like you own the place",at:()=>({...n,col:ln}),foot:!0,act:"Take the chair",use:()=>i.next()}]}},{id:"pay",name:"Paid in Full",who:"You",story:8,hidden:!0,strip:!0,pay:0,par:200,pitch:"Hand him every dollar and walk away.",lock:i=>i.save.cash<i.save.story.debt?`You still owe $${i.save.story.debt.toLocaleString()}. You have $${i.save.cash.toLocaleString()}.`:"",steps:i=>{let e=i.g,t=i.d,n=e.save,s=e.city.casinos.find(o=>o.name==="THE SPLAT");return t.free=!0,[{say:"Take the money to The Splat",at:()=>s,foot:!0,act:`Pay $${n.story.debt.toLocaleString()}`,use:()=>{if(n.cash<n.story.debt){e.toast("You are short. He noticed before you did.",4);return}n.cash-=n.story.debt,n.story={...n.story,debt:0},e.snd.cash(),n.karma>=0?(t.end="clean",t.line="\u201CYou are the first one who ever paid. I honestly do not know what happens now.\u201D"):(t.end="run",t.line="You left with your life, your shoes, and one of them was not yours.",i.steps.push(...Ad(i)),e.toast("He counted it twice. Then he said, \u201CNow kill him.\u201D",6)),e.persist(),i.next()}}]}},{id:"run",name:"Last Flight Out",who:"You",story:8,hidden:!0,strip:!0,pay:0,par:230,limit:460,pitch:"Skip town tonight. He will look for you. Everybody will.",steps:i=>(i.d.free=!0,i.d.end="run",i.d.line="You left with your life, your shoes, and one of them was not yours.",Ad(i))},{id:"mvan",name:"The Shipment",who:"Frankie Invoices",mob:!0,pay:9e3,par:230,limit:460,pitch:"A truck of mine needs to cross town. It is full of statues. If anybody asks, statues. If anybody shoots, they are very good statues.",steps:i=>{let e=i.g,t=i.d,n=i.far(90,260),s=i.curb(n),r=i.far(560,950,n);return t.quality=1,t.line="\u201CAll the statues made it. One of them is asking for water.\u201D",[{say:"Get in Frankie's truck",on:()=>{t.v=i.car("suv",2764083,s.x,s.z,s.h)},at:()=>t.v,tick:()=>e.car===t.v},{say:"Deliver the statues",sub:"Another family wants them. They are also into statues.",on:()=>{t.w=7,t.n=0},at:()=>({...r,col:ln}),car:!0,r:10,tick:o=>{let a=t.v;if(i.bar=a.hp/100,i.barT="Truck",t.quality=a.hp/85,a.hp<=0){i.fail("The statues are all over the road. Some of them are running.");return}if(i.note=e.car===a?"":"Get back in the truck",e.car===a&&Ms(i,a,["*knock knock*","The statue would like a window open.","Statue number three gets carsick."],o,11),(t.w-=o)<0&&t.n<4){t.w=16,t.n++;let l=i.curb(i.walk(a,50,100)),c=i.car("sedan",5900818,l.x,l.z,l.h);c.mode="npc",c.driver=!0,c.ai=h=>{c.hp>0&&ke(c,a)<280?i.nav(c,a.x,a.z,21,h):c.drive(h,0,0,!0,0,e.city)},i.say(c,We(["Give us the art!","I have a degree in this!","Pull over, Picasso!"]),3)}}}]}},{id:"mpay",name:"Collections",who:"Frankie Invoices",mob:!0,pay:9e3,par:270,limit:540,pitch:"Three people owe me. One is sorry, one is fast, and one has cousins. I forget which is which. Be polite until it stops working.",steps:i=>{let e=i.g,t=i.d,n={fem:!1,robbed:!0,asked:!0,safe:!0};return t.quality=1,t.line="\u201CAll three? Even the fast one? He ran track. He was going to state.\u201D",[{say:"Collect from Sorry Steve",on:()=>{let s=i.far(80,260);t.a=i.npc(s.x,s.z,{...n,who:"Sorry Steve",shirt:[.5,.55,.3]})},at:()=>t.a,foot:!0,act:"Ask nicely",use:()=>{i.say(t.a,"I am SO sorry. Here. Take the envelope. Take my watch. Take my jacket.",4),e.snd.cash(),i.next()}},{say:"Collect from Quick Rick. He is running.",sub:"He heard about Steve",on:()=>{let s=i.walk(i.p,60,200),r=i.npc(s.x,s.z,{...n,who:"Quick Rick",shirt:[.9,.5,.1],shorts:!0});t.b=r,r.ai=o=>{let a=i.p;if(ke(r,a)>24)return null;let c=Math.atan2(r.x-a.x,r.z-a.z);if(r.cool>0)r.cool-=o,c=r.wob;else for(let h of[0,.7,-.7,1.4,-1.4,2.4]){let u=c+h;if(!e.city.hash.solid(r.x+Math.sin(u)*3,1,r.z+Math.cos(u)*3)){h&&(r.cool=.6,r.wob=u),c=u;break}}return Math.random()<o*.35&&i.say(r,We(["I ran track!","Tell Frankie I moved!","Interest is a CRIME!"])),t.run=(t.run||0)+o,{x:r.x+Math.sin(c)*5,z:r.z+Math.cos(c)*5,sp:Math.max(4.5,6.4-t.run*.09)}}},at:()=>({...t.b,col:$n}),r:1.9,foot:!0,slow:!1},{say:"Collect from Cousin Vinnie",sub:"The nickname should have been a clue",on:()=>{t.b.ai=null,i.say(t.b,"Okay! Okay. I never made it to state.",4),e.snd.cash();let s=i.far(90,280);t.f=s,t.c=i.npc(s.x,s.z,{...n,who:"Cousin Vinnie",shirt:[.6,.05,.1]})},at:()=>t.c,foot:!0,act:"Ask for the money",use:()=>{i.say(t.c,"You want money? Meet my cousins.",4),t.l=i.goons(4,t.f,7,["I am a cousin!","I am also a cousin!","We are a very close family!"]),i.next()}},i.fight(()=>t.l||[],"Meet the cousins"),{say:"Take Vinnie's envelope",at:()=>t.c,foot:!0,act:"Ask again",use:()=>{i.say(t.c,"You could have just hit me. I would have paid.",4),e.snd.cash(),i.next()}}]}},{id:"mlong",name:"The Long Drive",who:"Frankie Invoices",mob:!0,night:!0,pay:9e3,par:240,limit:480,pitch:"There is a sedan. Something is in the trunk. Drive it out to the desert, somewhere quiet. If the trunk talks to you, turn up the radio.",steps:i=>{let e=i.g,t=i.d,n=e.city,s=i.far(80,260),r=i.curb(s),o={x:n.X0-95,z:n.Z0*.45,y:-.3};return t.quality=1,t.line="\u201CMy cousin made it? Good. He will not pay for a cab. Nobody in this family pays for anything.\u201D",[{say:"Get in the black sedan",on:()=>{t.v=i.car("sedan",328967,r.x,r.z,r.h)},at:()=>t.v,tick:()=>e.car===t.v},{say:"Drive out to the desert",sub:"West, past where the road gives up. Do not bring the police.",at:()=>({...o,col:$n}),car:!0,r:10,tick:a=>{let l=t.v;if(l.hp<=0){i.fail("The trunk popped open downtown. There were questions.");return}i.note=e.car===l?"":"Get back in the sedan",e.heat&&!t.cop&&(t.cop=1,t.quality-=.3),e.car===l&&(Ms(i,l,["*thump*","*thump thump*","Mmmf! MMMF!","Mm mmf MMF mmf? (He sounds disappointed.)","*humming along to the radio*"],a,6),Math.random()<a*.5&&(e.snd.tone(70,.16,"sine",.3,0,45),l.vy=Math.max(l.vy,0)))}},{say:"Open the trunk",at:()=>t.v,r:4.5,foot:!0,act:"Open the trunk",use:()=>{let a=t.v,l=i.npc(a.x-Math.sin(a.h)*3.2,a.z-Math.cos(a.h)*3.2,{fem:!1,who:"Frankie's cousin",shirt:[.95,.6,.2],shorts:!0,hat:1,hatc:[.9,.9,.9],safe:!0});t.q=l,i.say(l,"Finally! Great, this is my campsite. Do NOT tell Frankie I was singing.",6),e.toast("It was his cousin. He wanted a free ride to his campsite.",6),i.next()}},{say:"Leave him to his camping",sub:"He already has a tent up. How.",on:()=>{t.w=5},tick:a=>(t.w-=a)<=0}]}},{id:"roof",name:"Rooftop Drop",who:"High roller, down $80K",pay:5e3,par:290,limit:540,lock:i=>i.save.done<2?"Make 2 deliveries first.":i.save.karma<-50?"He read about you in the paper. Raise your karma above -50.":i.city.roofs.length?"":"No tall roofs on this map.",pitch:"I am on the roof. I am not coming down until I win it back or somebody brings tacos. Steal whatever flies.",steps:i=>{let e=i.g,t=i.d,n=e.city.shops.find(r=>r.r.name==="TACO FELONY")||e.city.shops[0],s=We(e.city.roofs);return t.quality=1,t.bump=r=>{r>6&&(t.quality-=.15)},t.line="\u201CTacos! I feel lucky again! Tell nobody I said that!\u201D",[{say:"Pick up tacos at Taco Felony",at:()=>n},{say:"Steal a helicopter",sub:"Green H on the map. Keys are in it.",on:()=>{e.me.carry=!0,e.me.bagc=[.9,.6,.1]},at:()=>e.vs.filter(o=>o.s.id==="heli"&&!o.dead&&o.hp>0).sort((o,a)=>ke(o,i.p)-ke(a,i.p))[0]||e.city.pads[0],tick:()=>e.car?.s.id==="heli"},{say:"Land on the roof and hand them over",at:()=>({...s,col:ln}),foot:!0,act:"Hand over the tacos",use:()=>i.next()}]}},{id:"rival",name:"Rival App",who:"DashHole customer support",pay:4500,par:150,lock:i=>i.save.done<1?"Make a delivery first.":"",pitch:"We are a bigger app with worse manners. Our best driver, Chad, says he can beat you to any door in town. If he crashes, he crashes. We have other Chads.",steps:i=>{let e=i.g,t=i.d,n=e.city.shops.slice().sort((o,a)=>ke(o,i.p)-ke(a,i.p))[0],s=i.far(470,800,n),r=i.curb(n);return t.cb=i.curb(s),t.quality=1,t.line="\u201CChad has been let go. Chad does not know yet. He is still in the car.\u201D",[{say:`Meet Chad at ${n.r.name}`,on:()=>{t.v=i.car("muscle",1687626,r.x+Math.sin(r.h)*9,r.z+Math.cos(r.h)*9,r.h)},at:()=>n},{say:"Beat Chad to the customer",sub:"Racing counts. So does ramming him.",on:()=>{let o=t.v;e.me.carry=!0,e.me.bagc=[.1,.7,.25],o.mode="npc",o.driver=!0,o.lights(!0),i.say(o,We(["Eat my exhaust, food boy!","I do this for the CONTENT!"]),4),t.go=5,o.ai=a=>{if((t.go-=a)>0||o.hp<=0){o.drive(a,0,0,!0,0,e.city);return}i.nav(o,t.cb.x,t.cb.z,16,a),ke(o,i.p)<25&&Math.random()<a*.12&&i.say(o,We(["Five stars, baby!","Smash that like button!","Nice hatchback, grandpa!"]),2.6)}},at:()=>({...s,col:ln}),foot:!0,r:3.2,slow:!1,tick:()=>{let o=t.v,a=o.hp<=0||e.car===o||o.mode!=="npc";i.bar=ft(1-ke(o,t.cb)/700,0,1),i.barT=a?"Chad is out":"Chad",a&&!t.out&&(t.out=1,e.toast("Chad is out of the race. He is still filming.",4)),!a&&ke(o,t.cb)<6&&i.fail("Chad got there first. He took a selfie with your customer.")}}]}},{id:"getaway",name:"Getaway Driver",who:"Lenny Two-Phones",pay:8e3,par:320,limit:660,lock:i=>i.save.story.ch<1?"Meet Mr. Valentine first.":i.save.karma>25?"Lenny does not trust nice people. Get your karma to 25 or lower.":"",pitch:"I rob the pawn shop, you drive the car. I have done this nine times. I have been caught nine times. Tenth time, baby.",steps:i=>{let e=i.g,t=i.d,n=We(e.city.pawns.filter(a=>{let l=ke(a,i.p);return l>90&&l<330}))||e.city.pawns[0],s=i.curb(n),r=i.far(380,640,n);t.quality=1,t.line="\u201CWe did it! I lost the money on the way, but we DID it!\u201D";let o=()=>{let a=i.npc(n.x+n.nx*.6,n.z+n.nz*.6,{fem:!1,who:"Lenny",hat:2,hatc:[.05,.05,.05],shirt:[.1,.1,.1],safe:!0});t.L=a,a.ai=()=>{let l=e.car,c=l||e.me;return l&&l.speed<3&&ke(a,l)<3.4&&(i.join(a),t.inn=1,e.snd.crash(.1)),ke(a,c)<40?{x:c.x,z:c.z,sp:6.5}:null}};return[{say:"Park outside the pawn shop",sub:"Any car. Ideally not a hatchback.",at:()=>s,car:!0,r:9},{say:"Wait for Lenny. Keep the engine on.",on:()=>{t.w=9},at:()=>s,r:-1,tick:a=>{if(!e.car||ke(e.car,s)>16){i.note="Get back to the curb";return}return i.note="",t.w-=a,i.bar=1-t.w/9,i.barT="Robbery",t.w<6&&!t.s1&&(t.s1=1,e.toast("From inside: \u201CNobody move! No, YOU move. Where is the money? What do you mean, card only?\u201D",4)),t.w<=0}},{say:"Let Lenny in!",on:()=>{o(),i.say(t.L,"GO GO GO GO!",3),e.snd.hiss(.2,3e3,.7)},at:()=>({...t.L,col:$n}),r:-1,tick:()=>!!t.inn},{say:"Lose the police",on:()=>{e.heat=2.6,e.eta=3,e.scene={...i.p},e.unseen=0},tick:a=>(e.car&&Ms(i,e.car,["Left! LEFT! My other left!","I think I tipped her. Is that bad?","Do you validate parking?","I left my name on the sign-in sheet."],a),!e.heat&&e.fade<=0)},{say:"Lenny left his phone on the counter. Go back.",sub:"\u201CIt is not the good phone. But it has the pictures of me robbing the place.\u201D",at:()=>s,car:!0,r:9,on:()=>{t.inn=0}},{say:"He will just be a second",on:()=>{t.w=5,i.drop(t.L),t.L.vis=!1,t.L.st="npc",t.L.role="npc",t.L.ai=null},at:()=>s,r:-1,tick:a=>{if(t.w-=a,i.bar=1-t.w/5,i.barT="Second robbery",t.w<=0)return e.hs=e.hs.filter(l=>l!==t.L),o(),i.say(t.L,"I robbed them again! Habit!",4),!0}},{say:"Let him in. Again.",at:()=>({...t.L,col:$n}),r:-1,tick:()=>!!t.inn,on:()=>{t.inn=0}},{say:"Lose the police. Again.",on:()=>{e.heat=3.4,e.eta=2,e.scene={...i.p},e.unseen=0},tick:()=>!e.heat&&e.fade<=0},{say:"Drop Lenny at his mother's house",at:()=>({...r,col:ln})}]}},{id:"elvis",name:"Elvis-ish Emergency",who:"The Blue Suede Agency",pay:6e3,par:180,limit:390,lock:i=>i.save.story.ch<1?"Meet Mr. Valentine first.":"",pitch:"Six Elvises, one stage. Five are our employees. One is the REAL fake Elvis, the famous one. We cannot tell. HE cannot tell. Help.",steps:i=>{let e=i.g,t=i.d,n=Pc(i);t.quality=1,t.line="\u201CThat is him! The realest fake we have ever faked!\u201D";let s=[["white",[1.05,1.03,.95]],["gold",[1.1,.7,.12]],["black",[.03,.03,.035]]],r=[["blue",[.05,.2,1]],["red",[.9,.03,.04]]];return[{say:"Find the Elvises",on:()=>{let o=e.city,a=null;for(let h=0;h<500&&!a;h++){let u=i.walk(i.p,60,330),f=Math.random()<.5,d=!0;for(let g=0;g<6;g++)(o.hash.solid(u.x+(f?0:g*1.7),1,u.z+(f?g*1.7:0))||o.ground(u.x+(f?0:g*1.7),u.z+(f?g*1.7:0))<.1)&&(d=!1);d&&(a={...u,v:f})}let l=a||{...i.far(60,330),v:!0};t.o=l;let c=[];for(let h=0;h<3;h++)for(let u=0;u<2;u++)for(let f=0;f<2;f++)c.push([h,u,f]);c.sort(()=>Math.random()-.5),t.e=c.slice(0,6).map(([h,u,f],d)=>{let g=i.npc(l.x+(l.v?0:d*1.7),l.z+(l.v?d*1.7:0),{fem:!1,shirt:s[h][1],pants:s[h][1],shoe:r[u][1],neck:!!f,hat:0,hair:[.01,.01,.012],sleeve:!0,shorts:!1,size:1,safe:!0,who:"An Elvis"});return g.a=[h,u,f],g.h=l.v?-Math.PI/2:Math.PI,g}),t.r=We(t.e)},at:()=>({x:t.o.x+(t.o.v?0:4),z:t.o.z+(t.o.v?4:0)}),r:9},{say:()=>{let[o,a,l]=t.r.a;return`Find the one with a ${s[o][0]} suit, ${r[a][0]} shoes, and ${l?"a gold chain":"no chain"}`},sub:"Pick wrong and an Elvis will swing at you",on:()=>{i.text("The Blue Suede Agency","His mother sent a photo. It is blurry, but the clothes are right.");for(let o of t.e)o.ai=()=>(Math.random()<.0016&&i.say(o,We(["Thank you. Thank you very much.","I am the king of, uh, this sidewalk.","Uh-huh.","I have not left any building."]),2.5),null)},at:()=>({x:t.o.x+(t.o.v?0:4),z:t.o.z+(t.o.v?4:0)}),r:-1,tick:()=>{t.pk=e.car||e.me.down?null:t.e.filter(o=>!o.ko&&!o.down&&ke(o,e.me)<2.1).sort((o,a)=>ke(o,e.me)-ke(a,e.me))[0],i.d.extra=o=>{let a=t.pk;return!a||i.i!==1?o?!1:"":o?(a===t.r?(i.join(a),i.say(a,"You found me. I was starting to doubt it myself.",4),i.next()):(t.quality-=.25,a.ko=!1,a.safe=!1,a.goon=!0,a.role=a.st="brawl",a.t=0,i.say(a,"You think I am a FAKE? I mean, I am, but OUCH!",4),e.toast("Wrong Elvis. He is taking it personally.",3)),!0):"Pick this Elvis"}}},{say:"Get him to the stage",at:()=>({...n,col:Cc}),r:8,tick:o=>{e.car&&Ms(i,e.car,["Does this car have peanut butter?","I am not nervous. My leg does that.","If they boo, we rob them. Deal?"],o)}}]}},{id:"cats",name:"Cat Rescue",who:"The Cat Charity",strip:!0,pay:5e3,par:250,limit:520,lock:i=>i.save.karma<0?"The cats can tell what you did. Bring your karma up to 0.":"",pitch:"Seven of them got out. We are not saying who left the door open. It was Gerald. Please walk up to them slowly. They remember everything.",steps:i=>{let e=i.g,t=i.d,n=e.city.charity,s=[];return t.quality=1,t.line="\u201CSeven! There were only six of ours. Whose is the big one?\u201D",t.karma=1,[{say:()=>`Round up the cats. ${s.filter(r=>r.got).length} of 7`,sub:"Walk. If you run, they run.",on:()=>{for(let r=0;r<7;r++){let o=i.walk(n,18,150),a=new _s("cat",!1);a.x=o.x,a.z=o.z,a.y=.15,a.h=Math.random()*6,i.add(a.root),s.push({p:a,got:!1,t:0})}},at:()=>{let r=s.filter(o=>!o.got).sort((o,a)=>ke(o.p,i.p)-ke(a.p,i.p))[0];return r?{x:r.p.x,z:r.p.z}:null},tick:r=>{for(let o of s){if(o.got)continue;let a=o.p,l=ke(a,i.p),c=e.car?e.car.speed>2:Math.hypot(e.me.vx,e.me.vz)>4.4;if(o.t-=r,o.t<=0&&l<8&&c&&(o.t=1.7,e.sayAt(a,We(["HISSSS","mrrOW","No."]))),a.sp=o.t>0?6.2:0,o.t>0){let h=Math.atan2(a.x-e.px,a.z-e.pz);for(let u of[0,.8,-.8,1.6,-1.6])if(!e.city.hash.solid(a.x+Math.sin(h+u)*2,.6,a.z+Math.cos(h+u)*2)){h+=u;break}a.h=h,a.x+=Math.sin(h)*a.sp*r,a.z+=Math.cos(h)*a.sp*r,e.city.hash.push(a,.15,.25,{nx:0,nz:0})}a.y=Math.max(0,e.city.ground(a.x,a.z)),a.sync(r),!e.car&&l<1.35&&o.t<=0&&(o.got=!0,a.root.visible=!1,e.snd.phone(),e.toast(We(["Got one. It is purring. Or it is broken.","In the bag. It let you. Remember that.","This one bit you, but politely."]),2))}return s.every(o=>o.got)}},{say:"Take them back to the charity",at:()=>({...n,col:ln}),foot:!0,act:"Hand over a bag of cats",use:()=>{e.crime.karma(15,"saved the cats"),i.next()}}]}},{id:"morty",name:"Morty's Revenge",who:"Sour Morty",pay:6e3,par:360,limit:720,lock:i=>i.save.story.ch<1?"Meet Mr. Valentine first.":i.save.karma>60?"Morty cannot stand how nice you are. Get your karma to 60 or lower.":"",pitch:"My neighbors WAVE at me. Every morning. Waving. I want their joy, in pieces, on their lawns.",steps:i=>{let e=i.g,t=i.d,n=e.morty.home,s=[];t.quality=1;let r=()=>{let o=new ot;return o.add($t(new Ie(.16,.22,.4,12),Kt(3108802),0,.2,0),$t(new et(.15,12,10),Kt(15250572),0,.5,0),$t(new sn(.17,.42,12),Kt(13639712),0,.78,0),$t(new sn(.13,.26,10).rotateX(Math.PI),Kt(16052454),0,.38,.08)),o.scale.setScalar(1.5),o};return[{say:()=>`Smash the garden gnomes. ${s.filter(o=>o.hit).length} of 6`,sub:"Run them over or punch them. Morty wants photos.",on:()=>{for(let o=0;o<6;o++){let a=i.walk(n,8,100);for(let c=0;c<12&&s.some(h=>ke(h,a)<8);c++)a=i.walk(n,8,100);let l=r();l.position.set(a.x,.15,a.z),i.add(l),s.push({o:l,...a,hit:!1})}},at:()=>{let o=s.filter(a=>!a.hit).sort((a,l)=>ke(a,i.p)-ke(l,i.p))[0];return o?{x:o.x,z:o.z,col:$n}:null},tick:()=>{for(let o of s)!o.hit&&(e.car&&e.car.speed>2&&e.car.circles().some(a=>Math.hypot(a.x-o.x,a.z-o.z)<a.r+.35)||!e.car&&e.me.punch>.4&&ke(o,e.me)<1.7)&&(o.hit=!0,o.o.visible=!1,e.snd.crash(.25),e.e.puff(o.x,.6,o.z,{n:16,v:3,up:4,l:1,s:.18,g:10,c:13647920}));return s.every(o=>o.hit)}},{say:"Ring the doorbell and run",sub:"Leave the flaming bag. It is a classic for a reason.",on:()=>{t.f=i.addr("neighbor",0,90,n)},at:()=>t.f,foot:!0,act:"Light it, ring it",use:()=>{t.fire=0,i.next()}},{say:"RUN! Get 25 yards away",on:()=>{t.w=7,e.snd.phone()},at:()=>null,tick:o=>{if(t.w-=o,e.e.puff(t.f.x,.3,t.f.z,{v:.4,up:2,l:.6,s:.6,c:16742944,k:2.4}),i.bar=t.w/7,i.barT="Door opens in",ke(t.f,i.p)>23)return!0;if(t.w<=0)return t.quality-=.3,e.toast("He saw you. He stomped it out. He is wearing sandals.",4),!0}},{say:"Steal the happy family minivan",sub:"It has a stick figure of the dog",on:()=>{let o=i.curb(i.walk(n,25,85));t.v=i.car("suv",15781984,o.x,o.z,o.h)},at:()=>t.v,tick:()=>e.car===t.v},{say:"Leave it in the desert",sub:"Past the edge of town. Morty wants it to feel lost.",on:()=>{let o=e.city;t.z={x:o.X0-60,z:ft(n.z,o.Z0+20,o.Z1-20),y:-.3},i.say(e.car,"Bye-bye, Fun Bus!",3)},at:()=>t.z,car:!0,r:14},{...i.fight(()=>t.n||[],"The neighbors followed you"),on:()=>{t.n=i.goons(3,i.p,13,["That was the FUN BUS!","My gnomes had NAMES!","We only wanted to be friends!"]),t.n.forEach((o,a)=>{o.shirt=[[.9,.5,.6],[.4,.7,.9],[.9,.8,.3]][a%3],o.shorts=!0})}},{say:"Tell Morty the good news",at:()=>({...n,col:ln}),foot:!0,act:"Ask for your money",use:()=>{let o=Math.random()<.6;o||(t.pay=30),t.line=o?"\u201CHere. Take it. It hurts me to be this happy.\u201D":"\u201CPay you? The gnomes were the payment.\u201D He gave you a coupon.",i.next()}}]}}];function Ad(i){let e=i.g,t=i.d;return[{say:"Get to the airport. Do not stop.",sub:"Every man he has is coming",on:()=>{t.w=0,t.n=0,i.goons(3,i.p,14)},at:()=>e.vs.filter(s=>s.plane&&!s.dead).sort((s,r)=>ke(s,i.p)-ke(r,i.p))[0]||e.city.air.gate,tick:n=>{if((t.w-=n)<0&&i.cars.filter(s=>s.hp>0).length<4&&t.n<12){t.w=9,t.n++;let s=i.walk(i.p,55,110),r=i.curb(s),o=i.car("sedan",526346,r.x,r.z,r.h);o.mode="npc",o.driver=!0,o.ai=a=>{o.hp>0&&ke(o,i.p)<300?i.nav(o,e.px,e.pz,24,a):o.drive(a,0,0,!0,0,e.city)},i.say(o,We(["Mr. Valentine sends flowers!","Smile for the obituary!"]),3)}for(let s of[...i.cars])ke(s,i.p)>260&&s!==e.car&&(i.cars.splice(i.cars.indexOf(s),1),e.vs=e.vs.filter(r=>r!==s),e.e.scene.remove(s.root));return!!e.car?.plane}},{say:"Take off and climb",sub:"Do not look back at the lights",tick:()=>(i.bar=ft(e.py/110,0,1),i.barT="Altitude",!!e.car?.plane&&e.py>110)}]}var Rd=Bi.filter(i=>i.story!==void 0&&!i.hidden),eM=Bi.filter(i=>i.story===void 0&&!i.mob),tM=Bi.filter(i=>i.mob),nM=Bi.filter(i=>i.hidden);var Cd=3e5,Na=2e5,Wx=5e5,Id=1e5,br="Frankie Invoices",Lc=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Pd=class{constructor(e){this.g=e}who=null;wait=0;walk=0;get s(){return this.g.save.hit}set(e){let t=this.g.save;t.hit={...t.hit,...e},this.g.persist()}get shop(){let e=this.g.city;return this.g.map.id==="strip"?e.pawns.reduce((t,n)=>n.x+n.z<t.x+t.z?n:t):null}near(){let e=this.g.crime.pawnNear();return e&&e===this.shop&&this.s.st<4&&!this.g.save.story.ends.includes("throne")?e:null}get label(){return this.s.st===0?"Ask what else they sell":"Ask about your order"}open(){let e=this.g,t=this.near();if(e.heat){e.toast("\u201CNot with sirens outside.\u201D Lose the police first.",3);return}this.s.st===0?e.openPanel({k:"hit",x:t.x,z:t.z,r:3,name:"Back room",price:0}):e.toast(this.s.st===1?"\u201CThese things take a minute. Go be seen somewhere.\u201D":"\u201CYour business is with Frankie now. Do not say his name in here.\u201D",5)}order(){let e=this.g,t=e.save;return this.s.st||t.cash<Cd?!1:(t.cash-=Cd,e.snd.cash(),this.set({st:1,t:100}),e.crime.karma(-50,"ordered a hit"),e.autosave(),!0)}pay(){let e=this.g,t=e.save,n=this.s.owed;return this.s.st!==3||n<=0||t.cash<n?!1:(t.cash-=n,e.snd.cash(),this.set({st:4,owed:0}),e.phone.text(br,n>Na?"Paid in full. You are my favorite kind of customer. The kind that cannot count.":"Two hundred, like we said. I respect it. Lose my number. I will not be losing yours."),e.autosave(),!0)}worked(e){if(this.s.st!==3||this.s.jobs.includes(e)||this.s.owed<=Na)return!1;let t=Math.max(Na,this.s.owed-Id);return this.set({owed:t,jobs:[...this.s.jobs,e]}),this.g.phone.text(br,t>Na?`Good work. I took $${Id.toLocaleString()} off. You owe $${t.toLocaleString()}. That includes a thank-you fee, which I waived. You are welcome.`:"Fine. FINE. Two hundred thousand, like we shook on. Pay it from your phone, before I remember another fee."),!0}leave(){let e=this.who;this.who=null,e&&(e.role="",e.ai=null,e.safe=!1,e.keep=!1,e.st="walk",e.block=-1)}reset(){this.who=null,this.wait=6}tick(e){let t=this.g,n=this.s;if(n.st===1){n.t-=e,n.t<=0&&this.idle()&&this.done();return}if(n.st!==2){this.who&&!t.panel&&this.leave();return}let s=this.who;if(!s){if((this.wait-=e)>0||!this.idle()||t.room||t.car&&t.car.speed>3||t.py>2)return;this.come();return}if(this.walk+=e,t.room||!t.hs.includes(s)||Lc(s,{x:t.px,z:t.pz})>70||this.walk>45){this.leave(),this.wait=12;return}Lc(s,{x:t.px,z:t.pz})<(t.car?4:2.4)&&this.idle()&&(!t.car||t.car.speed<2)&&(s.h=Math.atan2(t.px-s.x,t.pz-s.z),this.set({st:3,owed:Wx}),t.snd.bad(),t.openPanel({k:"mob",x:s.x,z:s.z,r:3,name:br,price:0}),t.autosave())}idle(){let e=this.g;return!e.mis.on&&!e.panel&&!e.heat&&e.fade<=0&&!e.me.down&&!e.crime.stand&&!e.crime.arr&&!e.bags.mug&&!e.thief&&e.state==="play"}come(){let e=this.g,t=e.mis.walk({x:e.px,z:e.pz},14,34),n=e.human(t.x,t.z,"npc");Object.assign(n,{role:"npc",keep:!0,safe:!0,robbed:!0,asked:!0,neck:!0,ring:!1,sit:!1,who:br,fem:!1,size:1.16,shirt:[.16,.16,.2],pants:[.16,.16,.2],sleeve:!0,shorts:!1,hat:2,hatc:[.08,.08,.1]}),this.who=n,this.walk=0,n.ai=()=>{let s=Lc(n,{x:e.px,z:e.pz});return s<2.2?(n.h+=Pn(Math.atan2(e.px-n.x,e.pz-n.z)-n.h)*.2,null):{x:e.px,z:e.pz,sp:s>14?4.6:2.6}},e.say(n,"Hey. HEY. We need to talk about your bill.",4),e.toast("A man in a gray suit is walking toward you. He is holding paperwork.",5)}done(){let e=this.g,t=e.save.story.ch>=9&&e.save.story.ends.length>0;this.wait=45,this.set({st:2,t:0}),e.phone.text(br,t?"The Valentine thing is handled. You do not need details. The details needed a mop. I will come by for the rest.":"It is done. He had the soup. I will come by for the rest of my money. I know where you are. I always know where people are."),e.save.story.ends.includes("hit")?e.toast("New text from Frankie Invoices.",4):e.phone.ending("hit")}};var Ld=[[["Mr. Valentine","You are Ray's family. Ray owed me $1,000,000. Ray is no longer in a position to pay. Congratulations on your inheritance."],["Mr. Valentine","You drive food. Bring me lunch. We will see if you are useful or decorative."]],[["Mr. Valentine","The steak was adequate. You may keep your knees."],["Nadine, his fixer","I handle the things he does not want to hear about. I have a box. You have a car. Let us not make this a conversation."]],[["Nadine, his fixer","The box arrived. He wants to know why it was humming your ringtone."],["Honest-ish Al's","Valentine says you are cheap and fearless. I need a car back. The owner may object. Loudly."]],[["Honest-ish Al's","He is still in my office. He will not leave. He is eating my lunch now."],["Valentine's son-in-law","hey man. do you know where my groomsmen are. do you know where I am"]],[["Valentine's son-in-law","you saved my life. literally. he had a shovel in the coat room"],["Holy Cannoli","We made the cake. Our last driver quit when he heard whose wedding it is. He quit by moving."]],[["Mr. Valentine","My daughter was happy tonight. I had forgotten what that costs. Speaking of which."],["Nadine, his fixer","You are promoted. It is time to steal from people who steal. Bring friends you can afford to lose."]],[["Nadine, his fixer","He counted it twice and smiled. I have worked here nineteen years. I did not know he could do that."],["Magic Murray (retired)","Nadine gave me your number. Do you like cats? Large ones? Are your shots current?"]],[["Magic Murray (retired)","Denise is home. She has eaten my couch. I have never been happier."],["Nadine, his fixer","Last job before he decides about you. It involves a plane. The pilot retired. Suddenly."]],[["Nadine, his fixer","I should not tell you this. He never lets anyone finish paying. Ray had paid back $900,000."],["Detective Ruiz","We should talk. You are either about to be rich, free, or a chalk outline. Check your jobs. Pick carefully."]]],Xx={throne:{name:"The Chair",text:["Mr. Valentine left by the service elevator, in two trips.","Nadine poured you his coffee. She did not say congratulations. She said, \u201CHe takes it black. You take it black now.\u201D","There is a list in the top drawer. Everyone who owes. Everyone who is late. On the last page, in your uncle's handwriting: \u201CDo not sit in the chair, kid.\u201D","You are already sitting in it. It is very comfortable."]},clean:{name:"Paid in Full",text:["He shook your hand. His was warm, which surprised you both.","Detective Ruiz was waiting across the street with eleven cars and a warrant. It turns out a man who has never been paid in full has never had to explain that much cash.","You gave your statement, then your notice. Then your phone buzzed. Two tacos, 0.8 miles, no tip.","You took it. Somebody has to eat."]},hit:{name:"The Soup",text:["Mr. Valentine ordered the minestrone. He sent it back once. He should have sent it back twice.","The papers called it natural causes. Nothing about the last forty years of his life was natural, so nobody argued.","Your tab was in his head, and his head is no longer taking calls. You owe him nothing.","You do still owe the man who made the soup."]},run:{name:"Last Flight Out",text:["From up here the Strip looks like a jewelry box somebody kicked over.","They will say you are in the desert, next to Ray. Valentine will say it loudest, because the other story is that you got away.","You land in a town with one road, one diner, and one sign in the window: DELIVERY DRIVER WANTED.","You sit in the lot for an hour. Then you go in and ask about the tips."]}},Dd=class{constructor(e){this.g=e}text(e,t){let n=this.g.save;n.texts=[...n.texts,{w:e,t,n:!0}].slice(-40),this.g.snd.phone(),this.badge()}get unread(){return this.g.save.texts.filter(e=>e.n).length}badge(){let e=this.unread,t=this.g.el.phoneN;t&&(t.textContent=e?String(e):"",t.dataset.on=e?"1":"")}read(){let e=this.g.save;this.unread&&(e.texts=e.texts.map(t=>({...t,n:!1})),this.badge(),this.g.persist())}open(e=""){let t=this.g;if(!(t.panel||t.state!=="play"||t.fade>0)){if(t.crime.arr||t.crime.stand){t.toast("Not a good time to check your phone.",2);return}t.openPanel({k:"phone",x:0,z:0,r:0,name:"Phone",price:0,tab:e})}}story(){let e=this.g.save,t="ch"+e.story.ch;if(e.sent.includes(t)||!Ld[e.story.ch])return;e.sent=[...e.sent,t];for(let[s,r]of Ld[e.story.ch])this.text(s,r);let n=Rd[e.story.ch];this.g.toast(n?`New text. ${n.who} has a job for you.`:"New text. It is time to settle the tab.",5)}t=4;tick(e){let t=this.g,n=t.save;if(!((this.t-=e)>0)&&(this.t=5,n.done>=1&&!t.mis.on&&!t.panel&&this.story(),!t.mis.on)){for(let s of Bi)if(!(s.hidden||s.mob||s.story!==void 0||n.sent.includes(s.id)||s.lock?.(t)||s.strip&&t.map.id!=="strip")){Math.random()<.09&&(n.sent=[...n.sent,s.id],this.text(s.who,s.pitch),t.toast(`New text from ${s.who}.`,4));return}}}pay(e){let t=this.g.save,n=Math.min(e,t.cash,t.story.debt);n<=0||(t.cash-=n,t.story={...t.story,debt:t.story.debt-n},this.g.snd.cash(),this.g.persist())}ending(e){let t=this.g,n=t.save;n.story={...n.story,ch:9,debt:0,ends:n.story.ends.includes(e)?n.story.ends:[...n.story.ends,e]},e==="throne"&&(n.fits.includes("boss")||(n.fits=[...n.fits,"boss"]),n.biz.splat===void 0&&(n.biz={...n.biz,splat:0})),e==="clean"&&t.crime.karma(25,"did the right thing"),t.persist(),t.openPanel({k:"end",x:0,z:0,r:0,name:Xx[e].name,price:0,tab:e}),t.autosave()}};var qx=11e5,cM=[4e4,25e4,7e5],Yx=["That was NOT powdered sugar.","Somebody's mystery drugs. Your legs just filed a complaint.","You sniffed the bag. Why did you sniff the bag?","Drugs. The bad kind. You can now hear the color of the Strip.","It said DO NOT OPEN. You opened it with your face."],Nd=7,$x=4,ui=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z);function Zx(){let i=new Fe(.5,.62,.34,6,8,4),e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),o=(s+.31)/.62,a=Math.sin(n*31+s*19)*Math.cos(r*37+s*23)*.022;e.setXYZ(t,n*(1-o*o*.12)+a,s+.31,r*(1-o*o*.72)+a)}return i.computeVertexNormals(),i}var Ud=class{constructor(e){this.g=e}group=new ot;from=null;geo=Zx();lip=new Fe(.47,.1,.13);paper=new vt({color:12158280,roughness:.95,emissive:7029272,emissiveIntensity:.35});fold=new vt({color:9725231,roughness:.95,emissive:4860944,emissiveIntensity:.35});sick=0;mug=null;wait=14;rustle=3;after="";get list(){return this.g.save.bags[this.g.map.id]||[]}deal(){let e=this.g.city,t=[],n=(r,o)=>[[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]].every(([a,l])=>!e.hash.solid(r+a,.6,o+l)),s=[...e.shops,...e.pawns,...e.casinos,...e.club?[e.club]:[],...e.petStore?[e.petStore]:[]];for(let r=0;r<6e3&&t.length<6;r++){let o=We(e.blocks),a=Math.floor(Math.random()*4),l=.1+Math.random()*.8,c=2.7,h=a<2?o.x0+l*(o.x1-o.x0):a===2?o.x0+c:o.x1-c,u=a<2?a?o.z1-c:o.z0+c:o.z0+l*(o.z1-o.z0),f=r<3e3?190:70;n(h,u)&&e.ground(h,u)>=0&&s.every(d=>ui(d,{x:h,z:u})>9)&&t.every(d=>ui(d,{x:h,z:u})>f)&&t.push({x:h,z:u,lucky:!1,got:!1})}return t.length&&(t[Math.floor(Math.random()*t.length)].lucky=!0),t}sync(){let e=this.g.save;e.bags[this.g.map.id]||(e.bags[this.g.map.id]=this.deal());let t=this.list;if(this.from!==t){this.from=t;{let n=this.g.city;for(let s of t)if(!s.got&&n.hash.solid(s.x,.6,s.z))for(let r=1;r<40;r++){let o=s.x+Math.cos(r*2.4)*r*.3,a=s.z+Math.sin(r*2.4)*r*.3;if(!n.hash.solid(o,.6,a)){s.x=o,s.z=a;break}}}this.mug=null,this.sick=0,this.wait=14,this.group.clear();for(let n of t){let s=new ot,r=new st(this.geo,this.paper),o=new st(this.lip,this.fold);o.position.y=.63,r.castShadow=!0,s.add(r,o),s.position.set(n.x,this.g.city.ground(n.x,n.z),n.z),s.rotation.y=n.x*7,s.visible=!n.got,this.group.add(s)}}}near(){let e=this.g;return e.car||e.room||e.me.down||this.mug?null:this.list.find(t=>!t.got&&ui(t,e.me)<1.9)||null}use(){let e=this.g;if(this.mug?.phase==="hold")return this.lose("You handed it over. He said thank you, which made it worse."),!0;let n=this.near();if(!n)return!1;n.got=!0,this.group.children[this.list.indexOf(n)].visible=!1,e.snd.hiss(.25,2600,.3);let s=e.save;return n.lucky?(s.cash+=500,s.gem++,s.mug=!0,this.wait=10+Math.random()*10,e.snd.cash(),setTimeout(()=>e.snd.cash(),350),e.toast("$500 in cash, and a necklace that belongs in a museum. Try a pawn shop, and do not take the first offer.",8)):(this.sick=14,e.snd.bad(),e.harm(Math.max(0,Math.min(55,(e.hp-12)/.65))),e.shake=.8,e.toast(We(Yx),5),e.say(e.me,We(["Blergh!","Why is the sidewalk singing?","I regret the bag."]),3)),e.persist(),e.autosave(),!0}prompt(e){let t=this.mug,n=this.want;return t?.phase==="hold"?`${e?"GIVE him":"E  Hand over"} ${n} (${Math.max(0,Math.ceil(Nd-t.t))}) or ${e?"PUNCH":"F  fight back"}`:t?.phase==="fight"?e?"PUNCH the mugger!":"F  Punch the mugger!":t?.phase==="run"?`He has ${n}! ${e?"PUNCH":"F  Punch"} him to get it back`:this.near()?`${e?"":"E  "}Look in the paper bag`:""}get act(){return this.mug?.phase==="hold"?"GIVE":this.near()?"GRAB":""}get want(){return this.g.save.watch||this.mug?.phase==="run"?"your watch":"$100"}take(){let e=this.g.save;e.watch?e.watch=!1:e.cash-=Math.min(100,e.cash)}lose(e){let t=this.g,n=this.mug;this.had=t.save.watch,this.take(),n.phase="run",n.t=0,n.h.aim=0,t.snd.bad(),t.say(n.h,We(["Pleasure robbing you!","It is a KNOCKOFF?!","Tick tock, sucker!"]),3),t.toast(e,4),t.persist()}had=!0;end(e){let t=this.g;this.mug=null,t.save.mug=!1,t.persist(),e&&t.toast(e,6)}hit(e){let t=this.mug;if(!t||t.h!==e)return!1;let n=this.g;if((t.phase==="come"||t.phase==="hold")&&(t.phase="fight",t.t=0,e.aim=0,e.cool=.25),t.phase==="run"||++t.hits>=3)return!1;let s=Math.atan2(e.x-n.me.x,e.z-n.me.z);return e.x+=Math.sin(s)*.3,e.z+=Math.cos(s)*.3,e.cool=Math.max(e.cool,.2),n.say(e,We(["Ow! That is assault!","My good jaw!","You are supposed to be SCARED!"]),1.6),!0}step(e,t){let n=this.mug,s=this.g,r=s.me;if(!n||n.h!==e)return e.st="flee",e.t=0,null;let o=ui(e,r),a=()=>{e.h=Math.atan2(r.x-e.x,r.z-e.z)};return n.phase==="come"?{x:r.x,z:r.z,sp:o>9?5.6:4.4}:n.phase==="hold"?(a(),e.aim=.3,o>3?{x:r.x,z:r.z,sp:4.2}:null):n.phase==="fight"?o>1.15?{x:r.x,z:r.z,sp:5.4}:(a(),(e.cool-=t)<0&&!r.down&&s.fade<=0&&(e.cool=1.15,e.punch=1,s.snd.punch(),s.harm(15),s.spill(6),r.vx+=Math.sin(e.h)*4,r.vz+=Math.cos(e.h)*4,++n.got>=$x&&this.lose(`He got ${this.want}! Chase him!`)),null):{x:e.x*2-r.x,z:e.z*2-r.z,sp:5.9}}tick(e){let t=this.g,n=t.save,s=t.me;if(t.room||this.sync(),this.sick>0&&(this.sick-=e,t.hurt=Math.max(t.hurt,.5),t.hp>10&&(t.hp-=e*2),this.sick<=0&&t.toast("The sidewalk has stopped singing. You feel okay.",3)),this.after&&t.fade<=0&&(t.toast(this.after,5),this.after=""),t.room)return;if((this.rustle-=e)<0){this.rustle=5+Math.random()*4;let l=this.list.findIndex(c=>!c.got&&ui(c,t.pos)<22);l>=0&&t.sayAt(this.group.children[l].userData.at||={x:this.list[l].x,y:-.9,z:this.list[l].z},"*rustle*")}let r=this.mug;if(!r){if(!n.mug||t.car||s.down||t.panel||t.heat||t.fade>0||t.thief||t.crime.stand||t.crime.arr||t.crime.target||this.sick>0||(this.wait-=e)>0)return;let l=t.hs.filter(h=>(h.st==="walk"||h.st==="drunk")&&!h.veh&&!h.ex&&!h.ko&&ui(h,s)>7&&ui(h,s)<42&&Math.abs(h.y-s.y)<1.5&&t.city.hash.los(h.x,h.z,s.x,s.z));if(!l.length){this.wait=1;return}let c=We(l);c.st="mugger",c.t=0,c.cool=.8,c.robbed=!0,c.asked=!0,this.mug={h:c,phase:"come",t:0,hits:0,got:0};return}r.t+=e;let o=r.h,a=ui(o,s);if(t.fade>0){if(r.phase==="fight"||r.phase==="hold"){let l=this.want;this.take(),this.end(""),this.after=`The mugger got ${l} while you were out cold.`}else r.phase==="run"?this.end(""):(this.mug=null,this.wait=12);o.st="flee",o.t=0,o.aim=0;return}if(o.down){o.aim=0,o.beat=!0;let l=r.phase==="run";l&&(this.had?n.watch=!0:n.cash+=100);let c=n.watch?"watch":"$100";t.crime.karma(4,"beat a mugger"),t.snd.cash(),this.end(l?`You got your ${c} back. He got a nap.`:`You beat the mugger and kept your ${c}.`);return}if(!t.hs.includes(o)){r.phase==="run"?this.end("He got away. That watch was worth $100."):(this.mug=null,this.wait=12);return}if(r.phase==="come"){a<2.3&&!t.car&&!t.panel&&!s.down?(r.phase="hold",r.t=0,t.say(o,n.watch?We(["Nice watch. Mine now.","Watch. Off. Now.","What time is it? Robbery o'clock."]):"No watch? Fine. $100.",5),t.snd.bad(),t.toast(`You are being mugged for ${n.watch?"your $100 watch":"$100"}. Hand it over, or fight.`,5)):(r.t>26||t.car&&r.t>6)&&(o.st="walk",o.block=-1,this.mug=null,this.wait=12);return}if(r.phase==="run"){(a>55||r.t>24)&&(o.st="flee",o.t=0,this.end(this.had?"He got away. That watch was worth $100.":"He got away with $100."));return}if(t.car&&t.car.speed>4&&a>12||a>34){o.st="flee",o.t=0,o.aim=0,this.end(`You got away and kept ${this.want}.`);return}r.phase==="hold"&&(r.t>Nd||a>6.5)&&(r.phase="fight",r.t=0,o.aim=0,o.cool=.4,t.say(o,"Hard way it is!",2))}draw(){let e=this.g.el.view.style,t=Math.min(1,this.sick/3);if(this.sick<=0){e.filter&&(e.filter="",e.transform="");return}let n=this.g.t;e.filter=`hue-rotate(${(Math.sin(n*.9)*55*t).toFixed(0)}deg) saturate(${(1+t*.7).toFixed(2)})`,matchMedia("(prefers-reduced-motion: reduce)").matches||(e.transform=`rotate(${(Math.sin(n*1.1)*2.2*t).toFixed(2)}deg) scale(${(1+t*.09).toFixed(3)})`)}sellNecklace(e){let t=this.g,n=t.save;if(n.gem){if(n.gem--,n.cash+=e,t.snd.cash(),e===qx)for(let s of[300,600,900])setTimeout(()=>t.snd.cash(),s);t.persist(),t.autosave()}}};var Jx=["auto","1","2","3"],Dc=i=>"sin-city-eats-slot-"+i;function Kx(i){try{let e=JSON.parse(localStorage.getItem(Dc(i))||"null");return e&&e.v===1&&e.save&&e.map?e:null}catch{return null}}function pM(){return Object.fromEntries(Jx.map(i=>[i,Kx(i)]))}function mM(i){try{localStorage.removeItem(Dc(i))}catch{}}function jx(i){let e=i.order,t=i.room?.door,n=i.car;return{v:1,when:Date.now(),map:i.map.id,x:t?t.x:i.px,z:t?t.z:i.pz,y:t?.15:i.py,h:n?n.h:i.me.h,hp:Math.max(20,i.hp),heat:i.heat,car:n?{t:n.s.id,c:n.color,hp:Math.max(15,n.hp),own:i.save.cars.indexOf(n.own)}:null,partners:i.partners.map(s=>fd(s)),save:JSON.parse(JSON.stringify(i.save)),order:e&&e.stage!=="offer"?{shop:e.shop.r.name,food:e.food,c:e.c,to:{x:e.to.x,z:e.to.z,y:e.to.y},stage:e.stage,time:e.time,limit:e.limit,pay:e.pay,q:e.q,temp:e.temp,roof:e.roof,dist:e.dist,club:e.club}:null}}function gM(i,e){try{return localStorage.setItem(Dc(e),JSON.stringify(jx(i))),!0}catch{return!1}}async function yM(i,e){await i.load(e.map),i.save={...i.blank(),...e.save},i.applyLook(),i.persist(),i.hp=e.hp,i.heat=e.heat,i.eta=15,i.scene={x:e.x,z:e.z};let t=i.city,n=i.me,s=!!e.car&&["heli","plane"].includes(Da[e.car.t]?.kind),r=e.car&&!s?0:e.y,o=e.x,a=e.z;!e.car&&t.hash.solid(o,r+1,a)&&(o=t.shops[0].x,a=t.shops[0].z),n.place(o,a,t.height(o,a,r+.4)),n.h=i.yaw=e.h;for(let c of i.vs)c.s.id!=="beater"&&Math.hypot(c.x-o,c.z-a)<14&&(c.keep?c.x+=28:c.life=999);if(i.vs=i.vs.filter(c=>c.life>900&&!c.keep?(i.e.scene.remove(c.root),i.hs=i.hs.filter(h=>h.veh!==c),!1):!0),e.car&&Da[e.car.t]){let c=i.add(e.car.t,e.car.c);c.hp=e.car.hp,c.own=i.save.cars[e.car.own??-1]||null,c.place(o,a,e.h,s?e.y:0),c.plane&&e.y>3&&(c.f=36),i.board(c)}for(let c of e.partners||(e.partner?[e.partner]:[]))pd(i,c);let l=e.order;if(l){let c=t.shops.find(f=>f.r.name===l.shop),h=l.club&&t.club?[{...t.club,y:.17}]:l.roof?t.roofs:[...t.fronts,...t.roofs],u=h.slice().sort((f,d)=>Math.hypot(f.x-l.to.x,f.z-l.to.z)-Math.hypot(d.x-l.to.x,d.z-l.to.z))[0];if(c&&u){let f=[...Hc,...Gc,...Vc].find(d=>d.who===l.c.who)||l.c;i.order={...l,shop:c,c:f,to:u,ttl:0},n.carry=l.stage==="deliver",i.thiefT=20}}i.paintOrder(),i.world.sky(!0),i.phone.badge(),i.play(),i.toast("Welcome back. Right where you left it.",3)}export{Qx as a,e_ as b,n_ as c,i_ as d,Hc as e,Gc as f,Vc as g,s_ as h,r_ as i,o_ as j,a_ as k,l_ as l,c_ as m,u_ as n,Wc as o,Zd as p,d_ as q,f_ as r,p_ as s,m_ as t,g_ as u,l1 as v,c1 as w,h1 as x,hx as y,u1 as z,d1 as A,hi as B,id as C,rd as D,ad as E,vs as F,f1 as G,od as H,p1 as I,Ah as J,Yt as K,Ft as L,Hn as M,dr as N,$h as O,Zh as P,Jh as Q,Kh as R,jh as S,Qh as T,eu as U,us as V,Dt as W,ct as X,Ma as Y,he as Z,nn as _,L as $,it as aa,En as ba,Je as ca,Et as da,De as ea,Ot as fa,Nt as ga,Ne as ha,mt as ia,st as ja,Fe as ka,mu as la,dn as ma,zt as na,ot as oa,ml as pa,gl as qa,zn as ra,ao as sa,yl as ta,uo as ua,_l as va,ri as wa,vl as xa,Ie as ya,sn as za,po as Aa,wl as Ba,or as Ca,El as Da,ar as Ea,lr as Fa,et as Ga,Ut as Ha,Tl as Ia,Al as Ja,vt as Ka,Rl as La,Il as Ma,Ll as Na,ur as Oa,Nl as Pa,Ul as Qa,Ta as Ra,Wu as Sa,ft as Ta,vr as Ua,Pt as Va,Pn as Wa,We as Xa,Xn as Ya,bc as Za,Mn as _a,ht as $a,j as ab,xs as bb,Mc as cb,tx as db,Fi as eb,_s as fb,Ku as gb,an as hb,ed as ib,y1 as jb,mx as kb,x1 as lb,_1 as mb,v1 as nb,b1 as ob,M1 as pb,Oi as qb,gt as rb,cd as sb,D1 as tb,ud as ub,vx as vb,N1 as wb,Ex as xb,Ax as yb,B1 as zb,dd as Ab,k1 as Bb,md as Cb,Da as Db,Sd as Eb,wd as Fb,X1 as Gb,bd as Hb,Md as Ib,Ed as Jb,Bx as Kb,Td as Lb,Rd as Mb,eM as Nb,tM as Ob,nM as Pb,Cd as Qb,Na as Rb,Wx as Sb,Id as Tb,Pd as Ub,Xx as Vb,Dd as Wb,qx as Xb,cM as Yb,Ud as Zb,Jx as _b,pM as $b,mM as ac,gM as bc,yM as cc};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
