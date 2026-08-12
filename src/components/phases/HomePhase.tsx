"use client";

import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";
import { HelpCircle, Play } from "lucide-react";
import { useState } from "react";

export function HomePhase() {
  const setPhase = useGameStore((state) => state.setPhase);
  const [showRules, setShowRules] = useState(false);

  if (showRules) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="w-full max-w-md glass-card rounded-3xl p-8 flex flex-col gap-6"
      >
        <h2 className="text-3xl font-bold text-center mb-2 text-purple-400">How to Play</h2>
        
        <div className="space-y-4">
          <div className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 text-purple-400 font-bold">1</div>
            <p className="text-neutral-300"><strong className="text-white">Get Your Word:</strong> Everyone secretly receives a word. One person gets a slightly different word, but they don't know it!</p>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 text-purple-400 font-bold">2</div>
            <p className="text-neutral-300"><strong className="text-white">Describe It:</strong> Take turns describing your word in 30 seconds without saying the word itself.</p>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 text-purple-400 font-bold">3</div>
            <p className="text-neutral-300"><strong className="text-white">Find the Difference:</strong> Discuss and vote for the player who seems to have a different word.</p>
          </div>
          <div className="flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 text-purple-400 font-bold">4</div>
            <p className="text-neutral-300"><strong className="text-white">Reveal:</strong> Discover who the true Odd One Out was!</p>
          </div>
        </div>

        <Button variant="secondary" onClick={() => setShowRules(false)} className="mt-4">
          Back
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="flex flex-col items-center justify-center w-full max-w-md text-center"
    >
      <div className="mb-12 relative">
        <div className="absolute inset-0 bg-purple-500/10 rounded-full scale-150 pointer-events-none" />
        <h1 className="text-6xl font-black tracking-tighter relative z-10">
          <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-neutral-400">ODD</span><br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">ONE OUT</span>
        </h1>
        <p className="text-neutral-400 mt-4 text-lg font-medium relative z-10">
          Everyone knows their word.<br/>Nobody knows who's different.
        </p>
      </div>

      <div className="w-full flex flex-col gap-4">
        <Button size="lg" onClick={() => setPhase("SETUP")}>
          <Play className="mr-2 h-6 w-6" /> START GAME
        </Button>
        <Button variant="secondary" size="lg" onClick={() => setShowRules(true)}>
          <HelpCircle className="mr-2 h-6 w-6" /> HOW TO PLAY
        </Button>
      </div>
    </motion.div>
  );
}
