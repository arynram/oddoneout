"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";
import { wordPairs } from "@/data/words";

export function FinalGuessPhase() {
  const { players, round, setPhase, setFinalGuessResult, category } = useGameStore();
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Generate options once
  const options = useMemo(() => {
    if (!round) return [];
    
    // Get words from the same category
    const categoryPairs = wordPairs.filter(p => p.category === category || 'RANDOM');
    const pool = new Set<string>();
    
    categoryPairs.forEach(p => {
      if (p.word1 !== round.normalWord && p.word1 !== round.differentWord) pool.add(p.word1);
      if (p.word2 !== round.normalWord && p.word2 !== round.differentWord) pool.add(p.word2);
    });

    // If pool is small, add some random words
    wordPairs.forEach(p => {
      if (p.word1 !== round.normalWord && p.word1 !== round.differentWord) pool.add(p.word1);
    });

    const poolArray = Array.from(pool);
    // Shuffle and pick 3 wrong answers
    const shuffledPool = poolArray.sort(() => 0.5 - Math.random());
    const wrongAnswers = shuffledPool.slice(0, 3);
    
    const finalOptions = [...wrongAnswers, round.normalWord];
    return finalOptions.sort(() => 0.5 - Math.random());
  }, [round, category]);

  if (!round) return null;

  const oddOneOut = players.find(p => p.id === round.oddOneOutId);
  const isCorrect = selectedWord === round.normalWord;

  const handleGuess = () => {
    if (selectedWord) {
      setFinalGuessResult(isCorrect);
      setShowResult(true);
    }
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full glass-card rounded-3xl p-8 flex flex-col text-center"
      >
        <span className="text-purple-400 font-bold tracking-widest text-sm mb-4">FINAL CHALLENGE</span>
        
        {!showResult ? (
          <>
            <h2 className="text-2xl font-bold mb-2">{oddOneOut?.name}'s Guess</h2>
            <p className="text-neutral-300 mb-6">Can you guess the word everyone else received?</p>
            
            <div className="bg-white/5 p-4 rounded-2xl mb-8 border border-white/10">
              <span className="text-sm text-neutral-400 uppercase tracking-widest">Your Word</span>
              <div className="text-3xl font-black text-white mt-1">{round.differentWord}</div>
            </div>

            <div className="flex flex-col gap-3 mb-8">
              {options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedWord(opt)}
                  className={`w-full p-4 rounded-xl text-lg font-bold transition-all text-center ${
                    selectedWord === opt
                      ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.3)]'
                      : 'bg-white/5 text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <Button 
              size="lg" 
              onClick={handleGuess}
              disabled={!selectedWord}
              className="w-full"
            >
              LOCK IN GUESS
            </Button>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-8"
          >
            <div className={`w-24 h-24 rounded-full mb-6 flex items-center justify-center text-5xl ${isCorrect ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
              {isCorrect ? '🔥' : '😂'}
            </div>
            
            <h2 className="text-3xl font-black text-white mb-4">
              {isCorrect ? "AMAZING GUESS!" : "WRONG!"}
            </h2>
            
            <p className="text-neutral-400 text-lg mb-12">
              {isCorrect 
                ? "Even after being exposed, you figured it out!" 
                : "You were completely on your own!"}
            </p>

            <Button size="lg" onClick={() => setPhase("RESULTS")} className="w-full">
              SEE FINAL RESULTS
            </Button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
