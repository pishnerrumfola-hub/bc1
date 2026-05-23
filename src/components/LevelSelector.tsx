/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { LEVELS } from "../data/levels";
import { LevelConfig } from "../types";
import { ChevronLeft, Lock, Star } from "lucide-react";

interface LevelSelectorProps {
  currentLevelId: number;
  onSelect: (level: LevelConfig) => void;
  onBack: () => void;
}

export default function LevelSelector({ currentLevelId, onSelect, onBack }: LevelSelectorProps) {
  return (
    <div className="h-full flex flex-col p-6 bg-slate-50 overflow-hidden">
      <div className="flex items-center justify-between mb-8 px-2">
        <button 
          onClick={onBack}
          className="p-3 bg-white rounded-2xl shadow-md border-b-4 border-slate-200 text-[#4338CA] hover:bg-slate-50 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-2xl font-black text-[#4338CA] italic">关卡选择</h2>
        <div className="w-12 h-12 bg-[#FACC15] rounded-2xl flex items-center justify-center border-2 border-white shadow-md">
           <Star size={24} fill="#4338CA" className="text-[#4338CA]" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-8 px-2">
        <div className="grid grid-cols-2 gap-6">
          {LEVELS.map((level) => {
            const isLocked = level.id > currentLevelId;
            return (
              <motion.button
                key={level.id}
                whileHover={!isLocked ? { scale: 1.05 } : {}}
                whileTap={!isLocked ? { scale: 0.95 } : {}}
                onClick={() => !isLocked && onSelect(level)}
                disabled={isLocked}
                className={`
                  relative h-44 rounded-[40px] p-5 flex flex-col justify-between text-left transition-all border-4 shadow-[0_8px_0_0_rgba(0,0,0,0.1)]
                  ${isLocked 
                    ? 'bg-slate-200 text-slate-400 border-white' 
                    : 'bg-white border-indigo-100 hover:border-indigo-200 ring-4 ring-white'}
                `}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-2xl font-black italic ${isLocked ? 'text-slate-400' : 'text-[#4338CA]'}`}>
                    {level.id}
                  </span>
                  {isLocked ? (
                    <div className="bg-slate-300 p-1.5 rounded-full">
                      <Lock size={16} className="text-white" />
                    </div>
                  ) : (
                    <div className="flex gap-0.5">
                      <Star size={14} fill="#FACC15" className="text-[#FACC15]" />
                      <Star size={14} fill="#FACC15" className="text-[#FACC15]" />
                      <Star size={14} className="text-slate-200" />
                    </div>
                  )}
                </div>
                
                <div className="mt-2">
                  <p className={`font-black text-sm leading-tight uppercase tracking-tighter ${isLocked ? 'text-slate-400' : 'text-indigo-900'}`}>
                    {level.name}
                  </p>
                  <div className="mt-2 flex gap-1 bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                    {[...Array(3)].map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-full flex-1 transition-all ${i < level.difficulty ? (isLocked ? 'bg-slate-300' : 'bg-[#EC4899]') : 'bg-transparent'}`}
                      />
                    ))}
                  </div>
                </div>

                {!isLocked && (
                  <div className="absolute top-4 right-4 animate-pulse">
                    <div className="w-2 h-2 bg-[#22C55E] rounded-full shadow-[0_0_8px_#22C55E]" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
