import { Mic, Volume2 } from "lucide-react";
import { useState } from "react";

import { useI18n } from "@/lib/i18n";
import { isListeningSupported, listenOnce, speak } from "@/lib/speech";
import { cn } from "@/lib/utils";

type Props = {
  instruction: string;
  onVoiceInput?: (transcript: string) => void;
  className?: string;
};

export function VoiceHelp({ instruction, onVoiceInput, className }: Props) {
  const { t, lang } = useI18n();
  const [status, setStatus] = useState<string | null>(null);
  const [listening, setListening] = useState(false);

  const handleSpeak = () => {
    const ok = speak(instruction, lang);
    setStatus(ok ? instruction : t("voiceNotSupported"));
  };

  const handleListen = () => {
    if (!isListeningSupported()) {
      setStatus(t("voiceNotSupported"));
      return;
    }
    setListening(true);
    setStatus(t("micHint"));
    listenOnce(
      lang,
      (transcript) => {
        onVoiceInput?.(transcript);
        setStatus(transcript);
      },
      () => setListening(false),
    );
  };

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div className="flex w-full flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleSpeak}
          aria-label={t("listen")}
          className="inline-flex min-h-14 flex-1 shrink-0 items-center justify-center gap-3 rounded-2xl bg-secondary px-5 text-base font-semibold text-secondary-foreground shadow-soft transition-transform hover:scale-[1.02] focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none active:scale-95"
        >
          <Volume2 className="size-7 shrink-0" aria-hidden="true" />
          <span className="truncate">{t("listen")}</span>
        </button>
        <button
          type="button"
          onClick={handleListen}
          aria-label={t("speak")}
          aria-pressed={listening}
          className={cn(
            "inline-flex min-h-14 flex-1 shrink-0 items-center justify-center gap-3 rounded-2xl px-5 text-base font-semibold shadow-soft transition-transform hover:scale-[1.02] focus-visible:ring-4 focus-visible:ring-ring/40 focus-visible:outline-none active:scale-95",
            listening
              ? "animate-pulse bg-accent text-accent-foreground"
              : "bg-primary text-primary-foreground",
          )}
        >
          <Mic className="size-7 shrink-0" aria-hidden="true" />
          <span className="truncate">{t("speak")}</span>
        </button>
      </div>
      <p aria-live="polite" className="min-h-5 text-center text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}