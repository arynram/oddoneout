"use client";

import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { Button } from "@/components/ui/Button";
import { RotateCcw, Home, Plus } from "lucide-react";

export function ResultsPhase() {
  const { players, round, setPhase, resetGame } = useGameStore();

  if (!round) return null;

  const oddOneOut = players.find(p => p.id === round.oddOneOutId);
  
  const voteCounts: Record<string, number> = {};
  Object.values(round.votes).forEach(votedId => {
    voteCounts[votedId] = (voteCounts[votedId] || 0) + 1;
  });

  let maxVotes = 0;
  Object.values(voteCounts).forEach(count => {
    if (count > maxVotes) maxVotes = count;
  });

  const oddOneOutVotes = voteCounts[round.oddOneOutId] || 0;
  const groupWon = oddOneOutVotes > 0 && oddOneOutVotes === maxVotes;

  const handlePlayAgain = () => {
    setPhase("SETUP"); // Keeps same players, goes to setup to start a new round immediately if they want
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full glass-card rounded-3xl p-6 flex flex-col items-center text-center max-h-[90vh] overflow-y-auto custom-scrollbar"
      >
        <span className="text-purple-400 font-bold tracking-widest text-sm mb-2">ROUND COMPLETE</span>
        
        <h1 className="text-4xl font-black mb-6">
          {groupWon ? (
            <span className="text-green-400">GROUP WINS</span>
          ) : (
            <span className="text-red-400">ODD ONE OUT WINS</span>
          )}
        </h1>

        <div className="w-full grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <span className="text-xs text-neutral-500 uppercase font-bold block mb-1">Group Word</span>
            <span className="text-xl font-bold text-white">{round.normalWord}</span>
          </div>
          <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
            <span className="text-xs text-neutral-500 uppercase font-bold block mb-1">Odd Word</span>
            <span className="text-xl font-bold text-red-400">{round.differentWord}</span>
          </div>
        </div>

        <div className="w-full bg-white/5 rounded-2xl p-4 border border-white/10 mb-6">
          <h3 className="text-sm text-neutral-400 font-bold uppercase tracking-widest mb-3">Vote Results</h3>
          <div className="space-y-2">
            {players.map(player => (
              <div key={player.id} className="flex justify-between items-center text-sm">
                <span className={`${player.id === round.oddOneOutId ? 'text-red-400 font-bold' : 'text-neutral-300'}`}>
                  {player.name} {player.id === round.oddOneOutId && '(Odd)'}
                </span>
                <span className="font-mono bg-white/10 px-2 py-1 rounded">
                  {voteCounts[player.id] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full flex flex-col gap-3 mt-auto">
          <Button onClick={handlePlayAgain} className="w-full">
            <RotateCcw className="mr-2 w-5 h-5" /> PLAY AGAIN
          </Button>
          <Button variant="secondary" onClick={resetGame} className="w-full">
            <Plus className="mr-2 w-5 h-5" /> NEW GAME (NEW PLAYERS)
          </Button>
          <Button variant="outline" onClick={() => { resetGame(); setPhase("HOME"); }} className="w-full">
            <Home className="mr-2 w-5 h-5" /> HOME
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
