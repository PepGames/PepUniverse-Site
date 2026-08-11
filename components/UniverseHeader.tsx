import Link from "next/link";
import { UniverseMark } from "@/components/UniverseMark";

export function UniverseHeader() {
  return (
    <header className="universe-header">
      <Link className="universe-brand" href="/" aria-label="PepUniverse home">
        <UniverseMark />
        <span>PEPUNIVERSE</span>
      </Link>
      <nav aria-label="Site navigation">
        <a href="#worlds">Explore</a><a href="#vision">Mission</a>
      </nav>
    </header>
  );
}
