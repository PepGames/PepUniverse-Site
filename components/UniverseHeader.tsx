import Link from "next/link";

export function UniverseHeader() {
  return (
    <header className="universe-header">
      <Link className="universe-brand" href="/" aria-label="PepUniverse home">
        <span className="brand-orbit" aria-hidden="true"><span /></span>
        <span>PEPUNIVERSE</span>
      </Link>
      <nav aria-label="Site navigation">
        <a href="#worlds">Explore</a><a href="#vision">Vision</a>
      </nav>
    </header>
  );
}
