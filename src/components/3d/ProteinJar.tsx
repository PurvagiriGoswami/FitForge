"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float, PerspectiveCamera, Environment, MeshWobbleMaterial } from "@react-three/drei";
import * as THREE from "three";

const ProteinJar = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const lidRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Rotation based on mouse
      meshRef.current.rotation.y = state.mouse.x * 0.5;
      meshRef.current.rotation.x = -state.mouse.y * 0.2;
    }
    if (lidRef.current) {
      lidRef.current.rotation.y = state.mouse.x * 0.5;
      lidRef.current.rotation.x = -state.mouse.y * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={[0, -1, 0]}>
        {/* Jar Body */}
        <mesh ref={meshRef} castShadow receiveShadow>
          <cylinderGeometry args={[1.5, 1.5, 4, 32]} />
          <meshStandardMaterial 
            color="#111" 
            metalness={0.9} 
            roughness={0.1} 
            emissive="#000"
          />
        </mesh>

        {/* Jar Lid */}
        <mesh ref={lidRef} position={[0, 2.1, 0]} castShadow>
          <cylinderGeometry args={[1.6, 1.6, 0.5, 32]} />
          <meshStandardMaterial color="#ccff00" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Label Effect */}
        <mesh position={[0, 0, 1.51]}>
          <planeGeometry args={[2.5, 2.5]} />
          <meshStandardMaterial 
            color="#ccff00" 
            emissive="#ccff00" 
            emissiveIntensity={0.5} 
            transparent 
            opacity={0.8}
          />
        </mesh>
        
        {/* Floating Particles/Glow */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[2.2, 32, 32]} />
          <MeshDistortMaterial
            color="#ccff00"
            speed={2}
            distort={0.4}
            radius={1}
            transparent
            opacity={0.05}
          />
        </mesh>
      </group>
      
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
      <pointLight position={[-10, -10, -10]} color="#00f2ff" intensity={1} />
      <Environment preset="city" />
    </Float>
  );
};

export default ProteinJar;
