import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{n as t,o as n}from"./react-DFYhHDqz.js";import{B as r,D as i,E as a,N as o,P as s,R as c,Y as l,at as u,bt as d,ut as f,w as p,yt as m}from"./three-BlI7gxvR.js";import{E as h,O as g,S as _,l as v,w as y,x as b,y as x}from"./index-C4_BlL0Y.js";import{a as S,i as C,n as w,r as T,t as E}from"./bridge-C8aF27o5.js";import{t as D}from"./state-gqoqmEL6.js";import{n as O,r as k}from"./timeline-BEtpEIqO.js";var A=e(n(),1),j=e=>({pos:new Float32Array(e*3),col:new Float32Array(e*3),nrm:new Float32Array(e*3)});function M(e){let t=e>>>0||1;return()=>(t=Math.imul(t^t>>>15,1|t)+0x6d2b79f5>>>0)/4294967296}var N=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,P=new WeakMap;function F(e){let t=e?.image;if(!e||!t)return null;if(P.has(t))return P.get(t);let n=t.videoWidth||t.width||0,r=t.videoHeight||t.height||0;if(!n||!r||t.readyState!==void 0&&t.readyState<2)return null;let i=Math.max(8,Math.round(256*r/n)),a=document.createElement(`canvas`);a.width=256,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});if(!o)return null;try{o.drawImage(t,0,0,256,i)}catch{return P.set(t,null),null}let s;try{s=o.getImageData(0,0,256,i).data}catch{return P.set(t,null),null}let c=e.flipY,l=(e,t,n)=>{e-=Math.floor(e),t-=Math.floor(t);let r=Math.min(255,Math.floor(e*256)),a=(Math.min(i-1,Math.floor((c?1-t:t)*i))*256+r)*4;return n.setRGB(N(s[a]/255),N(s[a+1]/255),N(s[a+2]/255)),!0};return P.set(t,l),l}function I(e){let t=e;if(t.map)return t.map;let n=t.uniforms;if(n)for(let e of[`a`,`map`,`tex`,`uMap`]){let t=n[e]?.value;if(t&&t.isTexture)return t}return null}function L(e,t){return!!(!t||t.visible===!1||t.blending===2||t.transparent&&t.opacity<.08)}function R(e,t,n=1){e.updateWorldMatrix(!0,!0);let r=new l().copy(e.matrixWorld).invert(),i=new l,a=[],o=[],s=[],u=new d,f=new d,p=new d,h=new d,g=new d;if(e.traverseVisible(e=>{let t=e;if(!t.isMesh||!t.layers.isEnabled(0)||!t.geometry||t.userData.decal)return;let n=t.geometry,c=n.attributes.position;if(!c)return;let l=Array.isArray(t.material)?t.material:[t.material];i.multiplyMatrices(r,t.matrixWorld);let d=new Float32Array(c.count*3);for(let e=0;e<c.count;e++)u.fromBufferAttribute(c,e).applyMatrix4(i),d[e*3]=u.x,d[e*3+1]=u.y,d[e*3+2]=u.z;let m=n.index,_=m?m.count/3:c.count/3,v=new Uint32Array(_*3),y=new Uint8Array(_);for(let e=0;e<_;e++)for(let t=0;t<3;t++)v[e*3+t]=m?m.getX(e*3+t):e*3+t;if(n.groups.length&&l.length>1)for(let e of n.groups)for(let t=Math.floor(e.start/3);t<Math.min(_,Math.floor((e.start+e.count)/3));t++)y[t]=e.materialIndex??0;let b=a.length;a.push({mesh:t,mats:l,pos:d,uv:n.attributes.uv??null,col:n.attributes.color??null,tris:v,mat:y});for(let e=0;e<_;e++){if(L(t,l[y[e]]??l[0]))continue;let n=v[e*3]*3,r=v[e*3+1]*3,i=v[e*3+2]*3;u.set(d[n],d[n+1],d[n+2]),f.set(d[r],d[r+1],d[r+2]),p.set(d[i],d[i+1],d[i+2]);let a=h.subVectors(f,u).cross(g.subVectors(p,u)).length()/2;a<=1e-9||(o.push(a),s.push([b,e]))}}),!o.length)return null;let _=new Float64Array(o.length),v=0;for(let e=0;e<o.length;e++)v+=o[e],_[e]=v;let y=j(t),b=M(n),x=new c,S=new c,C=new m,w=new m,T=new m,E=new m;for(let e=0;e<t;e++){let t=b()*v,n=0,r=_.length-1;for(;n<r;){let e=n+r>>1;_[e]<t?n=e+1:r=e}let[i,o]=s[n],c=a[i],l=c.tris[o*3],d=c.tris[o*3+1],m=c.tris[o*3+2];u.fromArray(c.pos,l*3),f.fromArray(c.pos,d*3),p.fromArray(c.pos,m*3);let D=Math.sqrt(b()),O=b(),k=1-D,A=D*(1-O),j=D*O;y.pos[e*3]=u.x*k+f.x*A+p.x*j,y.pos[e*3+1]=u.y*k+f.y*A+p.y*j,y.pos[e*3+2]=u.z*k+f.z*A+p.z*j,h.subVectors(f,u).cross(g.subVectors(p,u)).normalize(),y.nrm[e*3]=h.x,y.nrm[e*3+1]=h.y,y.nrm[e*3+2]=h.z;let M=c.mats[c.mat[o]]??c.mats[0],N=M.color;x.setRGB(.8,.78,.74),N&&N.isColor&&x.copy(N);let P=F(I(M));P&&c.uv&&(w.fromBufferAttribute(c.uv,l),T.fromBufferAttribute(c.uv,d),E.fromBufferAttribute(c.uv,m),C.set(w.x*k+T.x*A+E.x*j,w.y*k+T.y*A+E.y*j),P(C.x,C.y,S)&&(N?x.multiply(S):x.copy(S))),c.col&&(S.fromBufferAttribute(c.col,l),x.multiply(S)),y.col[e*3]=x.r,y.col[e*3+1]=x.g,y.col[e*3+2]=x.b}return y}async function z(e,t,n,r,i=7){try{await document.fonts.load(`400 300px "Instrument Serif"`)}catch{}let a=document.createElement(`canvas`),o=a.getContext(`2d`,{willReadFrequently:!0});o.font=`400 360px "Instrument Serif", Georgia, serif`;let s=o.measureText(e),l=Math.ceil(s.width+108);a.width=l,a.height=450,o.font=`400 360px "Instrument Serif", Georgia, serif`,o.fillStyle=`#fff`,o.textBaseline=`alphabetic`,o.textAlign=`center`,o.fillText(e,l/2,351);let u=o.getImageData(0,0,l,450).data,d=[],f=[],p=(e,t)=>e<0||t<0||e>=l||t>=450?0:u[(t*l+e)*4+3],m=l,h=0,g=450,_=0;for(let e=0;e<450;e+=1)for(let t=0;t<l;t+=1)p(t,e)<140||(m=Math.min(m,t),h=Math.max(h,t),g=Math.min(g,e),_=Math.max(_,e),(p(t+4,e)<60||p(t-4,e)<60||p(t,e+4)<60||p(t,e-4)<60?f:d).push(e*l+t));let v=n/Math.max(1,h-m),y=(m+h)/2,b=(g+_)/2,x=j(t),S=M(i),C=new c(`#F4EADB`),w=new c(`#E9BE72`),T=new c(`#FFD9A0`),E=new c;for(let e=0;e<t;e++){let t=S()<.34&&f.length?f:d.length?d:f,i=t[Math.floor(S()*t.length)],a=i%l+S(),o=Math.floor(i/l)+S();x.pos[e*3]=(a-y)*v,x.pos[e*3+1]=r-(o-b)*v,x.pos[e*3+2]=(S()-.5)*.05*n/3,x.nrm[e*3+2]=1;let s=S();E.copy(s<.72?C:s<.93?w:T),x.col[e*3]=E.r,x.col[e*3+1]=E.g,x.col[e*3+2]=E.b}return{shape:x,w:(h-m)*v,h:(_-g)*v}}function B(e,t,n,r,i=3){let a=j(e),o=M(i);for(let i=0;i<e;i++){let e=o()*Math.PI*2,s=o()**.6;a.pos[i*3]=Math.cos(e)*s*t*.9+(o()-.5)*t*.3,a.pos[i*3+1]=r+Math.sin(e)*s*n*1.6+(o()-.5)*n*.4,a.pos[i*3+2]=(o()-.5)*t*.6,a.col[i*3]=.95,a.col[i*3+1]=.86,a.col[i*3+2]=.7,a.nrm[i*3+1]=1}return a}function ee(e,t,n=.42,r=5){let i=new c(t),a=new c(`#F4EADB`),o=new c,s={h:0,s:0,l:0},l=M(r);for(let t=0;t<e.col.length/3;t++){o.setRGB(e.col[t*3],e.col[t*3+1],e.col[t*3+2]),o.getHSL(s),o.setHSL(s.h,Math.min(1,s.s*1.1),.3+Math.min(s.l,.8)*.36),o.lerp(i,n),l()<.1&&o.lerp(a,.7);let r=o.r*.2126+o.g*.7152+o.b*.0722;r>.4&&o.multiplyScalar(.4/r),e.col[t*3]=o.r,e.col[t*3+1]=o.g,e.col[t*3+2]=o.b}return e}function te(e,t,n,r){let i=j(n),a=[],o=e.length,s=Math.floor(n/o),c=r?1.05:1.15,l=r?.18:.32,u=[];if(r)[[0,1,2],[3,4]].forEach((e,t)=>e.forEach((n,r)=>u[n]={x:(r-(e.length-1)/2)*(1+l),y:(1-t)*(c+.62)}));else for(let e=0;e<o;e++)u[e]={x:(e-(o-1)/2)*(1+l),y:0};let f=new d,p=0;for(let r=0;r<o;r++){let l=e[r],d=r===o-1?n-p:s,m=l.pos.length/3,h=Math.cos(t[r]),g=Math.sin(t[r]),_=1/0,v=-1/0,y=1/0,b=-1/0,x=1/0,S=-1/0;for(let e=0;e<m;e++){f.fromArray(l.pos,e*3);let t=f.x*h+f.z*g,n=-f.x*g+f.z*h;_=Math.min(_,t),v=Math.max(v,t),y=Math.min(y,f.y),b=Math.max(b,f.y),x=Math.min(x,n),S=Math.max(S,n)}let C=Math.min(.92/(v-_),c*.92/(b-y)),w=u[r];a.push({x:w.x,y:w.y,w:(v-_)*C,h:(b-y)*C});for(let e=0;e<d;e++){let t=Math.floor(e/d*m+e*7919%13/13*(m/d))%m;f.fromArray(l.pos,t*3);let n=f.x*h+f.z*g,r=-f.x*g+f.z*h,a=p+e;i.pos[a*3]=w.x+(n-(_+v)/2)*C,i.pos[a*3+1]=w.y+(f.y-y)*C,i.pos[a*3+2]=(r-(x+S)/2)*C;let o=l.nrm[t*3],s=l.nrm[t*3+2];i.nrm[a*3]=o*h+s*g,i.nrm[a*3+1]=l.nrm[t*3+1],i.nrm[a*3+2]=-o*g+s*h,i.col[a*3]=l.col[t*3],i.col[a*3+1]=l.col[t*3+1],i.col[a*3+2]=l.col[t*3+2]}p+=d}return{shape:i,cells:a,w:r?3+2*l:+o+(o-1)*l,h:r?2*c+.62:c}}function V(e,t,n=13){let r=M(n),i=e.pos.length/3,a=1/0,o=-1/0;for(let t=0;t<i;t++)a=Math.min(a,e.pos[t*3+1]),o=Math.max(o,e.pos[t*3+1]);let s=new Float32Array(i),c=new Uint32Array(i);for(let n=0;n<i;n++)s[n]=(e.pos[n*3+1]-a)/Math.max(1e-6,o-a)+(r()-.5)*t,c[n]=n;c.sort((e,t)=>s[e]-s[t]);let l=j(i);for(let t=0;t<i;t++)for(let[n,r]of[[e.pos,l.pos],[e.col,l.col],[e.nrm,l.nrm]])r[t*3]=n[c[t]*3],r[t*3+1]=n[c[t]*3+1],r[t*3+2]=n[c[t]*3+2];return l}var ne=`
attribute vec3 aTo;
attribute vec3 aCF;
attribute vec3 aCT;
attribute vec3 aNF;
attribute vec4 aRnd;
uniform float uMix, uLift, uFlow, uTime, uDust, uAlpha, uPR, uSize, uRef, uReduce, uBright, uAspect, uMouseK, uSpin;
uniform vec2 uMouse;
varying vec3 vCol;
varying float vA;

vec3 mod289(vec3 x) { return x - floor(x * (1. / 289.)) * 289.; }
vec4 mod289(vec4 x) { return x - floor(x * (1. / 289.)) * 289.; }
vec4 permute(vec4 x) { return mod289(((x * 34.) + 1.) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - .85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1. / 6., 1. / 3.);
  const vec4 D = vec4(0., .5, 1., 2.);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1. - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(i.z + vec4(0., i1.z, i2.z, 1.)) + i.y + vec4(0., i1.y, i2.y, 1.)) + i.x + vec4(0., i1.x, i2.x, 1.));
  float n_ = .142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49. * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7. * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1. - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2. + 1.;
  vec4 s1 = floor(b1) * 2. + 1.;
  vec4 sh = -step(h, vec4(0.));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.);
  m = m * m;
  return 42. * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
vec3 snoise3(vec3 x) {
  return vec3(snoise(x), snoise(vec3(x.y - 19.1, x.z + 33.4, x.x + 47.2)), snoise(vec3(x.z + 74.2, x.x - 124.5, x.y + 99.4)));
}
vec3 curl(vec3 p) {
  const float e = .1;
  vec3 dx = vec3(e, 0., 0.), dy = vec3(0., e, 0.), dz = vec3(0., 0., e);
  vec3 x0 = snoise3(p - dx), x1 = snoise3(p + dx);
  vec3 y0 = snoise3(p - dy), y1 = snoise3(p + dy);
  vec3 z0 = snoise3(p - dz), z1 = snoise3(p + dz);
  return vec3(y1.z - y0.z - z1.y + z0.y, z1.x - z0.x - x1.z + x0.z, x1.y - x0.y - y1.x + y0.x) / (2. * e);
}

void main() {
  // each mote sets off a little after the last, so the shape pours rather than jumps
  float st = aRnd.x * .45;
  float e = smoothstep(st, st + .55, uMix);
  e = mix(e, step(.5, uMix), uReduce);
  vec3 p = mix(position, aTo, e);
  float fl = sin(3.14159 * e) * (1. - uReduce);

  // lifting off the surface it's leaving, before it goes
  p += aNF * uLift * (1. - e) * (.01 + aRnd.y * .045) * (1. - uReduce);

  if (fl > .001) {
    // carried on curl noise, and turned about the middle like dust in a slow eddy
    vec3 q = p * .85 + vec3(0., -uTime * .05, uTime * .03);
    p += curl(q) * fl * uFlow * (.55 + aRnd.w * .9) * .22;
    float ang = fl * (.7 + aRnd.z * .8) * uSpin;
    float cs = cos(ang), sn = sin(ang);
    p.xz = mat2(cs, sn, -sn, cs) * p.xz;
    p.y += fl * (aRnd.y - .35) * .18 * uSpin;
  }
  // a slow drift, so even a settled shape breathes
  p += snoise3(position * 2.2 + vec3(uTime * .09, uTime * .07, 0.)) * .0045 * (1. - uReduce);

  vec4 mv = modelViewMatrix * vec4(p, 1.);

  // the pointer parts the motes in the plane of the screen
  vec4 clip = projectionMatrix * mv;
  vec2 ndc = clip.xy / clip.w;
  vec2 d = (ndc - uMouse) * vec2(uAspect, 1.);
  float r = length(d);
  float k = uMouseK * smoothstep(.2, 0., r) * (1. - uReduce);
  vec2 push = d / max(r, 1e-4) * k * (.035 + aRnd.y * .03);
  mv.x += push.x / uAspect * (-mv.z) / projectionMatrix[0][0];
  mv.y += push.y * (-mv.z) / projectionMatrix[1][1];
  gl_Position = projectionMatrix * mv;

  gl_PointSize = uSize * (.5 + aRnd.y * .9) * uPR * clamp(uRef / -mv.z, .35, 2.5);

  // a faint twinkle; a tenth of the motes stay on as a shimmer while the real piece is out
  float tw = .74 + .26 * sin(uTime * (.9 + aRnd.z * 2.2) + aRnd.w * 40.);
  float sh = step(aRnd.w, .07) * clamp(uDust / .06, 0., 1.);
  float full = clamp((uDust - .06) / .94, 0., 1.);
  float a = mix(sh * .35 * tw, tw, full);
  // a little brighter when the pointer has just stirred them, and in flight
  a *= 1. + k * .6 + fl * .25;
  // in the crossfade (reduced motion) the dust dips out and back
  a *= mix(1., abs(uMix - .5) * 2., uReduce);
  vA = a * uAlpha;
  vCol = mix(aCF, aCT, e) * uBright;
}
`,re=`
varying vec3 vCol;
varying float vA;
void main() {
  float d = length(gl_PointCoord - .5);
  float a = smoothstep(.5, .08, d);
  a *= a;
  if (a * vA < .002) discard;
  gl_FragColor = vec4(vCol, a * vA);
}
`,ie=t(),ae=[`#FFB45A`,`#A9D98F`,`#E7A27C`,`#9DBDF0`,`#EDC26A`],H=[`#0B0A0C`,`#120C09`,`#0A100C`,`#1A1411`,`#0A0E15`,`#0C1020`,`#0B0A0C`],U=[.55,.55,.6,1.15,.6,.55,.55],oe=[-.28,.22,.42,.38,0],W=[{size:2.3,bright:1.6,glow:1},{size:1.85,bright:1.25,glow:.55},{size:1.85,bright:1.25,glow:.55},{size:1.7,bright:1.05,glow:.4},{size:1.85,bright:1.2,glow:.55},{size:1.85,bright:1.25,glow:.55},{size:2,bright:1.35,glow:.8}],se={fx:.69,fy:.5,rw:.5,rh:.78},ce={fx:.5,fy:.3,rw:.94,rh:.42},le={fx:.5,fy:.43,rw:.74,rh:.4},ue={fx:.5,fy:.4,rw:.86,rh:.2},de={fx:.5,fy:.5,rw:.84,rh:.36},fe={fx:.5,fy:.5,rw:.86,rh:.48},G=30,pe=e=>Math.min(1,Math.max(0,(e-.2)/.6));function me(e,t,n,r,i,a){let o=Math.tan(a/2);return Math.max(t/2/(o*r),e/2/(o*i*n))}var K={width:3.4,cy:.8};function q(){let e=i(e=>e.camera),t=i(e=>e.size),n=i(e=>e.gl),l=h(e=>e.ready),j=(0,A.useMemo)(()=>x(),[]),M=j?16e3:38e3,N=(0,A.useMemo)(b,[]),P=(0,A.useRef)([null,null,null,null,null,null,null]),F=(0,A.useRef)({w:K.width,h:1}),I=(0,A.useRef)([]),L=(0,A.useRef)({w:6,h:1.2,narrow:j}),q=(0,A.useMemo)(()=>B(M,K.width*.8,.5,K.cy),[M]);(0,A.useEffect)(()=>{let e=!1;return z(`Skylar`,M,K.width,K.cy).then(({shape:t,w:n,h:r})=>{e||(P.current[0]=V(t,.5),F.current={w:n,h:r})}),()=>{e=!0}},[M]);let he=(0,A.useRef)(0);(0,A.useEffect)(()=>{if(!l)return;let e=!1,t=0,n=()=>{if(e)return;let r=P.current.slice(1,6),i=!1;for(let e=0;e<5;e++){if(r[e])continue;let t=T[e]?.children[0]?.children[0];if(!t||!w[e]){i=!0;continue}let n=R(t,M,11+e);n?P.current[e+1]=V(ee(n,ae[e],.38,e+3),.35,20+e):i=!0}i?++he.current<40&&(t=window.setTimeout(n,250)):ge()};return t=window.setTimeout(n,700),()=>{e=!0,clearTimeout(t)}},[l,M]);let ge=()=>{let e=P.current.slice(1,6);if(e.some(e=>!e))return;let n=x(t.width,t.height),r=te(e,oe,M,n);P.current[6]=V(r.shape,.35,31),I.current=r.cells,L.current={w:r.w,h:r.h,narrow:n},D.ready=!0};(0,A.useEffect)(()=>{let e=x(t.width,t.height);P.current[6]&&e!==L.current.narrow&&ge()});let _e=(0,A.useMemo)(()=>{let e=new s,t=new Float32Array(M*4),n=12345,i=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<M*4;e++)t[e]=i();e.setAttribute(`position`,new o(q.pos.slice(),3)),e.setAttribute(`aTo`,new o(q.pos.slice(),3)),e.setAttribute(`aCF`,new o(q.col.slice(),3)),e.setAttribute(`aCT`,new o(q.col.slice(),3)),e.setAttribute(`aNF`,new o(q.nrm.slice(),3)),e.setAttribute(`aRnd`,new o(t,4));for(let t of[`position`,`aTo`,`aCF`,`aCT`,`aNF`])e.attributes[t].setUsage(r);return e},[M,q]),ve=(0,A.useMemo)(()=>new f({vertexShader:ne,fragmentShader:re,uniforms:{uMix:{value:0},uLift:{value:0},uFlow:{value:.32},uTime:{value:0},uDust:{value:1},uAlpha:{value:0},uPR:{value:1},uSize:{value:2.2},uRef:{value:6},uReduce:{value:+!!N},uBright:{value:1.6},uMouse:{value:new m(9,9)},uMouseK:{value:0},uAspect:{value:1},uSpin:{value:1}},transparent:!0,depthWrite:!1,depthTest:!0,blending:2}),[N]),ye=(0,A.useRef)(``),be=(e,t,n)=>{if(ye.current===n)return;ye.current=n;let r=_e.attributes;r.position.array.set(e.pos),r.aTo.array.set(t.pos),r.aCF.array.set(e.col),r.aCT.array.set(t.col),r.aNF.array.set(e.nrm);for(let e of[`position`,`aTo`,`aCF`,`aCT`,`aNF`])r[e].needsUpdate=!0},J=(0,A.useMemo)(()=>({}),[]),Y=(0,A.useMemo)(()=>({w:1,h:1,cy:0,pitch:0,yaw:0,x:0,z:0}),[]),xe=(0,A.useMemo)(()=>({w:1,h:1,cy:0,pitch:0,yaw:0,x:0,z:0}),[]),Se=(e,t,n)=>{if(e===0){let{w:e,h:r}=F.current;return Object.assign(n,{w:e,h:r*1.1,cy:K.cy,pitch:4,yaw:0,x:0,z:0}),t?ue:le}if(e===6){let{w:e,h:r}=L.current;return Object.assign(n,{w:e,h:r,cy:r/2-(t?.12:0),pitch:10,yaw:0,x:0,z:0}),t?fe:de}return v(g[e-1].id,0,n),t?ce:se},X=(0,A.useRef)({g:+!!N}),Ce=(0,A.useMemo)(()=>new c,[]),we=(0,A.useMemo)(()=>new c,[]),Z=(0,A.useRef)(new m(0,0)),Q=(0,A.useRef)(0),$=(0,A.useMemo)(()=>new d,[]);return a((r,i)=>{let a=h.getState().route.page===`home`,o=x(t.width,t.height),s=ve.uniforms;if(s.uTime.value=r.clock.elapsedTime,s.uPR.value=n.getPixelRatio(),s.uAspect.value=t.width/t.height,p.damp(s.uAlpha,`value`,a&&D.on?1:0,a?.5:.25,i),!a){D.glow=0;return}k(D.s,J),P.current[0]&&X.current.g<1&&D.on&&(X.current.g=Math.min(1,X.current.g+i/2.6));let c=P.current[0],l=J.from,u=J.to,d=J.mix,f=J.lift,m=e=>P.current[e]??(e===0?q:P.current[0]??q);J.sec===0&&X.current.g<1?(be(q,c??q,`cloud`),d=c?X.current.g:0,f=0,l=0,u=0):be(m(l),m(u),`${l}>${u}:${+!!P.current[l]}${+!!P.current[u]}`),s.uMix.value=d,s.uLift.value=f,s.uSpin.value=J.sec===0?.4:1,s.uDust.value=J.dust;let g=W[l],v=W[u],y=pe(d);s.uBright.value=O(g.bright,v.bright,y)*(1-.5*J.form),s.uSize.value=O(g.size,v.size,y)*(o?.92:1),D.glow=J.dust*O(g.glow,v.glow,y);let b=matchMedia(`(hover: hover)`).matches,w=Math.hypot(_.px-Z.current.x,-_.py-Z.current.y)/Math.max(i,1/240);Z.current.x=O(Z.current.x,_.px,1-5e-4**i),Z.current.y=O(Z.current.y,-_.py,1-5e-4**i),s.uMouse.value.copy(Z.current),Q.current=Math.max(Q.current*Math.exp(-i*1.4),Math.min(1,w*.35)),s.uMouseK.value=b&&!N?Q.current:0;let T=Se(l,o,Y),A=Se(u,o,xe),j=J.sec===0?0:J.cam,M=Y;for(let e of Object.keys(M))M[e]=O(Y[e],xe[e],j);let F={fx:O(T.fx,A.fx,j),fy:O(T.fy,A.fy,j),rw:O(T.rw,A.rw,j),rh:O(T.rh,A.rh,j)},L=t.width/t.height,R=me(M.w,M.h,F.rw,F.rh,L,G*Math.PI/180),z=M.pitch*Math.PI/180,B=M.yaw*Math.PI/180;E.on=!0,E.pos.set(M.x+R*Math.cos(z)*Math.sin(B),M.cy+R*Math.sin(z),M.z+R*Math.cos(z)*Math.cos(B)),E.at.set(M.x,M.cy,M.z),E.fov=G,E.ox=(.5-F.fx)*t.width,E.oy=(.5-F.fy)*t.height,E.lag=.12,s.uRef.value=R,C.on=!0,Ce.set(H[l]),we.set(H[u]),C.bg.copy(Ce).lerp(we,j),C.floor.copy(C.bg),C.floorK=0,C.fogNear=60,C.fogFar=140,C.key=2.3,C.hemi=.1,C.env=O(U[l],U[u],j),C.ao=1;for(let e=0;e<5;e++){let t=J.piece===e&&J.form>0,n=S[e]??{x:0,y:-4,z:0,s:1,yaw:0,show:!1,lag:0};n.x=0,n.z=0,n.yaw=0,n.lag=0,n.y=t?0:-4,n.s=t?.975+.025*J.form:1,n.show=t,S[e]=n}if(J.sec===6&&I.current.length)for(let n=0;n<5;n++){let r=D.labels[n],i=I.current[n];r&&i&&($.set(i.x,i.y-.06,0).project(e),r.style.transform=`translate(${(($.x+1)/2*t.width).toFixed(1)}px, ${((1-$.y)/2*t.height).toFixed(1)}px) translateX(-50%)`)}}),(0,A.useEffect)(()=>{let t=new u,n=new m,r=new d,i=(i,a)=>{if(h.getState().route.page!==`home`)return-1;if(k(D.s,J),n.set(i/innerWidth*2-1,-(a/innerHeight)*2+1),J.piece>=0&&J.form>.5){let r=T[J.piece];if(r?.visible&&(t.setFromCamera(n,e),t.intersectObject(r,!0).length))return J.piece}if(J.sec===6&&J.mix>.9)for(let t=0;t<I.current.length;t++){let i=I.current[t];r.set(i.x-i.w/2,i.y,0).project(e);let a=r.x,o=r.y;if(r.set(i.x+i.w/2,i.y+i.h,0).project(e),n.x>a&&n.x<r.x&&n.y>o&&n.y<r.y)return t}return-1},a=e=>!!e.target?.closest?.(`a, button, input, nav`),o=e=>{let t=a(e)?-1:i(e.clientX,e.clientY);document.documentElement.classList.toggle(`pointing`,t>=0)},s=e=>{if(a(e)||e.button)return;let t=i(e.clientX,e.clientY);t>=0&&(document.documentElement.classList.remove(`pointing`),y({page:`work`,id:g[t].id}))};return addEventListener(`pointermove`,o),addEventListener(`click`,s),()=>{removeEventListener(`pointermove`,o),removeEventListener(`click`,s),document.documentElement.classList.remove(`pointing`)}},[e,J]),(0,A.useEffect)(()=>()=>{for(let e=0;e<5;e++)S[e]=null;E.on=!1,C.on=!1},[]),(0,ie.jsx)(`points`,{geometry:_e,material:ve,frustumCulled:!1,renderOrder:5})}export{q as default};