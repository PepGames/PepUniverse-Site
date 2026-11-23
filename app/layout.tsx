import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./atlas-chrome.css";

const description = "Three Paths. One growing universe for independent music, games, and media.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pepuniverse.com"),
  title: "PepUniverse | Independent Music, Games, and Media",
  description,
  openGraph: {
    title: "PepUniverse | Independent Music, Games, and Media",
    description,
    type: "website",
    siteName: "PepUniverse",
    url: "/",
    images: [{ url: "/og.png", width: 1536, height: 1024, alt: "PepUniverse — independent music, games, and media" }],
  },
  twitter: { card: "summary_large_image", title: "PepUniverse | Independent Music, Games, and Media", description, images: ["/og.png"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#07171e" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
