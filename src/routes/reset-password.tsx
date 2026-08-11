import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Loader2, Lock, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AuthShell } from "@/components/AuthShell";
import { Field, bigButtonClass, inputClass } from "@/components/Field";
import { PasswordStrength } from "@/components/PasswordStrength";
import { supabase } from "@/integrations/supabase/client";
import { isStrongEnough } from "@/lib/auth-validation";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set a new password — SkinCare AI" },
      { name: "description", content: "Choose a new password for your SkinCare AI account." },
      { property: "og:title", content: "Set a new password — SkinCare AI" },
      { property: "og:description", content: "Securely update your SkinCare AI password." },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: { password?: string; confirm?: string } = {};
    if (!isStrongEnough(password)) next.password = t("errPassword");
    if (password !== confirm) next.confirm = t("errMatch");
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSubmitting(false);
    if (error) {
      toast.error(t("errGeneric"));
      return;
    }
    toast.success(t("passwordUpdated"));
    navigate({ to: "/dashboard", replace: true });
  };

  return (
    <AuthShell title={t("newPassword")}>
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <Field
          id="new-password"
          label={t("newPassword")}
          error={errors.password}
          icon={<Lock className="size-5 shrink-0 text-primary" aria-hidden="true" />}
          hint={<PasswordStrength password={password} />}
        >
          <div className="relative">
            <input
              id="new-password"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "new-password-error" : undefined}
              className={`${inputClass(Boolean(errors.password))} pr-14`}
            />
            <button
              type="button"
              onClick={() => setShow((value) => !value)}
              aria-label={show ? t("hidePassword") : t("showPassword")}
              className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-xl text-muted-foreground hover:bg-secondary focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none"
            >
              {show ? (
                <EyeOff className="size-6" aria-hidden="true" />
              ) : (
                <Eye className="size-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </Field>

        <Field
          id="confirm-new-password"
          label={t("confirmPassword")}
          error={errors.confirm}
          icon={<ShieldCheck className="size-5 shrink-0 text-primary" aria-hidden="true" />}
        >
          <input
            id="confirm-new-password"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            aria-invalid={Boolean(errors.confirm)}
            aria-describedby={errors.confirm ? "confirm-new-password-error" : undefined}
            className={inputClass(Boolean(errors.confirm))}
          />
        </Field>

        <button type="submit" disabled={submitting} className={bigButtonClass}>
          {submitting ? (
            <Loader2 className="size-6 animate-spin" aria-hidden="true" />
          ) : (
            <ShieldCheck className="size-6 shrink-0" aria-hidden="true" />
          )}
          {submitting ? t("loading") : t("updatePassword")}
        </button>
      </form>
    </AuthShell>
  );
}