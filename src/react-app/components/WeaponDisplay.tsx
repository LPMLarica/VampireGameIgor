import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { Weapon } from '../store/gameStore';

interface WeaponDisplayProps {
  weapon: Weapon;
  position: [number, number, number];
  scale?: number;
}

export default function WeaponDisplay({ weapon, position, scale = 1 }: WeaponDisplayProps) {
  const weaponRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (weaponRef.current) {
      // Rotating weapon display
      weaponRef.current.rotation.y = state.clock.elapsedTime * 2;
      weaponRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.2;
    }
  });

  const getWeaponGeometry = () => {
    switch (weapon.type) {
      case 'sword':
        return (
          <>
            {/* Blade */}
            <mesh position={[0, 0.8, 0]}>
              <boxGeometry args={[0.1, 1.6, 0.02]} />
              <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
            </mesh>
            {/* Hilt */}
            <mesh position={[0, -0.2, 0]}>
              <boxGeometry args={[0.4, 0.1, 0.05]} />
              <meshStandardMaterial color="#8b4513" />
            </mesh>
            {/* Handle */}
            <mesh position={[0, -0.5, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.5]} />
              <meshStandardMaterial color="#654321" />
            </mesh>
          </>
        );
      case 'double_dagger':
        return (
          <>
            {/* Left dagger */}
            <mesh position={[-0.2, 0.4, 0]}>
              <boxGeometry args={[0.05, 0.8, 0.02]} />
              <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[-0.2, -0.2, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.3]} />
              <meshStandardMaterial color="#654321" />
            </mesh>
            {/* Right dagger */}
            <mesh position={[0.2, 0.4, 0]}>
              <boxGeometry args={[0.05, 0.8, 0.02]} />
              <meshStandardMaterial color="#c0c0c0" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0.2, -0.2, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.3]} />
              <meshStandardMaterial color="#654321" />
            </mesh>
          </>
        );
      case 'axe':
        return (
          <>
            {/* Axe head */}
            <mesh position={[0, 0.6, 0]}>
              <boxGeometry args={[0.6, 0.4, 0.1]} />
              <meshStandardMaterial color="#808080" metalness={0.7} roughness={0.3} />
            </mesh>
            {/* Handle */}
            <mesh position={[0, -0.2, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 1.2]} />
              <meshStandardMaterial color="#8b4513" />
            </mesh>
          </>
        );
    }
  };

  return (
    <group ref={weaponRef} position={position} scale={scale}>
      {getWeaponGeometry()}
      {/* Weapon glow */}
      <pointLight
        color="#ffd700"
        intensity={0.3}
        distance={2}
      />
    </group>
  );
}