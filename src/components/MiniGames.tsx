/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LevelConfig, GameResult } from "../types";
import { Clock, Zap, Heart, Star } from "lucide-react";
import Bolt from "./Bolt";

interface MiniGameProps {
  level: LevelConfig;
  onFinish: (result: GameResult) => void;
}

export default function MiniGames({ level, onFinish }: MiniGameProps) {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(level.timeLimit);
  const [hp, setHp] = useState(3);
  const [gameActive, setGameActive] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });
  const [items, setItems] = useState<{ id: number; x: number; y: number; type: 'GOOD' | 'BAD' }[]>([]);
  
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Game Setup
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setGameActive(true);
    }
  }, [countdown]);

  // Main Timer
  useEffect(() => {
    if (gameActive && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setGameActive(false);
            clearInterval(timer);
            handleFinish();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [gameActive, timeLeft]);

  // Game Logic Spawners
  useEffect(() => {
    if (!gameActive) return;

    if (level.type === 'TAP_SPEED' || level.type === 'COLLECT_ENERGY') {
      const spawner = setInterval(() => {
        setItems(prev => [
          ...prev, 
          { 
            id: Math.random(), 
            x: 10 + Math.random() * 80, 
            y: 10 + Math.random() * 80,
            type: Math.random() > 0.2 ? 'GOOD' : 'BAD'
          }
        ].slice(-10));
      }, 800 / level.difficulty);
      return () => clearInterval(spawner);
    }

    if (level.type === 'DODGE_FALLING') {
      const spawner = setInterval(() => {
        setItems(prev => [
          ...prev, 
          { 
            id: Math.random(), 
            x: Math.random() * 90, 
            y: -10,
            type: 'BAD'
          }
        ]);
      }, 500 / level.difficulty);
      return () => clearInterval(spawner);
    }
  }, [gameActive, level.type, level.difficulty]);

  // Falling animation logic
  useEffect(() => {
    if (level.type !== 'DODGE_FALLING' || !gameActive) return;
    
    const mover = setInterval(() => {
      setItems(prev => prev.map(i => ({ ...i, y: i.y + 2 * level.difficulty }))
        .filter(i => i.y < 110));
    }, 50);
    return () => clearInterval(mover);
  }, [gameActive, level.type, level.difficulty]);

  // Additional state for specific games
  const [targetColor, setTargetColor] = useState<'red' | 'blue' | 'yellow'>('red');
  const [isReactionAlert, setIsReactionAlert] = useState(false);
  const [reactionStartTime, setReactionStartTime] = useState(0);

  // Game Setup
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setGameActive(true);
      if (level.type === 'COLOR_MATCH') {
        const colors: ('red' | 'blue' | 'yellow')[] = ['red', 'blue', 'yellow'];
        setTargetColor(colors[Math.floor(Math.random() * colors.length)]);
      }
    }
  }, [countdown, level.type]);

  // Reaction Test Logic
  useEffect(() => {
    if (level.type !== 'REACTION_TEST' || !gameActive) return;

    let timeout: any;
    const scheduleNext = () => {
      const delay = 1000 + Math.random() * 3000;
      timeout = setTimeout(() => {
        setIsReactionAlert(true);
        setReactionStartTime(Date.now());
      }, delay);
    };

    scheduleNext();
    return () => clearTimeout(timeout);
  }, [gameActive, level.type]);

  const handleReactionClick = () => {
    if (!isReactionAlert) {
      setHp(h => Math.max(0, h - 1));
      return;
    }
    const time = Date.now() - reactionStartTime;
    if (time < 500) {
      setScore(s => s + 1);
    }
    setIsReactionAlert(false);
  };

  const handleFinish = () => {
    const success = score >= level.targetScore && hp > 0;
    const stars = success ? (hp === 3 ? 3 : hp === 2 ? 2 : 1) : 0;
    onFinish({
      score,
      stars,
      success,
      accuracy: 100,
    });
  };

  const handleItemClick = (id: number, type: 'GOOD' | 'BAD' | string) => {
    if (!gameActive) return;
    setItems(prev => prev.filter(i => i.id !== id));
    
    if (level.type === 'COLOR_MATCH') {
      if (type === targetColor) {
        setScore(s => s + 1);
        const colors: ('red' | 'blue' | 'yellow')[] = ['red', 'blue', 'yellow'];
        setTargetColor(colors[Math.floor(Math.random() * colors.length)]);
      } else {
        setHp(h => Math.max(0, h - 1));
      }
      return;
    }

    if (type === 'GOOD') {
      setScore(s => s + 1);
    } else {
      setHp(h => Math.max(0, h - 1));
      if (hp <= 1) {
        setGameActive(false);
        handleFinish();
      }
    }
  };

  const renderGameContent = () => {
    switch (level.type) {
      case 'TAP_SPEED':
      case 'COLLECT_ENERGY':
        return (
          <div className="relative w-full h-full">
            <AnimatePresence>
              {items.map(item => (
                <motion.button
                  key={item.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  onClick={() => handleItemClick(item.id, item.type)}
                  style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  className={`absolute w-16 h-16 rounded-full flex items-center justify-center shadow-lg
                    ${item.type === 'GOOD' ? 'bg-yellow-400 border-4 border-white text-yellow-900' : 'bg-red-500 border-4 border-white text-white'}
                  `}
                >
                  {item.type === 'GOOD' ? <Zap fill="currentColor" /> : "⚠️"}
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        );

      case 'COLOR_MATCH':
        return (
          <div className="flex flex-col h-full">
            <div className={`p-4 text-center font-black text-xl flex items-center justify-center gap-2
              ${targetColor === 'red' ? 'text-red-500' : targetColor === 'blue' ? 'text-blue-500' : 'text-yellow-500'}
            `}>
              请点击: <span className="uppercase">{targetColor === 'red' ? '红色' : targetColor === 'blue' ? '蓝色' : '黄色'}</span>
            </div>
            <div className="relative flex-1">
              <AnimatePresence>
                {items.map(item => {
                  const colors = ['red', 'blue', 'yellow'];
                  const itemColor = colors[Math.floor(item.x % 3)];
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      onClick={() => handleItemClick(item.id, itemColor)}
                      style={{ left: `${item.x}%`, top: `${item.y}%` }}
                      className={`absolute w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg border-4 border-white
                        ${itemColor === 'red' ? 'bg-red-500' : itemColor === 'blue' ? 'bg-blue-500' : 'bg-yellow-400'}
                      `}
                    />
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        );

      case 'REACTION_TEST':
        return (
          <div className="h-full flex flex-col items-center justify-center p-8">
            <motion.button
              animate={{ 
                scale: isReactionAlert ? 1.2 : 1,
                backgroundColor: isReactionAlert ? "#22c55e" : "#ef4444" 
              }}
              onClick={handleReactionClick}
              className="w-64 h-64 rounded-full shadow-2xl flex flex-col items-center justify-center text-white"
            >
              <span className="text-4xl font-black">{isReactionAlert ? "点击!!!" : "准备..."}</span>
              <span className="mt-2 text-xs opacity-80">{isReactionAlert ? "快快快!" : "等变绿就按"}</span>
            </motion.button>
          </div>
        );

      case 'DODGE_FALLING':
        return (
          <div className="relative w-full h-full overflow-hidden bg-slate-900/10" ref={containerRef}>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
               <motion.div
                 drag="x"
                 dragConstraints={containerRef}
                 className="relative"
               >
                 <Bolt expression={hp < 2 ? 'SAD' : 'FOCUS'} size={80} />
               </motion.div>
            </div>
            {items.map(item => (
              <div 
                key={item.id}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                className="absolute text-3xl"
              >
                🔥
              </div>
            ))}
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center h-full gap-4 text-sky-900 font-bold">
            <p>正在开发中的玩法: {level.type}</p>
            <button 
              onClick={() => setScore(level.targetScore + 1)}
              className="px-6 py-2 bg-sky-200 rounded-full"
            >
              模拟通关 (测试用)
            </button>
          </div>
        )
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* HUD - Bento Styled Header */}
      <div className="bg-[#4338CA] p-4 flex items-center justify-between text-white border-b-4 border-black/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FACC15] rounded-xl flex items-center justify-center border-2 border-white shadow-md">
            <Clock size={20} fill="#4338CA" className="text-[#4338CA]" />
          </div>
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-sky-200 leading-none mb-1">时间</div>
            <div className={`text-xl font-black italic tabular-nums leading-none ${timeLeft < 5 ? 'text-red-400 animate-pulse' : ''}`}>
              {timeLeft}S
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end">
           <div className="text-[10px] font-black uppercase tracking-widest text-sky-200 leading-none mb-1">能量得分</div>
           <div className="flex items-center gap-2">
            <motion.span 
              key={score}
              initial={{ scale: 1.5 }}
              animate={{ scale: 1 }}
              className="text-2xl font-black italic text-[#FACC15]"
            >
              {score}
            </motion.span>
            <div className="w-16 h-2 bg-black/30 rounded-full overflow-hidden border border-white/20">
              <motion.div 
                animate={{ width: `${Math.min(100, (score / level.targetScore) * 100)}%` }}
                className="h-full bg-[#FACC15]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Arena */}
      <div className="flex-1 relative cursor-crosshair">
        {countdown > 0 ? (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-white/50 backdrop-blur-sm">
            <motion.div
              key={countdown}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-9xl font-black text-sky-900 italic"
            >
              {countdown}
            </motion.div>
          </div>
        ) : (
          renderGameContent()
        )}
      </div>

      {/* Footer Info - Bento Styled */}
      <div className="p-4 bg-slate-50 border-t-4 border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center">
            <Heart size={16} fill={hp > 0 ? "#ef4444" : "none"} className={hp > 0 ? "text-red-500" : "text-sky-300"} />
          </div>
          <p className="text-slate-500 font-black text-[10px] uppercase tracking-wider">{level.description}</p>
        </div>
        <div className="flex gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-sm">
          {[...Array(3)].map((_, i) => (
             <Star key={i} size={14} fill={score >= (level.targetScore * (i+1)/3) ? "#FACC15" : "none"} className={score >= (level.targetScore * (i+1)/3) ? "text-[#FACC15]" : "text-slate-200"} />
          ))}
        </div>
      </div>
    </div>
  );
}
