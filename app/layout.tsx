import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tic-Tac-Toe",
  description: "A polished local two-player Tic-Tac-Toe game.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div
          aria-hidden="true"
          className="hidden"
          dangerouslySetInnerHTML={{
            __html: `<!--
THESIS: A scorekeeper's table makes every move feel official and refuses the generic glowing game-card layout.
OWN-WORLD: Cobalt court, paper-white play surface, black rules, vermilion X, teal O, and condensed match typography.
STORY: Two players see the score, understand whose move it is, play a round, and choose whether to continue the match.
FIRST VIEWPORT: Match title and score sit above a dominant square board; status and round controls anchor the board below.
FORM: Contemporary gymnasium scoreboard, fourth grounded direction, seed bc51ede9.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
-->`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
