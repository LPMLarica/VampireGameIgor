import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import { useGameStore } from '../store/gameStore';
import WeaponDisplay from '../components/WeaponDisplay';
import ForestEnvironment from '../components/ForestEnvironment';

export default function InventoryScene() {
  const { inventory, setScene, score } = useGameStore();

  return (
    <div className="w-full h-screen bg-gradient-to-b from-green-200 via-blue-200 to-green-300">
      <Canvas camera={{ position: [0, 3, 10], fov: 60 }}>
        <ForestEnvironment />
        
        {/* Title */}
        <Text
          position={[0, 5, 0]}
          fontSize={1}
          color="#9d4edd"
          anchorX="center"
          anchorY="middle"
        >
          Weapon Collection
        </Text>
        
        {/* Display weapons in inventory */}
        {inventory.length > 0 ? (
          inventory.map((weapon, index) => (
            <WeaponDisplay 
              key={`${weapon.type}-${index}`}
              weapon={weapon} 
              position={[-4 + (index % 3) * 4, 1, -2]} 
              scale={0.8}
            />
          ))
        ) : (
          <Text
            position={[0, 2, 0]}
            fontSize={0.5}
            color="#cccccc"
            anchorX="center"
            anchorY="middle"
          >
            No weapons collected yet
          </Text>
        )}

        <OrbitControls enablePan={false} enableZoom={true} enableRotate={true} />
      </Canvas>
      
      {/* Inventory UI */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Header */}
        <div className="flex justify-between items-center p-6 pointer-events-auto">
          <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 border border-purple-500">
            <h2 className="text-purple-400 font-bold text-xl">Arsenal</h2>
            <p className="text-white">Weapons Collected: {inventory.length}</p>
            <p className="text-gold-400">Total Score: {score}</p>
          </div>
          
          <button
            onClick={() => setScene('game')}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-lg shadow-xl hover:from-purple-500 hover:to-blue-500 transition-all duration-300"
          >
            Back to Battle
          </button>
        </div>

        {/* Weapon Stats */}
        {inventory.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-auto">
            <div className="bg-black/70 backdrop-blur-sm rounded-lg p-6 border border-indigo-400">
              <h3 className="text-indigo-400 font-bold text-lg mb-4">Weapon Statistics</h3>
              <div className="grid grid-cols-3 gap-4">
                {['sword', 'double_dagger', 'axe'].map(weaponType => {
                  const count = inventory.filter(w => w.type === weaponType).length;
                  const weapon = inventory.find(w => w.type === weaponType);
                  return (
                    <div key={weaponType} className="text-center">
                      <div className="text-2xl mb-2">{weapon?.icon || '❓'}</div>
                      <div className="text-white font-semibold">{weapon?.name || 'Unknown'}</div>
                      <div className="text-amber-300">Collected: {count}</div>
                      {weapon && <div className="text-red-400">Damage: {weapon.damage}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}