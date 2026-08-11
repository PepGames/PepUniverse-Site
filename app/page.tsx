import type { Metadata } from "next";
import { OrbitalSystem } from "@/components/OrbitalSystem";
import { StarField } from "@/components/StarField";
import { UniverseFooter } from "@/components/UniverseFooter";
import { UniverseHeader } from "@/components/UniverseHeader";
import { orderedDivisions } from "@/data/divisions";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <UniverseHeader />
      <section className="gateway-hero" aria-labelledby="universe-title">
        <StarField />
        <div className="hero-kicker"><span>EST. 2026</span><span>PENNSYLVANIA</span></div>
        <div className="gateway-copy">
          <p className="eyebrow">A GROWING CREATIVE NETWORK</p>
          <h1 id="universe-title"><span>PEP</span><span>UNIVERSE</span></h1>
          <p className="gateway-intro">Three Paths. One growing universe for independent music, games, and media.</p>
          <a className="primary-link" href="#worlds">Choose a world <span aria-hidden="true">↓</span></a>
        </div>
        <OrbitalSystem />
      </section>

      <section className="worlds" id="worlds" aria-labelledby="worlds-title">
        <div className="worlds-heading"><p className="eyebrow">THE NETWORK</p><h2 id="worlds-title">Choose your path.</h2></div>
        <div className="division-grid">
          {orderedDivisions.map((division) => {
            const content = <><div className="division-top"><span>0{division.order}</span><span>{division.status === "active" ? "Enter" : "Future"}</span></div><div><p className="eyebrow">{division.eyebrow}</p><h3>{division.name}</h3></div><span className="division-action">{division.status === "active" ? "Visit world ↗" : "Still forming"}</span></>;
            return division.status === "active" ? (
              <a className={`division-card division-${division.id}`} href={division.destination} key={division.id} aria-label={`Visit ${division.name} (opens in a new tab)`} target="_blank" rel="noopener noreferrer">{content}</a>
            ) : (
              <article className={`division-card division-${division.id} is-future`} key={division.id} aria-label={`${division.name}, still forming`}>{content}</article>
            );
          })}
        </div>
      </section>

      <section className="vision" id="vision" aria-labelledby="mission-title">
        <p className="eyebrow">THE MISSION</p>
        <h2 id="mission-title">Uplifting independent voices,<br />from one to many.</h2>
      </section>
      <UniverseFooter />
    </main>
  );
}
