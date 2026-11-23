import type { Metadata } from "next";
import { OrbitalSystem } from "@/components/OrbitalSystem";
import { StarField } from "@/components/StarField";
import { UniverseFooter } from "@/components/UniverseFooter";
import { UniverseHeader } from "@/components/UniverseHeader";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <UniverseHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="atlas-hero" aria-labelledby="universe-title">
          <StarField />
          <div className="atlas-stage">
            <div className="atlas-title">
              <h1 id="universe-title">Pep<span>Universe</span></h1>
              <p>Independent music, games, and media.</p>
              <a className="atlas-choose" href="#worlds-map">
                Choose a planet <span aria-hidden="true">↘</span>
              </a>
            </div>
            <div className="atlas-worlds" id="worlds">
              <OrbitalSystem />
            </div>
          </div>
        </section>

        <section className="atlas-mission" id="vision" aria-labelledby="mission">
          <h2 id="mission" tabIndex={-1}>Our mission</h2>
          <p>Uplifting independent voices, from one to many.</p>
        </section>
      </main>
      <UniverseFooter />
    </>
  );
}
