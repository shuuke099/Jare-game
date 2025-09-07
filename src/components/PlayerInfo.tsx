import { colorFor } from "@/lib/helpers";

interface Props {
  aCount: number;
  bCount: number;
}

export default function PlayerInfo({ aCount, bCount }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <div className="flex items-center gap-2">
        <span
          className="inline-block w-3 h-3 rounded-full"
          style={{ background: colorFor("A") }}
        />{" "}
        Player A
      </div>
      <div className="flex items-center gap-2">
        <span
          className="inline-block w-3 h-3 rounded-full"
          style={{ background: colorFor("B") }}
        />{" "}
        Player B
      </div>
      <div>|</div>
      <div>A: {aCount} pieces</div>
      <div>B: {bCount} pieces</div>
    </div>
  );
}
