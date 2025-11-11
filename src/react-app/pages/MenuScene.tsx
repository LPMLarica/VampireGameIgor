import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Stars } from '@react-three/drei';
import { useGameStore } from '../store/gameStore';
import VampireCharacter from '../components/VampireCharacter';
import ForestEnvironment from '../components/ForestEnvironment';

export default function MenuScene() {
  const { startGame } = useGameStore();

  return (
    <div className="w-full h-screen bg-gradient-to-b from-blue-300 via-green-300 to-green-400">
      <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
        <Stars radius={300} depth={60} count={20000} factor={7} saturation={0} fade speed={1} />
        <ForestEnvironment />
        <VampireCharacter position={[0, 0, 2]} />
        
        {/* Title */}
        <Text
          position={[0, 4, 0]}
          fontSize={1.5}
          color="#ff6b6b"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/nosifer/v17/ZFlMgPCl4H_Q7fnlpppP-Q.woff"
        >
          VAMPIRE LORE
        </Text>
        
        {/* Subtitle */}
        <Text
          position={[0, 2.5, 0]}
          fontSize={0.5}
          color="#ffcc66"
          anchorX="center"
          anchorY="middle"
        >
          Medieval Vampire Adventure
        </Text>

        <OrbitControls enablePan={false} enableZoom={false} enableRotate={true} />
      </Canvas>
      
      {/* UI Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="flex flex-col items-center space-y-8 mt-64 pointer-events-auto">
          <button
            onClick={startGame}
            className="px-12 py-4 bg-gradient-to-r from-red-600 to-purple-600 text-white text-xl font-bold rounded-lg shadow-2xl hover:from-red-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-105 border-2 border-gold-400"
          >
            Begin Quest
          </button>
          
          <div className="text-center text-amber-200 max-w-md">
            <p className="text-lg font-semibold mb-2">Embrace the Darkness</p>
            <p className="text-sm opacity-90">
              As an ancient vampire, draw mystical weapons and battle your enemies in the depths of medieval castles.
            </p>
          </div>
          
          <div className="flex flex-col items-center space-y-2 text-amber-300 text-sm">
            <p>🗡️ Draw weapons with magical properties</p>
            <p>⚔️ Sword (200 damage) • 🗡️ Twin Daggers (220 damage) • 🪓 War Axe (100 damage)</p>
          </div>
        </div>
      </div>
    </div>
  );
}