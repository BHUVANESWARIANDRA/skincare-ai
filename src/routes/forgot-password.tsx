import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { AuthShell } from "@/components/AuthShell";
import { Field, bigButtonClass, inputClass } from "@/components/Field";
import { VoiceHelp } from "@/components/VoiceHelp";
import { supabase } from "@/integrations/supabase/client";
import { isEmail } from "@/lib/auth-validation";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Reset your password — SkinCare AI" },
      {
        name: "description",
        content: "Forgot your SkinCare AI password? Enter your email and we'll send a reset link.",
      },
      { property: "og:title", content: "Reset your password — SkinCare AI" },
      {
        property: "og:description",
        content: "Recover access to your SkinCare AI account in a few taps.",
      },
    ],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isEmail(email)) {
      setError(t("errEmail"));
      return;
    }
    setError(undefined);
    setSubmitting(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      { redirectTo: `${window.location.origin}/reset-password` },
    );
    setSubmitting(false);
    if (resetError) {
      toast.error(t("errGeneric"));
      return;
    }
    setSent(true);
    toast.success(t("linkSent"));
  };

  return (
    <AuthShell title={t("forgotTitle")} subtitle={t("forgotSubtitle")}>
      <VoiceHelp
        instruction={t("voiceForgot")}
        onVoiceInput={(transcript) => setEmail(transcript.replace(/\s/g, ""))}
        className="mb-6"
      />

      {sent ? (
        <div className="space-y-6 text-center">
          <CheckCircle2 className="mx-auto size-16 text-success" aria-hidden="true" />
          <p className="text-lg font-medium text-foreground">{t("linkSent")}</p>
          <Link to="/login" className={bigButtonClass}>
            <ArrowLeft className="size-6 shrink-0" aria-hidden="true" />
            {t("backToLogin")}
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <Field
            id="email"
            label={t("email")}
            error={error}
            icon={<Mail className="size-5 shrink-0 text-primary" aria-hidden="true" />}
          >
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "email-error" : undefined}
              className={inputClass(Boolean(error))}
            />
          </Field>

          <button type="submit" disabled={submitting} className={bigButtonClass}>
            {submitting ? (
              <Loader2 className="size-6 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="size-6 shrink-0" aria-hidden="true" />
            )}
            {submitting ? t("loading") : t("sendLink")}
          </button>

          <Link
            to="/login"
            className="flex min-h-12 items-center justify-center gap-2 text-base font-semibold text-primary underline-offset-4 hover:underline"
          >
            <ArrowLeft className="size-5 shrink-0" aria-hidden="true" />
            {t("backToLogin")}
          </Link>
        </form>
      )}
    </AuthShell>
  );
}