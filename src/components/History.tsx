interface Props { history: string[] }

export default function History({ history }: Props) {
  return (
    <div className="w-full max-w-[680px] grid grid-cols-1 gap-2 text-sm">
      <div className="opacity-80">Recent events:</div>
      <div className="rounded-xl bg-slate-900 border border-slate-800 p-3 min-h-[64px]">
        {history.length === 0 ? (
          <div className="opacity-60">—</div>
        ) : (
          <ul className="list-disc pl-5 space-y-1">
            {history.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
