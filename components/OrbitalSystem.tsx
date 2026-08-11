type World = {
  id: "music" | "games" | "media";
  name: string;
  detail: string;
  action: string;
  destination?: string;
};

const worlds: readonly World[] = [
  { id: "music", name: "PepMusic", detail: "Independent music", action: "Visit world", destination: "https://music.pepuniverse.com" },
  { id: "games", name: "PepGames", detail: "Original games", action: "Visit world", destination: "https://games.pepuniverse.com" },
  { id: "media", name: "PepMedia", detail: "Independent media", action: "Still forming" },
];

function PlanetContent({ world }: { world: (typeof worlds)[number] }) {
  return (
    <>
      <span className="planet-body" aria-hidden="true" />
      <span className="planet-tooltip" id={`planet-tooltip-${world.id}`} role="tooltip">
        <strong>{world.name}</strong><span>{world.detail}</span><small>{world.action}{world.destination ? " ↗" : ""}</small>
      </span>
    </>
  );
}

export function OrbitalSystem() {
  return (
    <nav className="orbital-system" aria-label="PepUniverse worlds">
      <span className="energy-core" aria-hidden="true">
        <span className="energy-grid grid-latitude-a" /><span className="energy-grid grid-latitude-b" />
        <span className="energy-grid grid-longitude-a" /><span className="energy-grid grid-longitude-b" />
      </span>
      <span className="world-orbit orbit-music" aria-hidden="true" /><span className="world-orbit orbit-games" aria-hidden="true" /><span className="world-orbit orbit-media" aria-hidden="true" />
      {worlds.map((world) => world.destination ? (
        <a className={`world-planet planet-${world.id}`} href={world.destination} key={world.id} target="_blank" rel="noopener noreferrer" aria-describedby={`planet-tooltip-${world.id}`} aria-label={`${world.name}, ${world.detail}, visit world (opens in a new tab)`}>
          <PlanetContent world={world} />
        </a>
      ) : (
        <span className={`world-planet planet-${world.id} is-forming`} key={world.id} tabIndex={0} aria-describedby={`planet-tooltip-${world.id}`} aria-label={`${world.name}, ${world.detail}, still forming`}>
          <PlanetContent world={world} />
        </span>
      ))}
    </nav>
  );
}
