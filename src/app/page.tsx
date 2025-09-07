import Game from "@/components/Game";

export default function Page() {
  return (
    <main className="text-slate-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6">Somali Alignment Game</h1>
      <Game />
    </main>
  );
}
