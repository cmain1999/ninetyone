import { cacheLife } from 'next/cache';

export type StandingRow = {
    position: number;
    team: { id: number; name: string; shortName: string; tla: string; crest: string };
    playedGames: number;
    won: number;
    draw: number;
    lost: number;
    goalDifference: number;
    points: number;
}

export async function getStandings(competitionId: string): Promise<StandingRow[]> {
    "use cache";
    cacheLife('hours');

    const res = await fetch(`https://api.football-data.org/v4/competitions/${competitionId}/standings`, 
        { headers: {'X-Auth-Token': process.env.FOOTBALL_DATA_API_KEY || ''} }
    );

    if (!res.ok) {
        throw new Error(`Failed to fetch standings for competition ${competitionId}`);
    }

    const data = await res.json();
    return data.standings[0].table;
}
