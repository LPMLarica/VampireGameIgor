import { create } from 'zustand';

export type WeaponType = 'sword' | 'double_dagger' | 'axe';

export interface Weapon {
  type: WeaponType;
  name: string;
  damage: number;
  icon: string;
}

export interface GameState {
  currentScene: 'menu' | 'game' | 'inventory' | 'victory';
  playerHealth: number;
  enemyHealth: number;
  currentWeapon: Weapon | null;
  inventory: Weapon[];
  score: number;
  level: number;
  gameStarted: boolean;
  isDrawing: boolean;
}

export interface GameActions {
  setScene: (scene: GameState['currentScene']) => void;
  drawWeapon: () => void;
  attackEnemy: () => void;
  takeDamage: (damage: number) => void;
  resetGame: () => void;
  startGame: () => void;
  nextLevel: () => void;
}

const weapons: Weapon[] = [
  { type: 'sword', name: 'Medieval Sword', damage: 200, icon: '⚔️' },
  { type: 'double_dagger', name: 'Twin Daggers', damage: 220, icon: '🗡️' },
  { type: 'axe', name: 'War Axe', damage: 100, icon: '🪓' },
];

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  // Initial state
  currentScene: 'menu',
  playerHealth: 100,
  enemyHealth: 100,
  currentWeapon: null,
  inventory: [],
  score: 0,
  level: 1,
  gameStarted: false,
  isDrawing: false,

  // Actions
  setScene: (scene) => set({ currentScene: scene }),

  drawWeapon: () => {
    set({ isDrawing: true });
    setTimeout(() => {
      const randomWeapon = weapons[Math.floor(Math.random() * weapons.length)];
      const currentInventory = get().inventory;
      set({ 
        currentWeapon: randomWeapon,
        inventory: [...currentInventory, randomWeapon],
        isDrawing: false 
      });
    }, 1000);
  },

  attackEnemy: () => {
    const { currentWeapon, enemyHealth } = get();
    if (!currentWeapon) return;

    const newEnemyHealth = Math.max(0, enemyHealth - currentWeapon.damage);
    const newScore = get().score + currentWeapon.damage;

    set({ 
      enemyHealth: newEnemyHealth,
      score: newScore
    });

    if (newEnemyHealth <= 0) {
      setTimeout(() => {
        set({ currentScene: 'victory' });
      }, 500);
    }
  },

  takeDamage: (damage) => {
    const newHealth = Math.max(0, get().playerHealth - damage);
    set({ playerHealth: newHealth });

    if (newHealth <= 0) {
      setTimeout(() => {
        get().resetGame();
      }, 1000);
    }
  },

  resetGame: () => set({
    currentScene: 'menu',
    playerHealth: 100,
    enemyHealth: 100,
    currentWeapon: null,
    inventory: [],
    score: 0,
    level: 1,
    gameStarted: false,
    isDrawing: false,
  }),

  startGame: () => set({
    gameStarted: true,
    currentScene: 'game',
    playerHealth: 100,
    enemyHealth: 100,
  }),

  nextLevel: () => {
    const newLevel = get().level + 1;
    set({
      level: newLevel,
      enemyHealth: 100 + (newLevel - 1) * 50,
      playerHealth: 100,
      currentScene: 'game',
    });
  },
}));