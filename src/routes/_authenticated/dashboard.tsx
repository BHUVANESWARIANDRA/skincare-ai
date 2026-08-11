import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Camera,
  FileText,
  HeartPulse,
  Hospital,
  LogOut,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { useEffect, useState } from "react";

import { LanguageSwitch } from "@/components/LanguageSwitch";
import { supabase } from "@/integrations/supabase/client";
import { useI18n } from "@/lib/i18n";
import { speak, stopSpeaking } from "@/lib/speech";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — SkinCare AI" },
      { name: "description", content: "Your SkinCare AI home for skin health screening." },
      { property: "og:title", content: "Dashboard — SkinCare AI" },
      { property: "og:description", content: "Your personal SkinCare AI screening dashboard." },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const { t, lang, setLang } = useI18n();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");

  useEffect(() => {
    let active = true;
    void (async () => {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;
      if (!user || !active) return;
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, preferred_language")
        .eq("id", user.id)
        .maybeSingle();
      if (!active) return;
      const displayName =
        profile?.full_name?.trim() ||
        (user.user_metadata['full_name'] as string | undefined) ||
        user.email?.split("@")[0] ||
        "";
      setName(displayName);
      const preferred = profile?.preferred_language;
      if (preferred === "en" || preferred === "te" || preferred === "hi") setLang(preferred);
    })();
    return () => {
      active = false;
    };
  }, [setLang]);

  const welcome = t("welcomeName", { name: name || "" });

  const handleSignOut = async () => {
    stopSpeaking();
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  };

  const upcoming = [
    { icon: Camera, label: "Skin photo check" },
    { icon: HeartPulse, label: "Symptom questions" },
    { icon: Hospital, label: "Nearby hospitals" },
    { icon: FileText, label: "Reports & history" },
  ];

  return (
    <main className="min-h-dvh bg-gradient-soft px-4 py-8 sm:px-6">
      <div className="mx-auto w-full max-w-3xl space-y-8">
        <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:flex-wrap sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground shadow-soft">
              <Stethoscope className="size-7" aria-hidden="true" />
            </span>
            <span className="truncate text-xl font-bold text-foreground sm:text-2xl">
              {t("appName")}
            </span>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            aria-label={t("signOut")}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-2xl border-2 border-input bg-card px-4 text-base font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            <LogOut className="size-5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{t("signOut")}</span>
          </button>
        </header>

        <section className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
          <div className="flex flex-col items-start gap-4">
            <Sparkles className="size-10 text-accent" aria-hidden="true" />
            <h1 className="text-2xl font-bold text-card-foreground sm:text-3xl">{welcome}</h1>
            <p className="text-base text-muted-foreground sm:text-lg">{t("dashboardHint")}</p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => speak(welcome, lang)}
                className="inline-flex min-h-12 items-center gap-2 rounded-2xl bg-secondary px-5 text-base font-semibold text-secondary-foreground shadow-soft transition-transform hover:scale-[1.02] focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none"
              >
                {t("listen")}
              </button>
              <LanguageSwitch />
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          {upcoming.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-3xl border border-dashed border-border bg-card/70 p-5"
            >
              <item.icon className="size-8 shrink-0 text-primary" aria-hidden="true" />
              <span className="min-w-0 text-lg font-semibold text-muted-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}