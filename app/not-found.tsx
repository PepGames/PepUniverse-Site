import type { Metadata } from "next";
import Link from "next/link";
import { UniverseFooter } from "@/components/UniverseFooter";
import { UniverseHeader } from "@/components/UniverseHeader";
export const metadata: Metadata = {
  title: "Page not found | PepUniverse",
  description: "The requested page is not part of the current PepUniverse gateway.",
  robots: { index: false, follow: false },
};
export default function NotFound() { return <main><UniverseHeader /><section className="not-found"><p className="eyebrow">404 · DEEP SPACE</p><h1>This world is not on the map.</h1><p>The page you requested is outside the current PepUniverse.</p><Link href="/">Return to the gateway</Link></section><UniverseFooter /></main>; }
