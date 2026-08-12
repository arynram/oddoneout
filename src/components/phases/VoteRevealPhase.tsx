"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";

export function VoteRevealPhase() {
  const { players, round, setPhase } = useGameStore();
  const [showSuspect, setShowSuspect] = useState(false);

  if (!round) return null;

  // Calculate votes
  const voteCounts: Record<string, number> = {};
  players.forEach(p => voteCounts[p.id] = 0);
  Object.values(round.votes).forEach(votedId => {
    if (voteCounts[votedId] !== undefined) {
      voteCounts[votedId]++;
    }
  });

  // Find most suspected (can be a tie, but we just want to highlight someone for drama, or just show the group's highest)
  let maxVotes = -1;
  let topSuspectId = "";
  Object.entries(voteCounts).forEach(([id, count]) => {
    if (count > maxVotes) {
      maxVotes = count;
      topSuspectId = id;
    }
  });

  const topSuspect = players.find(p => p.id === topSuspectId);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSuspect(true);
    }, 3000); // Wait 3 seconds of showing votes before revealing group's suspect
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-md flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full glass-card rounded-3xl p-8 flex flex-col text-center"
      >
        <span className="text-purple-400 font-bold tracking-widest text-sm mb-6">VOTING RESULTS</span>
        
        <div className="space-y-4 mb-8 text-left w-full">
          {players.map((player, idx) => (
            <motion.div 
              key={player.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/10"
            >
              <span className="font-bold text-lg">{player.name}</span>
              <span className="text-neutral-400">
                {voteCounts[player.id]} {voteCounts[player.id] === 1 ? 'vote' : 'votes'}
              </span>
            </motion.div>
          ))}
        </div>

        {showSuspect && topSuspect && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="mt-4 pt-8 border-t border-white/10"
          >
            <p className="text-neutral-400 font-medium mb-2 uppercase tracking-widest text-sm">THE GROUP SUSPECTS...</p>
            <h2 className="text-5xl font-black text-red-400 mb-8">{topSuspect.name}</h2>
            
            <Button size="lg" onClick={() => setPhase("REVEAL")} className="w-full bg-red-600 hover:bg-red-500 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
              REVEAL THE TRUTH
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
