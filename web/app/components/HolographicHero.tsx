'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Custom holographic shader material for AAA feel
const vertexShader = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;
  
  void main() {
    vUv = uv;
    
    vec3 pos = position;
    
    // Subtle wave + holographic distortion
    float wave = sin(pos.x * 2.0 + uTime * 1.2) * 0.08;
    float wave2 = cos(pos.z * 1.8 + uTime * 0.9) * 0.06;
    pos.y += wave + wave2;
    
    vElevation = pos.y;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  varying float vElevation;
  uniform float uTime;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  
  void main() {
    // Holographic scanline + grid effect
    float scanline = sin(vUv.y * 80.0 + uTime * 4.0) * 0.5 + 0.5;
    float grid = sin(vUv.x * 60.0) * sin(vUv.y * 60.0);
    
    // Pulsing rim light
    float rim = 1.0 - abs(vElevation * 1.8);
    rim = pow(rim, 2.5);
    
    vec3 base = mix(uColor1, uColor2, vUv.y + sin(uTime * 0.6) * 0.2);
    
    // Final holographic mix
    vec3 color = base * (0.6 + rim * 0.8) + vec3(grid * 0.12 * scanline);
    
    // Subtle flicker
    float flicker = 0.95 + sin(uTime * 12.0) * 0.05;
    
    gl_FragColor = vec4(color * flicker, 0.85 + rim * 0.15);
  }
`;

function HoloGrid() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uColor1: { value: new THREE.Color('#0a3d2e') }, // deep tactical teal
    uColor2: { value: new THREE.Color('#1a2a4a') }, // deep blue
  }), []);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.035;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[0.6, 0, 0]}>
      <planeGeometry args={[22, 22, 64, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function FloatingHexes() {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.12;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.08;
    }
  });

  const hexes = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      const radius = 5.5 + (i % 2) * 1.2;
      arr.push({
        position: [
          Math.cos(angle) * radius,
          (i - 3) * 0.9 + Math.sin(i) * 0.4,
          Math.sin(angle) * radius * 0.6
        ] as [number, number, number],
        rotation: [0.4 + i * 0.1, i * 0.7, 0.2],
        scale: 0.65 + (i % 3) * 0.15,
      });
    }
    return arr;
  }, []);

  return (
    <group ref={groupRef}>
      {hexes.map((hex, index) => (
        <mesh
          key={index}
          position={hex.position}
          rotation={hex.rotation as [number, number, number]}
          scale={hex.scale}
        >
          <cylinderGeometry args={[1.1, 1.1, 0.18, 6]} />
          <meshBasicMaterial 
            color={index % 2 === 0 ? "#22c55e" : "#a1a1aa"} 
            transparent 
            opacity={0.35 + (index % 3) * 0.1} 
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HolographicHero() {
  return (
    <div className="relative w-full h-[520px] md:h-[620px] rounded-3xl overflow-hidden border border-[#1f2937] bg-[#05070d]">
      <Canvas
        camera={{ position: [0, 4, 14], fov: 48 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.4} />
        <HoloGrid />
        <FloatingHexes />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          enableRotate={true}
          autoRotate
          autoRotateSpeed={0.15}
          minPolarAngle={0.6}
          maxPolarAngle={Math.PI * 0.85}
        />
      </Canvas>
      
      {/* Subtle vignette + scanline overlay for extra AAA polish */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.65)_85%)]" />
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(255,255,255,0.035)_50%)] bg-[length:100%_6px]" />
    </div>
  );
}
