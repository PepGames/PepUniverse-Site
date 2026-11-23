import type { Metadata } from "next";
import { UniverseFooter } from "@/components/UniverseFooter";
import { UniverseHeader } from "@/components/UniverseHeader";

export const metadata: Metadata = {
  title: "Terms | PepUniverse",
  description: "PepUniverse website terms.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <UniverseHeader />
      <main id="main-content" tabIndex={-1} className="atlas-policy">
        <article>
          <header>
            <h1>Terms</h1>
            <p>Last updated <time dateTime="2026-08-07">August 7, 2026</time></p>
          </header>
          <h2>Informational gateway</h2>
          <p>PepUniverse is currently a gateway to Pep&apos;s independent creative projects and a description of their long-term direction. Future concepts are not presented as existing legal companies or operating services.</p>
          <h2>Creative property</h2>
          <p>Unless otherwise stated, original branding, artwork, writing, music, games, and other creative material are protected by applicable copyright law. This site does not grant permission for commercial reuse.</p>
          <h2>External destinations</h2>
          <p>PepMusic, PepGames, streaming services, stores, and other linked websites operate independently and may apply their own terms.</p>
          <h2>No warranties</h2>
          <p>The gateway is provided as available. Destinations and project information may change as the PepUniverse vision develops.</p>
          <h2>Contact</h2>
          <p>An official legal contact will be added when PepUniverse business email addresses are established.</p>
        </article>
      </main>
      <UniverseFooter />
    </>
  );
}
