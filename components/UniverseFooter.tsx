import Link from "next/link";
import { UniverseMark } from "@/components/UniverseMark";
import { orderedDivisions } from "@/data/divisions";

export function UniverseFooter() {
  return (
    <footer className="atlas-footer">
      <div className="atlas-footer-inner">
        <Link href="/" className="atlas-copyright" aria-label="PepUniverse home">
          <UniverseMark />
          <small>© 2026 PepUniverse</small>
        </Link>
        <nav className="atlas-network" aria-label="PepUniverse network">
          {orderedDivisions.map(division => division.status === "active" ? (
            <a key={division.id} href={division.destination} target="_blank" rel="noopener noreferrer"
              aria-label={`${division.name} (opens in a new tab)`}>
              {division.name} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            <span key={division.id}>{`${division.name} · Still forming`}</span>
          ))}
        </nav>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
