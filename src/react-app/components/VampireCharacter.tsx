import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import * as THREE from 'three';

interface VampireCharacterProps {
  position: [number, number, number];
  isAttacking?: boolean;
}

export default function VampireCharacter({ position, isAttacking = false }: VampireCharacterProps) {
  const meshRef = useRef<Mesh>(null);
  const capeRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
      
      // Attack animation
      if (isAttacking) {
        meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 10) * 0.3;
      } else {
        meshRef.current.rotation.z = 0;
      }
    }

    // Cape animation
    if (capeRef.current) {
      capeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* Main vampire body */}
      <mesh ref={meshRef}>
        <boxGeometry args={[0.8, 1.6, 0.4]} />
        <meshStandardMaterial color="#2d1b3d" />
      </mesh>

      {/* Vampire head */}
      <mesh position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#e8d5b7" />
      </mesh>

      {/* Eyes (glowing red) */}
      <mesh position={[-0.1, 1.3, 0.25]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.1, 1.3, 0.25]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>

      {/* Cape */}
      <mesh ref={capeRef} position={[0, 0.5, -0.3]}>
        <planeGeometry args={[1.2, 2]} />
        <meshStandardMaterial 
          color="#1a0d1a" 
          side={THREE.DoubleSide}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.6, 0.3, 0]}>
        <boxGeometry args={[0.2, 1.2, 0.2]} />
        <meshStandardMaterial color="#e8d5b7" />
      </mesh>
      <mesh position={[0.6, 0.3, 0]}>
        <boxGeometry args={[0.2, 1.2, 0.2]} />
        <meshStandardMaterial color="#e8d5b7" />
      </mesh>

      {/* Point light for vampire glow */}
      <pointLight
        position={[0, 1, 0.5]}
        color="#ff4444"
        intensity={0.5}
        distance={3}
      />
    </group>
  );
}
