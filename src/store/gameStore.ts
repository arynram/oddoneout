import { create } from 'zustand';

export type GamePhase =
  | 'HOME'
  | 'SETUP'
  | 'PASS_AND_PLAY'
  | 'DESCRIPTION'
  | 'DISCUSSION'
  | 'VOTING'
  | 'VOTE_REVEAL'
  | 'REVEAL'
  | 'FINAL_GUESS'
  | 'RESULTS';

export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type Category =
  | 'RANDOM'
  | 'FOOD'
  | 'ANIMALS'
  | 'MOVIES'
  | 'PLACES'
  | 'OBJECTS'
  | 'TECHNOLOGY';

export interface Player {
  id: string;
  name: string;
}

export interface RoundData {
  normalWord: string;
  differentWord: string;
  oddOneOutId: string;
  votes: Record<string, string>; // voterId -> votedForId
  startingSpeakerId: string; // The ID of the randomly selected player who starts describing first
}

interface GameState {
  phase: GamePhase;
  players: Player[];
  difficulty: Difficulty;
  category: Category;
  discussionTime: number; // in seconds
  round: RoundData | null;
  
  // Actions
  setPhase: (phase: GamePhase) => void;
  addPlayer: () => void;
  removePlayer: (id: string) => void;
  updatePlayerName: (id: string, name: string) => void;
  setDifficulty: (difficulty: Difficulty) => void;
  setCategory: (category: Category) => void;
  setDiscussionTime: (time: number) => void;
  startRound: (normalWord: string, differentWord: string, oddOneOutId: string, startingSpeakerId: string) => void;
  submitVote: (voterId: string, votedForId: string) => void;
  setFinalGuessResult: (correct: boolean) => void;
  resetGame: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useGameStore = create<GameState>((set) => ({
  phase: 'HOME',
  players: [
    { id: generateId(), name: 'Player 1' },
    { id: generateId(), name: 'Player 2' },
    { id: generateId(), name: 'Player 3' },
  ],
  difficulty: 'MEDIUM',
  category: 'RANDOM',
  discussionTime: 60,
  round: null,

  setPhase: (phase) => set({ phase }),
  
  addPlayer: () => set((state) => {
    if (state.players.length >= 8) return state;
    return {
      players: [...state.players, { id: generateId(), name: `Player ${state.players.length + 1}` }]
    };
  }),
  
  removePlayer: (id) => set((state) => {
    if (state.players.length <= 3) return state;
    return {
      players: state.players.filter(p => p.id !== id)
    };
  }),

  updatePlayerName: (id, name) => set((state) => ({
    players: state.players.map(p => p.id === id ? { ...p, name } : p)
  })),

  setDifficulty: (difficulty) => set({ difficulty }),
  setCategory: (category) => set({ category }),
  setDiscussionTime: (time) => set({ discussionTime: time }),

  startRound: (normalWord, differentWord, oddOneOutId, startingSpeakerId) => set({
    phase: 'PASS_AND_PLAY',
    round: {
      normalWord,
      differentWord,
      oddOneOutId,
      startingSpeakerId,
      votes: {}
    }
  }),

  submitVote: (voterId, votedForId) => set((state) => {
    if (!state.round) return state;
    return {
      round: {
        ...state.round,
        votes: {
          ...state.round.votes,
          [voterId]: votedForId
        }
      }
    };
  }),

  setFinalGuessResult: (correct) => set((state) => {
    if (!state.round) return state;
    return {
      round: {
        ...state.round,
        finalGuessCorrect: correct
      }
    };
  }),

  resetGame: () => set((state) => ({
    phase: 'SETUP',
    round: null,
  }))
}));
