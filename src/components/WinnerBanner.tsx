type Props = {
  open: boolean;
  winner?: "A" | "B" | null;
  reason?: string;
  onClose?: () => void;
  onRematch?: (starter: "A" | "B") => void;
};

export default function WinnerBanner({ open, winner, reason, onClose, onRematch }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 max-w-md w-full mx-4 rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-2xl text-center">
        <h2 className="text-2xl font-bold mb-2">
          {winner ? `Ciyaaryahan ${winner} guuleystay! 🎉` : "Ciyaartu way dhammaatay"}
        </h2>
        {reason && <p className="text-slate-200/90 mb-4">{reason}</p>}

        <div className="flex justify-center gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700"
          >
            Xir
          </button>
          {winner && onRematch && (
            <button
              onClick={() => onRematch(winner)}
              className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500"
              title="Rematch — guuleystaha ayaa bilaabaya dhigista"
            >
              Rematch
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
