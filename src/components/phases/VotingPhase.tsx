"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";

export function VotingPhase() {
  const { players, submitVote, setPhase } = useGameStore();
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [viewState, setViewState] = useState<"INTERSTITIAL" | "VOTING" | "CONFIRMED">("INTERSTITIAL");
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  const currentPlayer = players[currentPlayerIndex];

  const handleConfirmVote = () => {
    if (selectedPlayerId) {
      submitVote(currentPlayer.id, selectedPlayerId);
      setViewState("CONFIRMED");
    }
  };

  const handleNext = () => {
    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(prev => prev + 1);
      setSelectedPlayerId(null);
      setViewState("INTERSTITIAL");
    } else {
      setPhase("VOTE_REVEAL");
    }
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        {viewState === "INTERSTITIAL" && (
          <motion.div
            key="interstitial"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center justify-center text-center gap-8"
          >
            <div className="space-y-2">
              <h2 className="text-xl text-neutral-400 uppercase tracking-widest font-bold">Pass the device to</h2>
              <h1 className="text-5xl font-black text-white">{currentPlayer.name}</h1>
            </div>
            
            <Button size="lg" onClick={() => setViewState("VOTING")}>
              I AM {currentPlayer.name.toUpperCase()}
            </Button>
          </motion.div>
        )}

        {viewState === "VOTING" && (
          <motion.div
            key="voting"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full glass-card rounded-3xl p-6 flex flex-col items-center"
          >
            <h2 className="text-2xl font-bold mb-2 text-neutral-400">{currentPlayer.name} — Make your vote</h2>
            <p className="text-neutral-300 text-center mb-6">Who do you think had the different word?</p>
            
            <div className="w-full flex flex-col gap-3 mb-8 max-h-[50vh] overflow-y-auto pr-2">
              {players
                .filter(p => p.id !== currentPlayer.id) // Can't vote for yourself
                .map(player => (
                <button
                  key={player.id}
                  onClick={() => setSelectedPlayerId(player.id)}
                  className={`w-full p-4 rounded-xl text-lg font-bold transition-all text-left flex items-center gap-4 ${
                    selectedPlayerId === player.id
                      ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.3)]'
                      : 'bg-white/5 text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    selectedPlayerId === player.id ? 'border-white' : 'border-neutral-500'
                  }`}>
                    {selectedPlayerId === player.id && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                  </div>
                  {player.name}
                </button>
              ))}
            </div>

            <Button 
              size="lg" 
              onClick={handleConfirmVote} 
              disabled={!selectedPlayerId}
              className="w-full"
            >
              CONFIRM VOTE
            </Button>
          </motion.div>
        )}

        {viewState === "CONFIRMED" && (
          <motion.div
            key="confirmed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center justify-center text-center gap-8"
          >
            <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
              <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl font-black text-white">Vote Locked</h1>
              <p className="text-neutral-400">Your secret is safe.</p>
            </div>
            
            <Button size="lg" onClick={handleNext}>
              {currentPlayerIndex < players.length - 1 ? "NEXT PLAYER" : "SEE RESULTS"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
