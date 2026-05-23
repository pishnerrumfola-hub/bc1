/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Zap } from "lucide-react";

interface BoltProps {
  expression?: 'HAPPY' | 'FOCUS' | 'SURPRISE' | 'SAD';
  className?: string;
  size?: number;
}

export default function Bolt({ expression = 'HAPPY', className = "", size = 120 }: BoltProps) {
  const getEyes = () => {
    switch (expression) {
      case 'FOCUS':
        return (
          <div className="flex gap-4">
            <motion.div className="w-6 h-1 bg-white rounded-full" />
            <motion.div className="w-6 h-1 bg-white rounded-full" />
          </div>
        );
      case 'SURPRISE':
        return (
          <div className="flex gap-4">
            <motion.div className="w-6 h-6 border-2 border-white rounded-full" />
            <motion.div className="w-6 h-6 border-2 border-white rounded-full" />
          </div>
        );
      case 'SAD':
        return (
          <div className="flex gap-4">
            <motion.div className="w-6 h-3 border-t-2 border-white rounded-t-full" />
            <motion.div className="w-6 h-3 border-t-2 border-white rounded-t-full" />
          </div>
        );
      default: // HAPPY
        return (
          <div className="flex gap-4">
            <motion.div 
              animate={{ height: [12, 4, 12] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-3 h-3 bg-white rounded-full" 
            />
            <motion.div 
              animate={{ height: [12, 4, 12] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-3 h-3 bg-white rounded-full" 
            />
          </div>
        );
    }
  };

  return (
    <motion.div 
      className={`relative flex flex-col items-center select-none ${className}`}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      {/* Head/Body */}
      <div 
        style={{ width: size, height: size }}
        className="bg-yellow-400 rounded-3xl border-4 border-yellow-500 shadow-lg flex flex-col items-center justify-center relative overflow-hidden"
      >
        {/* Glow */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/30 to-transparent pointer-events-none" />
        
        {/* Screen */}
        <div className="w-4/5 h-1/2 bg-slate-800 rounded-xl flex items-center justify-center mt-2 border-2 border-slate-700 shadow-inner">
          {getEyes()}
        </div>

        {/* Chest Plate */}
        <div className="mt-2 text-yellow-600 flex items-center justify-center">
          <Zap size={size/4} fill="currentColor" strokeWidth={2.5} />
        </div>
      </div>

      {/* Bounce Animation */}
      <motion.div 
        className="absolute -bottom-2 w-1/2 h-2 bg-black/10 blur-sm rounded-full"
        animate={{ scaleX: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      />
    </motion.div>
  );
}
