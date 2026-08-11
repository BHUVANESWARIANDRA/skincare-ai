import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Loader2, LogIn, Lock, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { AuthShell } from "@/components/AuthShell";
import { Field, bigButtonClass, inputClass } from "@/components/Field";
import { VoiceHelp } from "@/components/VoiceHelp";
import { useSession } from "@/hooks/useSession";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { isEmail, isMobile, mobileToEmail, normalizeMobile } from "@/lib/auth-validation";
import { useI18n } from "@/lib/i18n";
import { speak } from "@/lib/speech";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — SkinCare AI" },
      {
        name: "description",
        content: "Sign in to SkinCare AI with your mobile number or email to start a skin check.",
      },
      { property: "og:title", content: "Login — SkinCare AI" },
      {
        property: "og:description",
        content: "Voice-guided sign in for your AI-powered skin health assistant.",
      },
    ],
  }),
  component: LoginPage,
});

const REMEMBER_KEY = "skincare-ai-remember";

function LoginPage() {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const { session, loading: sessionLoading } = useSession();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(REMEMBER_KEY);
    if (saved) setIdentifier(saved);
  }, []);

  useEffect(() => {
    if (!sessionLoading && session) navigate({ to: "/dashboard", replace: true });
  }, [session, sessionLoading, navigate]);

  const validate = () => {
    const next: { identifier?: string; password?: string } = {};
    const value = identifier.trim();
    if (!value) next.identifier = t("errIdentifier");
    else if (!isEmail(value) && !isMobile(value)) next.identifier = t("errIdentifier");
    if (!password) next.password = t("errPasswordEmpty");
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const value = identifier.trim();
    const email = isEmail(value) ? value.toLowerCase() : mobileToEmail(value);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setSubmitting(false);

    if (error) {
      toast.error(t("errLoginFailed"));
      setErrors({ identifier: t("errLoginFailed") });
      speak(t("errLoginFailed"), lang);
      return;
    }

    if (remember) window.localStorage.setItem(REMEMBER_KEY, value);
    else window.localStorage.removeItem(REMEMBER_KEY);

    navigate({ to: "/dashboard", replace: true });
  };

  const handleGoogle = async () => {
    setSubmitting(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      setSubmitting(false);
      toast.error(t("errGeneric"));
      return;
    }
    if (result.redirected) return;
    navigate({ to: "/dashboard", replace: true });
  };

  const handleVoiceInput = (transcript: string) => {
    const digits = normalizeMobile(transcript);
    if (digits.length >= 10) setIdentifier(digits.slice(-10));
  };

  return (
    <AuthShell title={t("loginTitle")}>
      <VoiceHelp
        instruction={t("voiceLogin")}
        onVoiceInput={handleVoiceInput}
        className="mb-6"
      />

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <Field
          id="identifier"
          label={t("identifier")}
          error={errors.identifier}
          icon={<Phone className="size-5 shrink-0 text-primary" aria-hidden="true" />}
        >
          <input
            id="identifier"
            name="identifier"
            type="text"
            inputMode="text"
            autoComplete="username"
            placeholder={t("identifierPlaceholder")}
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            aria-invalid={Boolean(errors.identifier)}
            aria-describedby={errors.identifier ? "identifier-error" : undefined}
            className={inputClass(Boolean(errors.identifier))}
          />
        </Field>

        <Field
          id="password"
          label={t("password")}
          error={errors.password}
          icon={<Lock className="size-5 shrink-0 text-primary" aria-hidden="true" />}
        >
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              className={`${inputClass(Boolean(errors.password))} pr-14`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? t("hidePassword") : t("showPassword")}
              className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none"
            >
              {showPassword ? (
                <EyeOff className="size-6" aria-hidden="true" />
              ) : (
                <Eye className="size-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </Field>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex min-h-11 items-center gap-3 text-base font-medium text-foreground">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="size-6 rounded-md accent-[var(--primary)]"
            />
            {t("rememberMe")}
          </label>
          <Link
            to="/forgot-password"
            className="min-h-11 rounded-xl px-2 py-2 text-base font-semibold text-primary underline-offset-4 hover:underline"
          >
            {t("forgotPassword")}
          </Link>
        </div>

        <button type="submit" disabled={submitting} className={bigButtonClass}>
          {submitting ? (
            <Loader2 className="size-6 animate-spin" aria-hidden="true" />
          ) : (
            <LogIn className="size-6 shrink-0" aria-hidden="true" />
          )}
          {submitting ? t("loading") : t("login")}
        </button>

        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="text-sm text-muted-foreground">or</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={submitting}
          className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border-2 border-input bg-background px-6 text-lg font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none disabled:opacity-70"
        >
          <GoogleIcon />
          {t("continueWithGoogle")}
        </button>
      </form>

      <p className="mt-6 text-center text-base text-muted-foreground">
        {t("noAccount")}{" "}
        <Link to="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
          {t("createAccount")}
        </Link>
      </p>
    </AuthShell>
  );
}

function GoogleIcon() {
  return (
    <svg className="size-6 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.44a5.5 5.5 0 0 1-2.39 3.6v3h3.86c2.26-2.08 3.61-5.15 3.61-8.79Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.08 7.95-2.91l-3.86-3c-1.07.72-2.44 1.15-4.09 1.15-3.14 0-5.8-2.12-6.75-4.97H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.25 14.27a7.2 7.2 0 0 1 0-4.54v-3.1H1.27a12 12 0 0 0 0 10.74l3.98-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.42-3.42C17.95 1.2 15.24 0 12 0A12 12 0 0 0 1.27 6.63l3.98 3.1C6.2 6.88 8.86 4.76 12 4.76Z"
      />
    </svg>
  );
}