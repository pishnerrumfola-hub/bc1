/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GameState = 'MENU' | 'PLAYING' | 'RESULT' | 'UPGRADES';

export type MiniGameType = 
  | 'TAP_SPEED' 
  | 'DIRECTIONAL_SWIPE' 
  | 'DODGE_FALLING' 
  | 'COLOR_MATCH' 
  | 'SEQUENCE_MEMORY'
  | 'COLLECT_ENERGY'
  | 'REACTION_TEST'
  | 'PATTERN_TRACE'
  | 'STAY_ON_PATH'
  | 'BOSS_BATTLE';

export interface LevelConfig {
  id: number;
  name: string;
  type: MiniGameType;
  difficulty: number; // 1-10
  timeLimit: number; // seconds
  targetScore: number;
  description: string;
}

export interface UserStats {
  level: number;
  xp: number;
  coins: number;
  highScore: number;
  upgrades: {
    speed: number;
    shield: number;
    energy: number;
  };
}

export interface GameResult {
  score: number;
  stars: number;
  success: boolean;
  accuracy: number;
}
