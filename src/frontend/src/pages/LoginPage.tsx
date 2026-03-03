import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import LanguageSelector from "../components/LanguageSelector";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useI18n } from "../lib/i18nContext";

interface LoginPageProps {
  onGuestPlay: () => void;
}

export default function LoginPage({ onGuestPlay }: LoginPageProps) {
  const { login, isLoggingIn, isInitializing } = useInternetIdentity();
  const { t } = useI18n();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 30%, oklch(0.68 0.28 300 / 0.4), transparent), radial-gradient(ellipse 50% 40% at 80% 70%, oklch(0.65 0.28 240 / 0.3), transparent)",
          }}
        />
        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full blur-3xl"
          style={{ background: "oklch(0.68 0.28 300 / 0.15)" }}
        />
        <motion.div
          animate={{ y: [0, 15, 0], x: [0, -8, 0] }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-1/3 right-1/4 w-40 h-40 rounded-full blur-3xl"
          style={{ background: "oklch(0.65 0.28 240 / 0.15)" }}
        />
      </div>

      {/* Language selector */}
      <div className="absolute top-12 right-5">
        <LanguageSelector />
      </div>

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex flex-col items-center mb-12"
      >
        <motion.img
          src="/assets/generated/secretspin-icon-transparent.dim_512x512.png"
          alt="SecretSpin"
          className="w-28 h-28 object-contain mb-6"
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 3,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{ filter: "drop-shadow(0 0 20px oklch(0.68 0.28 300 / 0.7))" }}
        />
        <h1
          className="text-4xl font-display font-black tracking-tight mb-2"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.85 0.28 300), oklch(0.75 0.28 240), oklch(0.8 0.22 195))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 20px oklch(0.68 0.28 300 / 0.5))",
          }}
        >
          SecretSpin
        </h1>
        <p className="text-sm text-muted-foreground text-center">{t.tagline}</p>
      </motion.div>

      {/* Feature pills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="flex flex-wrap justify-center gap-2 mb-10"
      >
        {[
          "🎯 Truth",
          "⚡ Dare",
          "🤫 Confess",
          "🏆 Compete",
          "🌐 Multilingual",
        ].map((pill) => (
          <span
            key={pill}
            className="px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{
              background: "oklch(var(--muted) / 0.4)",
              color: "oklch(var(--foreground) / 0.8)",
              border: "1px solid oklch(var(--border))",
            }}
          >
            {pill}
          </span>
        ))}
      </motion.div>

      {/* Login buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="w-full max-w-sm space-y-3"
      >
        {/* Login button */}
        <button
          type="button"
          onClick={login}
          disabled={isLoggingIn || isInitializing}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-display font-bold text-base transition-all hover:scale-105 active:scale-95 disabled:opacity-60"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.68 0.28 300), oklch(0.65 0.28 240))",
            color: "oklch(0.05 0.01 285)",
            boxShadow:
              "0 0 25px oklch(0.68 0.28 300 / 0.5), 0 4px 20px oklch(0 0 0 / 0.3)",
          }}
        >
          {isLoggingIn || isInitializing ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            "🔐"
          )}
          {isLoggingIn
            ? "Connecting..."
            : isInitializing
              ? "Initializing..."
              : t.loginWithII}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div
            className="flex-1 h-px"
            style={{ background: "oklch(var(--border))" }}
          />
          <span className="text-xs text-muted-foreground">or</span>
          <div
            className="flex-1 h-px"
            style={{ background: "oklch(var(--border))" }}
          />
        </div>

        {/* Guest button */}
        <button
          type="button"
          onClick={onGuestPlay}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold text-sm transition-all hover:scale-105 active:scale-95"
          style={{
            background: "oklch(var(--muted) / 0.4)",
            color: "oklch(var(--foreground))",
            border: "1px solid oklch(var(--border))",
          }}
        >
          👤 {t.playAsGuest}
        </button>

        <p className="text-center text-[10px] text-muted-foreground pt-1">
          {t.guestMode}: {t.loginToSave}
        </p>
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 text-[10px] text-muted-foreground text-center"
      >
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
          style={{ color: "oklch(var(--primary))" }}
        >
          caffeine.ai
        </a>
      </motion.p>
    </main>
  );
}
