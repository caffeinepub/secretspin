import { LANGUAGE_OPTIONS, useI18n } from "../lib/i18nContext";

interface LanguageSelectorProps {
  className?: string;
  "data-ocid"?: string;
}

export default function LanguageSelector({
  className = "",
  "data-ocid": ocid,
}: LanguageSelectorProps) {
  const { language, setLanguage } = useI18n();

  return (
    <div className={`flex items-center gap-1 ${className}`} data-ocid={ocid}>
      {LANGUAGE_OPTIONS.map((opt) => (
        <button
          type="button"
          key={opt.value}
          onClick={() => setLanguage(opt.value)}
          className="text-[11px] font-bold px-1.5 py-0.5 rounded transition-all duration-200"
          style={{
            color:
              language === opt.value
                ? "oklch(var(--primary))"
                : "oklch(var(--muted-foreground))",
            background:
              language === opt.value
                ? "oklch(var(--primary) / 0.15)"
                : "transparent",
            textShadow:
              language === opt.value ? "0 0 8px oklch(var(--primary))" : "none",
          }}
        >
          {opt.nativeLabel}
        </button>
      ))}
    </div>
  );
}
