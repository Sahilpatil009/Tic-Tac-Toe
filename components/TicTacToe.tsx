"use client";

import { useState } from "react";
import GameBoard, { type CellValue } from "./GameBoard";
import GameStatus from "./GameStatus";
import ScoreBoard, { type Scores } from "./ScoreBoard";

type Player = Exclude<CellValue, null>;

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

const EMPTY_BOARD: CellValue[] = Array(9).fill(null);
const EMPTY_SCORES: Scores = { X: 0, draws: 0, O: 0 };

function findWinningCells(board: CellValue[]): number[] {
  for (const [first, second, third] of WINNING_COMBINATIONS) {
    const player = board[first];

    if (player && player === board[second] && player === board[third]) {
      return [first, second, third];
    }
  }

  return [];
}

export default function TicTacToe() {
  const [board, setBoard] = useState<CellValue[]>(EMPTY_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [winner, setWinner] = useState<Player | null>(null);
  const [winningCells, setWinningCells] = useState<number[]>([]);
  const [isDraw, setIsDraw] = useState(false);
  const [scores, setScores] = useState<Scores>(EMPTY_SCORES);

  const isGameOver = winner !== null || isDraw;

  function handleCellClick(index: number) {
    if (board[index] !== null || isGameOver) return;

    const nextBoard = [...board];
    nextBoard[index] = currentPlayer;
    const nextWinningCells = findWinningCells(nextBoard);

    setBoard(nextBoard);

    if (nextWinningCells.length > 0) {
      setWinner(currentPlayer);
      setWinningCells(nextWinningCells);
      setScores((previousScores) => ({
        ...previousScores,
        [currentPlayer]: previousScores[currentPlayer] + 1,
      }));
      return;
    }

    if (nextBoard.every((cell) => cell !== null)) {
      setIsDraw(true);
      setScores((previousScores) => ({
        ...previousScores,
        draws: previousScores.draws + 1,
      }));
      return;
    }

    setCurrentPlayer((player) => (player === "X" ? "O" : "X"));
  }

  function restartRound() {
    setBoard([...EMPTY_BOARD]);
    setCurrentPlayer("X");
    setWinner(null);
    setWinningCells([]);
    setIsDraw(false);
  }

  function resetScore() {
    setScores({ ...EMPTY_SCORES });
    restartRound();
  }

  return (
    <section className="game-shell relative mx-auto w-full max-w-[660px] overflow-hidden rounded-[16px] bg-[var(--paper)]">
      <header className="flex items-start justify-between gap-4 px-5 pb-4 pt-5 sm:px-8 sm:pb-5 sm:pt-7">
        <div className="min-w-0">
          <h1 className="font-[family-name:var(--font-anthropic-sans)] whitespace-nowrap text-[clamp(1.85rem,6vw,3.35rem)] font-extrabold leading-[0.9] tracking-[-0.03em] uppercase">
            Tic-Tac-Toe
          </h1>
          <p className="mt-3 max-w-md text-sm font-medium text-[var(--muted-ink)] sm:text-base">
            Pass the board. Claim the line. First mark is always X.
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-[var(--ink)] px-3 py-1.5 text-[0.65rem] font-bold tracking-[0.1em] text-white uppercase sm:text-xs">
          Local match
        </span>
      </header>

      <ScoreBoard scores={scores} />

      <div className="px-4 py-4 sm:px-8 sm:py-7">
        <GameBoard
          board={board}
          currentPlayer={currentPlayer}
          winningCells={winningCells}
          isGameOver={isGameOver}
          onCellClick={handleCellClick}
        />

        <div className="mt-4 flex flex-col gap-3 border-t border-[var(--line)] pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:pt-5">
          <GameStatus
            currentPlayer={currentPlayer}
            winner={winner}
            isDraw={isDraw}
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={restartRound}
              className="min-h-11 flex-1 rounded-[12px] bg-[var(--ink)] px-4 py-2.5 text-sm font-bold text-white transition-[transform,background-color] duration-200 hover:bg-[#292c35] active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--court)] sm:flex-none"
            >
              Play again
            </button>
            <button
              type="button"
              onClick={resetScore}
              className="min-h-11 flex-1 rounded-[12px] bg-transparent px-4 py-2.5 text-sm font-bold text-[var(--muted-ink)] transition-[transform,background-color,color] duration-200 hover:bg-black/6 hover:text-[var(--ink)] active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--court)] sm:flex-none"
            >
              Reset score
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
