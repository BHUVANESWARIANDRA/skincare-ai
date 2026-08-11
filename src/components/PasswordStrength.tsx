import { passwordScore } from "@/lib/auth-validation";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function PasswordStrength({ password }: { password: string }) {
  const { t } = useI18n();
  const score = passwordScore(password);
  if (!password) return null;

  const labels = [t("weak"), t("weak"), t("medium"), t("strong")];
  const colors = ["bg-destructive", "bg-destructive", "bg-chart-5", "bg-success"];

  return (
    <div className="space-y-1" aria-live="polite">
      <div className="flex gap-1.5">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            className={cn(
              "h-2 flex-1 rounded-full transition-colors",
              score >= step ? colors[score] : "bg-muted",
            )}
          />
        ))}
      </div>
      <p className="text-sm font-medium text-muted-foreground">
        {t("passwordStrength")}: {labels[score]}
      </p>
    </div>
  );
}