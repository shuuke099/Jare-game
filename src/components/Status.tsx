type Props = { text: string };

export default function Status({ text }: Props) {
  return (
    <div className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 shadow">
      <strong>Status:</strong> {text}
    </div>
  );
}
