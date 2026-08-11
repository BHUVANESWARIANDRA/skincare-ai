import { Languages } from "lucide-react";

import { LANGUAGES, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitch() {
  const { lang, setLang } = useI18n();

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-border bg-card p-1 shadow-soft">
      <Languages className="ml-2 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      {LANGUAGES.map((item) => (
        <button
          key={item.code}
          type="button"
          onClick={() => setLang(item.code)}
          aria-pressed={lang === item.code}
          className={cn(
            "min-h-11 rounded-full px-4 text-base font-semibold transition-colors focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none",
            lang === item.code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-secondary",
          )}
        >
          {item.native}
        </button>
      ))}
    </div>
  );
}