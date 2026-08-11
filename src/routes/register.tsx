import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  CalendarDays,
  Eye,
  EyeOff,
  Languages,
  Loader2,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { AuthShell } from "@/components/AuthShell";
import { Field, bigButtonClass, inputClass } from "@/components/Field";
import { PasswordStrength } from "@/components/PasswordStrength";
import { VoiceHelp } from "@/components/VoiceHelp";
import { useSession } from "@/hooks/useSession";
import { supabase } from "@/integrations/supabase/client";
import {
  isEmail,
  isMobile,
  isStrongEnough,
  mobileToEmail,
  normalizeMobile,
} from "@/lib/auth-validation";
import { LANGUAGES, useI18n, type Lang } from "@/lib/i18n";
import { speak } from "@/lib/speech";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create your account — SkinCare AI" },
      {
        name: "description",
        content:
          "Create a free SkinCare AI account with your mobile number and start voice-guided skin health screening.",
      },
      { property: "og:title", content: "Create your account — SkinCare AI" },
      {
        property: "og:description",
        content: "Register in Telugu, Hindi or English with large buttons and voice help.",
      },
    ],
  }),
  component: RegisterPage,
});

type Errors = Partial<
  Record<"fullName" | "mobile" | "email" | "age" | "password" | "confirm" | "terms", string>
>;

