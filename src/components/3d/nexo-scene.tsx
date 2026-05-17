"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, Points, PointMaterial } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const points = useMemo(() => {
    const positions = new Float32Array(260 * 3);
    for (let i = 0; i < 260; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
    }
    return positions;
  }, []);

  useFrame(({ clock, mouse }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.025 + mouse.x * 0.055;
    ref.current.rotation.x = mouse.y * 0.04;
  });

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled>
      <PointMaterial transparent color="#22D3EE" size={0.024} sizeAttenuation depthWrite={false} opacity={0.54} />
    </Points>
  );
}

function NexoCore() {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame(({ clock, mouse }) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = clock.elapsedTime * 0.12 + mouse.y * 0.16;
    mesh.current.rotation.y = clock.elapsedTime * 0.18 + mouse.x * 0.22;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.28} floatIntensity={0.45}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.15, 2]} />
        <meshStandardMaterial color="#10223A" emissive="#22D3EE" emissiveIntensity={0.34} roughness={0.28} metalness={0.48} wireframe />
      </mesh>
      <Line
        points={[
          [-2.2, -0.5, 0],
          [-0.4, 1.1, 0.3],
          [1.8, 0.4, -0.2],
          [2.7, 1.2, 0.5]
        ]}
        color="#3B82F6"
        lineWidth={1}
        transparent
        opacity={0.46}
      />
    </Float>
  );
}

export function NexoScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 52 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.55} />
        <pointLight position={[2, 2, 4]} intensity={4.5} color="#22D3EE" />
        <pointLight position={[-3, -1, 2]} intensity={2.2} color="#3B82F6" />
        <ParticleField />
        <NexoCore />
      </Suspense>
    </Canvas>
  );
}
