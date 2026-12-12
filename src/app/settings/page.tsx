import type { Metadata } from "next";
import Shell from "@/components/Shell";
import SettingsPanel from "@/components/SettingsPanel";

export const metadata: Metadata = {
  title: "Settings — Daniyal Ali",
  description: "Sound, music, effects and motion preferences for the portfolio.",
  robots: { index: false, follow: true },
};

export default function SettingsPage() {
  return (
    <Shell skipBoot base="/">
      <SettingsPanel />
    </Shell>
  );
}
