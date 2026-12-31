"use client";

import { useParams, useRouter } from "next/navigation";


type TeamSelectProps = {
    teams: { tla: string; name: string }[];
};

export default function TeamSelect({ teams }: TeamSelectProps) {
    const router = useRouter();
    const { tla } = useParams<{ tla: string }>();

    return (
    <select
      aria-label="Choose a team"
      value={tla ?? ""}
      onChange={(event) => router.push(`/teams/${event.target.value}`)}
      className="ml-auto rounded-lg border border-border bg-card px-4 py-2 text-foreground"
    >
      <option value="" disabled>
        Choose a team
      </option>
      {teams.map((team) => (
        <option key={team.tla} value={team.tla}>
          {team.name}
        </option>
      ))}
    </select>
  );
}