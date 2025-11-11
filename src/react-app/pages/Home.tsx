import { useGameStore } from '../store/gameStore';
import MenuScene from './MenuScene';
import GameScene from './GameScene';
import VictoryScene from './VictoryScene';
import InventoryScene from './InventoryScene';

export default function Home() {
  const { currentScene } = useGameStore();

  switch (currentScene) {
    case 'menu':
      return <MenuScene />;
    case 'game':
      return <GameScene />;
    case 'victory':
      return <VictoryScene />;
    case 'inventory':
      return <InventoryScene />;
    default:
      return <MenuScene />;
  }
}
