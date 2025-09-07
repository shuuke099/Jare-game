import type { Cell, Player } from "@/lib/rules";
import { adjacency } from "@/lib/rules";

export function countPieces(board: Cell[], player: Player) {
  return board.filter((p) => p === player).length;
}

export function playerHasMove(board: Cell[], player: Player) {
  for (let i = 0; i < board.length; i++) {
    if (board[i] === player) {
      for (const n of adjacency[i]) {
        if (board[n] === null) return true;
      }
    }
  }
  return false;
}

export const colorFor = (p: Player) => (p === "A" ? "#0ea5e9" : "#f59e0b");
