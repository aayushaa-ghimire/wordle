export const WORDS = [
  "REACT", "WORLD", "APPLE", "TRAIN", "BEACH", 
  "CHAIR", "PLANT", "SMART", "LIGHT", "WATER", "SPICE", "MUSIC", "HOUSE", "TABLE", "CLOUD",
];

export function getRandomWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}