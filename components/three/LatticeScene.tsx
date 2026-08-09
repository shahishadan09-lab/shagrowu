"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 80; // hard cap per Design System §18

function Lattice() {
  const groupRef = useRef<THREE.Group>(null);

  // Icosahedron subset stands in for the "assembling wireframe/solid hybrid"
  // concept from the Design System — geometry cost stays low (single mesh +
  // single edges mesh), well under the ≤50 draw call budget.
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.6, 1), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry), [geometry]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Slow orbital drift — deliberately near-imperceptible, per Camera
    // Behaviour spec. No 1:1 cursor tracking.
    groupRef.current.rotation.y += delta * 0.06;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.15;
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        <meshStandardMaterial
          color="#131311"
          roughness={0.6}
          metalness={0.2}
          flatShading
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#C77D3F" transparent opacity={0.35} />
      </lineSegments>
    </group>
  );
}

function Particles() {
  const positions = useMemo(() => {
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.015;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#A8A49B" size={0.02} transparent opacity={0.5} />
    </points>
  );
}

/**
 * Tier 1 scene only. Lighting follows Design System §17: single soft key
 * light + low ambient fill + one dim accent point light — no post-processing
 * stack (no bloom/SSAO), per the hard mobile performance constraint.
 */
export function LatticeScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.5], fov: 45 }}
      gl={{ antialias: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={0.8} />
      <pointLight position={[-3, -2, 2]} intensity={0.6} color="#C77D3F" />
      <Lattice />
      <Particles />
    </Canvas>
  );
}
