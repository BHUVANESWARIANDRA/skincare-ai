import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Volume2 } from "lucide-react";
import { useEffect } from "react";

import { AuthShell } from "@/components/AuthShell";
import { bigButtonClass } from "@/components/Field";
import { LANGUAGES, useI18n, type Lang } from "@/lib/i18n";
import { speak } from "@/lib/speech";

export const Route = createFileRoute("/language")({
  head: () => ({
    meta: [
      { title: "Choose your language — SkinCare AI" },
      {
        name: "description",
        content: "Pick Telugu, Hindi or English to use SkinCare AI in the language you prefer.",
      },
      { property: "og:title", content: "Choose your language — SkinCare AI" },
      {
        property: "og:description",
        content: "SkinCare AI works in Telugu, Hindi and English with voice guidance.",
      },
    ],
  }),
  component: LanguagePage,
});

function LanguagePage() {
  const { t, setLang, lang } = useI18n();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => speak(t("voiceLanguage"), lang), 600);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (code: Lang) => {
    setLang(code);
    speak(code === "en" ? "English selected" : "", code);
    navigate({ to: "/login" });
  };

  return (
    <AuthShell title={t("chooseLanguage")} subtitle={t("chooseLanguageHelp")} showLanguageSwitch={false}>
      <div className="space-y-4">
        {LANGUAGES.map((item) => (
          <button
            key={item.code}
            type="button"
            onClick={() => choose(item.code)}
            className="flex min-h-20 w-full items-center gap-4 rounded-3xl border-2 border-input bg-background px-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-soft focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            <span className="text-4xl" aria-hidden="true">
              {item.flag}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-2xl font-semibold text-foreground">
                {item.native}
              </span>
              <span className="block text-sm text-muted-foreground">{item.label}</span>
            </span>
          </button>
        ))}

        <button
          type="button"
          onClick={() => speak(t("voiceLanguage"), lang)}
          className={bigButtonClass}
        >
          <Volume2 className="size-7 shrink-0" aria-hidden="true" />
          {t("listen")}
        </button>
      </div>
    </AuthShell>
  );
}