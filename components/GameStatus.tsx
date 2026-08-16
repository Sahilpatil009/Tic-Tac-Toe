type Player = "X" | "O";

type GameStatusProps = {
  currentPlayer: Player;
  winner: Player | null;
  isDraw: boolean;
};

export default function GameStatus({
  currentPlayer,
  winner,
  isDraw,
}: GameStatusProps) {
  const message = winner
    ? `Player ${winner} wins!`
    : isDraw
      ? "It’s a draw!"
      : `Player ${currentPlayer}’s turn`;

  const activePlayer = winner ?? currentPlayer;

  return (
    <div className="flex min-h-14 items-center gap-3" aria-live="polite">
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-anthropic-sans)] text-xl font-extrabold text-white ${
          isDraw
            ? "bg-[var(--ink)]"
            : activePlayer === "X"
              ? "bg-[var(--x)]"
              : "bg-[var(--o)]"
        }`}
        aria-hidden="true"
      >
        {isDraw ? "=" : activePlayer}
      </span>
      <p className="font-[family-name:var(--font-anthropic-sans)] text-2xl font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
        {message}
      </p>
    </div>
  );
}
