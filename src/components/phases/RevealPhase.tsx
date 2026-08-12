"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";
import confetti from "canvas-confetti";

export function RevealPhase() {
  const { players, round, setPhase } = useGameStore();
  const [viewState, setViewState] = useState<"WAITING" | "SUSPENSE" | "REVEALED">("WAITING");

  if (!round) return null;

  const oddOneOut = players.find(p => p.id === round.oddOneOutId);
  if (!oddOneOut) return null;

  // Determine if group won (majority voted for odd one out)
  const voteCounts: Record<string, number> = {};
  Object.values(round.votes).forEach(votedId => {
    voteCounts[votedId] = (voteCounts[votedId] || 0) + 1;
  });

  // Check if oddOneOut got the MOST votes (or tied for most)
  let maxVotes = 0;
  Object.values(voteCounts).forEach(count => {
    if (count > maxVotes) maxVotes = count;
  });

  const oddOneOutVotes = voteCounts[round.oddOneOutId] || 0;
  const groupWon = oddOneOutVotes > 0 && oddOneOutVotes === maxVotes;

  const handleReveal = () => {
    setViewState("SUSPENSE");
    
    setTimeout(() => {
      setViewState("REVEALED");
      if (groupWon) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#8b5cf6', '#c084fc', '#ffffff']
        });
      }
    }, 3500); // 3.5 seconds of suspense
  };

  const handleNext = () => {
    setPhase("RESULTS"); 
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center text-center">
      <AnimatePresence mode="wait">
        {viewState === "WAITING" && (
          <motion.div
            key="waiting"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center gap-12"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-red-500/10 rounded-full scale-150 pointer-events-none" />
              <h2 className="text-4xl font-black relative z-10">WHO WAS IT?</h2>
            </div>
            
            <div 
              onClick={handleReveal}
              className="w-full aspect-[3/4] max-w-xs cursor-pointer group perspective-1000"
            >
              <div className="w-full h-full bg-red-950/40 rounded-3xl flex flex-col items-center justify-center border-2 border-red-500/30 group-hover:border-red-500/60 transition-colors shadow-[0_0_30px_rgba(220,38,38,0.2)]">
                <span className="text-2xl font-bold tracking-widest text-red-400">TAP TO REVEAL</span>
              </div>
            </div>
          </motion.div>
        )}

        {viewState === "SUSPENSE" && (
          <motion.div
            key="suspense"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="flex flex-col items-center justify-center h-64 gap-8"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-32 h-32 rounded-full border-4 border-dashed border-red-500/50 flex items-center justify-center"
            >
              <span className="text-4xl">🥁</span>
            </motion.div>
            <h2 className="text-2xl font-black text-red-400 tracking-widest uppercase animate-pulse">
              Analyzing Votes...
            </h2>
          </motion.div>
        )}

        {viewState === "REVEALED" && (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="w-full glass-card rounded-3xl p-8 flex flex-col items-center"
          >
            <div className={`px-4 py-1 rounded-full text-sm font-bold tracking-widest mb-6 ${groupWon ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {groupWon ? '🎉 THE GROUP WON!' : '😈 ODD ONE OUT ESCAPED!'}
            </div>

            <p className="text-neutral-400 font-medium mb-2 uppercase tracking-widest text-sm">THE ODD ONE OUT WAS</p>
            <h2 className="text-6xl font-black text-white mb-8">{oddOneOut.name}</h2>
            
            <div className="w-full grid grid-cols-2 gap-4 mb-8 text-left">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <span className="text-xs text-neutral-500 uppercase font-bold tracking-wider block mb-1">Their Word</span>
                <span className="text-2xl font-black text-red-400">{round.differentWord}</span>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <span className="text-xs text-neutral-500 uppercase font-bold tracking-wider block mb-1">Group Word</span>
                <span className="text-2xl font-black text-purple-400">{round.normalWord}</span>
              </div>
            </div>

            <Button size="lg" onClick={handleNext} className="w-full">
              CONTINUE
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
