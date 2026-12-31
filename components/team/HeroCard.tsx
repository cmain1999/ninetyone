import Image from "next/image";
import Card from "@/components/ui/Card";
import { getStandings } from "@/lib/football";
import { getStadium } from "@/lib/stadiums";


type HeroCardProps = {
    tla: string;
}

export default async function HeroCard({ tla }: HeroCardProps) {
    const table = await getStandings("PL");
    const team = table.find((row) => row.team.tla === tla)?.team;
    const stadium = getStadium(tla);

    return ( 
        <Card className="relative flex min-h-110 flex-col justify-end overflow-hidden">
            <Image
                src={stadium.image}
                alt={stadium.name}
                fill
                preload
                sizes="(min-width: 1280px) 50vw, 100vw"
                className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-card via-card/40 to-transparent" />

            <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-(--team)/7 to-transparent"
            />

            {team && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                        src={team.crest}
                        alt={team.name}
                        width={168}
                        height={168}
                        className="size-42 object-contain"
                    />
                </div>
            )}

            <div className="relative">
                <h1 className="text-3xl font-semibold">{team?.shortName ?? tla}</h1>
                <p className="text-sm text-white/80">{stadium.name}</p>
                {stadium.credit && (
                <p className="mt-3 text-xs text-white/80">
                    Photo: {stadium.credit.author} / Wikimedia Commons /{" "}
                    <a href={stadium.credit.url} className="underline">
                    {stadium.credit.licence}
                    </a>
                </p>
                )}
            </div>
        </Card>
    );
}
