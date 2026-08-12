"use client";

import { useGameStore } from "@/store/gameStore";
import { HomePhase } from "@/components/phases/HomePhase";
import { SetupPhase } from "@/components/phases/SetupPhase";
import { PassAndPlayPhase } from "@/components/phases/PassAndPlayPhase";
import { DescriptionPhase } from "@/components/phases/DescriptionPhase";
import { DiscussionPhase } from "@/components/phases/DiscussionPhase";
import { VotingPhase } from "@/components/phases/VotingPhase";
import { VoteRevealPhase } from "@/components/phases/VoteRevealPhase";
import { RevealPhase } from "@/components/phases/RevealPhase";
import { ResultsPhase } from "@/components/phases/ResultsPhase";
import { AnimatePresence, motion } from "framer-motion";

export default function Game() {
  const phase = useGameStore((state) => state.phase);

  const renderPhase = () => {
    switch (phase) {
      case "HOME":
        return <HomePhase key="home" />;
      case "SETUP":
        return <SetupPhase key="setup" />;
      case "PASS_AND_PLAY":
        return <PassAndPlayPhase key="pass_and_play" />;
      case "DESCRIPTION":
        return <DescriptionPhase key="description" />;
      case "DISCUSSION":
        return <DiscussionPhase key="discussion" />;
      case "VOTING":
        return <VotingPhase key="voting" />;
      case "VOTE_REVEAL":
        return <VoteRevealPhase key="vote_reveal" />;
      case "REVEAL":
        return <RevealPhase key="reveal" />;
      case "RESULTS":
        return <ResultsPhase key="results" />;
      default:
        return <HomePhase key="home" />;
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white overflow-hidden relative selection:bg-purple-500/30">
      {/* Background decoration (optimized for mobile) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-purple-900/20" />
        <div className="absolute -bottom-[40%] -right-[20%] w-[80%] h-[80%] rounded-full bg-blue-900/20" />
      </div>

      <div className="relative z-10 w-full min-h-screen flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {renderPhase()}
        </AnimatePresence>
      </div>
    </main>
  );
}
