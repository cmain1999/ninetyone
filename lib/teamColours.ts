const teamColours: Record<string, string> = {
  ARS: "#EF0107",
  AVL: "#95295A",
  BOU: "#DA291C",
  BRE: "#E30613",
  BHA: "#0057B8",
  CHE: "#1E4FD8",
  COV: "#59A9E0",
  CRY: "#7A3FF2",
  EVE: "#2449C9",
  FUL: "#D4D4D8",
  HUL: "#F5A12D",
  IPS: "#3A64C8",
  LEE: "#FFCD00",
  LIV: "#C8102E",
  MCI: "#6CABDD",
  MUN: "#DA020E",
  NEW: "#94A3B8",
  NOT: "#DD0000",
  SUN: "#EB172B",
  TOT: "#3B5BDB",
};

export function getTeamColour(tla: string) {
  return teamColours[tla] ?? "#4169e8";
}