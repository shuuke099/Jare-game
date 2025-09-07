interface Props { turn: "A" | "B" }

export default function TurnIndicator({ turn }: Props) {
  return (
    <div className="flex items-center gap-4" aria-label="Turn indicator">
      <span
        className={`inline-block w-3.5 h-3.5 rounded-full ${
          turn === "A" ? "ring-4 ring-cyan-400/40" : ""
        }`}
        style={{ background: "#0ea5e9" }}
      />
      <span
        className={`inline-block w-3.5 h-3.5 rounded-full ${
          turn === "B" ? "ring-4 ring-amber-400/40" : ""
        }`}
        style={{ background: "#f59e0b" }}
      />
    </div>
  );
}
