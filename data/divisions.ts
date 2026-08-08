export type DivisionStatus = "active" | "future";

export type Division = {
  id: "music" | "games" | "media";
  name: string;
  status: DivisionStatus;
  destination?: string;
  description: string;
  eyebrow: string;
  order: number;
};

export const divisions: Division[] = [
  {
    id: "music",
    name: "PepMusic",
    status: "active",
    destination: "https://music.pepuniverse.com",
    eyebrow: "INDEPENDENT MUSIC",
    description: "The official home of Pep's music: new releases, the archive, lyrics, and the stories behind each project.",
    order: 1,
  },
  {
    id: "games",
    name: "PepGames",
    status: "active",
    destination: "https://games.pepuniverse.com",
    eyebrow: "ORIGINAL GAMES",
    description: "Games, development projects, and the future home of original PepGames worlds.",
    order: 2,
  },
  {
    id: "media",
    name: "PepMedia",
    status: "future",
    eyebrow: "FUTURE MEDIA",
    description: "A long-term vision for independent reporting and a wider range of voices. Not yet an operating publication.",
    order: 3,
  },
];

function validateDivisions(items: Division[]) {
  const ids = new Set<string>();
  const orders = new Set<number>();
  const errors: string[] = [];
  for (const item of items) {
    if (ids.has(item.id)) errors.push(`${item.name}: duplicate id`);
    if (orders.has(item.order)) errors.push(`${item.name}: duplicate order`);
    ids.add(item.id);
    orders.add(item.order);
    if (item.status === "active" && !item.destination) errors.push(`${item.name}: active divisions require a destination`);
    if (item.status === "future" && item.destination) errors.push(`${item.name}: future divisions must not expose a destination`);
    if (item.destination) {
      try {
        if (new URL(item.destination).protocol !== "https:") errors.push(`${item.name}: destination must use HTTPS`);
      } catch {
        errors.push(`${item.name}: malformed destination`);
      }
    }
  }
  if (errors.length) throw new Error(`Invalid PepUniverse divisions:\n${errors.join("\n")}`);
}

validateDivisions(divisions);
export const orderedDivisions = [...divisions].sort((a, b) => a.order - b.order);
