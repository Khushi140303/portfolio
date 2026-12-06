'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import StaticSynthwave from './StaticSynthwave';

/*
  Synthwave hero: a striped neon sun sinking behind wireframe mountains,
  over a pink-and-blue grid floor that scrolls toward the viewer.
  Everything is drawn with small shaders, so nothing is downloaded at runtime.
*/

const PINK = new THREE.Color('#ff2bd6');
const BLUE = new THREE.Color('#22d3ff');

function Sun() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { uTime: { value: 0 }, uTop: { value: BLUE }, uBottom: { value: PINK } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `
          varying vec2 vUv; uniform float uTime; uniform vec3 uTop; uniform vec3 uBottom;
          void main(){
            vec2 p = vUv - 0.5; float d = length(p);
            if (d > 0.5) discard;
            vec3 col = mix(uBottom, uTop, smoothstep(0.0, 1.0, vUv.y));
            // horizontal cut-out stripes on the lower half, widening toward the bottom
            float y = vUv.y;
            float f = fract(y * 12.0 - uTime * 0.3);
            if (y < 0.5 && f < (0.5 - y) * 1.3) discard;
            float rim = smoothstep(0.5, 0.42, d);
            gl_FragColor = vec4(col * (1.1 + 0.4 * (1.0 - rim)), 1.0);
          }`,
      }),
    []
  );
  useFrame(({ clock }) => (mat.uniforms.uTime.value = clock.getElapsedTime()));
  return (
    <group position={[0, 1.1, -14]}>
      <mesh material={mat}>
        <planeGeometry args={[7.5, 7.5]} />
      </mesh>
      {/* soft glow behind the sun */}
      <mesh position={[0, 0, -0.1]}>
        <circleGeometry args={[5.2, 64]} />
        <meshBasicMaterial color="#ff2bd6" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

function GridFloor() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { uTime: { value: 0 }, uPink: { value: PINK }, uBlue: { value: BLUE } },
        vertexShader: `varying vec2 vUv; varying float vDepth; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `
          varying vec2 vUv; varying float vDepth; uniform float uTime; uniform vec3 uPink; uniform vec3 uBlue;
          float line(float v, float w){ float f = abs(fract(v) - 0.5); return smoothstep(w, 0.0, 0.5 - f); }
          void main(){
            vec2 g = vec2(vUv.x * 40.0, vUv.y * 40.0 + uTime * 1.6);
            float l = max(line(g.x, 0.035), line(g.y, 0.035));
            vec3 col = mix(uPink, uBlue, clamp(vDepth / 22.0, 0.0, 1.0));
            float fade = 1.0 - smoothstep(6.0, 26.0, vDepth);
            gl_FragColor = vec4(col, l * fade * 0.9);
          }`,
      }),
    []
  );
  useFrame(({ clock }) => (mat.uniforms.uTime.value = clock.getElapsedTime()));
  return (
    <mesh material={mat} rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, -8]}>
      <planeGeometry args={[60, 40]} />
    </mesh>
  );
}

function Mountains() {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(44, 8, 60, 10);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const side = Math.min(1, Math.max(0, (Math.abs(x) - 4) / 10)); // flat in the middle, peaks at the sides
      const n = Math.sin(x * 0.9) * 0.6 + Math.sin(x * 2.3 + 1.7) * 0.35 + Math.cos(x * 0.37) * 0.8;
      const h = Math.max(0, (y + 4) / 8) * side * (2.2 + n);
      pos.setZ(i, h);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} rotation={[-Math.PI / 2.35, 0, 0]} position={[0, -1.55, -12]}>
      <meshBasicMaterial color="#22d3ff" wireframe transparent opacity={0.28} />
    </mesh>
  );
}

function Parallax() {
  const { camera } = useThree();
  useFrame((state) => {
    camera.position.x += (state.mouse.x * 0.6 - camera.position.x) * 0.04;
    camera.position.y += (0.3 + state.mouse.y * 0.25 - camera.position.y) * 0.04;
    camera.lookAt(0, 0.4, -10);
  });
  return null;
}

export default function HeroScene() {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const [placeholder, setPlaceholder] = useState(true);
  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setPlaceholder(false), 900);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    // Stop drawing when the hero is scrolled away or the tab is hidden
    const el = box.current;
    let onScreen = true;
    const update = () => setVisible(onScreen && document.visibilityState === 'visible');
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      update();
    });
    if (el) io.observe(el);
    document.addEventListener('visibilitychange', update);
    // Wait for the intro to finish (or skip) before starting the scene
    const start = () => setReady(true);
    let seen = false;
    try {
      seen = sessionStorage.getItem('avatar-intro') === '1';
    } catch {}
    const t = setTimeout(start, seen ? 0 : 2700);
    window.addEventListener('pointerdown', start, { once: true });
    window.addEventListener('keydown', start, { once: true });
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
      clearTimeout(t);
      window.removeEventListener('pointerdown', start);
      window.removeEventListener('keydown', start);
    };
  }, []);

  return (
    <div ref={box} className="absolute inset-0 -z-0">
      {/* Light CSS version shows while the 3D scene loads, then fades out under it */}
      {placeholder && <StaticSynthwave />}
      <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: ready ? 1 : 0 }}>
      {ready && (
      <Canvas
        camera={{ position: [0, 0.3, 6], fov: 55 }}
        dpr={[1, 1.25]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
      >
        <fog attach="fog" args={['#06060a', 10, 30]} />
        <Sun />
        <Mountains />
        <GridFloor />
        <Sparkles count={70} scale={[30, 8, 10]} position={[0, 4, -10]} size={2} speed={0.3} color="#eef0ff" opacity={0.7} />
        <Parallax />
      </Canvas>
      )}
      </div>
    </div>
  );
}
