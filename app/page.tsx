import Card from "@/components/ui/Card";

export default function Home() {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-4 pt-6">
      {/* Left column */}
      <div className="flex flex-col gap-4">
        <Card className="min-h-96">Top Performing players</Card>
        <Card className="min-h-64">Fan poll</Card>
      </div>

      {/* Middle column */}
      <div className="order-first flex flex-col gap-4 xl:order-none xl:col-span-2">
        <Card className="flex min-h-80 flex-col justify-end bg-linear-to-b from-accent/40 to-card">
          <h1 className="text-3xl font-semibold">Arsenal</h1>
        </Card>
        <Card className="min-h-56">Match highlights</Card>
        <Card className="min-h-80">League Standings</Card>
      </div>

      {/* Right column */}
      <div className="flex flex-col gap-4">
        <Card className="min-h-96">Upcoming fixtures</Card>
        <Card className="min-h-64">Team comparison</Card>
      </div>
    </div>
  );
}