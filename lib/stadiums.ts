type Stadium = {
  name: string;
  image: string;
  credit?: { author: string; licence: string; url: string };
};

const BY_2 = { licence: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" };
const BY_4 = { licence: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" };
const BY_SA_2 = { licence: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" };
const BY_SA_3 = { licence: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" };
const BY_SA_4 = { licence: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };
const CC0 = { licence: "CC0", url: "https://creativecommons.org/publicdomain/zero/1.0/" };

const stadiums: Record<string, Stadium> = {
  ARS: { name: "Emirates Stadium", image: "/stadiums/01-Arsenal.jpg", credit: { author: "Ank Kumar", ...BY_SA_4 } },
  AVL: { name: "Villa Park", image: "/stadiums/02-Aston-Villa.jpg", credit: { author: "Daniel from Glasgow", ...BY_2 } },
  BOU: { name: "Vitality Stadium", image: "/stadiums/03-Bournemouth.jpg", credit: { author: "Egghead06", ...BY_SA_4 } },
  BRE: { name: "Gtech Community Stadium", image: "/stadiums/04-Brentford.jpg", credit: { author: "Jim Linwood", ...BY_2 } },
  BHA: { name: "Amex Stadium", image: "/stadiums/05-Brighton.jpg", credit: { author: "Hassocks5489", ...CC0 } },
  CHE: { name: "Stamford Bridge", image: "/stadiums/06-Chelsea.jpg", credit: { author: "Konstantinos Pagiavlas", ...BY_2 } },
  COV: { name: "Coventry Building Society Arena", image: "/stadiums/07-Coventry-City.jpg", credit: { author: "Tam", ...BY_SA_2 } },
  CRY: { name: "Selhurst Park", image: "/stadiums/08-Crystal-Palace.jpg", credit: { author: "BillyBatty", ...BY_SA_3 } },
  EVE: { name: "Hill Dickinson Stadium", image: "/stadiums/09-Everton.jpg", credit: { author: "Tomsk Toffee", ...BY_4 } },
  FUL: { name: "Craven Cottage", image: "/stadiums/10-Fulham.jpg", credit: { author: "Timmy96", ...CC0 } },
  HUL: { name: "MKM Stadium", image: "/stadiums/11-Hull-City.jpg", credit: { author: "Kai Connell", ...BY_4 } },
  IPS: { name: "Portman Road", image: "/stadiums/12-Ipswich-Town.jpg", credit: { author: "James Cracknell", ...BY_SA_4 } },
  LEE: { name: "Elland Road", image: "/stadiums/13-Leeds-United.jpg", credit: { author: "wjarrettc (Flickr)", ...BY_2 } },
  LIV: { name: "Anfield", image: "/stadiums/14-Liverpool.jpg", credit: { author: "Daniel from Glasgow", ...BY_2 } },
  MCI: { name: "Etihad Stadium", image: "/stadiums/15-Manchester-City.jpg", credit: { author: "Little Savage", ...BY_SA_4 } },
  MUN: { name: "Old Trafford", image: "/stadiums/16-Manchester-United.jpg", credit: { author: "HonorTheKing", ...BY_SA_4 } },
  NEW: { name: "St James' Park", image: "/stadiums/17-Newcastle.jpg", credit: { author: "Steve F-E-Cameron (Merlin-UK)", ...BY_SA_3 } },
  NOT: { name: "City Ground", image: "/stadiums/18-Nottingham-Forest.jpg", credit: { author: "NottinghamNinja", ...BY_4 } },
  SUN: { name: "Stadium of Light", image: "/stadiums/19-Sunderland.jpg", credit: { author: "Tim Tregenza", ...BY_SA_3 } },
  TOT: { name: "Tottenham Hotspur Stadium", image: "/stadiums/20-Tottenham.jpg", credit: { author: "@cfcunofficial (Chelsea Debs) London", ...BY_SA_2 } },
};

const fallback: Stadium = { name: "Football stadium", image: "/stadiums/generic-stadium.jpg" };

export function getStadium(tla: string): Stadium {
  return stadiums[tla] ?? fallback;
}