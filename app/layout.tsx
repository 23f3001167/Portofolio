import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import { profile } from "@/data/profile";
import "@fontsource/space-grotesk/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: profile.shortName + " | " + profile.title,
    template: "%s | " + profile.shortName,
  },
  description:
    "Projects and research by Malireddy Thanoj Kumar in applied AI, computer vision, financial forecasting and full-stack engineering",
  authors: [{ name: profile.name }],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <footer className="container">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <Link href="#top">Back to top</Link>
        </footer>
      </body>
    </html>
  );
}
