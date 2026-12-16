import type { Race } from "@/lib/race-data";

export default function RaceResult({ race }: { race: Race }) {
  if (race.result === "DNS") {
    return <abbr title="Did not start" className="no-underline">DNS</abbr>;
  }

  return (
    <>
      {race.result}
      {race.resultNote && (
        <span className="block mt-1 font-mono text-[11px] font-semibold leading-tight tracking-[0.12em]">
          {race.resultNote}
        </span>
      )}
    </>
  );
}
