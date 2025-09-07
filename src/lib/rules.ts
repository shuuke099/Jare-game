export const NODES = 24 as const;
export type Player = "A" | "B";
export type Cell = Player | null;

export const coords: [number, number][] = [
  [5, 5], [50, 5], [95, 5], [95, 50], [95, 95], [50, 95], [5, 95], [5, 50],
  [20, 20], [50, 20], [80, 20], [80, 50], [80, 80], [50, 80], [20, 80], [20, 50],
  [35, 35], [50, 35], [65, 35], [65, 50], [65, 65], [50, 65], [35, 65], [35, 50],
];

export const edges: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0],
  [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 8],
  [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22], [22, 23], [23, 16],
  [1, 9], [3, 11], [5, 13], [7, 15],
  [9, 17], [11, 19], [13, 21], [15, 23],
];

export const adjacency: number[][] = Array.from({ length: NODES }, () => []);
edges.forEach(([a, b]) => {
  adjacency[a].push(b);
  adjacency[b].push(a);
});

export const mills: number[][] = [
  [0, 1, 2], [2, 3, 4], [4, 5, 6], [6, 7, 0],
  [8, 9, 10], [10, 11, 12], [12, 13, 14], [14, 15, 8],
  [16, 17, 18], [18, 19, 20], [20, 21, 22], [22, 23, 16],
  [1, 9, 17], [3, 11, 19], [5, 13, 21], [7, 15, 23],
  [0, 8, 16], [2, 10, 18], [4, 12, 20], [6, 14, 22],
];

export function isPartOfMill(board: Cell[], idx: number, player: Player) {
  return mills.some((line) => line.includes(idx) && line.every((i) => board[i] === player));
}
