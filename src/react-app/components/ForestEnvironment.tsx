import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh } from 'three';

export default function ForestEnvironment() {
  const leavesRef1 = useRef<Mesh>(null);
  const leavesRef2 = useRef<Mesh>(null);
  const leavesRef3 = useRef<Mesh>(null);

  useFrame((state) => {
    // Gentle swaying leaves animation
    if (leavesRef1.current) {
      leavesRef1.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
    if (leavesRef2.current) {
      leavesRef2.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.6 + 1) * 0.08;
    }
    if (leavesRef3.current) {
      leavesRef3.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.7 + 2) * 0.12;
    }
  });

  return (
    <group>
      {/* Grass floor */}
      <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#4a7c59" roughness={0.8} />
      </mesh>

      {/* Dirt path */}
      <mesh position={[0, -0.98, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3, 20]} />
        <meshStandardMaterial color="#8b7355" roughness={0.9} />
      </mesh>

      {/* Large Trees */}
      {/* Tree 1 */}
      <group position={[-6, 0, -5]}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.4, 4]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
        <mesh ref={leavesRef1} position={[0, 3, 0]}>
          <sphereGeometry args={[1.5, 12, 12]} />
          <meshStandardMaterial color="#2d5016" />
        </mesh>
      </group>

      {/* Tree 2 */}
      <group position={[5, 0, -3]}>
        <mesh>
          <cylinderGeometry args={[0.25, 0.35, 3.5]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
        <mesh ref={leavesRef2} position={[0, 2.8, 0]}>
          <sphereGeometry args={[1.3, 12, 12]} />
          <meshStandardMaterial color="#2d5016" />
        </mesh>
      </group>

      {/* Tree 3 */}
      <group position={[-4, 0, 3]}>
        <mesh>
          <cylinderGeometry args={[0.28, 0.38, 3.8]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
        <mesh ref={leavesRef3} position={[0, 2.9, 0]}>
          <sphereGeometry args={[1.4, 12, 12]} />
          <meshStandardMaterial color="#2d5016" />
        </mesh>
      </group>

      {/* Background trees */}
      <group position={[8, 0, -8]}>
        <mesh>
          <cylinderGeometry args={[0.2, 0.3, 3]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
        <mesh position={[0, 2.5, 0]}>
          <sphereGeometry args={[1.1, 12, 12]} />
          <meshStandardMaterial color="#2d5016" />
        </mesh>
      </group>

      <group position={[-8, 0, -6]}>
        <mesh>
          <cylinderGeometry args={[0.22, 0.32, 3.2]} />
          <meshStandardMaterial color="#654321" />
        </mesh>
        <mesh position={[0, 2.6, 0]}>
          <sphereGeometry args={[1.2, 12, 12]} />
          <meshStandardMaterial color="#2d5016" />
        </mesh>
      </group>

      {/* Bushes */}
      <mesh position={[-2, -0.3, -2]}>
        <sphereGeometry args={[0.8, 12, 12]} />
        <meshStandardMaterial color="#3a6b2a" />
      </mesh>

      <mesh position={[3, -0.4, 1]}>
        <sphereGeometry args={[0.6, 12, 12]} />
        <meshStandardMaterial color="#3a6b2a" />
      </mesh>

      <mesh position={[-1, -0.2, 4]}>
        <sphereGeometry args={[0.7, 12, 12]} />
        <meshStandardMaterial color="#3a6b2a" />
      </mesh>

      {/* Rocks */}
      <mesh position={[2, -0.7, -1]}>
        <boxGeometry args={[0.8, 0.6, 0.6]} />
        <meshStandardMaterial color="#708090" roughness={0.8} />
      </mesh>

      <mesh position={[-3, -0.8, 2]}>
        <boxGeometry args={[0.6, 0.4, 0.5]} />
        <meshStandardMaterial color="#708090" roughness={0.8} />
      </mesh>

      {/* Flowers */}
      <group position={[1, -0.8, -3]}>
        <mesh>
          <cylinderGeometry args={[0.02, 0.02, 0.3]} />
          <meshStandardMaterial color="#2d5016" />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#ff69b4" />
        </mesh>
      </group>

      <group position={[-0.5, -0.8, 2.5]}>
        <mesh>
          <cylinderGeometry args={[0.02, 0.02, 0.25]} />
          <meshStandardMaterial color="#2d5016" />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <sphereGeometry args={[0.07, 8, 8]} />
          <meshStandardMaterial color="#ffff00" />
        </mesh>
      </group>

      <group position={[4, -0.8, 0.5]}>
        <mesh>
          <cylinderGeometry args={[0.02, 0.02, 0.28]} />
          <meshStandardMaterial color="#2d5016" />
        </mesh>
        <mesh position={[0, 0.17, 0]}>
          <sphereGeometry args={[0.09, 8, 8]} />
          <meshStandardMaterial color="#9370db" />
        </mesh>
      </group>

      {/* Ancient altar in forest clearing */}
      <mesh position={[0, -0.3, -4]}>
        <boxGeometry args={[2, 0.4, 0.8]} />
        <meshStandardMaterial color="#708090" roughness={0.7} />
      </mesh>

      {/* Moss on rocks */}
      <mesh position={[0, -0.1, -4]}>
        <boxGeometry args={[2.1, 0.1, 0.9]} />
        <meshStandardMaterial color="#228b22" />
      </mesh>

      {/* Bright forest lighting */}
      <ambientLight intensity={0.8} color="#ffffff" />
      <directionalLight 
        position={[10, 15, 8]} 
        intensity={1.2} 
        color="#fff8dc"
        castShadow
      />
      
      {/* Sun rays effect */}
      <pointLight
        position={[0, 8, -5]}
        color="#ffffe0"
        intensity={0.6}
        distance={15}
      />

      {/* Secondary light for better illumination */}
      <directionalLight 
        position={[-8, 12, 5]} 
        intensity={0.7} 
        color="#f0f8ff"
      />
      
      {/* Light fog for atmosphere */}
      <fog attach="fog" args={['#e6f3ff', 15, 35]} />
    </group>
  );
}
