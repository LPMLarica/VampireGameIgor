import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import * as THREE from 'three';

export default function MedievalEnvironment() {
  const torchRef1 = useRef<Mesh>(null);
  const torchRef2 = useRef<Mesh>(null);

  useFrame((state) => {
    // Flickering torch flames
    if (torchRef1.current) {
      torchRef1.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 8) * 0.2;
    }
    if (torchRef2.current) {
      torchRef2.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 6 + 1) * 0.15;
    }
  });

  return (
    <group>
      {/* Stone floor */}
      <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#5a5a5a" roughness={0.8} />
      </mesh>

      {/* Castle walls */}
      <mesh position={[0, 3, -8]}>
        <boxGeometry args={[20, 8, 1]} />
        <meshStandardMaterial color="#6b5b73" roughness={0.9} />
      </mesh>
      <mesh position={[-8, 3, 0]}>
        <boxGeometry args={[1, 8, 16]} />
        <meshStandardMaterial color="#6b5b73" roughness={0.9} />
      </mesh>
      <mesh position={[8, 3, 0]}>
        <boxGeometry args={[1, 8, 16]} />
        <meshStandardMaterial color="#6b5b73" roughness={0.9} />
      </mesh>

      {/* Pillars */}
      <mesh position={[-4, 2, -6]}>
        <cylinderGeometry args={[0.3, 0.4, 6]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>
      <mesh position={[4, 2, -6]}>
        <cylinderGeometry args={[0.3, 0.4, 6]} />
        <meshStandardMaterial color="#4a4a4a" />
      </mesh>

      {/* Torches with flames */}
      <group position={[-6, 3, -2]}>
        <mesh>
          <cylinderGeometry args={[0.05, 0.05, 2]} />
          <meshStandardMaterial color="#4a2c17" />
        </mesh>
        <mesh ref={torchRef1} position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.2, 8, 8]} />
          <meshStandardMaterial color="#ff4500" emissive="#ff4500" emissiveIntensity={1} />
        </mesh>
        <pointLight position={[0, 1.5, 0]} color="#ff6600" intensity={1} distance={8} />
      </group>

      <group position={[6, 3, -2]}>
        <mesh>
          <cylinderGeometry args={[0.05, 0.05, 2]} />
          <meshStandardMaterial color="#4a2c17" />
        </mesh>
        <mesh ref={torchRef2} position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.2, 8, 8]} />
          <meshStandardMaterial color="#ff4500" emissive="#ff4500" emissiveIntensity={1} />
        </mesh>
        <pointLight position={[0, 1.5, 0]} color="#ff6600" intensity={1} distance={8} />
      </group>

      {/* Medieval banners */}
      <mesh position={[-2, 4, -7]} rotation={[0, 0, Math.PI / 6]}>
        <planeGeometry args={[1, 2]} />
        <meshStandardMaterial 
          color="#8b0000" 
          side={THREE.DoubleSide}
          transparent
          opacity={0.8}
        />
      </mesh>
      <mesh position={[2, 4, -7]} rotation={[0, 0, -Math.PI / 6]}>
        <planeGeometry args={[1, 2]} />
        <meshStandardMaterial 
          color="#191970" 
          side={THREE.DoubleSide}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Ancient altar */}
      <mesh position={[0, -0.3, -4]}>
        <boxGeometry args={[3, 0.4, 1]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.8} />
      </mesh>

      {/* Ambient lighting setup for medieval atmosphere */}
      <ambientLight intensity={0.2} color="#401040" />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={0.4} 
        color="#ffa500"
        castShadow
      />
      
      {/* Fog for atmosphere */}
      <fog attach="fog" args={['#1a0d1a', 8, 20]} />
    </group>
  );
}