export type CellValue = "X" | "O" | null;

type GameBoardProps = {
  board: CellValue[];
  currentPlayer: Exclude<CellValue, null>;
  winningCells: number[];
  isGameOver: boolean;
  onCellClick: (index: number) => void;
};

export default function GameBoard({
  board,
  currentPlayer,
  winningCells,
  isGameOver,
  onCellClick,
}: GameBoardProps) {
  return (
    <div
      className="board-grid mx-auto grid aspect-square w-full grid-cols-3 overflow-hidden rounded-[14px]"
      role="grid"
      aria-label="Tic-Tac-Toe board"
    >
      {board.map((cell, index) => {
        const isWinningCell = winningCells.includes(index);
        const isDisabled = cell !== null || isGameOver;
        const row = Math.floor(index / 3) + 1;
        const column = (index % 3) + 1;

        return (
          <button
            key={index}
            type="button"
            className={`game-cell flex aspect-square items-center justify-center bg-[var(--paper)] transition-[transform,background-color,box-shadow] duration-200 focus-visible:relative focus-visible:z-10 focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-[var(--signal)] disabled:cursor-default ${
              isWinningCell ? "winning-cell" : ""
            }`}
            data-preview={cell === null && !isGameOver ? currentPlayer : undefined}
            disabled={isDisabled}
            onClick={() => onCellClick(index)}
            role="gridcell"
            aria-label={
              cell
                ? `Row ${row}, column ${column}: ${cell}`
                : `Row ${row}, column ${column}: empty`
            }
          >
            {cell ? (
              <span
                className={`mark-enter font-[family-name:var(--font-anthropic-sans)] text-[clamp(3rem,17vw,6.8rem)] font-extrabold leading-none ${
                  cell === "X" ? "text-[var(--x)]" : "text-[var(--o)]"
                }`}
                aria-hidden="true"
              >
                {cell}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
