"use client";

import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";

export function DescriptionPhase() {
  const { players, round, setPhase } = useGameStore();

  if (!round) return null;

  const startingSpeaker = players.find(p => p.id === round.startingSpeakerId);

  if (!startingSpeaker) return null;

  return (
    <div className="w-full max-w-md flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full glass-card rounded-3xl p-8 flex flex-col items-center gap-6"
      >
        <span className="text-purple-400 font-bold tracking-widest text-sm uppercase">DESCRIPTION ROUND</span>
        
        <div>
          <p className="text-neutral-400 mb-2">Randomly selected to start:</p>
          <h2 className="text-5xl font-black text-white">{startingSpeaker.name}</h2>
        </div>
        
        <div className="bg-white/5 p-4 rounded-2xl border border-white/10 w-full text-left my-4">
          <p className="text-neutral-300 text-sm leading-relaxed">
            <strong className="text-white block mb-1">How to play:</strong>
            {startingSpeaker.name} starts by describing their word without saying it. Then, continue around the group clockwise until everyone has given exactly one description.
          </p>
        </div>

        <Button size="lg" onClick={() => setPhase("DISCUSSION")} className="w-full">
          TO DISCUSSION
        </Button>
      </motion.div>
    </div>
  );
}
