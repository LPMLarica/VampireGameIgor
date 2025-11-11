import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useGameStore } from '../store/gameStore';
import VampireCharacter from '../components/VampireCharacter';
import Enemy from '../components/Enemy';
import WeaponDisplay from '../components/WeaponDisplay';
import ForestEnvironment from '../components/ForestEnvironment';

export default function GameScene() {
  const {
    playerHealth,
    enemyHealth,
    currentWeapon,
    score,
    level,
    isDrawing,
    drawWeapon,
    attackEnemy,
    setScene
  } = useGameStore();

  const maxEnemyHealth = 100 + (level - 1) * 50;

  return (
    <div className="w-full h-screen bg-gradient-to-b from-sky-200 via-green-200 to-green-300">
      <Canvas camera={{ position: [0, 3, 10], fov: 60 }}>
        <ForestEnvironment />
        
        {/* Vampire Character */}
        <VampireCharacter position={[-3, 0, 2]} isAttacking={false} />
        
        {/* Enemy */}
        <Enemy position={[3, 0, 2]} health={enemyHealth} maxHealth={maxEnemyHealth} />
        
        {/* Current Weapon Display */}
        {currentWeapon && (
          <WeaponDisplay 
            weapon={currentWeapon} 
            position={[0, 2, 3]} 
            scale={1.5}
          />
        )}

        <OrbitControls enablePan={false} enableZoom={true} enableRotate={true} />
      </Canvas>
      
      {/* Game UI Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top HUD */}
        <div className="flex justify-between items-start p-6 pointer-events-auto">
          {/* Player Stats */}
          <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 border border-purple-500">
            <h3 className="text-red-400 font-bold mb-2">Vampire Lord</h3>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-white">Health:</span>
              <div className="w-24 h-3 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-red-500 to-red-600 transition-all duration-300"
                  style={{ width: `${(playerHealth / 100) * 100}%` }}
                />
              </div>
              <span className="text-white text-sm">{playerHealth}/100</span>
            </div>
            <div className="text-gold-400">
              <p>Score: {score}</p>
              <p>Level: {level}</p>
            </div>
          </div>

          {/* Enemy Stats */}
          <div className="bg-black/70 backdrop-blur-sm rounded-lg p-4 border border-red-500">
            <h3 className="text-red-400 font-bold mb-2">Shadow Beast</h3>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-white">Health:</span>
              <div className="w-24 h-3 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-500 to-red-500 transition-all duration-300"
                  style={{ width: `${(enemyHealth / maxEnemyHealth) * 100}%` }}
                />
              </div>
              <span className="text-white text-sm">{enemyHealth}/{maxEnemyHealth}</span>
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-auto">
          <div className="flex justify-center items-center space-x-4">
            <button
              onClick={drawWeapon}
              disabled={isDrawing}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-lg shadow-xl hover:from-purple-500 hover:to-blue-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDrawing ? 'Drawing...' : 'Draw Weapon'}
            </button>

            {currentWeapon && (
              <button
                onClick={attackEnemy}
                className="px-8 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-bold rounded-lg shadow-xl hover:from-red-500 hover:to-orange-500 transition-all duration-300 transform hover:scale-105"
              >
                Attack ({currentWeapon.damage} dmg)
              </button>
            )}

            <button
              onClick={() => setScene('inventory')}
              className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white font-bold rounded-lg shadow-xl hover:from-gray-500 hover:to-gray-600 transition-all duration-300"
            >
              Inventory
            </button>

            <button
              onClick={() => setScene('menu')}
              className="px-6 py-3 bg-gradient-to-r from-gray-800 to-black text-white font-bold rounded-lg shadow-xl hover:from-gray-700 hover:to-gray-900 transition-all duration-300"
            >
              Menu
            </button>
          </div>

          {/* Current Weapon Info */}
          {currentWeapon && (
            <div className="mt-4 text-center">
              <div className="inline-block bg-black/70 backdrop-blur-sm rounded-lg px-6 py-3 border border-gold-400">
                <span className="text-gold-400 font-bold">
                  {currentWeapon.icon} {currentWeapon.name}
                </span>
                <span className="text-white ml-3">
                  Damage: {currentWeapon.damage}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}