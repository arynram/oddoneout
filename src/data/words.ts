export type WordDifficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type WordCategory =
  | 'FOOD'
  | 'ANIMALS'
  | 'MOVIES'
  | 'PLACES'
  | 'OBJECTS'
  | 'TECHNOLOGY';

export interface WordPair {
  category: WordCategory;
  difficulty: WordDifficulty;
  word1: string;
  word2: string;
}

export const wordPairs: WordPair[] = [
  // FOOD - EASY
  { category: 'FOOD', difficulty: 'EASY', word1: 'BREAD', word2: 'SANDWICH' },
  { category: 'FOOD', difficulty: 'EASY', word1: 'COFFEE', word2: 'TEA' },
  { category: 'FOOD', difficulty: 'EASY', word1: 'PIZZA', word2: 'BURGER' },
  { category: 'FOOD', difficulty: 'EASY', word1: 'CAKE', word2: 'PASTRY' },
  { category: 'FOOD', difficulty: 'EASY', word1: 'APPLE', word2: 'ORANGE' },
  // FOOD - MEDIUM
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'SOUP', word2: 'STEW' },
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'PANCAKE', word2: 'WAFFLE' },
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'SPAGHETTI', word2: 'MACARONI' },
  // FOOD - HARD
  { category: 'FOOD', difficulty: 'HARD', word1: 'BUTTER', word2: 'MARGARINE' },
  { category: 'FOOD', difficulty: 'HARD', word1: 'BACON', word2: 'SAUSAGE' },
  
  // ANIMALS - EASY
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'DOG', word2: 'WOLF' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'CAT', word2: 'LION' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'HORSE', word2: 'DONKEY' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'FISH', word2: 'SHARK' },
  // ANIMALS - MEDIUM
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'FROG', word2: 'TOAD' },
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'ALLIGATOR', word2: 'CROCODILE' },
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'RABBIT', word2: 'HARE' },
  // ANIMALS - HARD
  { category: 'ANIMALS', difficulty: 'HARD', word1: 'BEE', word2: 'WASP' },
  { category: 'ANIMALS', difficulty: 'HARD', word1: 'MOTH', word2: 'BUTTERFLY' },
  
  // PLACES - EASY
  { category: 'PLACES', difficulty: 'EASY', word1: 'BEACH', word2: 'SWIMMING POOL' },
  { category: 'PLACES', difficulty: 'EASY', word1: 'AIRPORT', word2: 'RAILWAY STATION' },
  { category: 'PLACES', difficulty: 'EASY', word1: 'HOSPITAL', word2: 'CLINIC' },
  // PLACES - MEDIUM
  { category: 'PLACES', difficulty: 'MEDIUM', word1: 'HOTEL', word2: 'MOTEL' },
  { category: 'PLACES', difficulty: 'MEDIUM', word1: 'LIBRARY', word2: 'BOOKSTORE' },
  { category: 'PLACES', difficulty: 'MEDIUM', word1: 'SUPERMARKET', word2: 'GROCERY STORE' },
  // PLACES - HARD
  { category: 'PLACES', difficulty: 'HARD', word1: 'MUSEUM', word2: 'ART GALLERY' },
  { category: 'PLACES', difficulty: 'HARD', word1: 'CINEMA', word2: 'THEATER' },
  
  // OBJECTS - EASY
  { category: 'OBJECTS', difficulty: 'EASY', word1: 'NOTEBOOK', word2: 'DIARY' },
  { category: 'OBJECTS', difficulty: 'EASY', word1: 'PEN', word2: 'PENCIL' },
  { category: 'OBJECTS', difficulty: 'EASY', word1: 'SHOE', word2: 'BOOT' },
  // OBJECTS - MEDIUM
  { category: 'OBJECTS', difficulty: 'MEDIUM', word1: 'CLOCK', word2: 'WATCH' },
  { category: 'OBJECTS', difficulty: 'MEDIUM', word1: 'CUP', word2: 'MUG' },
  { category: 'OBJECTS', difficulty: 'MEDIUM', word1: 'FORK', word2: 'SPOON' },
  // OBJECTS - HARD
  { category: 'OBJECTS', difficulty: 'HARD', word1: 'SCISSORS', word2: 'KNIFE' },
  { category: 'OBJECTS', difficulty: 'HARD', word1: 'WALLET', word2: 'PURSE' },
  
  // TECHNOLOGY - EASY
  { category: 'TECHNOLOGY', difficulty: 'EASY', word1: 'PHONE', word2: 'TABLET' },
  { category: 'TECHNOLOGY', difficulty: 'EASY', word1: 'LAPTOP', word2: 'COMPUTER' },
  // TECHNOLOGY - MEDIUM
  { category: 'TECHNOLOGY', difficulty: 'MEDIUM', word1: 'TELEVISION', word2: 'MONITOR' },
  { category: 'TECHNOLOGY', difficulty: 'MEDIUM', word1: 'HEADPHONES', word2: 'EARBUDS' },
  // TECHNOLOGY - HARD
  { category: 'TECHNOLOGY', difficulty: 'HARD', word1: 'PRINTER', word2: 'SCANNER' },
  { category: 'TECHNOLOGY', difficulty: 'HARD', word1: 'ROUTER', word2: 'MODEM' },
  
  // MOVIES - EASY
  { category: 'MOVIES', difficulty: 'EASY', word1: 'MOVIE', word2: 'TV SERIES' },
  { category: 'MOVIES', difficulty: 'EASY', word1: 'ACTOR', word2: 'DIRECTOR' },
  // MOVIES - MEDIUM
  { category: 'MOVIES', difficulty: 'MEDIUM', word1: 'COMEDY', word2: 'DRAMA' },
  { category: 'MOVIES', difficulty: 'MEDIUM', word1: 'HORROR', word2: 'THRILLER' },
  // MOVIES - HARD
  { category: 'MOVIES', difficulty: 'HARD', word1: 'SEQUEL', word2: 'PREQUEL' },
  { category: 'MOVIES', difficulty: 'HARD', word1: 'ANIMATION', word2: 'LIVE ACTION' },
];

export const getRandomWordPair = (category: string, difficulty: string): WordPair => {
  let filteredPairs = wordPairs;
  
  if (category !== 'RANDOM') {
    filteredPairs = filteredPairs.filter(p => p.category === category);
  }
  
  filteredPairs = filteredPairs.filter(p => p.difficulty === difficulty);
  
  // Fallback if no pairs found for specific combo
  if (filteredPairs.length === 0) {
    filteredPairs = wordPairs; 
  }
  
  const randomIndex = Math.floor(Math.random() * filteredPairs.length);
  return filteredPairs[randomIndex];
};
