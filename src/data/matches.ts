export interface NextMatch {
  team: "1A" | "1B";
  date: string; // e.g. "Sa, 29.03.2026"
  time: string; // e.g. "15:00"
  home: string;
  away: string;
  location: "Heim" | "Auswärts";
  league: string;
}

// Edit this file to update next matches shown on homepage
export const nextMatches: NextMatch[] = [
  {
    team: "1A",
    date: "Sa, 29.03.2026",
    time: "15:00",
    home: "PSV Groß Umstadt",
    away: "Gegner wird aktualisiert",
    location: "Heim",
    league: "Kreisliga B"
  },
  {
    team: "1B",
    date: "So, 30.03.2026",
    time: "13:00",
    home: "PSV Groß Umstadt II",
    away: "Gegner wird aktualisiert",
    location: "Heim",
    league: "Kreisliga C"
  }
];
