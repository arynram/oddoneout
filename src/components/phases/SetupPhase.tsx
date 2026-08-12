"use client";

import { motion } from "framer-motion";
import { useGameStore, Category, Difficulty } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";
import { getRandomWordPair } from "@/data/words";
import { Plus, X, ArrowRight, Settings2 } from "lucide-react";
import { useState } from "react";

export function SetupPhase() {
  const {
    players,
    addPlayer,
    removePlayer,
    updatePlayerName,
    category,
    difficulty,
    discussionTime,
    setCategory,
    setDifficulty,
    setDiscussionTime,
    startRound
  } = useGameStore();

  const [showSettings, setShowSettings] = useState(false);

  const handleStart = () => {
    const pair = getRandomWordPair(category, difficulty);
    const oddOneOutIndex = Math.floor(Math.random() * players.length);
    const oddOneOutId = players[oddOneOutIndex].id;
    
    // We flip a coin to decide if word1 or word2 is the normal word
    const useWord1AsNormal = Math.random() > 0.5;
    const normalWord = useWord1AsNormal ? pair.word1 : pair.word2;
    const differentWord = useWord1AsNormal ? pair.word2 : pair.word1;

    // Pick random starting speaker
    const startingSpeakerIndex = Math.floor(Math.random() * players.length);
    const startingSpeakerId = players[startingSpeakerIndex].id;

    startRound(normalWord, differentWord, oddOneOutId, startingSpeakerId);
  };

  const categories: Category[] = ['RANDOM', 'FOOD', 'ANIMALS', 'MOVIES', 'PLACES', 'OBJECTS', 'TECHNOLOGY'];
  const difficulties: Difficulty[] = ['EASY', 'MEDIUM', 'HARD'];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full max-w-md glass-card rounded-3xl p-6 flex flex-col gap-6"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Who's Playing?</h2>
        <Button variant="secondary" size="sm" className="w-auto px-3" onClick={() => setShowSettings(!showSettings)}>
          <Settings2 className="w-5 h-5" />
        </Button>
      </div>

      {showSettings && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="flex flex-col gap-4 p-4 rounded-2xl bg-black/20 border border-white/5"
        >
          <div>
            <label className="text-sm text-neutral-400 mb-2 block">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-purple-500"
            >
              {categories.map(c => <option key={c} value={c} className="bg-neutral-900">{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm text-neutral-400 mb-2 block">Discussion Timer</label>
            <div className="flex gap-2">
              {[30, 60, 90, 120].map(time => (
                <button
                  key={time}
                  onClick={() => setDiscussionTime(time)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${discussionTime === time ? 'bg-purple-600 text-white' : 'bg-white/5 text-neutral-400 hover:bg-white/10'}`}
                >
                  {time}s
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm text-neutral-400 mb-2 block">Difficulty</label>
            <div className="flex gap-2">
              {difficulties.map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${difficulty === d ? 'bg-purple-600 text-white' : 'bg-white/5 text-neutral-400 hover:bg-white/10'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      <div className="flex flex-col gap-3 max-h-[40vh] overflow-y-auto pr-2">
        {players.map((player, index) => (
          <div key={player.id} className="flex gap-2 items-center">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-medium text-sm text-neutral-400">
              {index + 1}
            </div>
            <input
              type="text"
              value={player.name}
              onChange={(e) => updatePlayerName(player.id, e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-purple-500 transition-colors"
              placeholder={`Player ${index + 1}`}
            />
            {players.length > 3 && (
              <button 
                onClick={() => removePlayer(player.id)}
                className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center shrink-0 hover:bg-red-500/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
      </div>

      {players.length < 8 && (
        <Button variant="secondary" onClick={addPlayer} className="border-dashed">
          <Plus className="mr-2 w-5 h-5" /> Add Player
        </Button>
      )}

      <div className="pt-4 mt-2 border-t border-white/10">
        <Button size="lg" onClick={handleStart} disabled={players.some(p => !p.name.trim())}>
          CONTINUE <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </motion.div>
  );
}
