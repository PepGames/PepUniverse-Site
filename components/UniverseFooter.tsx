import Link from "next/link";
import { UniverseMark } from "@/components/UniverseMark";

export function UniverseFooter() {
  return (
    <footer>
      <Link className="universe-brand" href="/" aria-label="PepUniverse home"><UniverseMark /><span>PEPUNIVERSE</span></Link>
      <nav className="network-links" aria-label="PepUniverse network">
        <a href="https://music.pepuniverse.com" target="_blank" rel="noopener noreferrer">PepMusic ↗</a>
        <a href="https://games.pepuniverse.com" target="_blank" rel="noopener noreferrer">PepGames ↗</a>
        <span aria-label="PepMedia, still forming">PepMedia · Still forming</span>
      </nav>
      <nav className="legal-links" aria-label="Legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
      <p>© 2026 PepUniverse. A growing independent creative network.</p>
    </footer>
  );
}
