---
name: Three in a Row
description: A local Tic-Tac-Toe scorekeeper with the authority of a contemporary gymnasium scoreboard.
colors:
  court: "#3154d1"
  court-deep: "#2442af"
  paper: "#f7f3e9"
  ink: "#101218"
  muted-ink: "#555963"
  x: "#ee5b3e"
  o: "#008d8b"
  signal: "#ffca3a"
  line: "rgba(16, 18, 24, 0.16)"
typography:
  display:
    fontFamily: "Barlow Condensed, sans-serif"
    fontSize: "clamp(2.5rem, 11vw, 4.8rem)"
    fontWeight: 800
    lineHeight: 0.8
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Geist, sans-serif"
    fontWeight: 500
  label:
    fontFamily: "Geist, sans-serif"
    fontWeight: 700
    letterSpacing: "0.08em"
rounded:
  shell: "16px"
  board: "14px"
  button: "12px"
  badge: "9999px"
spacing:
  compact: "8px"
  control: "16px"
  section: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "10px 16px"
    height: "44px"
  board-cell:
    backgroundColor: "{colors.paper}"
    rounded: "0"
  score-badge:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.badge}"
    padding: "6px 12px"
---

# Design System: Three in a Row

## Overview

**Creative North Star: "The Scorekeeper's Table"**

Three in a Row turns a familiar local game into an official-looking match surface: a paper-white table set against a cobalt court, with the board treated as the central piece of equipment. It is compact, tactile, and confidently graphic rather than nostalgic or arcade-like.

The visual language borrows from a contemporary gymnasium scoreboard: condensed, emphatic match type; stark black rules; and player colors that make turn, result, and score legible instantly. The surface stays calm enough for shared-device play, while brief mark and winning-line motion provides the tactile payoff.

**Key Characteristics:**

- Board-first composition inside a single paper playing surface.
- Cobalt, paper, and near-black establish the court/table/rule hierarchy.
- Vermilion X and teal O are reserved for player identity and outcomes.
- Condensed match typography carries all high-priority game information.

## Colors

The palette is a high-contrast court-and-scoreboard system, with player colors used as precise semantic signals rather than decoration.

### Primary

- **Cobalt Court:** Used for the full-page field and the visible keyboard-focus outline; it frames the white game table without competing with the board.
- **Vermilion X:** Used only for Player X marks, score, and active/winning identity.

### Secondary

- **Teal O:** Used only for Player O marks, score, and active/winning identity; it must remain distinct from the X signal at every size.
- **Signal Yellow:** Used for text selection and the winning-cell inset highlight.

### Neutral

- **Paper Table:** The game shell and every empty board cell use the warm paper surface, preserving the board as the brightest, most actionable area.
- **Black Rule:** Near-black anchors typography, board gutters, controls, and draw status.
- **Muted Ink:** The secondary explanatory and score-label color.
- **Rule Line:** A translucent black divider for the score strip and lower control boundary.

**The Player-Color Rule.** Vermilion and teal identify X and O; never repurpose them for generic decoration, primary actions, or non-player status.

## Typography

**Display Font:** Barlow Condensed (with sans-serif fallback)

**Body Font:** Geist (with sans-serif fallback)

**Character:** Barlow Condensed supplies official match-callout energy in dense, heavy capitals and numerals. Geist keeps supporting copy and controls composed, neutral, and highly readable.

### Hierarchy

- **Display** (800, `clamp(2.5rem, 11vw, 4.8rem)`, 0.8 line-height): The uppercase match title; tightly tracked and visually forceful.
- **Status** (700, 1.5–1.875rem, normal line-height): The live turn, win, or draw statement beside its player disc.
- **Score Numeral** (800, 1.875–2.25rem, 1 line-height): Tabular match scores in the condensed face.
- **Body** (500, 0.875–1rem): The brief local-play instruction under the title.
- **Label** (700, 0.65–0.75rem, 0.08em tracking, uppercase): Score headings and the local-match badge.

**The Match-Type Rule.** Use the condensed face for game-defining facts—title, marks, score, and status—and reserve Geist for explanatory and interactive text.

## Layout

The screen is a centered single-column play surface with a maximum width of 660px and responsive outer padding (16px on small screens, expanding to 24px). The game shell is a 16px-rounded paper container over a full-height cobalt court with oversized, low-contrast circular court markings at the corners.

Within the shell, title and match badge form the header, followed by a full-width three-column score strip. The dominant square board sits next, with status and round controls beneath a divider. Shell padding moves from 16–20px on small screens to 32px at the larger breakpoint; the lower controls stack on narrow screens and align as a row when space allows.

**The Board-First Rule.** The square 3×3 board is always the largest interactive element and must remain above match status and controls.

## Elevation & Depth

Depth is restrained and structural. The paper shell floats over the court using a two-part blue-black shadow (`0 24px 70px rgba(14, 29, 96, 0.28), 0 3px 10px rgba(14, 29, 96, 0.16)`); inside it, black board gutters, thin rules, and tonal hover shifts do the rest of the separation. There are no card stacks or ambient glows.

**The Single-Table Rule.** Elevation belongs to the main game shell, not to individual score cells, board cells, or controls.

## Shapes

The system is softly mechanical: a 16px outer table, a 14px board silhouette, and 12px control corners. The board cells are square and meet through thick near-black gutters; small badges and player indicators alone become circular or pill-shaped. Borders are limited to fine translucent rules and focus rings.

## Components

### Game Shell

- **Shape:** Warm paper container with gently rounded corners (16px).
- **Depth:** The only persistent elevated surface, using the structural court-colored shadow.
- **Content order:** Header, score strip, board, then status and controls.

### Scoreboard

- **Style:** A full-width three-column band separated by hairline rules.
- **Typography:** Uppercase Geist labels above heavy, tabular Barlow Condensed numbers.
- **Color assignment:** X value is vermilion, draw value is near-black, and O value is teal.

### Board Cells

- **Shape:** Square paper cells within a 14px-rounded black 3×3 grid.
- **Mark treatment:** Extra-bold condensed X or O, scaled responsively and colored only by player identity.
- **Hover / Focus:** An available cell lifts 2px and shows a faint preview mark; keyboard focus uses a 4px inset yellow ring.
- **Win state:** Winning cells receive a yellow inset pulse. Completed cells remain still and unavailable.

### Buttons

- **Shape:** Confidently rounded rectangles (12px) with a minimum height of 44px.
- **Primary:** Play Again is near-black with white bold Geist text and `10px 16px` padding.
- **Secondary:** Reset Score is transparent with muted ink text; hover adds a subtle black tint and promotes text to near-black.
- **Hover / Focus:** Both controls use a 200ms transform/color transition, compress slightly on press, and show a cobalt 3px offset focus outline.

### Status Indicator

- **Style:** A circular 36px player disc followed by a condensed live-status statement.
- **Color assignment:** The disc inherits vermilion or teal from the active/winning player; a draw uses near-black with an equals sign.

## Do's and Don'ts

### Do:

- **Do** keep the paper board prominent against the cobalt field.
- **Do** use black gutters and fine rules to provide game structure before adding decoration.
- **Do** reserve Barlow Condensed for game facts and Geist for labels, instructions, and buttons.
- **Do** give all interactive controls visible keyboard focus and respect reduced-motion preferences.

### Don't:

- **Don't** introduce gradients, neon glows, glass effects, or a generic arcade game-card treatment.
- **Don't** use vermilion or teal for non-player UI accents.
- **Don't** shrink the board below the visual weight of the score strip, status, or controls.
- **Don't** add persistent shadows to cells, score columns, or secondary controls.
