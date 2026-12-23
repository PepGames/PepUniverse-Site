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
            <p>Effective <time dateTime="2026-12-23">December 23, 2026</time>. We post changes here with a new effective date.</p>
          </header>
          <h2>Site access</h2>
          <p>Our hosting and security providers may process your IP address, browser details, requested pages and access times to deliver and protect this site.</p>
          <h2>Other sites</h2>
          <p>This notice covers pepuniverse.com. When you follow a link to PepMusic, PepGames or another site, that site’s privacy practices apply.</p>
        </article>
      </main>
      <UniverseFooter />
    </>
  );
}
