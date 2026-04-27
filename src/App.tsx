/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Music, PenLine, Sparkles } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center text-center space-y-6"
      >
        <div className="relative group">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-32 h-32 rounded-3xl overflow-hidden shadow-lg mb-2"
          >
            <img 
              src="/logo.svg" 
              alt="SongSmith Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute -bottom-2 -right-2 bg-[#2a825d] text-white p-2 rounded-full shadow-md">
            <Sparkles size={16} />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">SongSmith</h1>
          <p className="text-neutral-500 text-sm">
            Craft your next masterpiece with precision and soul.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="flex flex-col items-center p-4 rounded-2xl bg-neutral-50 border border-neutral-100 transition-colors hover:border-[#2a825d]/30">
            <Music className="text-[#2a825d] mb-2" size={24} />
            <span className="text-xs font-semibold text-neutral-600 uppercase tracking-wider">Compose</span>
          </div>
          <div className="flex flex-col items-center p-4 rounded-2xl bg-neutral-50 border border-neutral-100 transition-colors hover:border-[#2a825d]/30">
            <PenLine className="text-[#2a825d] mb-2" size={24} />
            <span className="text-xs font-semibold text-neutral-600 uppercase tracking-wider">Lyrics</span>
          </div>
        </div>

        <button 
          id="get-started-btn"
          className="w-full py-4 bg-[#2a825d] hover:bg-[#236b4d] text-white rounded-2xl font-semibold transition-all shadow-lg shadow-[#2a825d]/20 active:scale-[0.98]"
        >
          Get Started
        </button>
      </motion.div>

      <p id="footer-text" className="mt-8 text-neutral-400 text-xs">
        &copy; 2026 SongSmith. Designed for creators.
      </p>
    </div>
  );
}

