export type Scores = {
  X: number;
  draws: number;
  O: number;
};

type ScoreBoardProps = {
  scores: Scores;
};

const scoreItems = [
  { key: "X" as const, label: "Player X", color: "text-[var(--x)]" },
  { key: "draws" as const, label: "Draws", color: "text-[var(--ink)]" },
  { key: "O" as const, label: "Player O", color: "text-[var(--o)]" },
];

export default function ScoreBoard({ scores }: ScoreBoardProps) {
  return (
    <section
      className="grid grid-cols-3 border-y border-[var(--line)]"
      aria-label="Match score"
    >
      {scoreItems.map((item, index) => (
        <div
          key={item.key}
          className={`px-2 py-3 text-center sm:px-4 sm:py-4 ${
            index !== 0 ? "border-l border-[var(--line)]" : ""
          }`}
        >
          <p className="text-[0.65rem] font-bold tracking-[0.08em] text-[var(--muted-ink)] uppercase sm:text-xs">
            {item.label}
          </p>
          <p
            className={`mt-0.5 font-[family-name:var(--font-anthropic-sans)] text-3xl font-extrabold leading-none tabular-nums sm:text-4xl ${item.color}`}
          >
            {scores[item.key]}
          </p>
        </div>
      ))}
    </section>
  );
}
