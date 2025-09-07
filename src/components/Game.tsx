"use client";

import React, { useMemo, useState, useEffect } from "react";
import Board from "@/components/Board";
import ConfirmDialog from "@/components/ConfirmDialog";
import WinnerBanner from "@/components/WinnerBanner";
import TurnIndicator from "@/components/TurnIndicator";
import {
  NODES,
  type Cell,
  type Player,
  isPartOfMill,
  adjacency,
} from "@/lib/rules";
import { countPieces, playerHasMove } from "@/lib/helpers";

type Phase = "placement" | "dualRemoval" | "movement" | "removeAfterMill";
type GameOver = { winner: Player; reason: string } | null;

const SAVE_KEY = "jare-oday@v1";

export default function Game() {
  const [board, setBoard] = useState<Cell[]>(Array(NODES).fill(null));
  const [turn, setTurn] = useState<Player>("A");
  const [phase, setPhase] = useState<Phase>("placement");
  const [firstMover, setFirstMover] = useState<Player | null>(null);
  const [toRemove, setToRemove] = useState<Player | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [forcedUnblock, setForcedUnblock] = useState<Player | null>(null);
  const [askReset, setAskReset] = useState(false);
  const [gameOver, setGameOver] = useState<GameOver>(null);

  const placedCount = useMemo(() => board.filter((x) => x !== null).length, [board]);
  const shouldApplyStuck = phase === "movement" && !playerHasMove(board, turn);

  // Offline hydrate
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (Array.isArray(data.board) && data.turn && data.phase) {
        setBoard(data.board);
        setTurn(data.turn);
        setPhase(data.phase);
        setFirstMover(data.firstMover ?? null);
        setToRemove(data.toRemove ?? null);
        setSelected(null);
        setForcedUnblock(null);
        setGameOver(data.gameOver ?? null);
      }
    } catch {}
  }, []);

  // Offline save
  useEffect(() => {
    try {
      const save = { board, turn, phase, firstMover, toRemove, gameOver };
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch {}
  }, [board, turn, phase, firstMover, toRemove, gameOver]);

  function hardReset() {
    setBoard(Array(NODES).fill(null));
    setTurn("A");
    setPhase("placement");
    setFirstMover(null);
    setToRemove(null);
    setSelected(null);
    setForcedUnblock(null);
    setGameOver(null);
    try { localStorage.removeItem(SAVE_KEY); } catch {}
  }

  function declareWinner(winner: Player, reason: string) {
    setGameOver({ winner, reason });
  }

  function startNewMatchWithStarter(starter: Player) {
    setBoard(Array(NODES).fill(null));
    setTurn(starter); // winner starts placement
    setPhase("placement");
    setFirstMover(null);
    setToRemove(null);
    setSelected(null);
    setForcedUnblock(null);
    setGameOver(null);
    try { localStorage.removeItem(SAVE_KEY); } catch {}
  }

  function checkImmediateWin(nb: Cell[], lastActor: Player) {
    const opp: Player = lastActor === "A" ? "B" : "A";
    if (countPieces(nb, opp) < 3) {
      declareWinner(lastActor, `Ciyaaryahanka ${opp} wuxuu ka haray wax ka yar 3 dhagax`);
      return true;
    }
    return false;
  }

  function isFrozen() {
    return gameOver !== null;
  }

  // ----- Placement -----
  function handlePlace(idx: number) {
    if (isFrozen()) return;
    if (phase !== "placement" || board[idx] !== null) return;

    const nb = board.slice();
    nb[idx] = turn;

    if (!firstMover && isPartOfMill(nb, idx, turn)) {
      setFirstMover(turn);
    }

    setBoard(nb);

    if (placedCount + 1 === NODES) {
      setPhase("dualRemoval");
      setToRemove("A");
      return;
    }
    setTurn(turn === "A" ? "B" : "A");
  }

  // ----- Dual Removal after placement -----
  function handleDualRemoval(idx: number) {
    if (isFrozen()) return;
    if (phase !== "dualRemoval" || !toRemove) return;

    const victim: Player = toRemove === "A" ? "B" : "A";
    if (board[idx] !== victim) return;

    const nb = board.slice();
    nb[idx] = null;
    setBoard(nb);

    if (checkImmediateWin(nb, toRemove)) return;

    if (toRemove === "A") {
      setToRemove("B");
    } else {
      setToRemove(null);
      setPhase("movement");
      // If no mill during placement, B starts movement; otherwise firstMover starts
      setTurn(firstMover ?? "B"); // ✅ your rule
    }
  }

  // ----- Mill removal during movement -----
  function startRemovalAfterMill(remover: Player) {
    setPhase("removeAfterMill");
    setToRemove(remover);
  }

  function handleRemoveAfterMill(idx: number) {
    if (isFrozen()) return;
    if (phase !== "removeAfterMill" || !toRemove) return;

    const victim: Player = toRemove === "A" ? "B" : "A";
    if (board[idx] !== victim) return;

    const nb = board.slice();
    nb[idx] = null;
    setBoard(nb);
    setPhase("movement");

    if (checkImmediateWin(nb, toRemove)) return;

    const next: Player = toRemove === "A" ? "B" : "A";
    setTurn(next);
    setToRemove(null);
  }

  // ----- Movement (with stuck/unblock rule) -----
  function handleSelectOrMove(idx: number) {
    if (isFrozen()) return;
    if (phase !== "movement") return;

    if (forcedUnblock === null && shouldApplyStuck) {
      setForcedUnblock(turn);
      setSelected(null);
      return;
    }

    if (selected === null) {
      if (board[idx] !== turn) return;
      setSelected(idx);
      return;
    }

    if (selected === idx) {
      setSelected(null);
      return;
    }

    if (board[idx] !== null) return;
    if (!adjacency[selected].includes(idx)) return;

    const nb = board.slice();
    nb[selected] = null;
    nb[idx] = turn;

    if (forcedUnblock === turn && isPartOfMill(nb, idx, turn)) {
      return; // cannot create mill when unblocking
    }

    commitMove(nb, idx);
  }

  function commitMove(nb: Cell[], landedIdx: number) {
    setBoard(nb);
    setSelected(null);

    const opp: Player = turn === "A" ? "B" : "A";

    if (forcedUnblock !== turn && isPartOfMill(nb, landedIdx, turn)) {
      startRemovalAfterMill(turn);
      setForcedUnblock(null);
      return;
    }

    if (checkImmediateWin(nb, turn)) return;

    setForcedUnblock(null);
    setTurn(opp);
  }

  function handleClickNode(idx: number) {
    if (phase === "placement") return handlePlace(idx);
    if (phase === "dualRemoval") return handleDualRemoval(idx);
    if (phase === "removeAfterMill") return handleRemoveAfterMill(idx);
    if (phase === "movement") return handleSelectOrMove(idx);
  }

  return (
    <div className="w-full max-w-[900px] flex flex-col items-center justify-start gap-4">
      {/* Text-free: just turn dots */}
      <TurnIndicator turn={turn} />

      <Board board={board} selected={selected} onClickNode={handleClickNode} />

      {/* Icon-only reset */}
      <div className="flex gap-2">
        <button
          onClick={() => setAskReset(true)}
          className="p-2 rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700"
          aria-label="Reset"
          title="Reset"
        >
          <span className="text-xl select-none">⟲</span>
        </button>
      </div>

      <ConfirmDialog
        open={askReset}
        title="Dib u bilaabid?"
        message="Waxaad tirtiri doontaa ciyaarta socda."
        confirmText="Haa, dib u bilaab"
        cancelText="Ka laabo"
        onCancel={() => setAskReset(false)}
        onConfirm={() => {
          setAskReset(false);
          hardReset();
        }}
      />

      <WinnerBanner
        open={!!gameOver}
        winner={gameOver?.winner}
        reason={gameOver?.reason}
        onClose={() => setGameOver(null)}
        onRematch={(starter) => startNewMatchWithStarter(starter)}
      />
    </div>
  );
}
