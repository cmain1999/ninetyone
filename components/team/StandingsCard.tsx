import Card from "@/components/ui/Card";
import StandingsTable from "@/components/team/StandingsTable";
import { getStandings } from "@/lib/football";

type StandingsCardProps = {
  tla: string;
};

export default async function StandingsCard({ tla }: StandingsCardProps) {
  const table = await getStandings("PL");

  return (
    <Card>
      <h2 className="font-semibold">League Standings</h2>
      <span className="mb-3 block text-sm text-muted">Premier League</span>
      <StandingsTable table={table} selectedTla={tla} />
    </Card>
  );
}