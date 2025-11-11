import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

interface EnemyProps {
  position: [number, number, number];
  health: number;
  maxHealth: number;
}

export default function Enemy({ position, health, maxHealth }: EnemyProps) {
  const meshRef = useRef<Mesh>(null);
  const eyesRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Menacing sway animation
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2.5) * 0.05;
    }

    if (eyesRef.current) {
      // Pulsing red eyes
      const intensity = 0.5 + Math.sin(state.clock.elapsedTime * 4) * 0.3;
      (eyesRef.current.material as any).emissiveIntensity = intensity;
    }
  });

  const healthPercentage = health / maxHealth;

  return (
    <group position={position}>
      {/* Enemy body */}
      <mesh ref={meshRef}>
        <boxGeometry args={[1, 2, 0.6]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>

      {/* Enemy head */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>

      {/* Glowing red eyes */}
      <mesh ref={eyesRef} position={[-0.15, 1.6, 0.25]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.15, 1.6, 0.25]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.7} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.8, 0.5, 0]}>
        <boxGeometry args={[0.3, 1.5, 0.3]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>
      <mesh position={[0.8, 0.5, 0]}>
        <boxGeometry args={[0.3, 1.5, 0.3]} />
        <meshStandardMaterial color="#3a3a3a" />
      </mesh>

      {/* Health bar above enemy */}
      <group position={[0, 2.5, 0]}>
        {/* Health bar background */}
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[2, 0.2]} />
          <meshBasicMaterial color="#333333" transparent opacity={0.7} />
        </mesh>
        {/* Health bar fill */}
        <mesh position={[-(1 - healthPercentage), 0, 0.02]} scale={[healthPercentage, 1, 1]}>
          <planeGeometry args={[2, 0.15]} />
          <meshBasicMaterial color={healthPercentage > 0.5 ? "#00ff00" : healthPercentage > 0.25 ? "#ffff00" : "#ff0000"} />
        </mesh>
      </group>

      {/* Enemy aura */}
      <pointLight
        position={[0, 1, 1]}
        color="#ff6666"
        intensity={0.3}
        distance={4}
      />
    </group>
  );
}