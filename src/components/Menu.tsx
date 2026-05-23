/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { GameState, UserStats } from "../types";
import { Play, TrendingUp, Trophy, HelpCircle, X } from "lucide-react";
import Bolt from "./Bolt";
import { GAME_INFO } from "../data/info";
import { useState } from "react";

interface MenuProps {
  stats: UserStats;
  onStart: () => void;
  onNavigate: (state: GameState) => void;
}

export default function Menu({ stats, onStart, onNavigate }: MenuProps) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="h-full flex flex-col p-6 bg-slate-50 overflow-hidden relative">
      {/* Info Modal */}
      <AnimatePresence>
        {showInfo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-[#4338CA]/95 backdrop-blur-md p-8 flex flex-col pt-16"
          >
            <button 
              onClick={() => setShowInfo(false)}
              className="absolute top-6 right-6 text-white p-2 hover:rotate-90 transition-transform"
            >
              <X size={32} />
            </button>
            <div className="overflow-y-auto pr-2 space-y-6">
               <section className="bg-white/10 rounded-[32px] p-6 border-2 border-white/20">
                 <h3 className="text-[#FACC15] font-black text-xl mb-3 flex items-center gap-2">
                   ⚡ 故事背景
                 </h3>
                 <p className="text-white/80 leading-relaxed text-sm font-medium">
                   {GAME_INFO.story}
                 </p>
               </section>
               <section className="bg-white/10 rounded-[32px] p-6 border-2 border-white/20">
                 <h3 className="text-sky-300 font-black text-xl mb-3 flex items-center gap-2">
                   🧠 教育意义
                 </h3>
                 <ul className="text-white/80 text-xs space-y-3 font-bold">
                   <li className="flex gap-2"><span className="text-sky-300">🎯</span> <b>手眼协调：</b> 密集交互训练精细动作。</li>
                   <li className="flex gap-2"><span className="text-sky-300">⚡</span> <b>反应速度：</b> 缩短视觉信息处理延迟。</li>
                   <li className="flex gap-2"><span className="text-sky-300">🧠</span> <b>专注力：</b> 提升短时间高强度专注力。</li>
                   <li className="flex gap-2"><span className="text-sky-300">🧐</span> <b>观察力：</b> 在复杂背景中快速筛选目标。</li>
                 </ul>
               </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Bento Box */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full bg-[#4338CA] rounded-[32px] p-4 flex justify-between items-center border-b-4 border-black/20 mb-6"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FACC15] rounded-xl flex items-center justify-center border-2 border-white shadow-md">
            <Play size={20} fill="currentColor" className="text-[#4338CA] translate-x-0.5" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white italic tracking-tighter">BOLT <span className="text-[#FACC15]">BLITZ</span></h1>
            <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest hidden sm:block">Lightning Adventure</p>
          </div>
        </div>
        <div className="flex gap-2">
           <div className="bg-white/10 px-3 py-1 rounded-full text-white text-[10px] font-black border border-white/20">
             LV.{stats.level}
           </div>
        </div>
      </motion.div>

      <div className="flex-1 grid grid-cols-2 grid-rows-4 gap-4">
        {/* Character Bento Card */}
        <div className="col-span-2 row-span-2 bg-[#6366F1] rounded-[40px] border-4 border-white shadow-[0_8px_0_0_rgba(0,0,0,0.1)] flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-3 left-3 bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-tighter">角色预览</div>
          <Bolt expression="HAPPY" size={120} />
        </div>

        {/* Play Button Bento Card */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="col-span-2 bg-[#22C55E] rounded-[32px] border-4 border-white shadow-[0_8px_0_0_rgba(0,0,0,0.1)] flex items-center justify-center gap-4 text-white hover:brightness-105 active:shadow-none translate-y-[-4px] active:translate-y-0 transition-all cursor-pointer"
        >
          <Play size={32} fill="currentColor" />
          <span className="text-2xl font-black italic tracking-widest">开始冒险</span>
        </motion.button>

        {/* Secondary Actions */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate('UPGRADES')}
          className="bg-[#FACC15] rounded-3xl border-4 border-white shadow-[0_8px_0_0_rgba(0,0,0,0.1)] flex flex-col items-center justify-center gap-1 text-[#4338CA] cursor-pointer"
        >
          <TrendingUp size={24} />
          <span className="text-xs font-black">技能实验室</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowInfo(true)}
          className="bg-[#EC4899] rounded-3xl border-4 border-white shadow-[0_8px_0_0_rgba(0,0,0,0.1)] flex flex-col items-center justify-center gap-1 text-white cursor-pointer"
        >
          <HelpCircle size={24} />
          <span className="text-xs font-black">游戏指南</span>
        </motion.button>
      </div>

      {/* Currency Footer */}
      <div className="mt-4 flex justify-between items-center bg-white rounded-3xl p-4 border-b-4 border-slate-200">
        <div className="flex items-center gap-2">
          <span className="text-xl">🟡</span>
          <span className="font-black text-slate-700">{stats.coins}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xl">✨</span>
          <span className="font-black text-slate-700">{Math.floor(stats.xp)} XP</span>
        </div>
      </div>
    </div>
  );
}

