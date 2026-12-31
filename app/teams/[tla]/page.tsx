import { notFound } from "next/navigation";
import Card from "@/components/ui/Card";
import StandingsCard from "@/components/team/StandingsCard";
import HeroCard from "@/components/team/HeroCard";
import { getStandings } from "@/lib/football";
import { getTeamColour } from "@/lib/teamColours";

export async function generateStaticParams() {
  const table = await getStandings("PL");
  return table.map((row) => ({ tla: row.team.tla }));
}

export default async function TeamPage({ params }: PageProps<"/teams/[tla]">) {
  const { tla } = await params;
  const table = await getStandings("PL");

  if (!table.some((row) => row.team.tla === tla)) notFound();

  return (
        <div
        className="grid grid-cols-1 gap-4 xl:grid-cols-4 pt-6"
        style={{ "--team": getTeamColour(tla) } as React.CSSProperties}
        >
        {/* Page glow */}
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-220 bg-linear-to-b from-(--team)/60 to-transparent"
        />
        {/* Left column */}
        <div className="flex flex-col gap-4">
          <Card className="min-h-96">Top Performing players</Card>
          <Card className="min-h-64">Fan poll</Card>
        </div>
  
        {/* Middle column */}
        <div className="order-first flex flex-col gap-4 xl:order-none xl:col-span-2">
          <HeroCard tla={tla} />
          <StandingsCard tla={tla} />
        </div>
  
        {/* Right column */}
        <div className="flex flex-col gap-4">
          <Card className="min-h-96">Upcoming fixtures</Card>
          <Card className="min-h-64">Team comparison</Card>
        </div>
      </div>
    );
}