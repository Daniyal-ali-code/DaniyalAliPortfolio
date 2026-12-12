import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/profile";
import { SettingsProvider } from "@/lib/settings";

const siteUrl = "https://daniyal-ali.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — Computer Science Undergraduate & Software Developer`,
  description: profile.intro,
  keywords: ["Daniyal Ali", "Software Developer", "Computer Science", "Karachi", "Full-Stack", "Portfolio"],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — ${profile.handle}`,
    description: profile.intro,
    url: siteUrl,
    siteName: profile.handle,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: profile.name, description: profile.intro },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0c0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-lime focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
