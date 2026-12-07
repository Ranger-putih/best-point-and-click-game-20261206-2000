// A tiny seeded random, for the fireflies and the flower beds: the same
// seed always grows the same garden, so a screenshot never surprises.

export function createRandom(seed) {
  let s = seed >>> 0;
  return {
    next() {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    },
  };
}
