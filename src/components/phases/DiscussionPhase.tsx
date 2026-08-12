"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";

export function DiscussionPhase() {
  const { setPhase, discussionTime } = useGameStore();
  const [timeLeft, setTimeLeft] = useState(discussionTime);
  const [timerActive, setTimerActive] = useState(false);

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

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md glass-card rounded-3xl p-8 flex flex-col items-center text-center"
    >
      <span className="text-purple-400 font-bold tracking-widest text-sm mb-2">TIME TO TALK</span>
      <h2 className="text-4xl font-black mb-4">WHO SEEMS DIFFERENT?</h2>
      
      <p className="text-neutral-300 text-lg mb-8">
        Discuss with everyone and figure out who may have received a different word.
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
            className={timeLeft <= 10 ? "stroke-red-500" : "stroke-blue-500"}
            strokeWidth="8"
            fill="none"
            strokeDasharray={2 * Math.PI * 88}
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - (timeLeft / discussionTime)) }}
            transition={{ duration: 1, ease: "linear" }}
            strokeLinecap="round"
          />
        </svg>
        <span className={`text-6xl font-black tabular-nums ${timeLeft <= 10 ? 'text-red-500' : 'text-white'}`}>
          {timeLeft}
        </span>
      </div>

      {!timerActive && timeLeft === discussionTime ? (
        <Button size="lg" onClick={() => setTimerActive(true)} className="w-full bg-blue-600 hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.3)]">
          START DISCUSSION
        </Button>
      ) : (
        <Button size="lg" onClick={() => setPhase("VOTING")} className="w-full">
          {timeLeft === 0 ? "VOTE NOW" : "SKIP TO VOTE"}
        </Button>
      )}
    </motion.div>
  );
}
