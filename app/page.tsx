import TicTacToe from "@/components/TicTacToe";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-5 sm:px-6 sm:py-8">
      <div className="court-mark court-mark-left" aria-hidden="true" />
      <div className="court-mark court-mark-right" aria-hidden="true" />
      <TicTacToe />
    </main>
  );
}
