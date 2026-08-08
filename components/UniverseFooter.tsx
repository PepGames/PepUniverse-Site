import Link from "next/link";

export function UniverseFooter() {
  return (
    <footer>
      <Link className="universe-brand" href="/" aria-label="PepUniverse home"><span className="brand-orbit" aria-hidden="true"><span /></span><span>PEPUNIVERSE</span></Link>
      <nav aria-label="PepUniverse network">
        <a href="https://music.pepuniverse.com" target="_blank" rel="noopener noreferrer">PepMusic ↗</a>
        <a href="https://games.pepuniverse.com" target="_blank" rel="noopener noreferrer">PepGames ↗</a>
        <span aria-label="PepMedia, coming later">PepMedia · Future</span>
      </nav>
      <nav className="legal-links" aria-label="Legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
      <p>© 2026 PepUniverse. A growing independent creative network.</p>
    </footer>
  );
}
