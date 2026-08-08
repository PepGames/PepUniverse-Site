import type { Metadata } from "next";
import { UniverseFooter } from "@/components/UniverseFooter";
import { UniverseHeader } from "@/components/UniverseHeader";
import { orderedDivisions } from "@/data/divisions";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <UniverseHeader />
      <section className="gateway-hero" aria-labelledby="universe-title">
        <div className="star-field" aria-hidden="true" />
        <div className="hero-kicker"><span>EST. 2026</span><span>PENNSYLVANIA</span></div>
        <div className="gateway-copy">
          <p className="eyebrow">A GROWING CREATIVE NETWORK</p>
          <h1 id="universe-title"><span>PEP</span><span>UNIVERSE</span></h1>
          <p className="gateway-intro">Three paths. One growing universe for independent music, original games, and a future media vision.</p>
          <a className="primary-link" href="#worlds">Choose a world <span aria-hidden="true">↓</span></a>
        </div>
        <div className="system-mark" aria-hidden="true"><span className="system-core">P</span><span className="system-ring ring-a" /><span className="system-ring ring-b" /><span className="system-moon moon-a" /><span className="system-moon moon-b" /></div>
      </section>

      <section className="worlds" id="worlds" aria-labelledby="worlds-title">
        <div className="worlds-heading"><p className="eyebrow">THE NETWORK</p><h2 id="worlds-title">Choose your path.</h2><p>Each world begins with original work by Pep and is designed to grow from there.</p></div>
        <div className="division-grid">
          {orderedDivisions.map((division) => {
            const content = <><div className="division-top"><span>0{division.order}</span><span>{division.status === "active" ? "Enter" : "Future"}</span></div><div><p className="eyebrow">{division.eyebrow}</p><h3>{division.name}</h3><p>{division.description}</p></div><span className="division-action">{division.status === "active" ? "Visit world ↗" : "Still forming"}</span></>;
            return division.status === "active" ? (
              <a className={`division-card division-${division.id}`} href={division.destination} key={division.id} aria-label={`Visit ${division.name} (opens in a new tab)`} target="_blank" rel="noopener noreferrer">{content}</a>
            ) : (
              <article className={`division-card division-${division.id} is-future`} key={division.id} aria-label={`${division.name}, future project`}>{content}</article>
            );
          })}
        </div>
      </section>

      <section className="vision" id="vision">
        <p className="eyebrow">THE LONG VIEW</p><h2>Start personal.<br />Build something larger.</h2>
        <div className="vision-copy"><p>PepUniverse is the umbrella vision connecting PepMusic, PepGames, and the future PepMedia. Today, it is a home for Pep&apos;s independent creative work.</p><p>Over time, each world can grow into its own focused organization. Until then, this gateway keeps the vision clear without pretending every part already exists.</p></div>
      </section>
      <UniverseFooter />
    </main>
  );
}
