import Link from "next/link";
import { UniverseMark } from "@/components/UniverseMark";

export function UniverseHeader() {
  return (
    <header className="atlas-mast">
      <a className="atlas-skip" href="#main-content">Skip to content</a>
      <div className="atlas-mast-inner">
        <Link className="atlas-brand" href="/" aria-label="PepUniverse home">
          <UniverseMark />
          <span>PepUniverse</span>
        </Link>
        <nav aria-label="Site navigation">
          <Link href="/#worlds-map">Worlds</Link>
          <Link href="/#mission">Mission</Link>
        </nav>
      </div>
    </header>
  );
}
