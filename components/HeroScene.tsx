'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment, Sparkles } from '@react-three/drei';
import { useRef, Suspense, Component, type ReactNode } from 'react';
import * as THREE from 'three';

function MorphShape({ position, color, speed, scale = 1 }: { position: [number, number, number]; color: string; speed: number; scale?: number }) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.x = t * speed * 0.4;
    mesh.current.rotation.y = t * speed * 0.3;
    // Subtle mouse parallax
    const { mouse } = state;
    mesh.current.position.x = position[0] + mouse.x * 0.4;
    mesh.current.position.y = position[1] + mouse.y * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.4}>
      <mesh ref={mesh} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color={color}
          speed={2.5}
          distort={0.4}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function TorusKnot() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.x = t * 0.18;
    mesh.current.rotation.z = t * 0.12;
  });
  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={mesh} position={[3.2, -0.8, -2]} scale={0.6}>
        <torusKnotGeometry args={[1, 0.3, 200, 32]} />
        <meshStandardMaterial color="#ff5436" roughness={0.3} metalness={0.6} wireframe />
      </mesh>
    </Float>
  );
}

// The night lighting map is downloaded from a CDN. If that download fails,
// keep the scene running with the point lights alone instead of crashing the page.
class SafeEnvironment extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {}
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1.4} color="#ff5436" />
          <pointLight position={[-10, -10, -5]} intensity={0.9} color="#5db3ff" />
          <pointLight position={[0, 5, 5]} intensity={0.6} color="#b794f4" />

          <MorphShape position={[-2.6, 0.4, 0]} color="#5db3ff" speed={0.6} scale={1.2} />
          <MorphShape position={[2.4, 0.8, -1]} color="#b794f4" speed={0.8} scale={0.85} />
          <MorphShape position={[0.2, -1.6, 1]} color="#7cc18d" speed={1} scale={0.55} />

          <TorusKnot />

          <Sparkles count={80} scale={10} size={2} speed={0.4} color="#f4ede4" opacity={0.6} />

          <SafeEnvironment>
            <Suspense fallback={null}>
              <Environment preset="night" />
            </Suspense>
          </SafeEnvironment>
        </Suspense>
      </Canvas>
    </div>
  );
}
