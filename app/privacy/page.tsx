import type { Metadata } from "next";
import { UniverseFooter } from "@/components/UniverseFooter";
import { UniverseHeader } from "@/components/UniverseHeader";

export const metadata: Metadata = {
  title: "Privacy | PepUniverse",
  description: "PepUniverse privacy notice.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <UniverseHeader />
      <main id="main-content" tabIndex={-1} className="atlas-policy">
        <article>
          <header>
            <h1>Privacy</h1>
            <p>Last updated <time dateTime="2026-08-07">August 7, 2026</time></p>
          </header>
          <h2>What this site collects</h2>
          <p>PepUniverse does not currently provide accounts, forms, purchases, advertising, or optional analytics and does not intentionally collect personal information directly from visitors.</p>
          <h2>Hosting and security records</h2>
          <p>Hosting, DNS, and security providers may process standard technical records such as IP addresses, browser information, requested pages, and timestamps to deliver and protect the site.</p>
          <h2>Connected worlds</h2>
          <p>PepMusic, PepGames, and external platforms may publish their own notices when their features differ. Third-party destinations control their own privacy practices after you follow a link.</p>
          <h2>Future features</h2>
          <p>This notice will be revised before PepUniverse adds accounts, email collection, embedded services, optional analytics, or other features that collect visitor information.</p>
          <h2>Contact</h2>
          <p>An official privacy contact will be added when PepUniverse business email addresses are established.</p>
        </article>
      </main>
      <UniverseFooter />
    </>
  );
}
