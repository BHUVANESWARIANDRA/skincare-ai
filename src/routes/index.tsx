import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader2, Stethoscope } from "lucide-react";
import { useEffect } from "react";

import { useSession } from "@/hooks/useSession";
import { readStoredLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkinCare AI — Voice-guided AI skin health screening" },
      {
        name: "description",
        content:
          "Start your AI-powered skin health check in Telugu, Hindi or English. Simple, voice-guided and made for everyone.",
      },
      { property: "og:title", content: "SkinCare AI — Voice-guided AI skin health screening" },
      {
        property: "og:description",
        content: "Sign in or create your SkinCare AI account in your own language.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const { session, loading } = useSession();

  useEffect(() => {
    if (loading) return;
    if (!readStoredLanguage()) {
      navigate({ to: "/language", replace: true });
      return;
    }
    navigate({ to: session ? "/dashboard" : "/login", replace: true });
  }, [loading, session, navigate]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-gradient-soft px-6 text-center">
      <span className="grid size-16 place-items-center rounded-3xl bg-gradient-brand text-primary-foreground shadow-card">
        <Stethoscope className="size-9" aria-hidden="true" />
      </span>
      <h1 className="text-3xl font-bold text-foreground">SkinCare AI</h1>
      <Loader2 className="size-6 animate-spin text-primary" aria-hidden="true" />
      <p className="text-base text-muted-foreground">Loading…</p>
    </main>
  );
}
