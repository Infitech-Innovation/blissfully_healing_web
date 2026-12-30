"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
function Orb({ sharedCanvas = false }: { sharedCanvas?: boolean }) {
  const r = useRef<THREE.Mesh>(null);
  useFrame((s, d) => {
    if (!r.current) return;
    r.current.rotation.y += d * 0.08;
    r.current.position.x = THREE.MathUtils.damp(
      r.current.position.x,
      s.pointer.x * 0.18,
      2,
      d,
    );
    r.current.position.y = THREE.MathUtils.damp(
      r.current.position.y,
      s.pointer.y * 0.12,
      2,
      d,
    );
  });
  return (
    <Float speed={0.7} rotationIntensity={0.08} floatIntensity={0.18}>
      <mesh ref={r}>
        <sphereGeometry args={[1.55, 96, 96]} />
        <meshPhysicalMaterial
          color="#17130e"
          metalness={sharedCanvas ? 1 : 0.08}
          roughness={0.04}
          transmission={sharedCanvas ? 0 : 0.92}
          thickness={2.5}
          ior={1.45}
          clearcoat={1}
        />
      </mesh>
      <pointLight
        color="#d8ae68"
        intensity={16}
        distance={8}
        position={[0.2, 0.1, 1]}
      />
    </Float>
  );
}
export function SacredOrbScene({
  sharedCanvas = false,
}: {
  sharedCanvas?: boolean;
}) {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[-4, 5, 4]} intensity={4} color="#f0d29c" />
      <Orb sharedCanvas={sharedCanvas} />
      <Environment preset="night" />
    </>
  );
}
export default function SacredOrb() {
  return (
    <div className="orb">
      <Canvas camera={{ position: [0, 0, 6], fov: 40 }}>
        <SacredOrbScene />
      </Canvas>
    </div>
  );
}
