"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { MotionValue } from "motion/react";
import { OrbSkeleton } from "./OrbSkeleton";

/* ---- Tweak the look here ---- */
const COLOR_A = "#d4ff4f"; // inner cloud (brand lime). Try "#3ec6ff" for the cyan orb in the reference.
const COLOR_B = "#eef6dc"; // shell + halo
const COUNTS = { shell: 24000, inner: 15000, halo: 6000 };

const noise = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const vertex = /* glsl */ `
uniform float uTime, uScroll, uIntro, uSize, uPixelRatio, uHover;
uniform vec3 uMouse;   // world xy + influence radius
uniform vec2 uFocus;   // pointer in the orb's local space
attribute vec4 aData;  // x layer, yzw random
varying float vAlpha;
varying float vMix;
${noise}
void main(){
  vec3 p = position;
  float layer = aData.x, r1 = aData.y, r2 = aData.z, r3 = aData.w;
  float t = uTime;
  float alpha;

  if (layer < 0.5) {                       // shell
    vec3 n = normalize(p);
    float d = snoise(n * 1.7 + t * 0.07);
    p = n * (1.0 + d * 0.014 + (r1 - 0.5) * 0.02);
    alpha = 0.5 + 0.5 * r2;
    vMix = 0.85;
  } else if (layer < 1.5) {                // swirling inner cloud
    float rad = length(p.xy);
    float ang = t * (0.18 + 0.5 / (0.35 + rad));
    float c = cos(ang), s = sin(ang);
    p.xy = mat2(c, -s, s, c) * p.xy;
    vec3 q = p * 2.1 + vec3(t * 0.14, -t * 0.09, t * 0.11);
    p += vec3(snoise(q), snoise(q + 17.3), snoise(q + 41.7)) * 0.2;
    vec2 toF = uFocus - p.xy;
    p.xy += toF * smoothstep(0.95, 0.0, length(toF)) * 0.4 * uHover;
    alpha = 0.45 + 0.55 * r2;
    vMix = r3 * 0.25;
  } else {                                 // faint halo
    vec3 n = normalize(p);
    float k = r1;
    p = n * (1.05 + k * 0.5);
    p += vec3(snoise(n * 2.0 + t * 0.1), snoise(n * 2.0 + 9.0 + t * 0.1), snoise(n * 2.0 + 21.0)) * 0.05;
    alpha = (0.1 + 0.22 * r2) * (1.0 - k * 0.8);
    vMix = 0.6;
  }

  // scroll: particles drift outward and fade
  p += normalize(position + 1e-4) * uScroll * (0.5 + r3 * 2.4);
  // intro: bloom from the centre
  float e = 1.0 - pow(1.0 - uIntro, 3.0);
  p *= mix(0.15, 1.0, e);

  vec4 world = modelMatrix * vec4(p, 1.0);
  // pointer pushes the shell and halo away
  vec2 dm = world.xy - uMouse.xy;
  float dist = length(dm);
  float push = smoothstep(uMouse.z, 0.0, dist) * ((layer > 0.5 && layer < 1.5) ? 0.3 : 1.0) * uHover;
  world.xy += normalize(dm + 1e-5) * push * uMouse.z * 0.32;
  world.z += push * 0.25;

  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;
  float base = layer < 0.5 ? 1.75 : (layer < 1.5 ? 1.4 : 1.1);
  gl_PointSize = uSize * uPixelRatio * base * (0.55 + r1 * 0.9) / -mv.z;
  vAlpha = alpha * e * (1.0 - uScroll * 0.95);
}`;

const fragment = /* glsl */ `
uniform vec3 uColorA, uColorB;
varying float vAlpha;
varying float vMix;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.05, d);
  gl_FragColor = vec4(mix(uColorA, uColorB, vMix), a * vAlpha);
}`;

