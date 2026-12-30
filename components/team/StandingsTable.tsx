"use client";

import { useEffect, useRef } from "react";
import type { StandingRow } from "@/lib/football";

const columns = "grid grid-cols-[2rem_1fr_repeat(6,2.5rem)] items-center gap-2 px-3";

type StandingsTableProps = {
    table: StandingRow[];
    selectedTla: string;
};

export default function StandingsTable ({table, selectedTla}: StandingsTableProps) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const selectedRowRef = useRef<HTMLLIElement>(null);

    useEffect(() => {
        const box = scrollRef.current;
        const header = headerRef.current;
        const row = selectedRowRef.current;

        if (!box || !header || !row) return;

        const visibleheight = box.clientHeight - header.offsetHeight;
        box.scrollTop = 
            row.offsetTop - header.offsetHeight - ( visibleheight - row.offsetHeight ) / 2;
    }, []);

    return (
        <div ref={scrollRef} className="relative max-h-58 flex-col overflow-y-auto scrollbar-subtle">
            <div
                ref={headerRef}
                className={`${columns} sticky top-0 z-10 h-8 bg-card text-sm text-muted`}
            >
                <span>Pos</span>
                <span>Team</span>
                <span className="text-right">P</span>
                <span className="text-right">W</span>
                <span className="text-right">D</span>
                <span className="text-right">L</span>
                <span className="text-right">GD</span>
                <span className="text-right">Pts</span>
            </div>
            <ul>
        {table.map((row) => {
          const isSelected = row.team.tla === selectedTla;

          return (
            <li
              key={row.team.id}
              ref={isSelected ? selectedRowRef : undefined}
              className={`${columns} h-10 rounded-lg ${isSelected ? "bg-accent/30" : ""}`}
            >
              <span className="text-muted">{row.position}</span>
              <span className="truncate">{row.team.shortName}</span>
              <span className="text-right text-muted">{row.playedGames}</span>
              <span className="text-right text-muted">{row.won}</span>
              <span className="text-right text-muted">{row.draw}</span>
              <span className="text-right text-muted">{row.lost}</span>
              <span className="text-right text-muted">{row.goalDifference}</span>
              <span className="text-right font-semibold">{row.points}</span>
            </li>
          );
        })}
      </ul>
    </div>
    );
}