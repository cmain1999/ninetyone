import { Suspense } from "react";
import TeamSelect from "@/components/layout/TeamSelect";
import { getStandings } from "@/lib/football";

export default async function TopBar() {
  const table = await getStandings("PL");
  const teams = table
    .map((row) => ({ tla: row.team.tla, name: row.team.shortName }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b border-border bg-raised px-4 sm:gap-6 sm:px-6 lg:px-8">
      <Suspense fallback={null}>
        <TeamSelect teams={teams} />
      </Suspense>
    </header>
  );
}