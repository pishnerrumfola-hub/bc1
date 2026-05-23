/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { GameResult, LevelConfig } from "../types";
import { Trophy, Star, RefreshCcw, Home, ChevronRight } from "lucide-react";
import Bolt from "./Bolt";

interface ResultProps {
  result: GameResult;
  level: LevelConfig;
  onRetry: () => void;
  onHome: () => void;
  onNext?: () => void;
}

export default function ResultOverlay({ result, level, onRetry, onHome, onNext }: ResultProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 bg-[#4338CA]/90 backdrop-blur-md">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-white rounded-[40px] p-8 flex flex-col items-center relative shadow-2xl border-4 border-white"
      >
        {/* Bolt Expression */}
        <div className="absolute -top-16">
          <Bolt expression={result.success ? 'HAPPY' : 'SAD'} size={140} />
        </div>

        <div className="mt-16 text-center">
          <h2 className={`text-4xl font-black italic mb-2 tracking-tighter ${result.success ? 'text-[#FACC15]' : 'text-slate-400'}`}>
            {result.success ? "挑战成功！" : "挑战失败"}
          </h2>
          <div className="bg-slate-100 px-4 py-1 rounded-full inline-block">
             <p className="text-slate-500 font-black text-xs uppercase tracking-widest">{level.name}</p>
          </div>
        </div>

        {/* Stars */}
        <div className="flex gap-4 my-8">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ rotate: -20, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
            >
              <Star 
                size={48} 
                className={i <= result.stars ? "text-[#FACC15] fill-[#FACC15]" : "text-slate-100"} 
              />
            </motion.div>
          ))}
        </div>

        {/* Stats - Bento boxes */}
        <div className="w-full grid grid-cols-2 gap-4 mb-8">
          <div className="bg-slate-50 rounded-3xl p-4 flex flex-col items-center border-b-4 border-slate-200">
            <span className="text-[#4338CA] font-black text-[10px] uppercase tracking-widest block mb-1">得分</span>
            <span className="text-3xl font-black text-[#4338CA] tabular-nums tracking-tighter">{result.score}</span>
          </div>
          <div className="bg-slate-50 rounded-3xl p-4 flex flex-col items-center border-b-4 border-slate-200">
            <span className="text-sky-600 font-black text-[10px] uppercase tracking-widest block mb-1">准确率</span>
            <span className="text-3xl font-black text-sky-900 tabular-nums tracking-tighter">{result.accuracy}%</span>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full grid grid-cols-2 gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onRetry}
            className="bg-slate-100 hover:bg-slate-200 text-slate-500 font-black py-4 rounded-2xl flex items-center justify-center gap-2 border-b-4 border-slate-300"
          >
            <RefreshCcw size={20} />
            重试
          </motion.button>
          
          {result.success ? (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onNext}
              className="bg-[#22C55E] hover:bg-[#16A34A] text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 border-b-4 border-green-800 shadow-lg active:border-b-0 active:translate-y-1 transition-all"
            >
              下一关
              <ChevronRight size={20} />
            </motion.button>
          ) : (
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={onHome}
              className="bg-[#4338CA] hover:bg-indigo-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 border-b-4 border-indigo-900 shadow-lg active:border-b-0 active:translate-y-1 transition-all"
            >
              <Home size={20} />
              主菜单
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
