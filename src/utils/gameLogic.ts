/*
Strategy:
1. Create empty grid based on rows and columns.
2. Randomly place bombs.
3. For each cell, check 8 directions.
4. Count bombs and assign numbers.
*/

import type { CellValue } from "../types";
export type { CellValue } from "../types";

export function generateBoard(
  rows: number,
  cols: number,
  bombs: number
): CellValue[][] {
  const board: CellValue[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(0)
  );

  let placed = 0;

  while (placed < bombs) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);

    if (board[r][c] !== "B") {
      board[r][c] = "B";
      placed++;
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] === "B") continue;

      let count = 0;

      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          const nr = r + i;
          const nc = c + j;

          if (
            nr >= 0 &&
            nr < rows &&
            nc >= 0 &&
            nc < cols &&
            board[nr][nc] === "B"
          ) {
            count++;
          }
        }
      }

      board[r][c] = count;
    }
  }

  return board;
}