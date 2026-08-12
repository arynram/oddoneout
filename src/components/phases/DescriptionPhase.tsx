"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";

export function DescriptionPhase() {
  const { players, round, setPhase } = useGameStore();
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timeLeft]);

  if (!round) return null;

  const currentPlayerId = round.speakerOrder[currentPlayerIndex];
  const currentPlayer = players.find(p => p.id === currentPlayerId);

  if (!currentPlayer) return null;

  const handleNext = () => {
    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(prev => prev + 1);
      setTimeLeft(30);
      setTimerActive(false);
    } else {
      setPhase("DISCUSSION");
    }
  };

  const startTimer = () => {
    setTimerActive(true);
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center justify-center text-center">
      <motion.div
        key={currentPlayer.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="w-full glass-card rounded-3xl p-8 flex flex-col items-center"
      >
        <span className="text-purple-400 font-bold tracking-widest text-sm mb-2">DESCRIPTION ROUND</span>
        <h2 className="text-4xl font-black mb-6">{currentPlayer.name}</h2>
        
        <p className="text-neutral-300 text-lg mb-8">
          Describe your word <strong className="text-white">without saying it</strong>.
        </p>

        <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              className="stroke-neutral-800"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="96"
              cy="96"
              r="88"
              className={timeLeft <= 5 ? "stroke-red-500" : "stroke-purple-500"}
              strokeWidth="8"
              fill="none"
              strokeDasharray={2 * Math.PI * 88}
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - (timeLeft / 30)) }}
              transition={{ duration: 1, ease: "linear" }}
              strokeLinecap="round"
            />
          </svg>
          <span className={`text-6xl font-black tabular-nums ${timeLeft <= 5 ? 'text-red-500' : 'text-white'}`}>
            {timeLeft}
          </span>
        </div>

        {!timerActive && timeLeft === 30 ? (
          <Button size="lg" onClick={startTimer} className="w-full">
            START TIMER
          </Button>
        ) : (
          <Button size="lg" variant={timeLeft === 0 ? "primary" : "secondary"} onClick={handleNext} className="w-full">
            {currentPlayerIndex < players.length - 1 ? "NEXT PLAYER" : "TO DISCUSSION"}
          </Button>
        )}
      </motion.div>
    </div>
  );
}
