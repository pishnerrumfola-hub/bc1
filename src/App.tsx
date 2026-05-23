/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { GameState, UserStats, LevelConfig, GameResult } from './types';
import { LEVELS } from './data/levels';
import Menu from './components/Menu';
import LevelSelector from './components/LevelSelector';
import MiniGames from './components/MiniGames';
import ResultOverlay from './components/ResultOverlay';
import { AnimatePresence, motion } from 'motion/react';

const INITIAL_STATS: UserStats = {
  level: 1,
  xp: 0,
  coins: 0,
  highScore: 0,
  upgrades: {
    speed: 1,
    shield: 1,
    energy: 1,
  }
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>('MENU');
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('bolt-blitz-stats');
    return saved ? JSON.parse(saved) : INITIAL_STATS;
  });
  const [activeLevel, setActiveLevel] = useState<LevelConfig | null>(null);
  const [lastResult, setLastResult] = useState<GameResult | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('bolt-blitz-stats', JSON.stringify(stats));
  }, [stats]);

  const handleStartGame = () => {
    setGameState('PLAYING');
  };

  const handleLevelSelect = (level: LevelConfig) => {
    setActiveLevel(level);
    setGameState('PLAYING');
  };

  const handleGameFinish = (result: GameResult) => {
    setLastResult(result);
    setGameState('RESULT');

    if (result.success) {
      setStats(prev => ({
        ...prev,
        xp: prev.xp + (result.stars * 10),
        coins: prev.coins + Math.floor(result.score / 2),
        level: activeLevel?.id === prev.level ? prev.level + 1 : prev.level
      }));
    }
  };

  const handleNextLevel = () => {
    if (!activeLevel) return;
    const nextId = activeLevel.id + 1;
    const nextLevel = LEVELS.find(l => l.id === nextId);
    if (nextLevel && nextId <= stats.level) {
      setActiveLevel(nextLevel);
      setGameState('PLAYING');
    } else {
      setGameState('MENU');
    }
  };

  return (
    <div className="fixed inset-0 bg-[#4338CA] flex items-center justify-center p-0 sm:p-4 overflow-hidden">
      <div className="w-full h-full max-w-md bg-white shadow-2xl relative overflow-hidden sm:rounded-[40px] border-8 border-black/20">
        
        {/* Status Bar (Simulated) */}
        <div className="h-6 bg-black/10 w-full flex items-center px-6 justify-between text-[10px] text-white/50 font-black tracking-widest z-50">
          <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          <div className="flex gap-1 items-center">
             <div className="w-1.5 h-1.5 bg-white/20 rounded-full" />
             <div className="w-1.5 h-1.5 bg-white/20 rounded-full" />
             <div className="w-3 h-1.5 bg-green-400 rounded-full" />
          </div>
        </div>

        <div className="h-[calc(100%-1.5rem)] relative">
          <AnimatePresence mode="wait">
            {gameState === 'MENU' && (
              <motion.div 
                key="menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <Menu 
                  stats={stats} 
                  onStart={() => setGameState('SELECTOR')}
                  onNavigate={setGameState}
                />
              </motion.div>
            )}

            {gameState === 'SELECTOR' && (
              <motion.div 
                key="selector"
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                className="h-full"
              >
                <LevelSelector 
                  currentLevelId={stats.level} 
                  onBack={() => setGameState('MENU')}
                  onSelect={handleLevelSelect}
                />
              </motion.div>
            )}

            {gameState === 'PLAYING' && activeLevel && (
              <motion.div 
                key="playing"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <MiniGames 
                  level={activeLevel} 
                  onFinish={handleGameFinish} 
                />
              </motion.div>
            )}

            {gameState === 'RESULT' && activeLevel && lastResult && (
              <motion.div 
                key="result"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full z-20"
              >
                <ResultOverlay 
                  level={activeLevel}
                  result={lastResult}
                  onHome={() => setGameState('MENU')}
                  onRetry={() => setGameState('PLAYING')}
                  onNext={handleNextLevel}
                />
              </motion.div>
            )}

            {gameState === 'UPGRADES' && (
              <motion.div 
                key="upgrades"
                initial={{ y: 500 }}
                animate={{ y: 0 }}
                exit={{ y: 500 }}
                className="h-full bg-white p-8 flex flex-col items-center"
              >
                 <h2 className="text-2xl font-black mb-8 text-sky-900 underline decoration-yellow-400">技能工场</h2>
                 <p className="text-slate-400 mb-8">正在建造中...</p>
                 <button 
                  onClick={() => setGameState('MENU')}
                  className="px-8 py-3 bg-sky-600 text-white font-bold rounded-2xl"
                 >
                   返回
                 </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-200 rounded-full" />
      </div>
    </div>
  );
}

