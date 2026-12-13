import Link from "next/link";

export const metadata = {
  title: "Offline — Daniyal Ali",
  description: "You are offline. Reconnect to explore the full portfolio.",
};

export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
      <p className="hud-label">Connection unavailable</p>
      <h1 className="section-title mt-4">You are offline.</h1>
      <p className="mt-6 text-muted">The network is unavailable right now. You can retry when your connection returns; the portfolio shell may remain available if it was cached on this device.</p>
      <Link href="/" className="brut-btn brut-btn-primary mt-8 w-fit">Return to portfolio</Link>
    </main>
  );
}
