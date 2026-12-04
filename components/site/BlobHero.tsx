"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/*
 * The hero scene from design/portfolio.html (hero-gl), ported to React.
 * "blob": a noise-displaced sphere with a fresnel rim and two layers of drifting dust (Me).
 * "wave": the rippling field of dots that follows the cursor (Studio).
 * A click sends a ripple through either. Colours come from the page tokens, so it follows the theme.
 */

const BVS = `uniform float uT;uniform float uAmp;varying float vN;varying vec3 vNorm;varying vec3 vView;
float n3(vec3 p){return sin(p.x*1.7+uT)*sin(p.y*1.9+uT*1.3)*sin(p.z*1.5+uT*.7);}
void main(){vec3 p=position;float d=n3(p*1.2)+.5*n3(p*2.6+3.);vN=d;p+=normal*d*uAmp;vNorm=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);vView=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`;
const BFS = `uniform vec3 uA;uniform vec3 uB;uniform vec3 uC;uniform float uAlpha;varying float vN;varying vec3 vNorm;varying vec3 vView;
void main(){float f=pow(1.-max(dot(vNorm,vView),0.),2.2);vec3 c=mix(uB,uA,smoothstep(-.4,.9,vN));c=mix(c,uC,smoothstep(.55,1.2,vN)*.55);c=mix(c,uA,f*.9);gl_FragColor=vec4(c,uAlpha);}`;
const WVS = `uniform float uT;uniform vec2 uM;uniform float uDpr;uniform float uKick;varying float vH;
void main(){vec3 p=position;float r=length(p.xy-uM*vec2(7.,4.));float h=sin(p.x*.8+uT)*.35+sin(p.y*1.3+uT*.8)*.25+sin(r*2.2-uT*3.)*.25*exp(-r*.35)+sin(length(p.xy)*1.5-uT*6.)*uKick*.6;p.z+=h;vH=h;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=uDpr*2.4*(6./-mv.z);gl_Position=projectionMatrix*mv;}`;
const WFS = `uniform vec3 uA;uniform vec3 uB;uniform float uAlpha;varying float vH;void main(){vec2 c=gl_PointCoord-.5;if(length(c)>.5)discard;gl_FragColor=vec4(mix(uB,uA,smoothstep(-.4,.6,vH)),uAlpha);}`;

