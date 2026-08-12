"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";

export function PassAndPlayPhase() {
  const { players, round, setPhase } = useGameStore();
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [viewState, setViewState] = useState<"INTERSTITIAL" | "CARD_BACK" | "REVEALED">("INTERSTITIAL");

  if (!round || players.length === 0) return null;

  const currentPlayer = players[currentPlayerIndex];
  const isOddOneOut = currentPlayer.id === round.oddOneOutId;
  const wordToShow = isOddOneOut ? round.differentWord : round.normalWord;

  const handleNext = () => {
    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(prev => prev + 1);
      setViewState("INTERSTITIAL");
    } else {
      setPhase("DESCRIPTION");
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
            
            <Button size="lg" onClick={() => setViewState("CARD_BACK")}>
              I AM {currentPlayer.name.toUpperCase()}
            </Button>
          </motion.div>
        )}

        {viewState === "CARD_BACK" && (
          <motion.div
            key="card_back"
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: -90 }}
            transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
            className="w-full flex flex-col items-center"
          >
            <h2 className="text-2xl font-bold mb-8 text-neutral-400">{currentPlayer.name}'s Turn</h2>
            <div 
              onClick={() => setViewState("REVEALED")}
              className="w-full aspect-[3/4] max-w-xs cursor-pointer group perspective-1000"
            >
              <div className="w-full h-full glass-card rounded-3xl flex flex-col items-center justify-center border-2 border-purple-500/30 group-hover:border-purple-500/60 transition-colors shadow-[0_0_30px_rgba(147,51,234,0.1)] group-hover:shadow-[0_0_40px_rgba(147,51,234,0.3)]">
                <span className="text-2xl font-bold tracking-widest text-purple-300">TAP TO REVEAL</span>
              </div>
            </div>
          </motion.div>
        )}

        {viewState === "REVEALED" && (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
            className="w-full flex flex-col items-center"
          >
            <h2 className="text-2xl font-bold mb-8 text-neutral-400">{currentPlayer.name}'s Turn</h2>
            <div className="w-full aspect-[3/4] max-w-xs relative mb-8">
              <div className="w-full h-full bg-white text-neutral-950 rounded-3xl flex flex-col items-center justify-center p-6 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                <span className="text-sm uppercase tracking-widest text-neutral-500 font-bold mb-4">YOUR WORD</span>
                <span className="text-4xl md:text-5xl font-black text-center break-words w-full">{wordToShow}</span>
              </div>
            </div>
            
            <div className="text-center space-y-1 mb-8">
              <p className="text-lg font-medium text-red-400">Remember your word.</p>
              <p className="text-neutral-400">Don't show anyone.</p>
            </div>

            <Button size="lg" variant="secondary" onClick={handleNext} className="w-full max-w-xs">
              HIDE & PASS
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
