import { coords, edges, type Cell } from "@/lib/rules";
import { colorFor } from "@/lib/helpers";
import React from "react";

interface Props {
  board: Cell[];
  selected: number | null;
  onClickNode: (idx: number) => void;
}

export default function Board({ board, selected, onClickNode }: Props) {
  // Build adjacency for neighbor highlights
  const adjacency = React.useMemo(() => {
    const adj: number[][] = Array.from({ length: coords.length }, () => []);
    edges.forEach(([a, b]) => {
      adj[a].push(b);
      adj[b].push(a);
    });
    return adj;
  }, []);

  const neighborSet = React.useMemo(() => {
    if (selected == null) return new Set<number>();
    return new Set(adjacency[selected]);
  }, [selected, adjacency]);

  return (
    <div className="relative w-full max-w-[min(92vw,560px)] aspect-square">
      {/* The SVG is pinned to the container and scales to fit */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full rounded-2xl
                   bg-black/30 backdrop-blur-sm
                   border border-slate-700/50 shadow-2xl"
        role="img"
        aria-label="Jare-Oday board"
      >
        <defs>
          <radialGradient id="boardBg" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#0b1220" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0b1220" stopOpacity="0.0" />
          </radialGradient>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="0.9" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle inner depth so it reads well on the page gradient */}
        <rect x="0" y="0" width="100" height="100" fill="url(#boardBg)" />

        {/* Lines (lightly highlight lines connected to the selected node) */}
        {edges.map(([a, b], idx) => {
          const isHot = selected != null && (a === selected || b === selected);
          return (
            <line
              key={idx}
              x1={coords[a][0]}
              y1={coords[a][1]}
              x2={coords[b][0]}
              y2={coords[b][1]}
              stroke={isHot ? "#9fb7d3" : "#94a3b8"}
              strokeOpacity={isHot ? 0.95 : 0.7}
              strokeWidth={isHot ? 1.8 : 1.4}
            />
          );
        })}

        {/* Nodes & pieces */}
        {coords.map(([x, y], idx) => {
          const owner = board[idx];
          const isSel = selected === idx;
          const isNeighbor = neighborSet.has(idx);

          // Because we use a 100x100 viewBox, these radii scale with the SVG size.
          const hitRadius = 5.5; // larger touch target on phones
          const nodeRadius = 3.2;
          const pieceRadius = 2.6;

          return (
            <g
              key={idx}
              onClick={() => onClickNode(idx)}
              style={{ cursor: "pointer" }}
              aria-label={`Boos ${idx}${owner ? `, waxaa yaal ${owner}` : ""}`}
            >
              {/* Invisible (but tappable) hit area, improves mobile usability */}
              <circle cx={x} cy={y} r={hitRadius} fill="transparent" />

              {/* Base node ring */}
              <circle
                cx={x}
                cy={y}
                r={nodeRadius}
                fill="#0f172a"
                stroke="#94a3b8"
                strokeOpacity={0.75}
                strokeWidth={1.05}
              />

              {/* Neighbor hint (glow) when a piece is selected */}
              {selected != null && !owner && isNeighbor && (
                <circle
                  cx={x}
                  cy={y}
                  r={nodeRadius + 0.2}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeOpacity={0.45}
                  strokeWidth={0.7}
                  filter="url(#softGlow)"
                />
              )}

              {/* Piece */}
              {owner && (
                <circle
                  cx={x}
                  cy={y}
                  r={pieceRadius}
                  fill={colorFor(owner)}
                  stroke={isSel ? "#ffffff" : "none"}
                  strokeWidth={isSel ? 0.6 : 0}
                />
              )}

              {/* Dashed “target” ring if current node is empty & active selection exists */}
              {!owner && isSel && (
                <circle
                  cx={x}
                  cy={y}
                  r={pieceRadius - 0.4}
                  fill="none"
                  stroke="#ffffff"
                  strokeDasharray="2 1"
                  strokeOpacity={0.9}
                  strokeWidth={0.8}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
