import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Stars } from '@react-three/drei';
import { useGameStore } from '../store/gameStore';
import VampireCharacter from '../components/VampireCharacter';

export default function VictoryScene() {
  const { score, level, nextLevel, resetGame } = useGameStore();

  return (
    <div className="w-full h-screen bg-gradient-to-b from-yellow-200 via-orange-200 to-green-300">
      <Canvas camera={{ position: [0, 2, 8], fov: 60 }}>
        <Stars radius={300} depth={60} count={20000} factor={7} saturation={0} fade speed={1} />
        
        {/* Victory vampire pose */}
        <VampireCharacter position={[0, 0, 2]} />
        
        {/* Victory Title */}
        <Text
          position={[0, 4, 0]}
          fontSize={1.2}
          color="#ffd700"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/nosifer/v17/ZFlMgPCl4H_Q7fnlpppP-Q.woff"
        >
          VICTORY!
        </Text>
        
        {/* Score Display */}
        <Text
          position={[0, 2.5, 0]}
          fontSize={0.6}
          color="#ffcc66"
          anchorX="center"
          anchorY="middle"
        >
          Score: {score}
        </Text>

        <Text
          position={[0, 1.8, 0]}
          fontSize={0.5}
          color="#ffaa44"
          anchorX="center"
          anchorY="middle"
        >
          Level {level} Complete!
        </Text>

        {/* Golden light for victory */}
        <pointLight position={[0, 5, 0]} color="#ffd700" intensity={2} distance={10} />
        <ambientLight intensity={0.3} color="#ffcc00" />

        <OrbitControls enablePan={false} enableZoom={false} enableRotate={true} />
      </Canvas>
      
      {/* Victory UI */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="flex flex-col items-center space-y-6 mt-64 pointer-events-auto">
          <div className="text-center bg-black/70 backdrop-blur-sm rounded-lg p-8 border-2 border-gold-400">
            <h2 className="text-3xl font-bold text-gold-400 mb-4">Enemy Defeated!</h2>
            <p className="text-xl text-white mb-2">Final Score: {score}</p>
            <p className="text-lg text-amber-200">Level {level} Conquered</p>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={nextLevel}
              className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white text-lg font-bold rounded-lg shadow-2xl hover:from-green-500 hover:to-emerald-500 transition-all duration-300 transform hover:scale-105"
            >
              Next Level
            </button>
            
            <button
              onClick={resetGame}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg font-bold rounded-lg shadow-2xl hover:from-purple-500 hover:to-blue-500 transition-all duration-300 transform hover:scale-105"
            >
              New Game
            </button>
          </div>
          
          <div className="text-center text-amber-200 max-w-md">
            <p className="text-sm">
              Your vampiric powers grow stronger with each victory. Prepare for greater challenges ahead!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}