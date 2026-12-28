// Turns the 3D picture into an oil painting: strokes that follow the edges, raised paint, canvas and varnish.
import*as THREE from'three';
const V=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const quad=f=>new THREE.ShaderMaterial({vertexShader:V,fragmentShader:f,depthTest:false,depthWrite:false,uniforms:{}});
export class Paint{
  constructor(gl){this.gl=gl;const half=gl.extensions.has('EXT_color_buffer_half_float')||gl.extensions.has('EXT_color_buffer_float');
    const rt=(t,d)=>new THREE.WebGLRenderTarget(4,4,{type:t,depthBuffer:d,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false});
    this.a=rt(half?THREE.HalfFloatType:THREE.UnsignedByteType,true);this.b=rt(half?THREE.HalfFloatType:THREE.UnsignedByteType,false);this.f=rt(half?THREE.HalfFloatType:THREE.UnsignedByteType,false);
    this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.sc=new THREE.Scene();this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);this.q.frustumCulled=false;this.sc.add(this.q);
    // which way the edges run, smoothed
    this.flow=quad(`uniform sampler2D t;uniform vec2 px;varying vec2 v;float L(vec2 o){vec3 c=texture2D(t,v+o*px).rgb;c=c/(c+.6);return dot(c,vec3(.3,.59,.11));}
      void main(){vec3 s=vec3(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j))*3.;float gx=L(o+vec2(1.5,0.))-L(o-vec2(1.5,0.)),gy=L(o+vec2(0.,1.5))-L(o-vec2(0.,1.5));s+=vec3(gx*gx,gy*gy,gx*gy);}
      gl_FragColor=vec4(s*2.+vec3(0.,0.,.5),1.);}`);
    // Kuwahara filter with its window stretched along the flow
    this.oil=quad(`uniform sampler2D t,f;uniform vec2 px;uniform float R;varying vec2 v;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
      vec2 wb;vec3 g(vec2 o){vec3 c=texture2D(t,v+(o+wb)*px).rgb;return c;}
      void main(){vec2 Q=v/px/R;wb=(vec2(n(Q*.55),n(Q*.55+37.))-.5)*R*.8+(vec2(n(Q*1.7+9.),n(Q*1.7+71.))-.5)*R*.28;vec3 s=texture2D(f,v).rgb;s.z-=.5;float d=sqrt((s.x-s.y)*(s.x-s.y)+4.*s.z*s.z),a=.5*atan(2.*s.z,s.x-s.y)+1.5708;float wild=(n(v/px/26.)-.5)*3.2;a=mix(wild,a,smoothstep(.0006,.012,d));
        vec2 u=vec2(cos(a),sin(a)),w=vec2(-u.y,u.x);float A=R*1.75,B=R*.62;vec4 best=vec4(0.,0.,0.,9.);vec3 sum=vec3(0.);float tw=0.;
        for(int k=0;k<4;k++){float sx=k==0||k==3?1.:-1.,sy=k<2?1.:-1.;vec3 m=vec3(0.),m2=vec3(0.);
          for(int j=0;j<=2;j++)for(int i=0;i<=3;i++){vec2 o=u*(float(i)/3.*A*sx)+w*(float(j)/2.*B*sy);vec3 c=g(o);c=c/(c+1.);m+=c;m2+=c*c;}
          m/=12.;m2=abs(m2/12.-m*m);float e=m2.r+m2.g+m2.b;float q=1./(1.+pow(e*900.,2.));q=max(q,1e-5);sum+=m*q;tw+=q;}
        vec3 c=sum/tw;gl_FragColor=vec4(c,a);}`);
    // raised paint, canvas weave, old varnish
    this.fin=quad(`uniform sampler2D t;uniform vec2 px,res;uniform float dpr,fade,dark,time;uniform vec3 tint;uniform vec2 focus;varying vec2 v;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
      vec3 S(vec2 o){return texture2D(t,v+o*px).rgb;}float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
      void main(){vec4 s=texture2D(t,v);vec3 c=s.rgb;float a=s.a;vec2 P=v*res/dpr,u=vec2(cos(a),sin(a));
        float br=(n(vec2(dot(P,u)*.06,dot(P,vec2(-u.y,u.x))*.62))-.5)*.65+(n(vec2(dot(P,u)*.10+9.,dot(P,vec2(-u.y,u.x))*1.35))-.5)*.35;float dabn=n(P*.055)*.6+n(P*.13+5.)*.4-.5;                       // bristle marks along the stroke
        float gx=L(S(vec2(1.,0.)))-L(S(vec2(-1.,0.))),gy=L(S(vec2(0.,1.)))-L(S(vec2(0.,-1.)));
        float rel=clamp((gx*-.7+gy*.7)*1.15,-.09,.11)+br*.17*(.35+L(c));                    // light from the upper left
        c=c/(1.0001-min(c,vec3(.985)));c*=1.+rel*1.6;c*=1.+dabn*.16;c=mix(c,c*vec3(1.07,1.,.9),clamp(dabn*2.2,-1.,1.)*.5);
        c=c*tint;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
        vec2 k=P*2.2;float weave=(sin(k.x)*sin(k.y)*.5+sin(k.x*.5+k.y*.5)*.12);c+=weave*.016*(1.-L(c)*.5);
        float g=L(c);c=mix(vec3(g),c,.97-.2*smoothstep(.12,.42,c.r-max(c.g,c.b)));c=mix(c,c*vec3(1.05,1.,.88),.55);
        vec2 q=v-.5;float vg=1.-smoothstep(.28,.86,length(q*vec2(.92,1.05)))*.62;c*=vg;
        c=mix(vec3(.075,.066,.058),c,fade);gl_FragColor=vec4(c,1.);}`);
    this.q.material=this.flow}
  size(w,h,dpr,scale){this.w=w;this.h=h;const W=Math.max(8,Math.round(w*dpr*scale)),H=Math.max(8,Math.round(h*dpr*scale));this.a.setSize(W,H);this.b.setSize(W,H);this.f.setSize(W>>1,H>>1);this.W=W;this.H=H;this.dpr=dpr}
  pass(m,u,to){for(const k in u)(m.uniforms[k]??=({value:null})).value=u[k];this.q.material=m;this.gl.setRenderTarget(to);this.gl.render(this.sc,this.cam)}
  render(scene,cam,{fade=1,tint,time=0,plain=false}={}){const px=new THREE.Vector2(1/this.W,1/this.H);this.gl.setRenderTarget(this.a);this.gl.clear();this.gl.render(scene,cam);
    this.pass(this.flow,{t:this.a.texture,px},this.f);this.pass(this.oil,{t:this.a.texture,f:this.f.texture,px,R:Math.max(2.4,this.H/210)},this.b);
    this.pass(this.fin,{t:this.b.texture,px,res:new THREE.Vector2(this.w*this.dpr,this.h*this.dpr),dpr:this.dpr,fade,time,tint:tint||new THREE.Vector3(1,1,1)},null)}
}