function dust(n: number, rMin: number, rMax: number, flat: number) {
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const rr = rMin + Math.random() * (rMax - rMin);
    const a = Math.random() * Math.PI * 2;
    const b = Math.acos(2 * Math.random() - 1);
    arr.set([rr * Math.sin(b) * Math.cos(a), rr * Math.cos(b) * flat, rr * Math.sin(b) * Math.sin(a)], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
  return g;
}

export default function BlobHero({ variant = "blob", className = "" }: { variant?: "blob" | "wave"; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the hero keeps its gradient ground
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    Object.assign(renderer.domElement.style, { width: "100%", height: "100%", display: "block" });
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    cam.position.z = 7;

    const ub = {
      uT: { value: 0 },
      uAmp: { value: 0.22 },
      uAlpha: { value: 1 },
      uA: { value: new THREE.Color() },
      uB: { value: new THREE.Color() },
      uC: { value: new THREE.Color() },
    };
    const uw = {
      uT: { value: 0 },
      uM: { value: new THREE.Vector2() },
      uDpr: { value: Math.min(window.devicePixelRatio, 2) },
      uKick: { value: 0 },
      uAlpha: { value: 0 },
      uA: { value: new THREE.Color() },
      uB: { value: new THREE.Color() },
    };

    const blobGroup = new THREE.Group();
    const waveGroup = new THREE.Group();
    const blobGeo = new THREE.IcosahedronGeometry(1.5, 96);
    const blobMat = new THREE.ShaderMaterial({ vertexShader: BVS, fragmentShader: BFS, uniforms: ub, transparent: true });
    const blob = new THREE.Mesh(blobGeo, blobMat);
    blobGroup.add(blob);

    // Two dust layers: a wide accent halo and a closer, brighter ring.
    const dustGeoA = dust(900, 2.3, 4.8, 0.6);
    const dustMatA = new THREE.PointsMaterial({ size: 0.034, transparent: true, opacity: 0.75, depthWrite: false });
    const dustA = new THREE.Points(dustGeoA, dustMatA);
    const dustGeoB = dust(220, 1.9, 2.8, 0.35);
    const dustMatB = new THREE.PointsMaterial({ size: 0.06, transparent: true, opacity: 0.85, depthWrite: false });
    const dustB = new THREE.Points(dustGeoB, dustMatB);
    blobGroup.add(dustA, dustB);

    const waveGeo = new THREE.PlaneGeometry(16, 9, 170, 95);
    const waveMat = new THREE.ShaderMaterial({ vertexShader: WVS, fragmentShader: WFS, uniforms: uw, transparent: true, depthWrite: false });
    const wave = new THREE.Points(waveGeo, waveMat);
    waveGroup.add(wave);
    waveGroup.rotation.x = -1.15;
    scene.add(blobGroup, waveGroup);

    const css = (n: string) => getComputedStyle(el).getPropertyValue(n).trim();
    const colors = () => {
      try {
        const a = css("--accent");
        const c2 = css("--accent-2");
        ub.uA.value.set(a);
        ub.uB.value.set(css("--surface"));
        ub.uC.value.set(c2);
        uw.uA.value.set(a);
        uw.uB.value.set(css("--muted"));
        dustMatA.color.set(a);
        dustMatB.color.set(c2);
      } catch {
        /* token not ready yet */
      }
    };

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // "blob" shows the blob and its dust; "wave" shows only the dot wave.
    const m = variant === "wave" ? 1 : 0;
    let kick = 0;
    const morph = () => {
      kick = 1; // a click sends a ripple through the blob or the wave
    };
    el.addEventListener("click", morph);
    const ci = !reduce ? window.setInterval(() => vis && (kick = Math.max(kick, 0.55)), 7000) : 0;

    let vis = true;
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting), { threshold: 0.1 });
    io.observe(el);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      // desktop: to the right of the copy; tablet: above it; phone: tucked into the top third
      const wide = w > 900;
      const phone = w < 640;
      // the visible width on a phone is only ~2.2 units, so the blob shrinks to sit whole and centred
      blobGroup.position.set(wide ? 2.1 : 0, wide ? 0 : phone ? 1.3 : 1.15, 0);
      blobGroup.scale.setScalar(wide ? 1 : phone ? 0.44 : 0.5);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    colors();
    resize();

    const clock = new THREE.Clock();
    let frame = 0;
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!vis) return;
      const t = reduce ? 4 : clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      kick *= 0.965;
      if (frame++ % 20 === 0) colors();
      ub.uT.value = uw.uT.value = t * 0.6;
      ub.uAmp.value += (0.22 + Math.hypot(mouse.tx - mouse.x, mouse.ty - mouse.y) * 1.5 + kick * 0.9 - ub.uAmp.value) * 0.08;
      ub.uAlpha.value = 1 - m;
      dustMatA.opacity = 0.75 * (1 - m);
      dustMatB.opacity = 0.85 * (1 - m);
      blobGroup.visible = m < 0.985;
      blob.rotation.y = t * 0.15 + mouse.x * 0.6 + kick * 2;
      blob.rotation.x = mouse.y * 0.4;
      blob.scale.setScalar(1 + m * 0.9);
      dustA.rotation.y = -t * 0.03 - kick;
      dustA.rotation.x = mouse.y * 0.1;
      dustA.scale.setScalar(1 + m * 1.5);
      dustB.rotation.y = t * 0.08 + kick * 1.5;
      dustB.rotation.z = Math.sin(t * 0.3) * 0.15;
      dustB.scale.setScalar(1 + Math.sin(t * 1.4) * 0.03 + m * 1.2);
      uw.uAlpha.value = m;
      uw.uKick.value = kick;
      uw.uM.value.set(mouse.x, mouse.y);
      waveGroup.visible = m > 0.015;
      waveGroup.position.y = el.clientWidth > 900 ? -0.6 : -0.2;
      waveGroup.rotation.z = mouse.x * 0.08;
      renderer.render(scene, cam);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(ci);
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("click", morph);
      io.disconnect();
      ro.disconnect();
      [blobGeo, dustGeoA, dustGeoB, waveGeo].forEach((g) => g.dispose());
      [blobMat, dustMatA, dustMatB, waveMat].forEach((mt) => mt.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [variant]);

  return <div ref={host} className={`cursor-pointer ${className}`} aria-hidden />;
}
