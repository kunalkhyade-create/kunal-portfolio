import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Interactive Wireframe Geometric Developer Mesh
const InteractiveMesh: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.25;
      meshRef.current.rotation.y += delta * 0.35;
      // Gentle pointer interaction
      meshRef.current.rotation.x += (state.pointer.y * 0.3 - meshRef.current.rotation.x) * 0.05;
      meshRef.current.rotation.y += (state.pointer.x * 0.3 - meshRef.current.rotation.y) * 0.05;
    }
    if (outerRef.current) {
      outerRef.current.rotation.y -= delta * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
      <group>
        {/* Central Geometric Core */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.35, 1]} />
          <meshStandardMaterial
            color="#8B5CF6"
            wireframe
            roughness={0.2}
            metalness={0.8}
            emissive="#8B5CF6"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Inner Solid Gem Core */}
        <mesh scale={0.75}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#38BDF8"
            wireframe={false}
            roughness={0.1}
            metalness={0.9}
            opacity={0.65}
            transparent
          />
        </mesh>

        {/* Orbital Node Particles */}
        <points ref={outerRef}>
          <sphereGeometry args={[2.0, 16, 16]} />
          <pointsMaterial
            size={0.035}
            color="#38BDF8"
            transparent
            opacity={0.75}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </Float>
  );
};

// Static 2D Vector Fallback for devices without WebGL or with reduced motion
export const StaticHeroFallback: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl absolute animate-pulse-slow" />
    <div className="relative w-48 h-48 rounded-full border border-primary/30 flex items-center justify-center animate-spin-slow">
      <div className="w-36 h-36 rounded-full border border-dashed border-secondary/40 flex items-center justify-center">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary/80 shadow-glow-primary transform rotate-12 flex items-center justify-center">
          <span className="font-mono text-2xl font-extrabold text-white">{'< / >'}</span>
        </div>
      </div>
    </div>
  </div>
);

export const HeroScene: React.FC = () => {
  const [canRenderWebGL, setCanRenderWebGL] = useState<boolean>(true);

  useEffect(() => {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCanRenderWebGL(false);
      return;
    }

    // Check basic WebGL context support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setCanRenderWebGL(false);
      }
    } catch {
      setCanRenderWebGL(false);
    }
  }, []);

  if (!canRenderWebGL) {
    return <StaticHeroFallback />;
  }

  return (
    <div className="w-full h-[360px] sm:h-[440px] lg:h-[480px] relative select-none">
      {/* Background ambient gradient glow behind 3D canvas */}
      <div className="absolute inset-0 bg-radial-gradient from-primary/10 via-transparent to-transparent pointer-events-none" />

      <Suspense fallback={<StaticHeroFallback />}>
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 45 }}
          dpr={[1, 1.5]} // Performance optimized device pixel ratio
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} color="#F8FAFC" />
          <pointLight position={[-5, -5, -5]} intensity={0.8} color="#38BDF8" />
          <InteractiveMesh />
        </Canvas>
      </Suspense>
    </div>
  );
};
