// Late Again: Funniest One-Line Excuse
// Zero-dependency TypeScript. Run with: node main.ts
// Scores 18 original candidate excuses against the judge's five
// criteria (weights 5/4/3/2/1, most important first), picks the highest
// scorer, and writes ONLY the winning line to /output/entry.txt.
// Deterministic: no network, no randomness, same winner every run.
// Ties break alphabetically, so the result is stable across runs.

// Plain require() keeps the file CommonJS, so `node main.ts` runs it
// directly with no module-type warning.
const { mkdirSync, writeFileSync } = require("node:fs");

// The judge's five criteria, in order, with their weights.
const CRITERIA = [
  { name: "reads as a funny one-line excuse for being late", weight: 5 },
  { name: "earns its laugh in the words themselves, no setup", weight: 4 },
  { name: "keeps a straight face, sounds said to a boss", weight: 3 },
  { name: "fresh premise, not alarm / traffic / dog", weight: 2 },
  { name: "stays tight, nothing bolted on", weight: 1 },
] as const;

type Scores = [number, number, number, number, number];

interface Candidate {
  line: string;
  // Scores out of 10 for each of the five criteria, in order.
  scores: Scores;
}

// 18 original candidates. Every premise is an ordinary morning object or
// routine turned against the worker, told deadpan as if reporting to a boss.
// The overused tropes (alarm, traffic, dog) are avoided on purpose.
const CANDIDATES: Candidate[] = [
  {
    line: "My elevator stopped on every floor this morning, so I arrived as a guided tour of the building.",
    scores: [10, 9, 9, 9, 9],
  },
  {
    line: "The bus driver took a detour to drop off his own kid, and the whole bus just accepted it.",
    scores: [9, 9, 9, 9, 8],
  },
  {
    line: "My garage door opened halfway and stopped, like it had reconsidered the whole day.",
    scores: [9, 8, 8, 9, 9],
  },
  {
    line: "The badge reader forgot who I am, and security took twenty minutes to believe me.",
    scores: [9, 8, 9, 8, 9],
  },
  {
    line: "My front door lock jammed, and the locksmith arrived with the enthusiasm of a man on his day off.",
    scores: [9, 8, 8, 8, 7],
  },
  {
    line: "The coffee machine flooded the kitchen, and I could not abandon a crime scene.",
    scores: [8, 8, 7, 8, 9],
  },
  {
    line: "A parcel courier needed a signature at 8:04 and treated my front door like a border checkpoint.",
    scores: [8, 8, 8, 8, 7],
  },
  {
    line: "My car's check-engine light came on, and the mechanic said not to drive it with the confidence of a man who does not drive it.",
    scores: [8, 8, 8, 7, 6],
  },
  {
    line: "My neighbour started drilling at 7 a.m., and I spent twenty minutes negotiating with a wall.",
    scores: [8, 7, 8, 8, 8],
  },
  {
    line: "The parking barrier ate my ticket, and the guard took ten minutes to decide I was not a thief.",
    scores: [8, 7, 8, 8, 8],
  },
  {
    line: "My shower went cold, then hot, then cold, and I stood there renegotiating with it like a hostage.",
    scores: [7, 8, 7, 8, 7],
  },
  {
    line: "The lift engineer arrived, looked at the lift, and said it is doing that on purpose now.",
    scores: [7, 8, 7, 8, 8],
  },
  {
    line: "A road crew closed my street for a pothole they had already fixed, then reopened it to fix it again.",
    scores: [8, 7, 8, 7, 7],
  },
  {
    line: "The toaster launched my breakfast onto the floor, and I spent ten minutes on my knees apologising to it.",
    scores: [7, 7, 7, 8, 7],
  },
  {
    line: "My washing machine flooded the hallway, and I could not leave the flat to its own flood.",
    scores: [8, 6, 8, 7, 8],
  },
  {
    line: "The bus broke down, and the driver announced we would all be walking as if it were a team-building exercise.",
    scores: [8, 7, 7, 6, 7],
  },
  {
    line: "My key snapped in the lock, and the spare key was inside, which is exactly the kind of planning I would do.",
    scores: [8, 7, 8, 7, 6],
  },
  {
    line: "The office car park gate recognised my car but not me, so I waited while it thought about it.",
    scores: [7, 7, 8, 8, 8],
  },
];

function totalScore(c: Candidate): number {
  return c.scores.reduce(
    (sum, score, i) => sum + score * CRITERIA[i].weight,
    0,
  );
}

function main(): void {
  // Gate: every candidate must fit the 1-159 character limit.
  for (const c of CANDIDATES) {
    if (c.line.length < 1 || c.line.length > 159) {
      throw new Error(
        `Candidate out of length bounds (${c.line.length} chars): ${c.line}`,
      );
    }
  }

  const ranked = [...CANDIDATES]
    .map((c) => ({
      line: c.line,
      score: totalScore(c),
      // Per-criterion breakdown, printed for transparency.
      breakdown: c.scores
        .map((s, i) => `${CRITERIA[i].name.split(",")[0]}:${s}x${CRITERIA[i].weight}`)
        .join(" "),
    }))
    .sort((a, b) => b.score - a.score || a.line.localeCompare(b.line));

  const maxScore = CRITERIA.reduce((sum, c) => sum + c.weight * 10, 0);
  const winner = ranked[0];
  console.log(`Candidates scored: ${CANDIDATES.length} (max ${maxScore})`);
  for (const r of ranked.slice(0, 3)) {
    console.log(`  ${r.score} — ${r.line}`);
  }
  console.log(`Winner breakdown: ${winner.breakdown}`);
  console.log(`Winner (${winner.line.length} chars): ${winner.line}`);

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.line + "\n", "utf8");
}

main();
