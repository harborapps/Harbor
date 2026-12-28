// Final picture pass: contact shadows, sun haze, soft highlight glow and film colour, all in one draw.
class Post{constructor(gl){this.gl=gl;this.on=gl.capabilities.isWebGL2;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.scene=new THREE.Scene();
    this.m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:null},d:{value:null},px:{value:new THREE.Vector2()},nf:{value:new THREE.Vector2()},tn:{value:new THREE.Vector2()},cw:{value:new THREE.Matrix4()},sd:{value:V(0,1,0)},sc:{value:C('#fff')},gl:{value:0},fd:{value:.002},ao:{value:1},sat:{value:1}},
      vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`varying vec2 u;uniform sampler2D t;uniform highp sampler2D d;uniform vec2 px,nf,tn;uniform mat4 cw;uniform vec3 sd,sc;uniform float gl,fd,ao,sat;
float lin(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
vec3 vp(vec2 p){float z=lin(p);return vec3((p*2.-1.)*tn*z,-z);}
void main(){vec3 c=texture2D(t,u).rgb;float z=lin(u);
vec3 b=textureLod(t,u,2.5).rgb*.45+textureLod(t,u,4.).rgb*.35+textureLod(t,u,5.5).rgb*.2;
if(ao>0.&&z>.9&&z<70.){vec3 P=vp(u),N=normalize(cross(dFdx(P),dFdy(P)));float a=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),R=clamp(.42/(z*tn.y*2.),px.y*2.,.09),s=0.;
for(int i=0;i<8;i++){float q=(float(i)+.5)/8.,an=a+float(i)*2.4;vec2 o=vec2(cos(an)*tn.y/tn.x,sin(an))*R*sqrt(q);vec3 v=vp(u+o)-P;float l=dot(v,v);s+=max(0.,dot(v,N)-.012*z*.2-.01)/(l+.02)*step(l,.8);}
c*=1.-clamp(s*.05*ao,0.,.5)*(1.-smoothstep(35.,70.,z));}
vec3 w=normalize((cw*vec4((u*2.-1.)*tn,-1.,0.)).xyz);float s=max(dot(w,sd),0.),f=1.-exp(-min(z,900.)*(fd*.7+.0006));
c+=sc*gl*f*(pow(s,5.)*.22+pow(s,40.)*.2);c+=max(b-.95,0.)*.25;c=mix(c,b,.02);
float y=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(y),c,sat);c*=mix(vec3(.93,.98,1.06),vec3(1.04,1.,.94),smoothstep(.02,.6,y));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*gl_FragColor.rgb*(3.-2.*gl_FragColor.rgb),.42);
gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/180.;}`});
    const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.m);q.frustumCulled=false;this.scene.add(q)}
  size(){const s=this.gl.getDrawingBufferSize(new THREE.Vector2());if(this.rt&&this.rt.width===s.x&&this.rt.height===s.y)return;this.rt?.dispose();this.rt?.depthTexture?.dispose();const r=this.rt=new THREE.WebGLRenderTarget(s.x,s.y,{type:THREE.HalfFloatType,samples:this.samples??4,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});r.depthTexture=new THREE.DepthTexture(s.x,s.y,THREE.UnsignedIntType);this.m.uniforms.px.value.set(1/s.x,1/s.y)}
  render(scene,cam,w){if(!this.on){this.gl.render(scene,cam);return}this.size();const u=this.m.uniforms;this.gl.setRenderTarget(this.rt);this.gl.render(scene,cam);this.gl.setRenderTarget(null);const a=Math.tan(cam.fov*DEG/2);u.t.value=this.rt.texture;u.d.value=this.rt.depthTexture;u.nf.value.set(cam.near,cam.far);u.tn.value.set(a*cam.aspect,a);u.cw.value.copy(cam.matrixWorld);u.sd.value.copy(w.sunDir);u.sc.value.copy(w.skyU.sun.value);u.gl.value=w.skyU.glow.value;u.fd.value=w.scene.fog.density;u.sat.value=w.snowy?.86:.9;this.gl.render(this.scene,this.cam)}}
