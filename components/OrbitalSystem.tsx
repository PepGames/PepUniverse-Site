import { orderedDivisions } from "@/data/divisions";
import "@/app/atlas-orbits.css";

export function OrbitalSystem() {
  return (
    <nav className="atlas-map" id="worlds-map" aria-label="Choose a world from the orbital map" tabIndex={-1}>
      <span className="atlas-core" aria-hidden="true" />
      {orderedDivisions.map((world) => {
        const active = world.status === "active";
        const label = (
          <>
            <span className="atlas-planet" aria-hidden="true" />
            <span className="atlas-world-label">
              <b>{world.name}</b>
              {active ? <span className="atlas-world-arrow" aria-hidden="true">↗</span> : <small>Still forming</small>}
            </span>
          </>
        );
        return (
          <div className="atlas-orbit" data-world={world.id} key={world.id}>
            <span className="atlas-orbit-line" aria-hidden="true" />
            <span className="atlas-node">
              {active ? (
                <a className="atlas-destination" href={world.destination} target="_blank" rel="noopener noreferrer"
                  aria-label={`${world.name}, ${world.eyebrow.toLowerCase()} (opens in a new tab)`}>
                  {label}
                </a>
              ) : <span className="atlas-destination">{label}</span>}
            </span>
          </div>
        );
      })}
    </nav>
  );
}
