var We=Object.defineProperty;var Le=(t,e,o)=>e in t?We(t,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[e]=o;var C=(t,e,o)=>Le(t,typeof e!="symbol"?e+"":e,o);import{r as k,j as Y}from"./react-D7khRhy5.js";import{V as L,M as ae,a as ce,C as Et,B as Yt,F as ne,b as pt,P as ie,I as Kt,c as at,Q as he,d as Rt,S as $t,D as Ot,e as Zt,u as Pt,f as Vt,W as Qt,g as Re,U as Be,L as Ie,h as we,O as ye,i as Nt,H as ue,j as fe,k as ge,l as je,m as Ne,n as Ue,o as Oe}from"./three-DT13LZSq.js";import{w as B}from"./index-2fjoCVZj.js";import"./motion-BJI8cONb.js";const Jt=Math.PI/180;function Ve(t,e){const o=t*Jt,s=e*Jt;return new L(Math.sin(o)*Math.cos(s),Math.sin(s),-Math.cos(o)*Math.cos(s)).normalize()}const de=new URLSearchParams(typeof location<"u"?location.search:""),ve={azimuth:Number(de.get("sunAz")??27),elevation:Number(de.get("sunEl")??11)},_e=Ve(ve.azimuth,ve.elevation),H={uTime:{value:0},uSunDir:{value:_e.clone()},uSunColor:{value:new Et},uSkyAmb:{value:new Et},uGroundAmb:{value:new Et},uHaze:{value:new Et},uHazeSun:{value:new Et},uDawn:{value:0},uTreeLight:{value:0},uMist:{value:1},uWind:{value:new ce(1,.15,.5,0)},uShake:{value:new ce(0,-100,0,0)},uShakeT:{value:0},uShadowMap:{value:null},uShadowMatrix:{value:new ae},uShadowTexel:{value:1/2048},uShadowOn:{value:0}},J=(t,e,o)=>new Et(t,e,o),St=[{t:0,sun:J(0,0,0),sky:J(.05,.075,.13),ground:J(.012,.016,.024),haze:J(.05,.07,.11),hazeSun:J(.07,.08,.12)},{t:.45,sun:J(2.6,1.25,.62),sky:J(.3,.33,.48),ground:J(.07,.06,.05),haze:J(.42,.42,.52),hazeSun:J(1.25,.78,.55)},{t:1,sun:J(3.2,2.5,1.85),sky:J(.4,.52,.76),ground:J(.12,.13,.08),haze:J(.4,.5,.66),hazeSun:J(1.12,.66,.42)}],He=new Et;function jt(t,e,o){let s=St[0],a=St[St.length-1];for(let r=0;r<St.length-1;r++)if(e>=St[r].t&&e<=St[r+1].t){s=St[r],a=St[r+1];break}const n=a.t===s.t?0:(e-s.t)/(a.t-s.t),i=n*n*(3-2*n);o.copy(s[t]).lerp(He.copy(a[t]),i)}function qe(t){const e=Math.min(1,Math.max(0,t));jt("sun",e,H.uSunColor.value),jt("sky",e,H.uSkyAmb.value),jt("ground",e,H.uGroundAmb.value),jt("haze",e,H.uHaze.value),jt("hazeSun",e,H.uHazeSun.value),H.uDawn.value=e}const Ge=12,$e=10.4;function Xe(t){const e=t<.9,o=e?52:t<1.3?44:38,s=Math.tan(o*Jt/2),a=s*t,n=e?-.06:t<1.3?-.2:-.31,i=e?.62:t<1.3?.84:.9,r=e?1.06:t<1.3?.92:.68,u=e?2.1:1.75;let d=8,f=120,h=0;for(let b=0;b<40;b++){const c=(d+f)/2;h=Math.atan(-u/c)-Math.atan(n*s),Math.tan(Math.atan((Ge-u)/c)-h)/s>i?d=c:f=c}let v=(d+f)/2;const g=$e/(a*r);g>v&&(v=g,h=Math.atan(-u/v)-Math.atan(n*s));const p=new L(0,u,v),M=new L(0,u+Math.tan(h)*v,0);return{pos:p,target:M,fov:o}}function Ye(t){const e=new URLSearchParams(typeof location<"u"?location.search:"").get("contactPose");if(e){const o=e.split(",").map(Number);return{pos:new L(o[0],o[1],o[2]),target:new L(o[3],o[4],o[5]),fov:o[6]}}return t<.9?{pos:new L(-4,1.7,54),target:new L(-1,10.5,0),fov:56}:t<1.3?{pos:new L(-24,1.8,44),target:new L(-6.5,7.2,-8),fov:44}:{pos:new L(-30,1.8,40),target:new L(-9.5,6.6,-10),fov:40}}const Ke=`
uniform float uTime;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyAmb;
uniform vec3 uGroundAmb;
uniform vec3 uHaze;
uniform vec3 uHazeSun;
uniform float uDawn;
uniform float uTreeLight;
uniform float uMist;
uniform vec4 uWind;   // dir.x, dir.z, strength, gust
uniform vec4 uShake;  // xyz position, w strength
uniform float uShakeT;
uniform sampler2DShadow uShadowMap;
uniform mat4 uShadowMatrix;
uniform float uShadowTexel;
uniform float uShadowOn;
`,Me=`
float hash11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3){ p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float vnoise1(float x){ float i = floor(x); float f = fract(x); float u = f*f*(3.0-2.0*f); return mix(hash11(i), hash11(i+1.0), u) * 2.0 - 1.0; }
float vnoise2(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  float a = hash12(i), b = hash12(i+vec2(1,0)), c = hash12(i+vec2(0,1)), d = hash12(i+vec2(1,1));
  return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
}
float vnoise3(vec3 p){
  vec3 i = floor(p); vec3 f = fract(p); vec3 u = f*f*(3.0-2.0*f);
  float n000 = hash13(i), n100 = hash13(i+vec3(1,0,0)), n010 = hash13(i+vec3(0,1,0)), n110 = hash13(i+vec3(1,1,0));
  float n001 = hash13(i+vec3(0,0,1)), n101 = hash13(i+vec3(1,0,1)), n011 = hash13(i+vec3(0,1,1)), n111 = hash13(i+vec3(1,1,1));
  return mix(mix(mix(n000,n100,u.x), mix(n010,n110,u.x), u.y), mix(mix(n001,n101,u.x), mix(n011,n111,u.x), u.y), u.z);
}
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * vnoise2(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
float fbm3(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * vnoise3(p); p = p * 2.01 + 11.7; a *= 0.5; } return s; }
`,Ze=`
float groundHeight(vec2 p){
  float mound = 0.55 * exp(-dot(p, p) / 70.0);
  float d = length(p);
  float far = smoothstep(28.0, 90.0, d);
  float roll = (sin(p.x * 0.045 + 1.3) * 0.9 + sin(p.y * 0.06 - 0.7) * 0.7 + sin((p.x + p.y) * 0.021) * 1.2) * far;
  return mound + roll;
}
`,Qe=`
// w = (flexLimb, flexOwn, phase, rootPhase) — hierarchical sway:
// the whole crown leans with the breeze, each limb sways on its own phase,
// finer branches flutter faster on theirs.
vec3 windOffset(vec3 p, vec4 w){
  vec2 dir = uWind.xy;
  float s = uWind.z;
  float g = uWind.w;
  float t = uTime;
  vec3 d3 = vec3(dir.x, 0.0, dir.y);
  float h = max(p.y - 1.0, 0.0) / 10.0;
  float lean = (0.55 + 0.45 * sin(t * 0.37 + 0.6) * sin(t * 0.23)) * (s * 0.5 + g);
  vec3 off = d3 * lean * 0.07 * h * h;
  float limb = sin(t * 0.9 + w.w) * 0.65 + sin(t * 1.53 + w.w * 1.7) * 0.35;
  off += (d3 * (0.6 + limb) + vec3(0.0, limb * 0.35, 0.0)) * w.x * (s + g * 1.6);
  float tw = sin(t * 2.3 + w.z) * 0.6 + sin(t * 3.7 + w.z * 2.1) * 0.4;
  off += vec3(tw * 0.8 + dir.x * 0.6, tw * 0.45, tw * 0.6 * cos(w.z) + dir.y * 0.6) * w.y * (s * 0.9 + g * 2.0);
  // a click on the tree gives the nearby branches a gentle shake
  float dd = distance(p, uShake.xyz);
  float k = uShake.w * exp(-dd * dd / 6.0);
  off += vec3(sin(t * 13.0 + w.z), cos(t * 11.0 + w.z) * 0.5, cos(t * 12.0 + w.w)) * k * (w.y * 3.0 + w.x);
  return off;
}
`,Je=`
float shadowAt(vec3 wp, float bias){
  if (uShadowOn < 0.5) return 1.0;
  vec4 sc = uShadowMatrix * vec4(wp, 1.0);
  vec3 c = sc.xyz;
  if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
  c.z -= bias;
  return texture(uShadowMap, c);
}
float shadowSoft(vec3 wp, float bias, float r){
  if (uShadowOn < 0.5) return 1.0;
  vec4 sc = uShadowMatrix * vec4(wp, 1.0);
  vec3 c = sc.xyz;
  if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
  c.z -= bias;
  float o = uShadowTexel * r;
  float s = texture(uShadowMap, c) * 2.0;
  s += texture(uShadowMap, c + vec3( o,  o * 0.4, 0.0));
  s += texture(uShadowMap, c + vec3(-o, -o * 0.4, 0.0));
  s += texture(uShadowMap, c + vec3( o * 0.4, -o, 0.0));
  s += texture(uShadowMap, c + vec3(-o * 0.4,  o, 0.0));
  s += texture(uShadowMap, c + vec3( o * 1.6,  o * 1.1, 0.0));
  s += texture(uShadowMap, c + vec3(-o * 1.6, -o * 1.1, 0.0));
  return s / 8.0;
}
vec3 hazeColor(vec3 viewDir){
  float s = pow(max(dot(viewDir, uSunDir), 0.0), 14.0);
  return mix(uHaze, uHazeSun, s);
}
vec3 applyHaze(vec3 col, vec3 wp, float density){
  vec3 v = wp - cameraPosition;
  float d = length(v);
  float f = 1.0 - exp(-d * density);
  return mix(col, hazeColor(v / d), f);
}
vec3 ambient(vec3 n){
  float k = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
  return mix(uGroundAmb, uSkyAmb, k * k * (3.0 - 2.0 * k));
}
`,rt=Ke+Me+Ze+Qe+Je,to=`
uniform mat4 uInvViewProj;
varying vec3 vDir;
void main(){
  vec4 p = uInvViewProj * vec4(position.xy, 1.0, 1.0);
  vDir = p.xyz / p.w - cameraPosition;
  gl_Position = vec4(position.xy, 1.0, 1.0);
}`,eo=`
${rt}
uniform float uPeakX;
varying vec3 vDir;

float fbm1(float x){ float s = 0.0, a = 0.5; for (int i = 0; i < 6; i++){ s += a * vnoise1(x); x = x * 2.13 + 7.31; a *= 0.5; } return s; }
float ridged1(float x){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * (1.0 - abs(vnoise1(x))); x = x * 2.07 + 3.7; a *= 0.5; } return s; }

float hPeak(float x){
  float dx = abs(x - uPeakX);
  float cone = 310.0 * pow(max(0.0, 1.0 - dx / 820.0), 1.65);
  cone = min(cone, 282.0 + 5.0 * vnoise1(x * 0.06));
  float shoulder = 64.0 + 34.0 * fbm1(x / 240.0 + 3.0);
  return max(cone + 6.0 * vnoise1(x * 0.04), shoulder);
}
float hL4(float x){ return 40.0 + 60.0 * fbm1(x / 460.0 + 11.0) + 10.0 * fbm1(x / 120.0 + 4.0); }
float hL3(float x){ return 24.0 + 34.0 * fbm1(x / 260.0 + 5.0) + 6.0 * fbm1(x / 70.0 + 1.0); }
float trees(float x, float w){
  float id = floor(x / w);
  float c = fract(x / w);
  float jw = 0.55 + 0.45 * hash11(id * 3.1);
  float off = (hash11(id * 7.7) - 0.5) * (1.0 - jw);
  float q = (c - 0.5 - off) / (0.5 * jw);
  float hgt = 0.35 + 0.65 * hash11(id * 1.7);
  float round_ = sqrt(max(0.0, 1.0 - q * q));
  float pointed = max(0.0, 1.0 - abs(q)) * 1.25;
  return mix(round_, pointed, step(0.62, hash11(id * 5.3))) * hgt;
}
float hL2(float x){ return 11.0 + 16.0 * fbm1(x / 120.0 + 2.0) + 4.0 * fbm1(x / 40.0) + 1.3 * trees(x, 4.0); }
float hL1(float x){ float b = 2.5 + 4.0 * fbm1(x / 70.0 + 9.0); float f = smoothstep(-0.2, 0.3, vnoise1(x / 38.0 + 2.0)); return b + f * (2.6 * max(trees(x, 5.3), trees(x + 2.1, 3.7) * 0.85) + 1.2 * trees(x + 0.9, 2.3)); }

vec3 skyColor(vec3 d){
  float h = clamp(d.y, 0.0, 1.0);
  float sd = max(dot(d, uSunDir), 0.0);
  vec3 zen = mix(vec3(0.008, 0.014, 0.032), vec3(0.13, 0.25, 0.52), smoothstep(0.12, 1.0, uDawn));
  vec3 col = mix(uHaze, zen, 1.0 - exp(-h * 6.5));
  float low = 1.0 - smoothstep(0.0, 0.3, h);
  col = mix(col, uHazeSun, pow(sd, 22.0) * (0.25 + 0.75 * low) * 0.8 + pow(sd, 5.0) * low * 0.18);
  float up = smoothstep(0.08, 0.45, uDawn);
  col += uSunColor * (pow(sd, 2600.0) * 12.0 + pow(sd, 220.0) * 0.55 + pow(sd, 24.0) * 0.05) * up;
  // pre-dawn stars
  if (uDawn < 0.35){
    vec3 sp = d * 380.0;
    float st = hash13(floor(sp));
    float tw = 0.6 + 0.4 * sin(uTime * 2.0 + st * 40.0);
    col += vec3(0.7, 0.75, 0.9) * step(0.9982, st) * smoothstep(0.5, 0.15, length(fract(sp) - 0.5)) * (1.0 - uDawn / 0.35) * h * 0.25 * tw;
  }
  return col;
}

vec4 clouds(vec3 d){
  if (d.y < 0.015) return vec4(0.0);
  float t = 1500.0 / d.y;
  vec2 p = (cameraPosition.xz + d.xz * t) / 4200.0;
  p += vec2(uTime * 0.0012, uTime * 0.0003);
  float n = fbm2(p * vec2(1.0, 2.6) + vec2(2.1, 0.4));
  float cov = smoothstep(0.55, 0.8, n) * smoothstep(0.02, 0.14, d.y) * (1.0 - smoothstep(0.35, 0.75, d.y));
  float sd = max(dot(d, uSunDir), 0.0);
  float thin = 1.0 - smoothstep(0.5, 0.66, n);
  vec3 base = mix(uSkyAmb * 0.75, uHaze * 0.8, 0.45);
  vec3 col = mix(base, uHazeSun * 1.1, clamp(pow(sd, 8.0) * 0.8 + thin * pow(sd, 12.0) * 1.2, 0.0, 1.0));
  return vec4(col, cov * 0.7 * (1.0 - pow(sd, 30.0) * 0.6));
}

// shade one mountain layer
vec3 layerShade(vec3 base, float x, float y, float hgt, float slope, float D, float haze, vec3 d, float forest){
  vec3 n = normalize(vec3(-slope, 1.0, 0.55));
  float ndl = clamp(dot(n, uSunDir) * 1.2 + 0.15, 0.0, 1.0);
  vec3 col = base * (uSkyAmb * 0.9 + uSunColor * ndl * 0.32);
  if (forest > 0.0){
    float tex = vnoise2(vec2(x, y) * forest);
    col *= 0.75 + 0.5 * tex;
    // scattered blossoming trees on the nearer hills
    float pink = step(0.93, vnoise2(vec2(x, y) * forest * 2.3 + 9.0)) * smoothstep(D * 0.0, D * 0.5, 1.0);
    col = mix(col, vec3(0.9, 0.55, 0.65) * (uSkyAmb + uSunColor * 0.25), pink * 0.55 * step(D, 300.0));
  }
  // valley mist pooling at the foot of each range
  float m = exp(-max(y, 0.0) / (hgt * 0.32 + 4.0)) * (0.55 + 0.45 * vnoise2(vec2(x * 0.004 + uTime * 0.004, y * 0.05)));
  vec3 hz = hazeColor(d);
  col = mix(col, hz, clamp(haze + m * (0.3 + uMist * 0.45), 0.0, 1.0));
  return col;
}

void main(){
  vec3 d = normalize(vDir);
  vec3 col = skyColor(d);
  vec4 cl = clouds(d);
  col = mix(col, cl.rgb, cl.a);
  float alpha = cl.a * 0.4;

  if (d.y < 0.24 && d.z < 0.0){
    vec3 C = cameraPosition;
    // nearest first
    float D1 = 130.0, D2 = 270.0, D3 = 560.0, D4 = 950.0, D5 = 1550.0;
    float e = 2.0;
    float t; vec3 P;
    bool hit = false;
    t = (C.z + D1) / -d.z; P = C + d * t;
    float h = hL1(P.x);
    if (P.y < h){
      float s = (hL1(P.x + e) - h) / e;
      col = layerShade(vec3(0.03, 0.058, 0.036), P.x, P.y, 6.0, s, D1, 0.2, d, 0.9); hit = true;
    }
    if (!hit){
      t = (C.z + D2) / -d.z; P = C + d * t; h = hL2(P.x);
      if (P.y < h){
        float s = (hL2(P.x + e) - h) / e;
        col = layerShade(vec3(0.035, 0.07, 0.06), P.x, P.y, 26.0, s, D2, 0.22, d, 0.35); hit = true;
      }
    }
    if (!hit){
      t = (C.z + D3) / -d.z; P = C + d * t; h = hL3(P.x);
      if (P.y < h){
        float s = (hL3(P.x + e * 2.0) - h) / (e * 2.0);
        col = layerShade(vec3(0.045, 0.075, 0.095), P.x, P.y, 60.0, s, D3, 0.36, d, 0.0); hit = true;
      }
    }
    if (!hit){
      t = (C.z + D4) / -d.z; P = C + d * t; h = hL4(P.x);
      if (P.y < h){
        float s = (hL4(P.x + e * 3.0) - h) / (e * 3.0);
        col = layerShade(vec3(0.06, 0.09, 0.14), P.x, P.y, 90.0, s, D4, 0.48, d, 0.0); hit = true;
      }
    }
    if (!hit){
      t = (C.z + D5) / -d.z; P = C + d * t; h = hPeak(P.x);
      if (P.y < h){
        float s = (hPeak(P.x + 4.0) - h) / 4.0;
        // spring snow cap: an irregular snowline with a few long gullies
        float gully = pow(vnoise1(P.x * 0.035 + 2.0) * 0.5 + 0.5, 3.0);
        float line = 192.0 + 12.0 * vnoise1(P.x * 0.018) + 5.0 * vnoise1(P.x * 0.09) - 46.0 * gully;
        float snow = smoothstep(line - 3.0, line + 3.0, P.y);
        vec3 rock = vec3(0.13, 0.15, 0.2);
        vec3 n = normalize(vec3(-s, 0.9, 0.5));
        float ndl = clamp(dot(n, uSunDir) * 1.3 + 0.1, 0.0, 1.0);
        vec3 snowCol = vec3(0.8, 0.82, 0.9) * (uSkyAmb * 1.1 + uSunColor * ndl * 0.55);
        vec3 rockCol = rock * (uSkyAmb + uSunColor * ndl * 0.3);
        vec3 pc = mix(rockCol, snowCol, snow);
        float haze = 0.5 - 0.26 * smoothstep(80.0, 280.0, P.y);
        float m = exp(-max(P.y, 0.0) / 70.0) * (0.5 + uMist * 0.45);
        col = mix(pc, hazeColor(d), clamp(haze + m, 0.0, 1.0));
        hit = true;
      }
    }
    if (hit) alpha = 1.0;
  }
  gl_FragColor = vec4(col, alpha);
}`,oo=`
${rt}
attribute vec3 aCyl;
attribute vec4 aWind;
attribute float aAO;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vCyl;
varying float vAO;
void main(){
  vec3 p = position + windOffset(position, aWind);
  vWorld = p;
  vNormal = normal;
  vCyl = aCyl;
  vAO = aAO;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,so=`
${rt}
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vCyl;
varying float vAO;

vec3 bump(vec3 N, vec3 pos, float h, float scale){
  vec3 dpdx = dFdx(pos);
  vec3 dpdy = dFdy(pos);
  float dhdx = dFdx(h);
  float dhdy = dFdy(h);
  vec3 r1 = cross(dpdy, N);
  vec3 r2 = cross(N, dpdx);
  float det = dot(dpdx, r1);
  vec3 grad = sign(det) * (dhdx * r1 + dhdy * r2);
  return normalize(abs(det) * N - grad * scale);
}

void main(){
  float radius = length(vCyl.xy);
  float thick = smoothstep(0.08, 0.32, radius);
  // horizontal lenticels — the signature of cherry bark
  float len = vnoise3(vec3(vCyl.xy * 4.5, vCyl.z * 40.0 + vnoise3(vCyl * 3.0) * 6.0));
  float lent = smoothstep(0.78, 0.86, len) * (0.35 + 0.65 * thick);
  // twisting fissures on old wood (domain-warped so they never tile)
  vec3 wq = vec3(vCyl.xy * 7.0, vCyl.z * 1.4) + vec3(fbm3(vCyl * 2.0) * 2.0);
  float fis = fbm3(wq);
  float crack = (1.0 - smoothstep(0.0, 0.07, abs(fis - 0.5))) * thick;
  float rough = fbm3(vec3(vCyl.xy * 11.0, vCyl.z * 7.0));
  float h = rough * 0.5 - crack * 0.7 + lent * 0.15;
  vec3 Ng = normalize(vNormal);
  vec3 N = bump(Ng, vWorld, h, 0.005 + 0.008 * thick);

  // dark, slightly reddish cherry bark; grey-brown lenticel bands; near-black fissures
  vec3 alb = mix(vec3(0.022, 0.013, 0.01), vec3(0.052, 0.036, 0.029), smoothstep(0.3, 0.75, rough));
  alb = mix(alb, vec3(0.078, 0.064, 0.058), lent * 0.65);
  alb = mix(alb, vec3(0.008, 0.005, 0.004), crack * 0.85);
  // lichen / moss near the base on the shaded side
  float moss = smoothstep(1.3, 0.1, vWorld.y) * smoothstep(0.45, 0.75, vnoise3(vWorld * 2.2)) * clamp(0.5 - Ng.x, 0.0, 1.0);
  alb = mix(alb, vec3(0.04, 0.05, 0.02), moss * 0.7);

  vec3 V = normalize(cameraPosition - vWorld);
  float sh = shadowSoft(vWorld + Ng * 0.05, 0.002, 1.2);
  float ndl = dot(N, uSunDir);
  float wrap = clamp((ndl + 0.2) / 1.2, 0.0, 1.0);
  float reveal = clamp(uTreeLight * 2.2 - (1.0 - (vWorld.x + 10.0) / 20.0) * 1.2, 0.0, 1.0);
  float rim = pow(1.0 - max(dot(Ng, V), 0.0), 3.0) * max(dot(-V, uSunDir), 0.0);
  // sky light uses the smooth normal (no stripes); detail shows in the direct light
  vec3 light = ambient(Ng) * vAO * (0.85 + 0.3 * h) * 1.45 + uSunColor * (wrap * sh * 0.9 + rim * 0.7 * sh) * reveal;
  vec3 col = alb * light;
  col += uSunColor * pow(max(dot(reflect(-uSunDir, N), V), 0.0), 18.0) * 0.025 * sh * reveal;
  col *= mix(0.45, 1.0, reveal);
  col = applyHaze(col, vWorld, 0.0011);
  gl_FragColor = vec4(col, 1.0);
}`,ao=`
${rt}
attribute vec3 iOffset;
attribute vec3 iNormal;
attribute vec4 iWind;
attribute vec4 iParams; // size, rotation, tint, ao
attribute vec2 iExtra;  // atlas cell, random
uniform float uSizeScale;
varying vec2 vUv;
varying vec3 vLight;
varying vec3 vTint;
varying vec3 vWorld;
void main(){
  vec3 wp = iOffset + windOffset(iOffset, iWind);
  float reveal = clamp(uTreeLight * 2.2 - (1.0 - (iOffset.x + 10.0) / 20.0) * 1.2, 0.0, 1.0);
  // blossoms swell open as the light reaches them
  float size = iParams.x * uSizeScale * mix(0.5, 1.0, smoothstep(0.0, 0.8, reveal + iExtra.y * 0.15));
  // gentle per-card flutter
  float flutter = sin(uTime * (1.6 + iExtra.y) + iExtra.y * 40.0) * 0.12 * (uWind.z + uWind.w);
  float ang = iParams.y + flutter;
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  float c = cos(ang), s = sin(ang);
  vec2 q = mat2(c, -s, s, c) * position.xy * size;
  mv.xy += q;
  gl_Position = projectionMatrix * mv;
  float cell = iExtra.x;
  vUv = (uv + vec2(mod(cell, 4.0), 1.0 - floor(cell / 4.0))) / vec2(4.0, 2.0);

  vec3 N = normalize(iNormal);
  vec3 V = normalize(cameraPosition - wp);
  float sh = shadowAt(wp + uSunDir * 0.35, 0.0025);
  float ndl = dot(N, uSunDir);
  float diff = clamp(ndl * 0.55 + 0.45, 0.0, 1.0);
  // light scattering through thin petals when the sun is behind them
  float back = pow(max(dot(-V, uSunDir), 0.0), 2.5);
  float thin = 1.0 - clamp(dot(N, V) * 0.5 + 0.5, 0.0, 1.0) * 0.6;
  float trans = back * thin * mix(0.35, 1.0, sh);
  float ao = iParams.w;
  vec3 amb = ambient(N) * ao * 1.15;
  vec3 sun = uSunColor * (diff * sh * 0.85 + trans * 0.8 * vec3(1.0, 0.72, 0.8)) * reveal;
  vLight = (amb + sun * mix(0.6, 1.0, ao)) * mix(0.42, 1.0, reveal);
  float t = iParams.z;
  vTint = mix(vec3(1.0, 0.9, 0.93), mix(vec3(1.0, 0.7, 0.8), vec3(0.95, 0.5, 0.64), smoothstep(0.55, 1.0, t)), smoothstep(0.0, 0.55, t));
  vWorld = wp;
}`,no=`
${rt}
uniform sampler2D uAtlas;
varying vec2 vUv;
varying vec3 vLight;
varying vec3 vTint;
varying vec3 vWorld;
void main(){
  vec4 t = texture(uAtlas, vUv);
  #ifdef USE_A2C
    float a = (t.a - 0.5) / max(fwidth(t.a), 1e-4) + 0.5;
    if (a < 0.01) discard;
  #else
    float a = 1.0;
    if (t.a < 0.5) discard;
  #endif
  vec3 alb = t.rgb / max(t.a, 1e-3);
  alb = pow(alb, vec3(2.2)) * vTint;
  vec3 col = alb * vLight;
  col = applyHaze(col, vWorld, 0.0011);
  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
}`,io=`
${rt}
attribute vec4 aWind;
void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,ro="void main(){ gl_FragColor = vec4(1.0); }",lo=`
attribute vec3 iOffset;
attribute vec4 iParams;
attribute vec2 iExtra;
uniform float uSizeScale;
varying vec2 vUv;
void main(){
  vec4 mv = viewMatrix * vec4(iOffset, 1.0);
  float c = cos(iParams.y), s = sin(iParams.y);
  mv.xy += mat2(c, -s, s, c) * position.xy * iParams.x * uSizeScale * 0.9;
  gl_Position = projectionMatrix * mv;
  float cell = iExtra.x;
  vUv = (uv + vec2(mod(cell, 4.0), 1.0 - floor(cell / 4.0))) / vec2(4.0, 2.0);
}`,co=`
uniform sampler2D uAtlas;
varying vec2 vUv;
void main(){ if (texture(uAtlas, vUv).a < 0.5) discard; gl_FragColor = vec4(1.0); }`,be=`
${rt}
attribute vec3 iPos;
attribute vec4 iRot;  // axis xyz, angle
attribute vec2 iSize; // size, alpha
varying vec2 vUv;
varying vec3 vLight;
varying float vAlpha;
varying float vBlur;
varying vec3 vWorld;
vec3 rotAxis(vec3 v, vec3 k, float a){ float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
void main(){
  vec3 k = normalize(iRot.xyz + vec3(1e-4));
  vec3 local = position * iSize.x;
  vec3 wp = iPos + rotAxis(local, k, iRot.w);
  vec3 n = rotAxis(vec3(0.0, 0.0, 1.0), k, iRot.w);
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  gl_Position = projectionMatrix * mv;
  vec3 V = normalize(cameraPosition - wp);
  float facing = dot(n, V) >= 0.0 ? 1.0 : -1.0;
  vec3 nf = n * facing;
  float ndl = dot(nf, uSunDir);
  float sh = shadowAt(iPos + uSunDir * 0.1, 0.003);
  float diff = max(ndl, 0.0) * 0.85;
  // sun through the petal from behind
  float through = max(-ndl, 0.0) * 0.55 + pow(max(dot(-V, uSunDir), 0.0), 3.0) * 0.6;
  vLight = ambient(nf) * vec3(1.15, 1.0, 0.98) + uSunColor * sh * (diff + through * vec3(1.0, 0.78, 0.85));
  vAlpha = iSize.y;
  float dist = -mv.z;
  vBlur = clamp((3.2 - dist) / 2.6, 0.0, 1.0);
  vUv = uv;
  vWorld = wp;
}`,Se=`
${rt}
uniform sampler2D uPetal;
varying vec2 vUv;
varying vec3 vLight;
varying float vAlpha;
varying float vBlur;
varying vec3 vWorld;
void main(){
  vec4 t = texture(uPetal, vUv, vBlur * 3.5);
  vec3 alb = pow(t.rgb / max(t.a, 1e-3), vec3(2.2));
  vec3 col = alb * vLight;
  col = applyHaze(col, vWorld, 0.0011);
  #ifdef STATIC
    float a = (t.a - 0.5) / max(fwidth(t.a), 1e-4) + 0.5;
    if (a < 0.01) discard;
    gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
  #else
    float a = t.a * vAlpha * (1.0 - vBlur * 0.45);
    if (a < 0.004) discard;
    gl_FragColor = vec4(col, a);
  #endif
}`,ho=`
${rt}
varying vec3 vWorld;
void main(){
  vec3 p = position;
  p.y = groundHeight(p.xz);
  vWorld = p;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,uo=`
${rt}
varying vec3 vWorld;
void main(){
  vec2 p = vWorld.xz;
  float dist = length(vWorld - cameraPosition);
  float e = 0.3;
  float hc = groundHeight(p);
  vec3 n = normalize(vec3(hc - groundHeight(p + vec2(e, 0.0)), e, hc - groundHeight(p + vec2(0.0, e))));
  float near = 1.0 - smoothstep(25.0, 70.0, dist);
  float n1 = fbm2(p * 0.045);
  float n2 = vnoise2(p * 0.42);
  float n3 = vnoise2(p * 2.6);
  vec3 alb = mix(vec3(0.045, 0.085, 0.022), vec3(0.1, 0.15, 0.035), smoothstep(0.3, 0.72, n1));
  alb = mix(alb, vec3(0.14, 0.13, 0.055), smoothstep(0.6, 0.86, n2) * 0.32);
  alb *= 0.86 + 0.28 * n3 * near;
  // bare soil and leaf litter around the trunk
  float r = length(p);
  float soil = 1.0 - smoothstep(0.8, 2.8, r + (n2 - 0.5) * 1.2);
  alb = mix(alb, vec3(0.055, 0.04, 0.03), soil * 0.8);
  // carpet of fallen petals under the crown, drifting downwind
  float carpet = exp(-pow(length((p - vec2(0.8, 1.6)) / vec2(10.5, 8.5)), 2.0) * 1.3);
  float speck = vnoise2(p * 11.0) * 0.6 + vnoise2(p * 27.0) * 0.4;
  float fine = 1.0 - smoothstep(16.0, 34.0, dist);
  float pet = smoothstep(1.0 - carpet * 0.42, 1.05 - carpet * 0.42, speck) * fine;
  alb = mix(alb, vec3(0.62, 0.34, 0.42), pet * 0.45 + carpet * 0.03);
  float sh = shadowSoft(vWorld + n * 0.03, 0.0015, 2.0);
  float ndl = max(dot(n, uSunDir), 0.0);
  vec3 col = alb * (ambient(n) * 1.05 + uSunColor * ndl * sh);
  // morning ground mist far away
  col = applyHaze(col, vWorld, 0.0022);
  float mist = smoothstep(55.0, 150.0, dist) * (0.12 + uMist * 0.4) * (0.6 + 0.4 * vnoise2(p * 0.02 + uTime * 0.01));
  col = mix(col, hazeColor(normalize(vWorld - cameraPosition)), mist);
  gl_FragColor = vec4(col, 1.0);
}`,fo=`
${rt}
attribute vec4 iBlade;  // x, z, height, rotation
attribute vec4 iBlade2; // width, bend, colour, phase
varying vec3 vColor;
varying vec3 vWorld;
void main(){
  float v = position.y;
  vec2 base = iBlade.xy;
  float gy = groundHeight(base);
  float H = iBlade.z;
  float dc = distance(vec3(base.x, gy, base.y), cameraPosition);
  H *= 1.0 - smoothstep(30.0, 44.0, dc);
  vec2 dir = vec2(cos(iBlade.w), sin(iBlade.w));
  vec2 side = vec2(-dir.y, dir.x);
  float w = iBlade2.x * (1.0 - v * 0.9) * (1.0 + dc * 0.012);
  float wave = sin(uTime * 1.7 + dot(base, uWind.xy) * 0.4 - uTime * 0.0 + iBlade2.w) * 0.5 + 0.5;
  float sway = (0.2 + 0.8 * wave) * (uWind.z * 0.3 + uWind.w * 0.9);
  vec2 bend = (dir * iBlade2.y + uWind.xy * sway) * v * v * H;
  float y = gy + v * H * (1.0 - 0.3 * min(length(bend) / max(H, 0.01), 1.0));
  vec3 wp = vec3(base.x + side.x * position.x * w + bend.x, y, base.y + side.y * position.x * w + bend.y);
  vec3 n = normalize(vec3(dir.x * 0.4, 1.0, dir.y * 0.4));
  vec3 V = normalize(cameraPosition - wp);
  float sh = shadowAt(vec3(base.x, gy + 0.1, base.y), 0.002);
  float ndl = max(dot(n, uSunDir), 0.0);
  float trans = pow(max(dot(-V, uSunDir), 0.0), 3.0) * v;
  vec3 tip = mix(vec3(0.06, 0.115, 0.028), vec3(0.1, 0.135, 0.036), iBlade2.z);
  vec3 alb = mix(vec3(0.018, 0.04, 0.012), tip, v);
  vColor = alb * (ambient(n) * (0.5 + 0.6 * v) + uSunColor * sh * (ndl * 0.85 + trans * 1.3));
  vWorld = wp;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`,vo=`
${rt}
varying vec3 vColor;
varying vec3 vWorld;
void main(){
  gl_FragColor = vec4(applyHaze(vColor, vWorld, 0.0016), 1.0);
}`;function Ht(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}const S=(t,e,o)=>e+(o-e)*t();function At(t,e=0){const o=Math.floor(t),s=t-o,a=i=>{const r=Math.sin((i+e*57.13)*127.1)*43758.5453;return(r-Math.floor(r))*2-1},n=s*s*(3-2*s);return a(o)*(1-n)+a(o+1)*n}const _t=(t,e,o)=>t<e?e:t>o?o:t,vt=(t,e,o)=>{const s=_t((o-t)/(e-t),0,1);return s*s*(3-2*s)};function te(t,e){const o=.55*Math.exp(-(t*t+e*e)/70),s=Math.sqrt(t*t+e*e),a=vt(28,90,s),n=(Math.sin(t*.045+1.3)*.9+Math.sin(e*.06-.7)*.7+Math.sin((t+e)*.021)*1.2)*a;return o+n}const po=H;function Ct(t,e,o={},s={}){const a=new $t({vertexShader:t,fragmentShader:e,uniforms:{...po,...o}});return Object.assign(a,s),a}function mo(t,e,o){const s=new Yt;s.setAttribute("position",new Rt(t.bark.position,3)),s.setAttribute("normal",new Rt(t.bark.normal,3)),s.setAttribute("aCyl",new Rt(t.bark.cyl,3)),s.setAttribute("aWind",new Rt(t.bark.wind,4)),s.setAttribute("aAO",new Rt(t.bark.ao,1)),s.setIndex(new Rt(t.bark.index,1)),s.computeBoundingSphere();const a=new pt(s,Ct(oo,so));a.frustumCulled=!1;const n=new ie(1,1),i=new Kt;i.index=n.index,i.setAttribute("position",n.getAttribute("position")),i.setAttribute("uv",n.getAttribute("uv")),i.setAttribute("iOffset",new at(t.cards.offset,3)),i.setAttribute("iNormal",new at(t.cards.normal,3)),i.setAttribute("iWind",new at(t.cards.wind,4)),i.setAttribute("iParams",new at(t.cards.params,4)),i.setAttribute("iExtra",new at(t.cards.extra,2)),i.instanceCount=t.cards.count;const r={value:1},u=Ct(ao,no,{uAtlas:{value:e},uSizeScale:r},{alphaToCoverage:o,side:Ot});o&&(u.defines={USE_A2C:""});const d=new pt(i,u);d.frustumCulled=!1;const f=new pt(s,Ct(io,ro,{},{colorWrite:!1})),h=new pt(i,new $t({vertexShader:lo,fragmentShader:co,uniforms:{uAtlas:{value:e},uSizeScale:r},side:Ot,colorWrite:!1}));return f.frustumCulled=h.frustumCulled=!1,{bark:a,blossoms:d,shadowBark:f,shadowBlossoms:h}}function xo(){const t=new Yt;t.setAttribute("position",new ne([-1,-1,0,3,-1,0,-1,3,0],3));const e=Ct(to,eo,{uInvViewProj:{value:null},uPeakX:{value:-560}},{depthWrite:!1}),o=new pt(t,e);return o.frustumCulled=!1,o.renderOrder=5,o}function wo(){const t=new ie(460,175,180,70);t.rotateX(-Math.PI/2),t.translate(0,0,-40);const e=new pt(t,Ct(ho,uo));return e.frustumCulled=!1,e}function yo(t,e,o){const s=new Yt;s.setAttribute("position",new ne([-.5,0,0,.5,0,0,-.5,1/3,0,.5,1/3,0,-.5,2/3,0,.5,2/3,0,0,1,0],3)),s.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]);const a=new Kt;a.index=s.index,a.setAttribute("position",s.getAttribute("position"));const n=new Float32Array(t*4),i=new Float32Array(t*4),r=Ht(31),u=-16,d=e-1;let f=0,h=0;for(;f<t&&h++<t*8;){const g=r(),p=d-(d-u)*Math.pow(g,1.35),M=(e-p)*o*1.12+2.5,b=(r()*2-1)*Math.min(32,M),c=Math.hypot(b,p);if(c<1||c<2.6&&r()<.75)continue;const m=.5+.5*At(b*.35+p*.12,4);if(r()>.45+m*.75)continue;const x=Math.min(1,(Math.min(32,M)-Math.abs(b))/5,(p-u)/6),A=x*x*(3-2*x);A<.05||(n.set([b,p,S(r,.12,.3)*(.7+m*.6)*A,r()*Math.PI*2],f*4),i.set([S(r,.018,.034),S(r,.15,.55),r(),r()*6.28],f*4),f++)}a.setAttribute("iBlade",new at(n.subarray(0,f*4),4)),a.setAttribute("iBlade2",new at(i.subarray(0,f*4),4)),a.instanceCount=f;const v=new pt(a,Ct(fo,vo,{},{side:Ot}));return v.frustumCulled=!1,v}function ze(){const t=new ie(1,.86,3,2),e=t.getAttribute("position");for(let o=0;o<e.count;o++){const s=e.getX(o),a=e.getY(o);e.setZ(o,.16*a*a+.08*s*s-.05*s)}return t.computeVertexNormals(),t}function go(t,e,o,s,a){const n=ze(),i=new Kt;i.index=n.index,i.setAttribute("position",n.getAttribute("position")),i.setAttribute("uv",n.getAttribute("uv"));const r=new at(e,3).setUsage(Zt),u=new at(o,4).setUsage(Zt),d=new at(s,2).setUsage(Zt);i.setAttribute("iPos",r),i.setAttribute("iRot",u),i.setAttribute("iSize",d),i.instanceCount=t;const f=Ct(be,Se,{uPetal:{value:a}},{transparent:!0,depthWrite:!1,side:Ot}),h=new pt(i,f);return h.frustumCulled=!1,{mesh:h,aPos:r,aRot:u,aSize:d}}function Mo(t,e,o,s){const a=ze(),n=new Kt;n.index=a.index,n.setAttribute("position",a.getAttribute("position")),n.setAttribute("uv",a.getAttribute("uv"));const i=new Float32Array(t*3),r=new Float32Array(t*4),u=new Float32Array(t*2),d=Ht(12),f=new he,h=new he,v=new L,g=new L(1,0,0),p=new L(0,1,0);for(let c=0;c<t;c++){let m,x;if(d()<.62){const q=d()*Math.PI*2,z=Math.sqrt(-2*Math.log(1-d()*.98));m=.8+Math.cos(q)*z*6.5,x=1.6+Math.sin(q)*z*5.2}else x=S(d,4,e-1.5),m=(d()*2-1)*((e-x)*.65+2);i.set([m,te(m,x)+.006,x],c*3),f.setFromAxisAngle(g,-Math.PI/2+S(d,-.35,.35)),h.setFromAxisAngle(p,d()*Math.PI*2),f.premultiply(h);const A=2*Math.acos(Math.min(1,Math.max(-1,f.w))),D=Math.sqrt(1-f.w*f.w)||1;v.set(f.x/D,f.y/D,f.z/D),r.set([v.x,v.y,v.z,A],c*4),u.set([S(d,.034,.05),1],c*2)}n.setAttribute("iPos",new at(i,3)),n.setAttribute("iRot",new at(r,4)),n.setAttribute("iSize",new at(u,2)),n.instanceCount=t;const M=Ct(be,Se,{uPetal:{value:o}},{alphaToCoverage:s,side:Ot});M.defines={STATIC:""};const b=new pt(n,M);return b.frustumCulled=!1,b}const bo=new ae().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function So({tree:t,atlas:e,a2c:o,shadowSize:s}){const a=Pt(r=>r.gl),n=k.useMemo(()=>mo(t,e,o),[t,e,o]),i=k.useRef(null);return Vt(()=>{if(i.current)return;const r=new Qt(s,s,{depthBuffer:!0}),u=new Re(s,s);u.type=Be,u.compareFunction=Ie,r.depthTexture=u;const d=new we;d.add(n.shadowBark,n.shadowBlossoms);const f=13.5,h=new ye(-f,f,f,-f,1,100),v=new L(0,5.8,.2);h.position.copy(v).addScaledVector(H.uSunDir.value,50),h.lookAt(v),h.updateMatrixWorld(),h.updateProjectionMatrix();const g=a.getRenderTarget();a.setRenderTarget(r),a.clear(!0,!0,!1),a.render(d,h),a.setRenderTarget(g),d.remove(n.shadowBark,n.shadowBlossoms),H.uShadowMatrix.value.copy(bo).multiply(h.projectionMatrix).multiply(h.matrixWorldInverse),H.uShadowMap.value=u,H.uShadowTexel.value=1/s,H.uShadowOn.value=1,i.current={rt:r,depth:u}},-1),k.useEffect(()=>()=>{H.uShadowOn.value=0,H.uShadowMap.value=null,i.current?.rt.dispose(),i.current?.depth.dispose(),i.current=null},[n,s]),k.useEffect(()=>()=>{n.bark.geometry.dispose(),n.bark.material.dispose(),n.blossoms.geometry.dispose(),n.blossoms.material.dispose(),n.shadowBark.material.dispose(),n.shadowBlossoms.material.dispose()},[n]),Y.jsxs(Y.Fragment,{children:[Y.jsx("primitive",{object:n.bark}),Y.jsx("primitive",{object:n.blossoms})]})}const dt=new L,zt=new L,xt=new L,ot=new L,V=new L;class zo{constructor(e,o,s){C(this,"n");C(this,"iPos");C(this,"iRot");C(this,"iSize");C(this,"vel");C(this,"kind");C(this,"state");C(this,"timer");C(this,"fade");C(this,"size");C(this,"tv");C(this,"tau");C(this,"fw");C(this,"fa");C(this,"ph");C(this,"glide");C(this,"spin");C(this,"rng",Ht(905));C(this,"burstCursor",0);C(this,"started",!1);C(this,"fresh");C(this,"boost");C(this,"active",0);this.spawn=o,this.puffs=s,this.n=e,this.iPos=new Float32Array(e*3),this.iRot=new Float32Array(e*4),this.iSize=new Float32Array(e*2),this.vel=new Float32Array(e*3),this.kind=new Uint8Array(e),this.state=new Uint8Array(e).fill(2),this.timer=new Float32Array(e),this.fade=new Float32Array(e),this.size=new Float32Array(e),this.tv=new Float32Array(e),this.tau=new Float32Array(e),this.fw=new Float32Array(e),this.fa=new Float32Array(e),this.ph=new Float32Array(e),this.glide=new Float32Array(e),this.spin=new Float32Array(e),this.fresh=new Uint8Array(e).fill(1),this.boost=new Float32Array(e).fill(1);const a=this.rng;for(let n=0;n<e;n++){const i=a();this.kind[n]=i<.5?0:i<.84?1:2,this.size[n]=this.kind[n]===2?.036+a()*.022:.038+a()*.026,this.tv[n]=.42+a()*.5,this.tau[n]=.35+a()*.7,this.fw[n]=2.2+a()*3.2,this.fa[n]=.18+a()*.42,this.ph[n]=a()*Math.PI*2,this.glide[n]=a()*Math.PI*2,this.spin[n]=(1.2+a()*3.8)*(a()<.5?-1:1);const r=a()*2-1,u=a()*2-1,d=a()*2-1,f=Math.hypot(r,u,d)||1;this.iRot.set([r/f,u/f,d/f,a()*Math.PI*2],n*4),this.timer[n]=a()*2.5}}respawn(e,o,s,a){const n=this.rng,i=this.kind[e],r=e*3;let u=0,d=0,f=0;if(i===0){const h=Math.floor(n()*(this.spawn.length/3))*3;u=this.spawn[h]+(n()-.5)*.4,d=this.spawn[h+1]+(n()-.5)*.3,f=this.spawn[h+2]+(n()-.5)*.4}else if(i===1)f=-9+n()*22,d=.6+n()*12,u=a?-17+n()*34:-Math.sign(s.x||1)*(17+n()*3);else{o.getWorldDirection(xt),dt.crossVectors(xt,o.up).normalize(),zt.crossVectors(dt,xt).normalize();const h=2.2+n()*5,v=Math.tan(o.fov*Math.PI/360),g=h*v,p=g*o.aspect;let M,b;a?(M=(n()*2-1)*p,b=(n()*2-1)*g):n()<.55?(M=-Math.sign(s.x||1)*(p+.25),b=(n()*1.6-.6)*g):(M=(n()*2-1)*p,b=g+.25),u=o.position.x+xt.x*h+dt.x*M+zt.x*b,d=o.position.y+xt.y*h+dt.y*M+zt.y*b,f=o.position.z+xt.z*h+dt.z*M+zt.z*b,d=Math.max(d,te(u,f)+.2)}this.iPos[r]=u,this.iPos[r+1]=d,this.iPos[r+2]=f,this.vel[r]=s.x*s.strength*.5,this.vel[r+1]=-.1,this.vel[r+2]=s.z*s.strength*.5,this.state[e]=0,this.fade[e]=0,this.timer[e]=0}burst(e,o,s){ot.copy(s.position),V.set(e,o,.5).unproject(s).sub(ot).normalize();let a=1/0;const n=this.puffs;for(let p=0;p<n.length;p+=4){const M=n[p]-ot.x,b=n[p+1]-ot.y,c=n[p+2]-ot.z,m=M*V.x+b*V.y+c*V.z;if(m<0)continue;const x=M-V.x*m,A=b-V.y*m,D=c-V.z*m,q=n[p+3]*1.4;x*x+A*A+D*D<q*q&&m<a&&(a=m)}const i=Number.isFinite(a),r=i?a:9,u=ot.x+V.x*r,d=ot.y+V.y*r,f=ot.z+V.z*r,h=this.rng,v=i?64:16;let g=0;for(let p=0;p<this.n&&g<v;p++){const M=this.burstCursor=(this.burstCursor+1)%this.n;if(M>=this.active||this.state[M]===0&&this.kind[M]!==0&&g<v*.5)continue;const b=M*3,c=i?.3+Math.pow(h(),1.25)*13:0;this.iPos[b]=u-V.x*c+(h()-.5)*.9,this.iPos[b+1]=d-V.y*c+(h()-.5)*.7,this.iPos[b+2]=f-V.z*c+(h()-.5)*.9;const m=h()*Math.PI*2,x=.5+h()*1.1;this.vel[b]=Math.cos(m)*x-V.x*.6,this.vel[b+1]=.25+h()*.6,this.vel[b+2]=Math.sin(m)*x-V.z*.6,this.boost[M]=1.8+h()*1,this.state[M]=0,this.fade[M]=.2,this.timer[M]=0,g++}return i?new L(u,d,f):null}update(e,o,s,a,n,i){const r=this.n;if(this.active=Math.min(r,Math.floor(r*s)),!this.started){this.started=!0;for(let c=0;c<this.active;c++)this.spawnFresh(c,n,a)}if(e<=0)return;const u=a.gust,d=a.strength;let f=!1,h=0,v=0,g=0;const p=Math.tan(n.fov*Math.PI/360),M=Math.hypot(i.vx,i.vy);if(i.active&&M>.02&&M<7){f=!0,ot.copy(n.position),V.set(i.x,i.y,.5).unproject(n).sub(ot).normalize(),n.getWorldDirection(xt),dt.crossVectors(xt,n.up).normalize(),zt.crossVectors(dt,xt).normalize();const c=i.vx*p*n.aspect,m=i.vy*p;h=dt.x*c+zt.x*m,v=dt.y*c+zt.y*m,g=dt.z*c+zt.z*m}const b=n.position.z;for(let c=0;c<r;c++){const m=c*3,x=this.state[c];if(x===2){c<this.active&&(this.fresh[c]?this.spawnFresh(c,n,a):(this.timer[c]-=e*(1+u*6),this.timer[c]<=0&&this.respawn(c,n,a,!1))),this.iSize[c*2]=0;continue}if(x===1){this.timer[c]+=e;const W=3+this.ph[c];this.timer[c]>W&&(this.fade[c]-=e*.8),this.fade[c]<=0&&this.kill(c,u),this.iSize[c*2]=this.size[c]*this.boost[c],this.iSize[c*2+1]=Math.max(0,this.fade[c]);continue}this.fade[c]<1&&(this.fade[c]=Math.min(1,this.fade[c]+e*1.6));let A=this.iPos[m],D=this.iPos[m+1],q=this.iPos[m+2];const z=this.ph[c],nt=Math.sin(o*this.fw[c]+z),it=this.glide[c]+=e*.15*Math.sin(o*.3+z),K=nt*this.fa[c],et=.55+d*.35+u*.9,kt=(Math.sin(D*1.3+o*.9+z)*.32+Math.sin(q*.7+o*1.7+z*2)*.18)*et,mt=Math.sin(A*.8+o*1.1+z*1.3)*.2*et+(u>.3?u*.12:0),lt=Math.cos(A*.9+o*.8+z)*.28*et,yt=a.x*d*(1+u*1.6)+kt+Math.cos(it)*K,Q=a.z*d*(1+u*1.6)+lt+Math.sin(it)*K,Tt=-this.tv[c]*(.5+.5*Math.abs(Math.cos(o*this.fw[c]+z)))+mt,G=1-Math.exp(-e/this.tau[c]);let gt=this.vel[m]+(yt-this.vel[m])*G,l=this.vel[m+1]+(Tt-this.vel[m+1])*G,w=this.vel[m+2]+(Q-this.vel[m+2])*G;if(f){const W=A-ot.x,N=D-ot.y,j=q-ot.z,P=W*V.x+N*V.y+j*V.z;if(P>.5){const R=W-V.x*P,X=N-V.y*P,U=j-V.z*P,O=R*R+X*X+U*U,F=.11*P+.25;if(O<F*F){const ct=Math.sqrt(O)+1e-4,Mt=(1-ct/F)*(1-ct/F);let ut=h*P,bt=v*P,Dt=g*P;const tt=Math.hypot(ut,bt,Dt);tt>1.4&&(ut*=1.4/tt,bt*=1.4/tt,Dt*=1.4/tt);const ft=Math.min(1.2,M)*.7,Lt=Mt*e*5;gt+=(ut+R/ct*ft)*Lt,l+=(bt+X/ct*ft)*Lt,w+=(Dt+U/ct*ft)*Lt}}}A+=gt*e,D+=l*e,q+=w*e,this.vel[m]=gt,this.vel[m+1]=l,this.vel[m+2]=w;const y=c*4;this.iRot[y+3]+=this.spin[c]*e*(.55+Math.abs(nt)*.9+u),this.iRot[y]+=Math.sin(o*.7+z)*e*.3,this.iRot[y+1]+=Math.cos(o*.5+z*1.7)*e*.3;const I=Math.hypot(this.iRot[y],this.iRot[y+1],this.iRot[y+2])||1;this.iRot[y]/=I,this.iRot[y+1]/=I,this.iRot[y+2]/=I;const T=te(A,q)+.012;if(D<=T)D=T,this.state[c]=1,this.timer[c]=0,this.vel[m]=this.vel[m+1]=this.vel[m+2]=0;else if(A<-26||A>26||q>b-.6||q<-24||D>22){this.kill(c,u);continue}this.iPos[m]=A,this.iPos[m+1]=D,this.iPos[m+2]=q,this.boost[c]>1&&(this.boost[c]=1+(this.boost[c]-1)*Math.exp(-e*.18)),this.iSize[c*2]=this.size[c]*this.boost[c],this.iSize[c*2+1]=this.fade[c]}}spawnFresh(e,o,s){this.fresh[e]=0,this.kind[e]===0?(this.respawn(e,o,s,!1),this.iPos[e*3+1]-=this.rng()*4):this.respawn(e,o,s,!0),this.fade[e]=0}kill(e,o){this.state[e]=2,this.boost[e]=1,this.iSize[e*2]=0,this.timer[e]=this.kind[e]===0?(.2+this.rng()*3.2)*(1-o*.8):this.rng()*1.2}}function Po({tree:t,count:e,petalTex:o,wind:s,frozen:a}){const n=k.useMemo(()=>new zo(e,t.spawn,t.puffs),[e,t]),i=k.useMemo(()=>go(e,n.iPos,n.iRot,n.iSize,o),[e,n,o]),r=k.useRef({p:null,t:0});return k.useEffect(()=>()=>{i.mesh.geometry.dispose(),i.mesh.material.dispose()},[i]),Vt((u,d)=>{const f=u.camera,h=a?0:Math.min(d,1/24);for(;B.bursts.length;){const g=B.bursts.shift(),p=n.burst(g.x,g.y,f);p&&(r.current={p,t:0})}if(r.current.p){r.current.t+=h;const g=Math.max(0,1-r.current.t/1.8);H.uShake.value.set(r.current.p.x,r.current.p.y,r.current.p.z,.11*g*g),g<=0&&(r.current.p=null)}const v=B.pointer;n.update(h,u.clock.elapsedTime,B.petalLevel,s,f,{x:v.x,y:v.y,vx:v.vx,vy:v.vy,active:v.inside&&B.mode==="hero"&&!a}),i.aPos.needsUpdate=!0,i.aRot.needsUpdate=!0,i.aSize.needsUpdate=!0},2),Y.jsx("primitive",{object:i.mesh})}const pe=new ae;function qt(t){t.geometry.dispose(),t.material.dispose()}function Ao({quality:t,heroCamZ:e,heroTanH:o,petalTex:s}){const a=t.msaa>0,n=k.useMemo(()=>xo(),[]),i=k.useMemo(()=>wo(),[]),r=Math.round(e/4)*4,u=k.useMemo(()=>yo(t.grass,r,o),[t.grass,r,o]),d=k.useMemo(()=>Mo(t.fallen,r,s,a),[t.fallen,r,s,a]);return k.useEffect(()=>()=>qt(n),[n]),k.useEffect(()=>()=>qt(i),[i]),k.useEffect(()=>()=>qt(u),[u]),k.useEffect(()=>()=>qt(d),[d]),Vt(f=>{const h=f.camera;pe.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),n.material.uniforms.uInvViewProj.value=pe},3),Y.jsxs(Y.Fragment,{children:[Y.jsx("primitive",{object:i}),Y.jsx("primitive",{object:u}),Y.jsx("primitive",{object:d}),Y.jsx("primitive",{object:n})]})}const me=`
varying vec2 vUv;
void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Co=`
uniform sampler2D tScene;
uniform vec2 uSun;
uniform float uAspect;
varying vec2 vUv;
#define SAMPLES 40
void main(){
  vec2 delta = (uSun - vUv) / float(SAMPLES) * 0.95;
  vec2 p = vUv;
  float illum = 0.0;
  float decay = 1.0;
  for (int i = 0; i < SAMPLES; i++){
    p += delta;
    vec4 s = texture(tScene, clamp(p, 0.001, 0.999));
    float sky = 1.0 - s.a;
    float near = exp(-length((p - uSun) * vec2(uAspect, 1.0)) * 6.0);
    illum += sky * near * decay;
    decay *= 0.962;
  }
  illum /= float(SAMPLES);
  float fall = exp(-length((vUv - uSun) * vec2(uAspect, 1.0)) * 2.9);
  gl_FragColor = vec4(vec3(illum * fall * 3.2), 1.0);
}`,ko=`
${Me}
uniform sampler2D tScene;
uniform sampler2D tRays;
uniform float uRays;
uniform vec3 uRayColor;
uniform float uExposure;
uniform float uTime;
uniform float uSat;
varying vec2 vUv;
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec4 sc = texture(tScene, vUv);
  vec3 col = sc.rgb;
  // shafts glow fully in open air (sky, canopy gaps) and only faintly over solid surfaces
  if (uRays > 0.0) col += uRayColor * texture(tRays, vUv).r * uRays * mix(1.0, 0.35, sc.a);
  col *= uExposure;
  col = aces(col);
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, uSat);
  col = pow(col, vec3(1.0 / 2.2));
  vec2 q = vUv - 0.5;
  col *= 1.0 - dot(q, q) * 0.42;
  col += (hash12(gl_FragCoord.xy + fract(uTime * 7.0) * 113.0) - 0.5) / 160.0;
  gl_FragColor = vec4(col, 1.0);
}`;function To(){const t=new Yt;return t.setAttribute("position",new ne([-1,-1,0,3,-1,0,-1,3,0],3)),t}class Do{constructor(e,o){C(this,"sceneRT");C(this,"raysRT");C(this,"quadScene",new we);C(this,"quadCam",new ye(-1,1,1,-1,0,1));C(this,"quad");C(this,"raysMat");C(this,"compMat");C(this,"sunNdc",new L);C(this,"exposure",1);C(this,"rays",1);this.gl=e;const s=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float");this.sceneRT=new Qt(4,4,{type:s?ue:fe,samples:o.msaa,depthBuffer:!0,stencilBuffer:!1,minFilter:Nt,magFilter:Nt}),this.raysRT=o.rays?new Qt(4,4,{type:s?ue:fe,depthBuffer:!1,minFilter:Nt,magFilter:Nt}):null,this.raysMat=new $t({vertexShader:me,fragmentShader:Co,uniforms:{tScene:{value:this.sceneRT.texture},uSun:{value:new ge(.8,.7)},uAspect:{value:1}},depthTest:!1,depthWrite:!1}),this.compMat=new $t({vertexShader:me,fragmentShader:ko,uniforms:{tScene:{value:this.sceneRT.texture},tRays:{value:this.raysRT?this.raysRT.texture:null},uRays:{value:0},uRayColor:{value:new L(1,.8,.62)},uExposure:{value:1},uTime:{value:0},uSat:{value:1.04}},depthTest:!1,depthWrite:!1}),this.quad=new pt(To(),this.compMat),this.quad.frustumCulled=!1,this.quadScene.add(this.quad)}setSize(e,o){this.sceneRT.setSize(e,o),this.raysRT?.setSize(Math.max(2,Math.round(e/4)),Math.max(2,Math.round(o/4))),this.raysMat.uniforms.uAspect.value=e/o}render(e,o,s,a,n){const i=this.gl;i.setRenderTarget(this.sceneRT),i.setClearColor(0,0),i.clear(!0,!0,!1),i.render(e,o),this.sunNdc.copy(o.position).addScaledVector(s,1e3).project(o);const r=this.sunNdc.x*.5+.5,u=this.sunNdc.y*.5+.5,d=Math.max(0,Math.abs(r-.5)-.5)+Math.max(0,Math.abs(u-.5)-.5),f=this.sunNdc.z<1?Math.exp(-d*3):0;let h=0;this.raysRT&&f>.01&&this.rays>.01&&(this.raysMat.uniforms.uSun.value.set(r,u),this.quad.material=this.raysMat,i.setRenderTarget(this.raysRT),i.render(this.quadScene,this.quadCam),h=this.rays*f),this.quad.material=this.compMat;const v=this.compMat.uniforms;v.uRays.value=h,v.uRayColor.value.copy(a),v.uExposure.value=this.exposure,v.uTime.value=n,i.setRenderTarget(null),i.render(this.quadScene,this.quadCam)}dispose(){this.sceneRT.dispose(),this.raysRT?.dispose(),this.raysMat.dispose(),this.compMat.dispose(),this.quad.geometry.dispose()}}function Pe(t){const e=new je(t);return e.premultiplyAlpha=!0,e.generateMipmaps=!0,e.minFilter=Ne,e.magFilter=Nt,e.wrapS=e.wrapT=Ue,e.anisotropy=4,e.needsUpdate=!0,e}const Fo=(t,e,o,s=1)=>`rgba(${Math.round(t)},${Math.round(e)},${Math.round(o)},${s})`,ht=(t,e,o=1)=>Fo(t[0]*e,t[1]*e,t[2]*e,o);function Ae(t,e,o,s=.13){t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(e*.12,-o*.5,e*.62,-o*.66,e*.96,-o*.24),t.quadraticCurveTo(e*.99,-o*.08,e*(1-s),0),t.quadraticCurveTo(e*.99,o*.08,e*.96,o*.24),t.bezierCurveTo(e*.62,o*.66,e*.12,o*.5,0,0),t.closePath()}const Eo=[226,128,160],Wo=[247,196,212],Lo=[255,241,245],Ro=[206,82,126],Bo=[236,150,182];function Io(t,e,o,s,a,n,i){t.save(),t.translate(o,s),t.rotate(e()*Math.PI*2),t.scale(1,S(e,.62,1));const r=i?2:1;for(let f=0;f<r;f++){const h=a*(f===0?1:.72),v=f*.63,g=i?Ro:Eo,p=i?Bo:Wo;for(let M=0;M<5;M++){t.save(),t.rotate(v+M/5*Math.PI*2+S(e,-.12,.12));const b=h*S(e,.9,1.05),c=b*S(e,.78,.92),m=t.createRadialGradient(0,0,0,0,0,b);m.addColorStop(0,ht(g,n)),m.addColorStop(.28,ht(p,n)),m.addColorStop(.72,ht(Lo,n)),m.addColorStop(1,ht([255,248,250],n)),Ae(t,b,c),t.fillStyle=m,t.fill(),t.lineWidth=Math.max(.6,a*.025),t.strokeStyle=ht([214,150,172],n,.35),t.stroke(),t.strokeStyle=ht([236,170,190],n,.28),t.lineWidth=Math.max(.4,a*.012);for(let x=-1;x<=1;x++)t.beginPath(),t.moveTo(b*.1,0),t.quadraticCurveTo(b*.5,x*c*.12,b*.82,x*c*.22),t.stroke();t.restore()}}const u=t.createRadialGradient(0,0,0,0,0,a*.26);u.addColorStop(0,ht([196,70,112],n)),u.addColorStop(1,ht([226,128,160],n,0)),t.fillStyle=u,t.beginPath(),t.arc(0,0,a*.26,0,Math.PI*2),t.fill();const d=i?8:18;for(let f=0;f<d;f++){const h=e()*Math.PI*2,v=a*S(e,.24,.44);t.strokeStyle=ht([246,214,222],n,.9),t.lineWidth=Math.max(.5,a*.018),t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(h)*v,Math.sin(h)*v),t.stroke(),t.fillStyle=e()<.6?ht([236,190,92],n):ht([206,140,104],n),t.beginPath(),t.arc(Math.cos(h)*v,Math.sin(h)*v,Math.max(.8,a*.035),0,Math.PI*2),t.fill()}t.restore()}function jo(t,e,o,s,a){t.save(),t.translate(o,s),t.rotate(e()*Math.PI*2),t.strokeStyle="rgba(120,70,60,0.9)",t.lineWidth=Math.max(1,a*.12),t.beginPath(),t.moveTo(0,0),t.lineTo(-a*1.4,0),t.stroke();const n=t.createRadialGradient(a*.2,-a*.2,0,0,0,a);n.addColorStop(0,"rgb(250,190,210)"),n.addColorStop(1,"rgb(205,92,132)"),t.fillStyle=n,t.beginPath(),t.ellipse(0,0,a,a*.72,0,0,Math.PI*2),t.fill(),t.fillStyle="rgba(126,72,58,0.95)",t.beginPath(),t.ellipse(-a*.75,0,a*.35,a*.5,0,0,Math.PI*2),t.fill(),t.restore()}function xe(t,e,o,s,a){t.save(),t.translate(o,s),t.rotate(e()*Math.PI*2);const n=t.createLinearGradient(0,0,a,0),i=e()<.5;n.addColorStop(0,i?"rgb(120,82,48)":"rgb(92,118,52)"),n.addColorStop(1,i?"rgb(162,112,64)":"rgb(138,160,74)"),t.fillStyle=n,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(a*.5,-a*.32,a,0),t.quadraticCurveTo(a*.5,a*.32,0,0),t.fill(),t.restore()}function No(){const e=document.createElement("canvas");e.width=256*4,e.height=256*2;const o=e.getContext("2d"),s=Ht(1805);for(let a=0;a<8;a++){const n=a%4*256+128,i=Math.floor(a/4)*256+256/2;o.save(),o.beginPath(),o.rect(n-256/2,i-256/2,256,256),o.clip();const r=a===3||a===7,u=r?5+Math.floor(s()*2):6+Math.floor(s()*5),d=[];for(let h=0;h<u;h++){const v=s()*Math.PI*2,g=Math.pow(s(),.7)*70;d.push({x:n+Math.cos(v)*g,y:i+Math.sin(v)*g*.9,r:S(s,r?34:26,r?46:40),depth:s()})}d.sort((h,v)=>h.depth-v.depth),(a===2||a===6)&&xe(o,s,n+S(s,-60,20),i+S(s,-40,50),62),a===5&&xe(o,s,n+30,i-40,54);for(const h of d)Io(o,s,h.x,h.y,h.r,.8+.2*h.depth,r);const f=a%3===0?2:1;for(let h=0;h<f;h++){const v=s()*Math.PI*2;jo(o,s,n+Math.cos(v)*92,i+Math.sin(v)*86,S(s,8,11))}o.restore()}return Pe(e)}function Uo(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d");o.translate(128*.06,128/2);const s=128*.9,a=128*.78,n=o.createLinearGradient(0,0,s,0);n.addColorStop(0,"rgb(232,140,170)"),n.addColorStop(.3,"rgb(248,198,214)"),n.addColorStop(.75,"rgb(255,236,242)"),n.addColorStop(1,"rgb(255,247,249)"),Ae(o,s,a,.12),o.fillStyle=n,o.fill(),o.strokeStyle="rgba(238,168,190,0.35)",o.lineWidth=1.2;for(let i=-2;i<=2;i++)o.beginPath(),o.moveTo(s*.06,0),o.quadraticCurveTo(s*.5,i*a*.07,s*.85,i*a*.13),o.stroke();return Pe(e)}const $=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],st=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],E=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Xt=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],re=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Oo=t=>Math.hypot(t[0],t[1],t[2]),_=t=>{const e=Oo(t)||1;return[t[0]/e,t[1]/e,t[2]/e]},wt=(t,e,o)=>t+(e-t)*o;function ee(t){const e=Math.abs(t[1])<.9?[0,1,0]:[1,0,0];return _(re(t,e))}function Ce(t,e,o){const s=Math.cos(o),a=Math.sin(o),n=re(e,t),i=Xt(e,t)*(1-s);return[t[0]*s+n[0]*a+e[0]*i,t[1]*s+n[1]*a+e[1]*i,t[2]*s+n[2]*a+e[2]*i]}function oe(t){const e=t()*2-1,o=t()*Math.PI*2,s=Math.sqrt(1-e*e);return[s*Math.cos(o),e,s*Math.sin(o)]}const Z={center:[0,6,0],rx:10,rz:7,top:4.9,bottom:3.4};function Wt(t){const e=t[0]-Z.center[0],o=t[1]-Z.center[1],s=t[2]-Z.center[2],a=o>0?Z.top:Z.bottom,n=Math.atan2(s,e),i=Math.atan2(o,Math.hypot(e,s)),r=1+.09*Math.sin(3*n+.6)+.07*Math.sin(5*n+2.1+i*2)+.06*Math.sin(7*n-1.3+i*3)+.06*Math.sin(i*5+n*2)+.04*Math.sin(11*n+i*6+.4);return Math.hypot(e/Z.rx,o/a,s/Z.rz)/r}function ke(t){const e=t[0]-Z.center[0],o=t[1]-Z.center[1],s=t[2]-Z.center[2],a=o>0?Z.top:Z.bottom;return _([e/(Z.rx*Z.rx),o/(a*a),s/(Z.rz*Z.rz)])}const se={0:{seg:.11,sides:26,up:.06,out:0,droop:0,wiggle:.05,flex:0},1:{seg:.24,sides:14,up:.022,out:.018,droop:.035,wiggle:.07,flex:.035},2:{seg:.2,sides:9,up:.03,out:.02,droop:.03,wiggle:.11,flex:.05},3:{seg:.17,sides:5,up:.02,out:.02,droop:.045,wiggle:.16,flex:.07},4:{seg:.13,sides:4,up:.035,out:.01,droop:.02,wiggle:.2,flex:.08},9:{seg:.14,sides:10,up:-.03,out:.03,droop:0,wiggle:.05,flex:0}};function Ft(t){const e=se[t.level],o=Math.max(3,Math.ceil(t.length/e.seg)),s=t.length/o,a=[t.start],n=[t.r0],i=[0];let r=t.start,u=_(t.dir);const d=t.rng()*100,f=t.rng()*100,h=t.rng()*100;for(let p=1;p<=o;p++){const M=p/o,b=Math.hypot(r[0],r[2]),c=b>.05?[r[0]/b,0,r[2]/b]:[0,0,0];let m=$(u,E([0,1,0],e.up));m=$(m,E(c,e.out)),m=$(m,E([0,-1,0],e.droop*M*M));const x=e.wiggle;if(m=$(m,[At(p*.45,d)*x,At(p*.45,f)*x*.6,At(p*.45,h)*x]),t.steer!==!1){const A=$(r,E(_(m),s*2)),D=Wt(A);D>.9&&(m=st(m,E(ke(A),(D-.9)*2.2)))}u=_(m),r=$(r,E(u,s)),a.push(r),n.push(wt(t.r0,t.r1,Math.pow(M,.85))),i.push(s*p)}const v=t.length,g=se[t.level].flex;return{level:t.level,pts:a,rad:n,arc:i,length:v,phase:t.phase,rootPhase:t.rootPhase,flexLimbAt:p=>t.level===1?g*Math.pow(_t(p/v,0,1),1.5):t.flexLimbBase,flexOwnAt:p=>t.level>=2&&t.level<9?t.flexOwnBase+g*Math.pow(_t(p/v,0,1),1.4):0}}function Ut(t,e){const o=_t(e,0,1)*(t.pts.length-1),s=Math.min(Math.floor(o),t.pts.length-2),a=o-s,n=$(E(t.pts[s],1-a),E(t.pts[s+1],a)),i=_(st(t.pts[s+1],t.pts[s])),r=wt(t.rad[s],t.rad[s+1],a);return{p:n,tan:i,r,s:e*t.length}}const Vo={2:{count:[6,8],tRange:[.22,.97],length:(t,e,o)=>(2.2+(1-e)*2.4)*S(o,.8,1.15)*(t.length/6.5),angle:[.5,.95],upBias:.55,outBias:.45,rScale:.6,rEnd:.022},3:{count:[4,6],tRange:[.18,.96],length:(t,e,o)=>(1.05+(1-e)*1.2)*S(o,.75,1.2),angle:[.5,1],upBias:.35,outBias:.4,rScale:.58,rEnd:.011},4:{count:[3,5],tRange:[.25,1],length:(t,e,o)=>S(o,.32,.75),angle:[.55,1.05],upBias:.3,outBias:.25,rScale:.6,rEnd:.005}};function Gt(t,e,o,s){const a=Vo[e],n=Math.round(S(o,a.count[0],a.count[1]+.99)-.49);let i=o()*Math.PI*2;for(let r=0;r<n;r++){const u=wt(a.tRange[0],a.tRange[1],(r+S(o,.15,.85))/n),d=Ut(t,u);if(Wt(d.p)>1.04&&e>2)continue;i+=2.39996+S(o,-.35,.35);let f=Ce(ee(d.tan),d.tan,i);const h=Math.hypot(d.p[0],d.p[2]),v=h>.05?[d.p[0]/h,0,d.p[2]/h]:oe(o);Xt(f,v)<-.35&&(f=E(f,-1)),f=_($($(f,E(v,a.outBias)),[0,a.upBias,0])),f=_(st(f,E(d.tan,Xt(f,d.tan))));const g=S(o,a.angle[0],a.angle[1]),p=_($(E(d.tan,Math.cos(g)),E(f,Math.sin(g)))),M=Math.max(a.rEnd*1.6,d.r*a.rScale*S(o,.85,1.05)),b=a.length(t,u,o),c=st(d.p,E(p,d.r*.5)),m=Ft({start:c,dir:p,length:b,r0:M,r1:a.rEnd,level:e,rng:o,phase:o()*Math.PI*2,rootPhase:t.rootPhase,flexLimbBase:t.flexLimbAt(d.s),flexOwnBase:t.flexOwnAt(d.s)});s.push(m)}}function _o(t=1805,e=3e4){const o=performance.now(),s=Ht(t),a=[],n=_([S(s,-.08,-.03),1,S(s,-.02,.03)]),i=Ft({start:[0,-.35,0],dir:n,length:2.85,r0:.62,r1:.43,level:0,rng:s,phase:0,rootPhase:0,flexLimbBase:0,flexOwnBase:0,steer:!1});a.push(i);const r=7;for(let l=0;l<r;l++){const w=l/r*Math.PI*2+S(s,-.25,.25),y=_([Math.cos(w),-.2,Math.sin(w)]);a.push(Ft({start:[Math.cos(w)*.25,.32,Math.sin(w)*.25],dir:y,length:S(s,1.3,2.3),r0:S(s,.2,.26),r1:.02,level:9,rng:s,phase:0,rootPhase:0,flexLimbBase:0,flexOwnBase:0,steer:!1}))}const u=[],d=6,f=S(s,-.2,.2);for(let l=0;l<d;l++){const w=f+l/d*Math.PI*2+S(s,-.18,.18),y=Math.abs(Math.cos(w)),I=wt(.78,.46,y)+S(s,-.08,.08),T=_([Math.cos(w)*Math.cos(I),Math.sin(I),Math.sin(w)*Math.cos(I)]),W=Ut(i,S(s,.78,.97));u.push(Ft({start:st(W.p,E(T,.2)),dir:T,length:wt(5.6,8.6,y)*S(s,.94,1.06),r0:wt(.25,.32,y),r1:.05,level:1,rng:s,phase:s()*Math.PI*2,rootPhase:s()*Math.PI*2,flexLimbBase:0,flexOwnBase:0}))}for(let l=0;l<2;l++){const w=f+Math.PI*(.5+l)+S(s,-.3,.3),y=S(s,1.12,1.28),I=_([Math.cos(w)*Math.cos(y),Math.sin(y),Math.sin(w)*Math.cos(y)]),T=Ut(i,.97);u.push(Ft({start:st(T.p,E(I,.2)),dir:I,length:S(s,5.4,6.2),r0:.21,r1:.045,level:1,rng:s,phase:s()*6.28,rootPhase:s()*6.28,flexLimbBase:0,flexOwnBase:0}))}{const l=Math.PI+S(s,-.25,.1),w=_([Math.cos(l),.36,Math.sin(l)*.6]),y=Ut(i,.62);u.push(Ft({start:st(y.p,E(w,.25)),dir:w,length:7,r0:.23,r1:.045,level:1,rng:s,phase:s()*6.28,rootPhase:s()*6.28,flexLimbBase:0,flexOwnBase:0}))}a.push(...u);const h=[];u.forEach(l=>Gt(l,2,s,h)),a.push(...h);const v=[];h.forEach(l=>Gt(l,3,s,v)),u.forEach(l=>Gt(l,3,s,v)),a.push(...v);const g=[];v.forEach(l=>Gt(l,4,s,g)),a.push(...g);const p=[],M=(l,w,y,I,T)=>{const W=Math.max(1,Math.floor(l.length*(1-w)/y));for(let N=0;N<=W;N++){const j=w+(1-w)*(W===0?1:N/W),P=Ut(l,Math.min(1,j+S(s,-.04,.04))),R=Ce(ee(P.tan),P.tan,s()*Math.PI*2),X=$($(P.p,E(R,S(s,.04,.14))),[0,S(s,-.04,.1),0]),U=Wt(X);if(U>1.1||U<.5&&s()<.7)continue;const O=.75+.35*j;p.push({c:X,r:S(s,I,T)*O,tint:0,wind:[l.flexLimbAt(P.s),l.flexOwnAt(P.s)+.015,l.phase,l.rootPhase]})}};g.forEach(l=>M(l,.3,.45,.36,.56)),v.forEach(l=>M(l,.55,.5,.4,.6)),h.forEach(l=>M(l,.88,.5,.42,.6));const b=[];for(const l of[...u,...h,...v])for(let w=1;w<l.pts.length;w++)b.push({p:l.pts[w],b:l,s:l.arc[w],r:l.rad[w]});const c=Z.center,m=1500;for(let l=0;l<m;l++){const w=oe(s);if(w[1]<-.55)continue;let y=0,I=14;for(let O=0;O<16;O++){const F=(y+I)/2;Wt($(c,E(w,F)))<1?y=F:I=F}const T=$(c,E(w,y*S(s,.78,.98)));let W=1/0,N=0;for(let O=0;O<b.length;O++){const F=b[O].p,ct=F[0]-T[0],Mt=F[1]-T[1],ut=F[2]-T[2],bt=ct*ct+Mt*Mt+ut*ut;bt<W&&(W=bt,N=O)}const j=b[N],P=Math.sqrt(W);if(P<.3)continue;const R=4,X=_(st(T,j.p)),U=Ft({start:j.p,dir:X,length:P,r0:Math.min(.025,j.r*.55),r1:.006,level:R,rng:s,phase:s()*Math.PI*2,rootPhase:j.b.rootPhase,flexLimbBase:j.b.flexLimbAt(j.s),flexOwnBase:j.b.flexOwnAt(j.s),steer:!1});a.push(U),g.push(U),M(U,P>1.6?.6:.4,.55,.55,.85)}const x=[],A=[],D=[],q=[],z=[],nt=[];for(const l of a){if(l.level===4)continue;const y=se[l.level].sides,I=l.level===0;let T=_(st(l.pts[1],l.pts[0])),W=ee(T);const N=x.length/3;for(let P=0;P<l.pts.length;P++){const R=l.pts[P],X=P<l.pts.length-1?_(st(l.pts[P+1],R)):T,U=_($(T,X));W=_(st(W,E(U,Xt(W,U))));const O=re(U,W),F=l.arc[P],ct=R[1];let Mt=l.rad[P],ut=0;I&&(ut=.95*Math.exp(-(F-0)/.42),Mt*=1+ut);const bt=P>0?(Mt-l.rad[P-1])/Math.max(1e-4,l.arc[P]-l.arc[P-1]):0;for(let Dt=0;Dt<y;Dt++){const tt=Dt/y*Math.PI*2;let ft=Mt;if(I){const le=F*.55;ft*=1+(.2*ut+.045)*Math.cos(5*(tt+le)+.7)+.035*Math.cos(3*(tt-le*.6)+2),ft*=1+.025*At(tt*3+F*4,3.1)}else(l.level===1||l.level===9)&&(ft*=1+.06*At(tt*2.2+F*3,l.phase)+.03*Math.cos(3*tt+F*1.2));const Lt=$(E(W,Math.cos(tt)),E(O,Math.sin(tt))),Bt=$(R,E(Lt,ft));x.push(Bt[0],Bt[1],Bt[2]);const It=_(st(Lt,E(U,bt*.6)));A.push(It[0],It[1],It[2]),D.push(Math.cos(tt)*ft,Math.sin(tt)*ft,F),q.push(l.flexLimbAt(F),l.flexOwnAt(F),l.phase,l.rootPhase);const Te=Wt(Bt),De=.45+.55*vt(-.1,.9,Bt[1]),Fe=ct>3?wt(.32,1,vt(.25,1,Te)):wt(1,.72,vt(1.2,3,ct)),Ee=It[1]<0?1+It[1]*.25:1;z.push(De*Fe*Ee)}T=X}const j=l.pts.length;for(let P=0;P<j-1;P++)for(let R=0;R<y;R++){const X=N+P*y+R,U=N+P*y+(R+1)%y,O=N+(P+1)*y+R,F=N+(P+1)*y+(R+1)%y;nt.push(X,U,O,U,F,O)}if(l.level>=1&&l.level!==9){const P=l.pts[j-1],R=_(st(P,l.pts[j-2])),X=$(P,E(R,l.rad[j-1]*1.5)),U=x.length/3;x.push(X[0],X[1],X[2]),A.push(R[0],R[1],R[2]),D.push(0,0,l.length),q.push(l.flexLimbAt(l.length),l.flexOwnAt(l.length),l.phase,l.rootPhase),z.push(z[z.length-1]);const O=N+(j-1)*y;for(let F=0;F<y;F++)nt.push(O+F,O+(F+1)%y,U)}}for(const l of p){const w=s();l.tint=w<.14?S(s,0,.2):w>.88?S(s,.78,1):S(s,.3,.68)}const it=p.map(l=>l.r*l.r*(Wt(l.c)>.72?1:.35));let K=0;for(const l of it)K+=l;const et=Math.pow(3e4/e,.42),kt=new Float32Array(e*3),mt=new Float32Array(e*3),lt=new Float32Array(e*4),yt=new Float32Array(e*4),Q=new Float32Array(e*2),Tt=[];let G=0;for(let l=0;l<p.length;l++){const w=p[l],y=e*it[l]/K;let I=Math.floor(y)+(s()<y-Math.floor(y)?1:0);for(;I-- >0&&G<e;){const T=oe(s),W=w.r*(.15+.85*Math.pow(s(),.6)),N=$(w.c,[T[0]*W,T[1]*W*.82,T[2]*W]),j=Wt(N),P=T,R=ke(N),X=_($(E(P,.6),E(R,.75))),U=wt(.28,1,vt(.5,1.02,j)),O=.38+.62*(.5+.5*T[1])*(.5+.5*(W/w.r));kt.set(N,G*3),mt.set(X,G*3),lt.set([w.wind[0],w.wind[1]+.012*(W/w.r),w.wind[2],w.wind[3]],G*4),yt.set([S(s,.3,.46)*et,s()*Math.PI*2,_t(w.tint+S(s,-.14,.14),0,1),U*O],G*4),Q.set([Math.floor(s()*8),s()],G*2),j>.78&&s()<.12&&Tt.push(N[0],N[1],N[2]),G++}}const gt=new Float32Array(p.length*4);return p.forEach((l,w)=>gt.set([l.c[0],l.c[1],l.c[2],l.r],w*4)),{bark:{position:new Float32Array(x),normal:new Float32Array(A),cyl:new Float32Array(D),wind:new Float32Array(q),ao:new Float32Array(z),index:new Uint32Array(nt)},cards:{count:G,offset:kt.subarray(0,G*3),normal:mt.subarray(0,G*3),wind:lt.subarray(0,G*4),params:yt.subarray(0,G*4),extra:Q.subarray(0,G*2)},puffs:gt,spawn:new Float32Array(Tt),stats:{branches:a.length,barkVerts:x.length/3,barkTris:nt.length/3,puffs:p.length,cards:G,ms:Math.round(performance.now()-o)}}}function Ho(t){const e=window.devicePixelRatio||1,o=Math.sqrt(t.maxPixels/Math.max(1,innerWidth*innerHeight));return Math.max(.75,Math.min(t.dprCap,e,o))}function Qo({quality:t,active:e,onReady:o,onFail:s}){const[a,n]=k.useState(null),i=k.useMemo(()=>Ho(t),[t]);return k.useEffect(()=>{let r=!0,u=null;const d=()=>r&&n(_o(1805,t.cards));try{u=new Worker(new URL(""+new URL("treeWorker-DjOpUtZv.js",import.meta.url).href,import.meta.url),{type:"module"}),u.onmessage=f=>{r&&n(f.data),u?.terminate()},u.onerror=()=>{u?.terminate(),d()},u.postMessage({seed:1805,cards:t.cards})}catch{d()}return()=>{r=!1,u?.terminate()}},[t.cards]),Y.jsx(Oe,{className:"sakura-canvas",dpr:i,flat:!0,linear:!0,frameloop:e?B.reducedMotion?"demand":"always":"never",camera:{fov:38,near:.1,far:4e3,position:[0,1.7,40]},gl:{antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance"},onCreated:({gl:r})=>{r.domElement.addEventListener("webglcontextlost",u=>{u.preventDefault(),s()})},children:a&&Y.jsx(Go,{tree:a,quality:t,onReady:o,baseDpr:i})})}const qo=(t,e,o)=>t+(e-t)*o;function Go({tree:t,quality:e,onReady:o,baseDpr:s}){const a=Pt(z=>z.gl),n=Pt(z=>z.scene),i=Pt(z=>z.camera),r=Pt(z=>z.size),u=Pt(z=>z.viewport.dpr),d=Pt(z=>z.setDpr),f=Pt(z=>z.invalidate);k.useEffect(()=>(B.invalidate=f,()=>{B.invalidate=null}),[f]);const h=k.useMemo(()=>({atlas:No(),petal:Uo()}),[]);k.useEffect(()=>()=>Object.values(h).forEach(z=>z.dispose()),[h]);const v=k.useMemo(()=>new Do(a,{msaa:e.msaa,rays:e.rays}),[a,e.msaa,e.rays]);k.useEffect(()=>()=>v.dispose(),[v]),k.useEffect(()=>{const z=a.getDrawingBufferSize(new ge);v.setSize(z.x,z.y)},[a,v,r.width,r.height,u]);const g=r.width/Math.max(1,r.height),p=k.useMemo(()=>Xe(g),[g]),M=k.useMemo(()=>Ye(g),[g]),b=Math.tan(p.fov*Math.PI/360)*g,c=k.useRef({x:1,z:.1,strength:.5,gust:0}).current,m=k.useRef({next:7,start:-100,amp:.8}).current,x=k.useRef({px:0,py:0,lastX:0,lastY:0,frames:0,ready:!1,fpsAcc:0,fpsN:0,dpr:s,warm:0,slow:0}).current,A=k.useMemo(()=>new L,[]),D=k.useMemo(()=>new L,[]),q=k.useMemo(()=>new L,[]);return Vt((z,nt)=>{const it=B.reducedMotion,K=it?14:z.clock.elapsedTime,et=Math.min(nt,1/20);H.uTime.value=K;const kt=.32*At(K*.018,1)+.12*Math.sin(K*.05);c.x=Math.cos(kt),c.z=Math.sin(kt),c.strength=.42+.42*At(K*.035,7)+.1*Math.sin(K*.11),!it&&K>m.next&&(m.start=K,m.amp=.55+Math.random()*.45,m.next=K+9+Math.random()*9);const mt=K-m.start;c.gust=mt<0||mt>6?0:m.amp*vt(0,1.6,mt)*(1-vt(3,6,mt)),H.uWind.value.set(c.x,c.z,c.strength,c.gust),B.wind=c.strength,B.gust=c.gust;const lt=B.mode==="contact";qe(lt?.6:B.dawn),H.uTreeLight.value=lt?1:B.treeLight,H.uMist.value=lt?.55:B.mist,v.exposure=lt?.98:B.exposure,v.rays=lt?.45:1;const yt=H.uSunColor.value;q.set(yt.r,yt.g,yt.b).multiplyScalar(.11);const Q=B.pointer,Tt=1-Math.exp(-et*10),G=et>0?(Q.x-x.lastX)/et:0,gt=et>0?(Q.y-x.lastY)/et:0;Q.vx+=(G-Q.vx)*Tt,Q.vy+=(gt-Q.vy)*Tt,x.lastX=Q.x,x.lastY=Q.y;const l=it?0:1;x.px+=(Q.x*l-x.px)*(1-Math.exp(-et*2.2)),x.py+=(Q.y*l-x.py)*(1-Math.exp(-et*2.2));let w;if(lt){const y=vt(0,1,B.contact);A.copy(M.pos),A.y+=(1-y)*-.5,A.z+=(1-y)*2.5,D.copy(M.target),D.y+=(1-y)*-1.2,w=M.fov,A.x+=x.px*.35,A.y+=x.py*.15}else{const y=B.intro;A.set(p.pos.x-1.2,p.pos.y-.25,p.pos.z+17),D.set(p.target.x-.5,p.target.y+4.2,p.target.z),A.lerp(p.pos,y),D.lerp(p.target,y),w=qo(p.fov+4,p.fov,y);const I=vt(.6,1,y);A.x+=(x.px*.55+Math.sin(K*.11)*.14)*I,A.y+=(x.py*.24+Math.sin(K*.15)*.05)*I;const T=vt(0,1,B.heroScroll);A.y+=T*3.4,A.z-=T*(p.pos.z*.3),D.y+=T*4.2}i.position.copy(A),i.lookAt(D),Math.abs(i.fov-w)>.01&&(i.fov=w,i.updateProjectionMatrix()),i.updateMatrixWorld()},1),Vt((z,nt)=>{if(v.render(n,i,H.uSunDir.value,q,z.clock.elapsedTime),x.frames++,B.reducedMotion&&x.frames<6&&z.invalidate(),!x.ready&&x.frames>=3&&(x.ready=!0,document.documentElement.dataset.scene="ready",o()),B.introDone&&!B.reducedMotion&&(x.warm+=nt,x.warm>4&&(x.fpsAcc+=Math.min(nt,.25),x.fpsN++,x.fpsAcc>2.5))){const it=x.fpsAcc/x.fpsN;B.fps=1/it,x.slow=it>1/40?x.slow+1:0,x.slow>=2&&(x.slow=0,x.dpr>.8?(x.dpr=Math.max(.75,x.dpr*.85),d(x.dpr)):v.raysRT&&(v.raysRT=null)),x.fpsAcc=0,x.fpsN=0}},10),Y.jsxs(Y.Fragment,{children:[Y.jsx(Ao,{quality:e,heroCamZ:p.pos.z,heroTanH:b,petalTex:h.petal}),Y.jsx(So,{tree:t,atlas:h.atlas,a2c:e.msaa>0,shadowSize:e.shadowSize}),Y.jsx(Po,{tree:t,count:e.petals,petalTex:h.petal,wind:c,frozen:B.reducedMotion})]})}export{Qo as default};
