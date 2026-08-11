import { Stethoscope } from "lucide-react";
import type { ReactNode } from "react";

import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useI18n } from "@/lib/i18n";

export function AuthShell({
  title,
  subtitle,
  children,
  showLanguageSwitch = true,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  showLanguageSwitch?: boolean;
}) {
  const { t } = useI18n();

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-gradient-soft px-4 py-8 sm:px-6">
      <div className="w-full max-w-lg">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <span className="grid size-16 shrink-0 place-items-center rounded-3xl bg-gradient-brand text-primary-foreground shadow-card">
            <Stethoscope className="size-9" aria-hidden="true" />
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("appName")}
          </h1>
          <p className="max-w-sm text-base text-muted-foreground sm:text-lg">{t("tagline")}</p>
          {showLanguageSwitch ? <LanguageSwitch /> : null}
        </div>

        <section className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
          {title ? (
            <h2 className="text-center text-2xl font-semibold text-card-foreground">{title}</h2>
          ) : null}
          {subtitle ? (
            <p className="mt-2 text-center text-base text-muted-foreground">{subtitle}</p>
          ) : null}
          <div className="mt-6">{children}</div>
        </section>
      </div>
    </main>
  );
}