function RegisterPage() {
  const { t, lang, setLang } = useI18n();
  const navigate = useNavigate();
  const { session, loading: sessionLoading } = useSession();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState<Lang>(lang);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => setPreferredLanguage(lang), [lang]);

  useEffect(() => {
    if (!sessionLoading && session) navigate({ to: "/dashboard", replace: true });
  }, [session, sessionLoading, navigate]);

  const validate = () => {
    const next: Errors = {};
    if (!fullName.trim()) next.fullName = t("errName");
    if (!isMobile(mobile)) next.mobile = t("errMobile");
    if (email.trim() && !isEmail(email)) next.email = t("errEmail");
    const ageNumber = Number(age);
    if (!age.trim() || !Number.isFinite(ageNumber) || ageNumber < 1 || ageNumber > 120)
      next.age = t("errAge");
    if (!isStrongEnough(password)) next.password = t("errPassword");
    if (password !== confirm) next.confirm = t("errMatch");
    if (!terms) next.terms = t("errTerms");
    setErrors(next);
    if (Object.keys(next).length > 0) {
      speak(Object.values(next)[0] ?? "", lang);
      return false;
    }
    return true;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const cleanMobile = normalizeMobile(mobile);
    const authEmail = email.trim() ? email.trim().toLowerCase() : mobileToEmail(cleanMobile);

    const { data, error } = await supabase.auth.signUp({
      email: authEmail,
      password,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          full_name: fullName.trim(),
          mobile_number: cleanMobile,
          age: age.trim(),
          gender: gender || null,
          preferred_language: preferredLanguage,
        },
      },
    });
    setSubmitting(false);

    if (error) {
      toast.error(t("errSignupFailed"));
      return;
    }

    setLang(preferredLanguage);

    if (!data.session) {
      toast.success(t("checkEmail"));
      navigate({ to: "/login" });
      return;
    }

    toast.success(t("registered"));
    navigate({ to: "/dashboard", replace: true });
  };

  return (
    <AuthShell title={t("registerTitle")}>
      <VoiceHelp
        instruction={t("voiceRegister")}
        onVoiceInput={(transcript) => {
          const digits = normalizeMobile(transcript);
          if (digits.length >= 10) setMobile(digits.slice(-10));
          else setFullName(transcript);
        }}
        className="mb-6"
      />

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <Field
          id="fullName"
          label={t("fullName")}
          error={errors.fullName}
          icon={<User className="size-5 shrink-0 text-primary" aria-hidden="true" />}
        >
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={inputClass(Boolean(errors.fullName))}
          />
        </Field>

        <Field
          id="mobile"
          label={t("mobile")}
          error={errors.mobile}
          icon={<Phone className="size-5 shrink-0 text-primary" aria-hidden="true" />}
        >
          <input
            id="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={13}
            value={mobile}
            onChange={(event) => setMobile(event.target.value)}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? "mobile-error" : undefined}
            className={inputClass(Boolean(errors.mobile))}
          />
        </Field>

        <Field
          id="email"
          label={t("emailOptional")}
          error={errors.email}
          icon={<Mail className="size-5 shrink-0 text-primary" aria-hidden="true" />}
        >
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass(Boolean(errors.email))}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="age"
            label={t("age")}
            error={errors.age}
            icon={<CalendarDays className="size-5 shrink-0 text-primary" aria-hidden="true" />}
          >
            <input
              id="age"
              type="number"
              inputMode="numeric"
              min={1}
              max={120}
              value={age}
              onChange={(event) => setAge(event.target.value)}
              aria-invalid={Boolean(errors.age)}
              aria-describedby={errors.age ? "age-error" : undefined}
              className={inputClass(Boolean(errors.age))}
            />
          </Field>

          <Field
            id="gender"
            label={t("genderOptional")}
            icon={<UserCheck className="size-5 shrink-0 text-primary" aria-hidden="true" />}
          >
            <select
              id="gender"
              value={gender}
              onChange={(event) => setGender(event.target.value)}
              className={inputClass(false)}
            >
              <option value="">—</option>
              <option value="male">{t("male")}</option>
              <option value="female">{t("female")}</option>
              <option value="other">{t("other")}</option>
            </select>
          </Field>
        </div>

        <Field
          id="preferredLanguage"
          label={t("preferredLanguage")}
          icon={<Languages className="size-5 shrink-0 text-primary" aria-hidden="true" />}
        >
          <div className="grid grid-cols-3 gap-2" role="group" aria-labelledby="preferredLanguage">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setPreferredLanguage(item.code);
                  setLang(item.code);
                }}
                aria-pressed={preferredLanguage === item.code}
                className={`min-h-14 rounded-2xl border-2 px-2 text-base font-semibold transition-colors ${
                  preferredLanguage === item.code
                    ? "border-primary bg-secondary text-secondary-foreground"
                    : "border-input bg-background text-muted-foreground hover:border-primary"
                }`}
              >
                {item.native}
              </button>
            ))}
          </div>
          <input type="hidden" id="preferredLanguage" value={preferredLanguage} readOnly />
        </Field>

        <Field
          id="password"
          label={t("password")}
          error={errors.password}
          icon={<Lock className="size-5 shrink-0 text-primary" aria-hidden="true" />}
          hint={<PasswordStrength password={password} />}
        >
          <div className="relative">
            <input
              id="password"
              type={show ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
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
          id="confirm"
          label={t("confirmPassword")}
          error={errors.confirm}
          icon={<ShieldCheck className="size-5 shrink-0 text-primary" aria-hidden="true" />}
        >
          <input
            id="confirm"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            aria-invalid={Boolean(errors.confirm)}
            aria-describedby={errors.confirm ? "confirm-error" : undefined}
            className={inputClass(Boolean(errors.confirm))}
          />
        </Field>

        <div className="space-y-2">
          <label className="flex items-start gap-3 text-base font-medium text-foreground">
            <input
              type="checkbox"
              checked={terms}
              onChange={(event) => setTerms(event.target.checked)}
              aria-invalid={Boolean(errors.terms)}
              className="mt-1 size-6 shrink-0 rounded-md accent-[var(--primary)]"
            />
            <span>{t("agreeTerms")}</span>
          </label>
          {errors.terms ? (
            <p role="alert" className="text-sm font-medium text-destructive">
              {errors.terms}
            </p>
          ) : null}
        </div>

        <button type="submit" disabled={submitting} className={bigButtonClass}>
          {submitting ? (
            <Loader2 className="size-6 animate-spin" aria-hidden="true" />
          ) : (
            <UserPlus className="size-6 shrink-0" aria-hidden="true" />
          )}
          {submitting ? t("loading") : t("createAccount")}
        </button>
      </form>

      <p className="mt-6 text-center text-base text-muted-foreground">
        {t("haveAccount")}{" "}
        <Link to="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
          {t("login")}
        </Link>
      </p>
    </AuthShell>
  );
}