function buildGeometry(scale: number) {
  const n = { shell: Math.floor(COUNTS.shell * scale), inner: Math.floor(COUNTS.inner * scale), halo: Math.floor(COUNTS.halo * scale) };
  const total = n.shell + n.inner + n.halo;
  const pos = new Float32Array(total * 3);
  const data = new Float32Array(total * 4);
  const dir = new THREE.Vector3();
  let i = 0;
  const put = (x: number, y: number, z: number, layer: number) => {
    pos.set([x, y, z], i * 3);
    data.set([layer, Math.random(), Math.random(), Math.random()], i * 4);
    i++;
  };
  const randDir = () => {
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    return dir.set(s * Math.cos(th), u, s * Math.sin(th));
  };
  for (let k = 0; k < n.shell; k++) { const d = randDir(); put(d.x, d.y, d.z, 0); }
  for (let k = 0; k < n.inner; k++) {
    const d = randDir(); const r = Math.pow(Math.random(), 0.65) * 0.58;
    put(d.x * r * 1.15, d.y * r * 0.85, d.z * r * 0.7, 1);
  }
  for (let k = 0; k < n.halo; k++) { const d = randDir(); put(d.x, d.y, d.z, 2); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aData", new THREE.BufferAttribute(data, 4));
  return g;
}

export default function ParticleOrb({ progress }: { progress?: MotionValue<number> }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = wrap.current;
    if (!host) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      setReady(true); // no WebGL: leave the page clean instead of a stuck skeleton
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    Object.assign(renderer.domElement.style, { position: "absolute", inset: "0", width: "100%", height: "100%" });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.z = 6;

    const geometry = buildGeometry(small ? 0.5 : 1);
    const uniforms = {
      uTime: { value: 0 }, uScroll: { value: 0 }, uIntro: { value: reduce ? 1 : 0 }, uHover: { value: 0 },
      uSize: { value: 7 }, uPixelRatio: { value: dpr },
      uMouse: { value: new THREE.Vector3(99, 99, 0.5) }, uFocus: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color(COLOR_A) }, uColorB: { value: new THREE.Color(COLOR_B) },
    };
    const material = new THREE.ShaderMaterial({
      uniforms, vertexShader: vertex, fragmentShader: fragment,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const orb = new THREE.Points(geometry, material);
    orb.frustumCulled = false;
    scene.add(orb);

    let R = 1;
    const layout = () => {
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const visH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const visW = visH * camera.aspect;
      if (camera.aspect > 1.1) { R = Math.min(visH * 0.44, visW * 0.25); orb.position.set(visW * 0.17, 0, 0); }
      else { R = visW * 0.33; orb.position.set(0, visH * 0.24, 0); }
      orb.scale.setScalar(R);
      uniforms.uSize.value = 7 * Math.min(1.15, Math.max(0.7, h / 800));
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(host);

    // pointer -> world point on the z = 0 plane
    const target = new THREE.Vector3(99, 99, 0), smooth = new THREE.Vector3(99, 99, 0);
    let hoverTarget = 0;
    const ray = new THREE.Vector3();
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = -((e.clientY - r.top) / r.height) * 2 + 1;
      ray.set(nx, ny, 0.5).unproject(camera).sub(camera.position).normalize();
      target.copy(camera.position).addScaledVector(ray, -camera.position.z / ray.z);
      const inside = nx > -1 && nx < 1 && ny > -1 && ny < 1;
      hoverTarget = inside && target.distanceTo(orb.position) < R * 1.6 ? 1 : 0;
    };
    const onLeave = () => { hoverTarget = 0; };
    if (!reduce) { window.addEventListener("pointermove", onMove, { passive: true }); document.addEventListener("pointerleave", onLeave); }

    // run only while visible
    let visible = true, raf = 0, last = performance.now(), elapsed = 0, firstFrame = true;
    const inv = new THREE.Matrix4(), local = new THREE.Vector3();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      elapsed += dt * (reduce ? 0.15 : 1);
      uniforms.uTime.value = elapsed;
      if (!reduce) uniforms.uIntro.value = Math.min(1, uniforms.uIntro.value + dt / 2.4);
      uniforms.uScroll.value = THREE.MathUtils.clamp(progress?.get() ?? 0, 0, 1);

      smooth.lerp(target, 1 - Math.pow(0.0005, dt));
      uniforms.uHover.value += (hoverTarget - uniforms.uHover.value) * (1 - Math.pow(0.002, dt));
      uniforms.uMouse.value.set(smooth.x, smooth.y, R * 0.42);

      orb.rotation.y = elapsed * 0.05;
      orb.rotation.x = Math.sin(elapsed * 0.1) * 0.12;
      orb.rotation.z = -0.08;
      orb.updateMatrixWorld();
      inv.copy(orb.matrixWorld).invert();
      local.copy(smooth).applyMatrix4(inv);
      uniforms.uFocus.value.set(local.x, local.y);

      renderer.render(scene, camera);
      if (firstFrame) { firstFrame = false; setReady(true); }
    };
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      geometry.dispose(); material.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return (
    <div ref={wrap} aria-hidden className="pointer-events-none absolute inset-0">
      <div className={`transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}><OrbSkeleton /></div>
    </div>
  );
}
