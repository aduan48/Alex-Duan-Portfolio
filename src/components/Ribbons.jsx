// The hero's flowing ribbons: a fan of light in the site's gradient colors that opens from a
// point at the top and keeps flowing. Transparent around the fan, so the parent's background
// shows through. Used by the home hero (which then swings it right) and the About page.
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';

// Same colors as FluidCanvas
const COLORS = ['#0133ff', '#66d1fe', '#b8fff7', '#6e3466'].map((c) => new THREE.Color(c));
// Home hero: where its panel ends on desktop (fraction of the width); keep in sync with Hero.css
const SPLIT_X = 0.45;

const vertexShader = `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position, 1.0); }
`;

const fragmentShader = `
  uniform float uTime, uAspect, uOpen, uSplit, uSplitX, uSpread;
  uniform vec3 uC0, uC1, uC2, uC3;
  varying vec2 vUv;

  float hash(float n) { return fract(sin(n * 91.345) * 47453.21); }

  void main() {
    float d = 1.0 - vUv.y;            // 0 at the top (the fan's point), 1 at the bottom
    float x = vUv.x * uAspect;

    // Half-width of the fan at this height: thin neck, flaring out on a curve
    float spread = mix(0.04, 0.95, uOpen) * uSpread * mix(1.0, (1.0 - uSplitX) * uAspect * 0.75, uSplit);
    float w = 0.012 + spread * pow(d, 1.7);
    // Centered at first; split: the point moves to the panel edge and the fan leans right
    float apex = mix(0.5, uSplitX + 0.02, uSplit) * uAspect;
    float cx = apex + uSplit * w * 0.9;
    float s = (x - cx) / w;            // -1..1 across the fan

    float mask = 1.0 - smoothstep(0.96, 1.0, abs(s));

    // Ribbons: each gets its own phase; bands of light travel down them
    float q = (s * 0.5 + 0.5) * 16.0;
    float id = floor(q);
    float f = fract(q);
    float h = hash(id + 1.0);
    float t = uTime;
    float v = 0.5 + 0.5 * sin(d * 5.0 - t * 1.4 + h * 6.283);
    float band = smoothstep(0.65, 1.0, 0.5 + 0.5 * sin(d * 9.0 - t * 2.2 + id * 0.45));

    vec3 col = mix(uC0, uC1, v);
    col = mix(col, uC2, band * 0.75);
    col = mix(col, uC3, smoothstep(0.7, 1.0, h) * (1.0 - band) * 0.6);
    col *= 0.78 + 0.32 * smoothstep(0.0, 1.0, f);   // each ribbon shades across its width

    float a = mask * smoothstep(0.0, 0.15, uOpen);
    gl_FragColor = vec4(col * a, a); // premultiplied: transparent around the fan
  }
`;

/**
 * split: after opening, swing the fan right to the edge of the hero's panel (desktop only)
 * onOpen: called as the fan finishes opening
 * spread: how wide the fan opens (1 = the hero's full width; smaller keeps it inside a narrow canvas)
 */
export default function Ribbons({ className, split = false, onOpen, spread = 1 }) {
  const canvasRef = useRef(null);
  const onOpenRef = useRef(onOpen);

  useEffect(() => {
    const canvas = canvasRef.current;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const uniforms = {
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uOpen: { value: 0 },
      uSplit: { value: 0 },
      uSplitX: { value: SPLIT_X },
      uSpread: { value: spread },
      uC0: { value: COLORS[0] }, uC1: { value: COLORS[1] }, uC2: { value: COLORS[2] }, uC3: { value: COLORS[3] },
    };
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader });
    const scene = new THREE.Scene();
    scene.add(new THREE.Mesh(geometry, material));
    const camera = new THREE.Camera();

    const resize = () => {
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      uniforms.uAspect.value = canvas.clientWidth / canvas.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const desktop = window.matchMedia('(min-width: 901px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tl = gsap.timeline({ delay: 0.6 }); // starts as the page curtain lifts
    tl.to(uniforms.uOpen, { value: 1, duration: 2, ease: 'power2.inOut' })
      .add(() => onOpenRef.current?.(), '-=0.2');
    if (split && desktop) tl.to(uniforms.uSplit, { value: 1, duration: 1.4, ease: 'power3.inOut' }, '<');
    if (reduced) tl.progress(1);

    // Only draw while on screen
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    let raf;
    const start = performance.now();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      uniforms.uTime.value = (performance.now() - start) / 1000;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      tl.kill();
      io.disconnect();
      window.removeEventListener('resize', resize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [split, spread]);

  return <canvas className={className} ref={canvasRef} aria-hidden='true' />;
}
