export type WordDifficulty = 'EASY' | 'MEDIUM' | 'HARD';
export type WordCategory =
  | 'RANDOM'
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
  { category: 'FOOD', difficulty: 'EASY', word1: 'CHOCOLATE', word2: 'CANDY' },
  { category: 'FOOD', difficulty: 'EASY', word1: 'MILK', word2: 'JUICE' },
  { category: 'FOOD', difficulty: 'EASY', word1: 'BUTTER', word2: 'CHEESE' },
  { category: 'FOOD', difficulty: 'EASY', word1: 'CHICKEN', word2: 'FISH' },
  { category: 'FOOD', difficulty: 'EASY', word1: 'RICE', word2: 'NOODLES' },
  
  // FOOD - MEDIUM
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'SOUP', word2: 'STEW' },
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'PANCAKE', word2: 'WAFFLE' },
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'SPAGHETTI', word2: 'MACARONI' },
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'YOGURT', word2: 'ICE CREAM' },
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'HONEY', word2: 'SYRUP' },
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'TACO', word2: 'BURRITO' },
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'SUSHI', word2: 'SASHIMI' },
  { category: 'FOOD', difficulty: 'MEDIUM', word1: 'MUFFIN', word2: 'CUPCAKE' },
  
  // FOOD - HARD
  { category: 'FOOD', difficulty: 'HARD', word1: 'BUTTER', word2: 'MARGARINE' },
  { category: 'FOOD', difficulty: 'HARD', word1: 'BACON', word2: 'SAUSAGE' },
  { category: 'FOOD', difficulty: 'HARD', word1: 'CILANTRO', word2: 'PARSLEY' },
  { category: 'FOOD', difficulty: 'HARD', word1: 'JAM', word2: 'JELLY' },
  { category: 'FOOD', difficulty: 'HARD', word1: 'LEMON', word2: 'LIME' },
  { category: 'FOOD', difficulty: 'HARD', word1: 'PEACH', word2: 'NECTARINE' },
  
  // ANIMALS - EASY
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'DOG', word2: 'WOLF' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'CAT', word2: 'LION' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'HORSE', word2: 'DONKEY' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'FISH', word2: 'SHARK' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'BIRD', word2: 'CHICKEN' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'COW', word2: 'PIG' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'MONKEY', word2: 'GORILLA' },
  { category: 'ANIMALS', difficulty: 'EASY', word1: 'SNAKE', word2: 'LIZARD' },
  
  // ANIMALS - MEDIUM
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'FROG', word2: 'TOAD' },
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'ALLIGATOR', word2: 'CROCODILE' },
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'RABBIT', word2: 'HARE' },
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'MOUSE', word2: 'RAT' },
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'TURTLE', word2: 'TORTOISE' },
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'DOLPHIN', word2: 'WHALE' },
  { category: 'ANIMALS', difficulty: 'MEDIUM', word1: 'PENGUIN', word2: 'OSTRICH' },
  
  // ANIMALS - HARD
  { category: 'ANIMALS', difficulty: 'HARD', word1: 'BEE', word2: 'WASP' },
  { category: 'ANIMALS', difficulty: 'HARD', word1: 'MOTH', word2: 'BUTTERFLY' },
  { category: 'ANIMALS', difficulty: 'HARD', word1: 'CHEETAH', word2: 'LEOPARD' },
  { category: 'ANIMALS', difficulty: 'HARD', word1: 'ALPACA', word2: 'LLAMA' },
  { category: 'ANIMALS', difficulty: 'HARD', word1: 'CROW', word2: 'RAVEN' },
  { category: 'ANIMALS', difficulty: 'HARD', word1: 'CENTIPEDE', word2: 'MILLIPEDE' },
  
  // PLACES - EASY
  { category: 'PLACES', difficulty: 'EASY', word1: 'BEACH', word2: 'SWIMMING POOL' },
  { category: 'PLACES', difficulty: 'EASY', word1: 'AIRPORT', word2: 'RAILWAY STATION' },
  { category: 'PLACES', difficulty: 'EASY', word1: 'HOSPITAL', word2: 'CLINIC' },
  { category: 'PLACES', difficulty: 'EASY', word1: 'SCHOOL', word2: 'COLLEGE' },
  { category: 'PLACES', difficulty: 'EASY', word1: 'PARK', word2: 'FOREST' },
  { category: 'PLACES', difficulty: 'EASY', word1: 'MOUNTAIN', word2: 'HILL' },
  
  // PLACES - MEDIUM
  { category: 'PLACES', difficulty: 'MEDIUM', word1: 'HOTEL', word2: 'MOTEL' },
  { category: 'PLACES', difficulty: 'MEDIUM', word1: 'LIBRARY', word2: 'BOOKSTORE' },
  { category: 'PLACES', difficulty: 'MEDIUM', word1: 'SUPERMARKET', word2: 'GROCERY STORE' },
  { category: 'PLACES', difficulty: 'MEDIUM', word1: 'PHARMACY', word2: 'HOSPITAL' },
  { category: 'PLACES', difficulty: 'MEDIUM', word1: 'RESTAURANT', word2: 'CAFE' },
  
  // PLACES - HARD
  { category: 'PLACES', difficulty: 'HARD', word1: 'MUSEUM', word2: 'ART GALLERY' },
  { category: 'PLACES', difficulty: 'HARD', word1: 'CINEMA', word2: 'THEATER' },
  { category: 'PLACES', difficulty: 'HARD', word1: 'ISLAND', word2: 'PENINSULA' },
  { category: 'PLACES', difficulty: 'HARD', word1: 'CATHEDRAL', word2: 'CHURCH' },
  { category: 'PLACES', difficulty: 'HARD', word1: 'HARBOR', word2: 'PORT' },
  
  // OBJECTS - EASY
  { category: 'OBJECTS', difficulty: 'EASY', word1: 'NOTEBOOK', word2: 'DIARY' },
  { category: 'OBJECTS', difficulty: 'EASY', word1: 'PEN', word2: 'PENCIL' },
  { category: 'OBJECTS', difficulty: 'EASY', word1: 'SHOE', word2: 'BOOT' },
  { category: 'OBJECTS', difficulty: 'EASY', word1: 'CHAIR', word2: 'SOFA' },
  { category: 'OBJECTS', difficulty: 'EASY', word1: 'TABLE', word2: 'DESK' },
  { category: 'OBJECTS', difficulty: 'EASY', word1: 'BED', word2: 'COUCH' },
  
  // OBJECTS - MEDIUM
  { category: 'OBJECTS', difficulty: 'MEDIUM', word1: 'CLOCK', word2: 'WATCH' },
  { category: 'OBJECTS', difficulty: 'MEDIUM', word1: 'CUP', word2: 'MUG' },
  { category: 'OBJECTS', difficulty: 'MEDIUM', word1: 'FORK', word2: 'SPOON' },
  { category: 'OBJECTS', difficulty: 'MEDIUM', word1: 'MIRROR', word2: 'WINDOW' },
  { category: 'OBJECTS', difficulty: 'MEDIUM', word1: 'BACKPACK', word2: 'SUITCASE' },
  { category: 'OBJECTS', difficulty: 'MEDIUM', word1: 'UMBRELLA', word2: 'RAINCOAT' },
  
  // OBJECTS - HARD
  { category: 'OBJECTS', difficulty: 'HARD', word1: 'SCISSORS', word2: 'KNIFE' },
  { category: 'OBJECTS', difficulty: 'HARD', word1: 'WALLET', word2: 'PURSE' },
  { category: 'OBJECTS', difficulty: 'HARD', word1: 'CARPET', word2: 'RUG' },
  { category: 'OBJECTS', difficulty: 'HARD', word1: 'BROOM', word2: 'MOP' },
  { category: 'OBJECTS', difficulty: 'HARD', word1: 'BOTTLE', word2: 'JAR' },
  
  // TECHNOLOGY - EASY
  { category: 'TECHNOLOGY', difficulty: 'EASY', word1: 'PHONE', word2: 'TABLET' },
  { category: 'TECHNOLOGY', difficulty: 'EASY', word1: 'LAPTOP', word2: 'COMPUTER' },
  { category: 'TECHNOLOGY', difficulty: 'EASY', word1: 'CAMERA', word2: 'VIDEO CAMERA' },
  { category: 'TECHNOLOGY', difficulty: 'EASY', word1: 'CHARGER', word2: 'POWER BANK' },
  
  // TECHNOLOGY - MEDIUM
  { category: 'TECHNOLOGY', difficulty: 'MEDIUM', word1: 'TELEVISION', word2: 'MONITOR' },
  { category: 'TECHNOLOGY', difficulty: 'MEDIUM', word1: 'HEADPHONES', word2: 'EARBUDS' },
  { category: 'TECHNOLOGY', difficulty: 'MEDIUM', word1: 'MOUSE', word2: 'TRACKPAD' },
  { category: 'TECHNOLOGY', difficulty: 'MEDIUM', word1: 'KEYBOARD', word2: 'PIANO' },
  { category: 'TECHNOLOGY', difficulty: 'MEDIUM', word1: 'DRONE', word2: 'HELICOPTER' },
  
  // TECHNOLOGY - HARD
  { category: 'TECHNOLOGY', difficulty: 'HARD', word1: 'PRINTER', word2: 'SCANNER' },
  { category: 'TECHNOLOGY', difficulty: 'HARD', word1: 'ROUTER', word2: 'MODEM' },
  { category: 'TECHNOLOGY', difficulty: 'HARD', word1: 'BLUETOOTH', word2: 'WIFI' },
  { category: 'TECHNOLOGY', difficulty: 'HARD', word1: 'HARD DRIVE', word2: 'USB FLASHDRIVE' },
  
  // MOVIES - EASY
  { category: 'MOVIES', difficulty: 'EASY', word1: 'MOVIE', word2: 'TV SERIES' },
  { category: 'MOVIES', difficulty: 'EASY', word1: 'ACTOR', word2: 'DIRECTOR' },
  { category: 'MOVIES', difficulty: 'EASY', word1: 'CINEMA', word2: 'HOME THEATER' },
  { category: 'MOVIES', difficulty: 'EASY', word1: 'POPCORN', word2: 'NACHOS' },
  
  // MOVIES - MEDIUM
  { category: 'MOVIES', difficulty: 'MEDIUM', word1: 'COMEDY', word2: 'DRAMA' },
  { category: 'MOVIES', difficulty: 'MEDIUM', word1: 'HORROR', word2: 'THRILLER' },
  { category: 'MOVIES', difficulty: 'MEDIUM', word1: 'VAMPIRE', word2: 'ZOMBIE' },
  { category: 'MOVIES', difficulty: 'MEDIUM', word1: 'HERO', word2: 'VILLAIN' },
  
  // MOVIES - HARD
  { category: 'MOVIES', difficulty: 'HARD', word1: 'SEQUEL', word2: 'PREQUEL' },
  { category: 'MOVIES', difficulty: 'HARD', word1: 'ANIMATION', word2: 'LIVE ACTION' },
  { category: 'MOVIES', difficulty: 'HARD', word1: 'DOCUMENTARY', word2: 'BIOPIC' },
  { category: 'MOVIES', difficulty: 'HARD', word1: 'PRODUCER', word2: 'DIRECTOR' },
];

export const getRandomWordPair = (category: string, difficulty: string): WordPair => {
  let filteredPairs = wordPairs;
  
  if (category !== 'RANDOM') {
    filteredPairs = filteredPairs.filter(p => p.category === category);
  }
  
  const difficultyMatch = filteredPairs.filter(p => p.difficulty === difficulty);
  
  // Fallback if no pairs found for specific combo
  if (difficultyMatch.length > 0) {
    filteredPairs = difficultyMatch; 
  }
  
  const randomIndex = Math.floor(Math.random() * filteredPairs.length);
  return filteredPairs[randomIndex];
};
