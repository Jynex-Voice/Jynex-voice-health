"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Environment, ContactShadows, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

interface DoctorSceneProps {
  voiceState: "IDLE" | "LISTENING" | "PROCESSING" | "SPEAKING" | "ERROR" | "COMPLETED";
  micVolume: number; // 0 to 1 real-time patient mic level
}

function HolographicAvatar({ voiceState, micVolume }: DoctorSceneProps) {
  const headGroupRef = useRef<THREE.Group>(null);
  const mouthRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const domeRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // 1. Subtle lifelike head breathing & speaking nod
    if (headGroupRef.current) {
      headGroupRef.current.position.y = 0.55 + Math.sin(t * 2) * 0.03;
      if (voiceState === "SPEAKING") {
        headGroupRef.current.rotation.x = Math.sin(t * 8) * 0.05;
        headGroupRef.current.rotation.y = Math.sin(t * 3) * 0.08;
      } else if (voiceState === "LISTENING") {
        // Patient bol raha hai to AI doctor dhyan se sunne ka pose lega
        headGroupRef.current.rotation.x = 0.06;
        headGroupRef.current.rotation.y = Math.sin(t * 1.5) * 0.05;
      } else {
        headGroupRef.current.rotation.x = 0;
        headGroupRef.current.rotation.y = Math.sin(t * 1.2) * 0.06;
      }
    }

    // 2. Real-time Lip-Sync Mouth Movement jab AI Doctor bol raha ho
    if (mouthRef.current) {
      if (voiceState === "SPEAKING") {
        const mouthOpen = 0.25 + Math.abs(Math.sin(t * 16)) * 0.85;
        mouthRef.current.scale.set(1, mouthOpen, 1);
      } else {
        mouthRef.current.scale.set(1, 0.18, 1);
      }
    }

    // 3. Holographic Pedestal Rings Rotation (Patient ki voice par tezi se react karegi)
    const reactiveBoost = voiceState === "LISTENING" ? 1 + micVolume * 4 : 1;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.6 * reactiveBoost;
      const s = 1 + (voiceState === "LISTENING" ? micVolume * 0.18 : 0);
      ring1Ref.current.scale.set(s, s, 1);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.9 * reactiveBoost;
    }
  });

  const haloColor =
    voiceState === "LISTENING"
      ? "#6554F0"
      : voiceState === "SPEAKING"
      ? "#10B981"
      : "#38BDF8";

  return (
    <group position={[0, -0.5, 0]}>
      {/* Glowing Holographic Base Pedestal */}
      <mesh position={[0, -0.85, 0]} receiveShadow>
        <cylinderGeometry args={[1.45, 1.65, 0.16, 64]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.75, 0]}>
        <cylinderGeometry args={[1.32, 1.32, 0.06, 64]} />
        <meshStandardMaterial color={haloColor} emissive={haloColor} emissiveIntensity={2.2} />
      </mesh>

      {/* Rotating Energy Rings around Doctor */}
      <mesh ref={ring1Ref} position={[0, -0.65, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.55, 0.02, 16, 100]} />
        <meshBasicMaterial color={haloColor} transparent opacity={0.85} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, -0.4, 0]} rotation={[Math.PI / 2.2, 0.1, 0]}>
        <torusGeometry args={[1.75, 0.015, 16, 100]} />
        <meshBasicMaterial color="#818CF8" transparent opacity={0.6} />
      </mesh>

      {/* Translucent Holographic Dome Arch behind Doctor */}
      <mesh ref={domeRef} position={[0, 0.35, -0.25]}>
        <sphereGeometry args={[1.55, 48, 48, 0, Math.PI * 2, 0, Math.PI / 1.6]} />
        <meshPhysicalMaterial
          color="#BAE6FD"
          transparent
          opacity={0.16}
          roughness={0.1}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 3D Stylized AI Doctor Avatar */}
      <Float speed={1.8} rotationIntensity={0.05} floatIntensity={0.15}>
        <group>
          {/* Medical Coat Torso */}
          <mesh position={[0, -0.15, 0]} castShadow>
            <cylinderGeometry args={[0.42, 0.58, 0.95, 32]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
          </mesh>
          {/* Inner Blue Scrubs V-Neck */}
          <mesh position={[0, 0.05, 0.28]} rotation={[0.15, 0, 0]}>
            <coneGeometry args={[0.22, 0.45, 3]} />
            <meshStandardMaterial color="#3B82F6" roughness={0.4} />
          </mesh>
          {/* JYNEX Chest Badge */}
          <mesh position={[-0.24, 0.06, 0.42]} rotation={[0, -0.35, 0]}>
            <boxGeometry args={[0.18, 0.07, 0.02]} />
            <meshStandardMaterial color="#6554F0" emissive="#6554F0" emissiveIntensity={0.6} />
          </mesh>

          {/* Animated Head & Lip-Sync Face Group */}
          <group ref={headGroupRef} position={[0, 0.55, 0]}>
            {/* Head */}
            <mesh castShadow>
              <sphereGeometry args={[0.34, 32, 32]} />
              <meshStandardMaterial color="#FDE2D2" roughness={0.45} />
            </mesh>
            {/* Hair Cap */}
            <mesh position={[0, 0.08, -0.04]}>
              <sphereGeometry args={[0.355, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
              <meshStandardMaterial color="#2D1B18" roughness={0.6} />
            </mesh>
            {/* Eyes */}
            <mesh position={[-0.11, 0.04, 0.3]}>
              <sphereGeometry args={[0.038, 16, 16]} />
              <meshStandardMaterial color="#1E293B" />
            </mesh>
            <mesh position={[0.11, 0.04, 0.3]}>
              <sphereGeometry args={[0.038, 16, 16]} />
              <meshStandardMaterial color="#1E293B" />
            </mesh>
            {/* Lip-Sync Animated Mouth */}
            <mesh ref={mouthRef} position={[0, -0.1, 0.32]}>
              <capsuleGeometry args={[0.028, 0.06, 8, 16]} />
              <meshStandardMaterial color="#E11D48" />
            </mesh>
          </group>
        </group>
      </Float>

      {/* Floating Hologram Particles */}
      <Sparkles count={45} scale={3.2} size={2.2} speed={0.5} color={haloColor} />
    </group>
  );
}

export default function HologramDoctor3D({ voiceState, micVolume }: DoctorSceneProps) {
  return (
    <div className="h-full w-full">
      <Canvas camera={{ position: [0, 0.35, 3.6], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 5, 4]} intensity={1.4} color="#FFFFFF" />
        <pointLight position={[-2, 1, 2]} intensity={1.2} color="#6554F0" />
        <pointLight position={[2, 1, 2]} intensity={1.0} color="#38BDF8" />
        <HolographicAvatar voiceState={voiceState} micVolume={micVolume} />
        <ContactShadows position={[0, -1.35, 0]} opacity={0.35} scale={6} blur={2.4} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}