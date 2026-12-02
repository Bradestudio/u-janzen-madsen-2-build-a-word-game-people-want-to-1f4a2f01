// Rhyme Rush word data: six rhyme families. Every word in a family shares the
// seed word's ending sound, so a word rhymes with the seed exactly when it sits
// in the seed's family. The lists are small and hand-picked on purpose: the
// player can learn a family in one round, and every accepted word is a real
// English word the judge can read at a glance.
export const FAMILIES = [
  {
    seed: 'LIGHT',
    words: ['light', 'night', 'right', 'bright', 'flight', 'sight', 'tight', 'white', 'kite', 'bite', 'height', 'might', 'quite', 'fight', 'delight', 'tonight'],
  },
  {
    seed: 'DAY',
    words: ['day', 'play', 'stay', 'way', 'say', 'may', 'pay', 'gray', 'tray', 'clay', 'spray', 'away', 'today', 'relay', 'display'],
  },
  {
    seed: 'STAR',
    words: ['star', 'far', 'car', 'bar', 'jar', 'scar', 'spar', 'tar', 'afar', 'guitar', 'bazaar', 'cigar'],
  },
  {
    seed: 'MOON',
    words: ['moon', 'soon', 'noon', 'spoon', 'tune', 'dune', 'june', 'balloon', 'afternoon', 'cartoon', 'cocoon', 'platoon'],
  },
  {
    seed: 'CAT',
    words: ['cat', 'hat', 'bat', 'mat', 'chat', 'flat', 'that', 'sat', 'pat', 'rat', 'brat', 'gnat'],
  },
  {
    seed: 'KING',
    words: ['king', 'sing', 'ring', 'wing', 'thing', 'spring', 'bring', 'sting', 'swing', 'fling', 'cling', 'string'],
  },
];

/** The family a word belongs to, or null when the game knows no rhyme for it. */
export function familyOf(word) {
  const lower = word.toLowerCase();
  for (const family of FAMILIES) {
    if (family.words.includes(lower)) return family;
  }
  return null;
}

/** True when `word` rhymes with the seed: same family, and not the seed itself. */
export function rhymesWith(seed, word) {
  const family = familyOf(word);
  return family !== null && family.seed === seed && word.toLowerCase() !== seed.toLowerCase();
}

/** The words of a family, in play order (seed first, then the rest). */
export function familyWords(seed) {
  const family = FAMILIES.find((entry) => entry.seed === seed);
  return family === undefined ? [] : [...family.words];
}
