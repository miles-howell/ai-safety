// Karst strata: each question page goes down through layers of rock as you read,
// and comes back up into daylight at the spring.

export type Stratum = 'surface' | 'lime' | 'cave' | 'water' | 'deep' | 'spring' | 'bedrock';

// Which layer each kind of section sits in. `visual` has none: it stays in the layer above it.
export const STRATUM: Record<string, Stratum | null> = {
  local: 'surface',
  known: 'lime',
  uncertain: 'cave',
  disagree: 'water',
  decide: 'deep',
  act: 'spring',
  voices: 'spring',
  talk: 'spring',
  visual: null,
};

// A broken rock edge along the top of a band, as a CSS clip-path.
// Seeded by a string so a page's edges stay the same from build to build.
export function edge(seed: string, depth = 18): string {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const rnd = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
  const pts: string[] = [];
  let x = 0;
  while (x < 100) {
    pts.push(`${x.toFixed(1)}% ${(2 + rnd() * (depth - 2)).toFixed(1)}px`);
    x += 2.5 + rnd() * 6;
  }
  pts.push(`100% ${(2 + rnd() * (depth - 2)).toFixed(1)}px`, '100% 100%', '0 100%');
  return `polygon(${pts.join(', ')})`;
}
