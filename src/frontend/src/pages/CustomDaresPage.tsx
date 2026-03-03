import { Lock, Plus, Trash2, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useCallerProfile,
  useRemoveCustomDare,
  useSaveCustomDare,
} from "../hooks/useQueries";
import { useI18n } from "../lib/i18nContext";

// Sample dares for display when not logged in
const SAMPLE_DARES = [
  "Yell 'I love Bollywood!' from the window",
  "Do a bhangra dance for 30 seconds",
  "Speak in your most dramatic voice for 2 minutes",
  "Sing a full verse of Macarena",
  "Act like a Bollywood villain for the next round",
];

export default function CustomDaresPage() {
  const { t } = useI18n();
  const { identity } = useInternetIdentity();
  const isLoggedIn = !!identity;

  const [text, setText] = useState("");
  const { isLoading } = useCallerProfile();
  const saveCustomDare = useSaveCustomDare();
  const removeCustomDare = useRemoveCustomDare();

  // Get user's custom dares from profile, or show sample dares
  const dares: string[] = isLoggedIn
    ? [] // profile?.customDares if available - backend stores in profile context
    : SAMPLE_DARES;

  const handleSave = () => {
    if (!isLoggedIn) {
      toast.error(t.loginToSave);
      return;
    }
    if (!text.trim()) return;
    saveCustomDare.mutate(text.trim(), {
      onSuccess: () => {
        setText("");
        toast.success("Dare saved! ⚡");
      },
      onError: () => toast.error("Failed to save dare."),
    });
  };

  const handleDelete = (dare: string) => {
    removeCustomDare.mutate(dare, {
      onSuccess: () => toast.success("Dare removed"),
      onError: () => toast.error("Failed to remove dare"),
    });
  };

  const displayDares = isLoggedIn ? dares : SAMPLE_DARES;

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="px-5 pt-12 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Zap size={16} style={{ color: "oklch(var(--secondary))" }} />
          <h1 className="text-2xl font-display font-black gradient-text">
            {t.customizeDares}
          </h1>
        </div>
        <p className="text-xs text-muted-foreground">
          {t.mode}: {t.dare}
        </p>
      </header>

      {/* Create dare form */}
      <div className="px-5 mb-5">
        <div
          className="rounded-2xl p-4"
          style={{
            background: "oklch(var(--card) / 0.7)",
            border: "1px solid oklch(var(--secondary) / 0.3)",
            backdropFilter: "blur(12px)",
          }}
        >
          <textarea
            data-ocid="custom_dares.input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.darePlaceholder}
            maxLength={200}
            rows={3}
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none"
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-muted-foreground">
              {text.length}/200
            </span>
            <button
              type="button"
              data-ocid="custom_dares.add_button"
              onClick={handleSave}
              disabled={!text.trim() || saveCustomDare.isPending}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95 disabled:opacity-40"
              style={{
                background: "oklch(var(--secondary) / 0.2)",
                color: "oklch(var(--secondary))",
                border: "1px solid oklch(var(--secondary) / 0.5)",
                boxShadow: "0 0 12px oklch(var(--secondary) / 0.25)",
              }}
            >
              <Plus size={14} />
              {t.save}
            </button>
          </div>
        </div>
      </div>

      {/* Guest notice */}
      {!isLoggedIn && (
        <div
          className="mx-5 mb-4 px-4 py-3 rounded-xl flex items-center gap-2.5"
          style={{
            background: "oklch(var(--muted) / 0.3)",
            border: "1px solid oklch(var(--border))",
          }}
        >
          <Lock size={14} style={{ color: "oklch(var(--muted-foreground))" }} />
          <p className="text-xs text-muted-foreground">{t.loginToSave}</p>
        </div>
      )}

      {/* Dares section */}
      <div className="px-5">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
          {t.yourDares}
        </p>

        {isLoading && (
          <div data-ocid="custom_dares.loading_state" className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-16 rounded-2xl animate-pulse"
                style={{ background: "oklch(var(--muted) / 0.3)" }}
              />
            ))}
          </div>
        )}

        {!isLoading && displayDares.length === 0 && (
          <div
            data-ocid="custom_dares.empty_state"
            className="text-center py-12"
          >
            <p className="text-4xl mb-3">⚡</p>
            <p className="text-muted-foreground text-sm">{t.noDares}</p>
          </div>
        )}

        <AnimatePresence>
          {displayDares.map((dare, index) => (
            <motion.div
              key={dare}
              data-ocid={`custom_dares.item.${index + 1}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-4 rounded-2xl mb-3"
              style={{
                background: "oklch(var(--card) / 0.6)",
                border: "1px solid oklch(var(--secondary) / 0.2)",
              }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  background: "oklch(var(--secondary) / 0.2)",
                  color: "oklch(var(--secondary))",
                }}
              >
                <Zap size={13} />
              </div>
              <p className="flex-1 text-sm text-foreground leading-relaxed">
                {dare}
              </p>
              {isLoggedIn && (
                <button
                  type="button"
                  data-ocid={`custom_dares.delete_button.${index + 1}`}
                  onClick={() => handleDelete(dare)}
                  className="p-1.5 rounded-lg hover:bg-destructive/20 transition-colors flex-shrink-0"
                  style={{ color: "oklch(var(--muted-foreground))" }}
                >
                  <Trash2 size={13} />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </main>
  );
}
