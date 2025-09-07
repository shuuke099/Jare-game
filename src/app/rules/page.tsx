export default function RulesPage() {
return (
<main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-6">
<div className="max-w-3xl mx-auto space-y-4">
<h1 className="text-2xl font-bold">Rules of Play</h1>
<ol className="list-decimal pl-6 space-y-3 text-slate-200/90">
<li>
<strong>Setup Phase (Placement):</strong> Players alternate placing one stone on any empty position. If a player forms 3-in-a-row during placement, they earn first-move advantage for the movement phase. Continue until all 24 positions are filled.
</li>
<li>
<strong>Removal After Placement:</strong> After placement, both players remove exactly one opponent stone (A removes one B, then B removes one A).
</li>
<li>
<strong>Movement Phase:</strong> Players take turns sliding one of their stones to an adjacent connected position. Whenever a player forms 3-in-a-row, they immediately remove one opponent stone.
</li>
<li>
<strong>Special "Stuck" Rule:</strong> If a player has no legal moves, they must perform an <em>unblock</em> move that does not create a 3-in-a-row, solely to free space for the opponent.
</li>
<li>
<strong>Winning:</strong> The game continues until a player has all stones removed or has too few stones to ever form 3-in-a-row.
</li>
</ol>
</div>
</main>
);
}