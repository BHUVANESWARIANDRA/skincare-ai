import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Field({
  id,
  label,
  icon,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  icon?: ReactNode | undefined;
  error?: string | undefined;
  hint?: ReactNode | undefined;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="flex items-center gap-2 text-base font-semibold text-foreground"
      >
        {icon}
        <span>{label}</span>
      </label>
      {children}
      {hint}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="flex items-start gap-2 text-sm font-medium text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export const inputClass = (hasError?: boolean) =>
  cn(
    "min-h-14 w-full rounded-2xl border-2 bg-background px-4 text-lg text-foreground placeholder:text-muted-foreground focus-visible:ring-4 focus-visible:ring-ring/30 focus-visible:outline-none",
    hasError ? "border-destructive" : "border-input focus-visible:border-primary",
  );

export const bigButtonClass =
  "inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-brand px-6 text-lg font-semibold text-primary-foreground shadow-card transition-transform hover:scale-[1.01] focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70";