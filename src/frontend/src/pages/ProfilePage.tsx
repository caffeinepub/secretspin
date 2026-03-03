import { Check, Copy, Crown, Flame, LogOut, Star, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCallerProfile, useSaveProfile } from "../hooks/useQueries";
import { LANGUAGE_OPTIONS, useI18n } from "../lib/i18nContext";

const BADGE_ICONS: Record<
  string,
  { icon: string; label: string; color: string }
> = {
  founding_player: {
    icon: "🌟",
    label: "Founding Player",
    color: "oklch(0.8 0.18 85)",
  },
  truth_master: {
    icon: "🎯",
    label: "Truth Master",
    color: "oklch(var(--primary))",
  },
  dare_legend: {
    icon: "⚡",
    label: "Dare Legend",
    color: "oklch(var(--secondary))",
  },
  streak_10: {
    icon: "🔥",
    label: "10-Day Streak",
    color: "oklch(var(--destructive))",
  },
  spin_100: {
    icon: "💫",
    label: "100 Spins",
    color: "oklch(var(--neon-cyan))",
  },
};

// Sample profile for display
const SAMPLE_PROFILE = {
  username: "SpinMaster",
  xp: BigInt(850),
  streak: BigInt(5),
  premium: false,
  badges: ["founding_player", "truth_master"],
  referralCode: "SPIN-X7K9",
  referralCount: BigInt(2),
  language: "en",
  isFoundingPlayer: true,
};

export default function ProfilePage() {
  const { t, language, setLanguage } = useI18n();
  const { identity, clear } = useInternetIdentity();
  const isLoggedIn = !!identity;

  const { data: profile, isLoading } = useCallerProfile();
  const saveProfile = useSaveProfile();
  const [copied, setCopied] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState("");

  const displayProfile = profile ?? (isLoggedIn ? null : SAMPLE_PROFILE);

  const xpLevel = displayProfile
    ? Math.floor(Number(displayProfile.xp) / 100)
    : 0;
  const xpInLevel = displayProfile ? Number(displayProfile.xp) % 100 : 0;
  const referralProgress = displayProfile
    ? Math.min(Number(displayProfile.referralCount), 5)
    : 0;

  const handleCopyCode = useCallback(() => {
    if (!displayProfile?.referralCode) return;
    void navigator.clipboard.writeText(displayProfile.referralCode);
    setCopied(true);
    toast.success(t.copied);
    setTimeout(() => setCopied(false), 2000);
  }, [displayProfile, t]);

  const handleSaveName = useCallback(() => {
    if (!profile || !nameInput.trim()) return;
    saveProfile.mutate(
      { ...profile, username: nameInput.trim() },
      {
        onSuccess: () => {
          setEditingName(false);
          setNameInput("");
          toast.success("Name updated!");
        },
      },
    );
  }, [profile, nameInput, saveProfile]);

  const handleLogout = useCallback(() => {
    clear();
    toast.success("Logged out");
  }, [clear]);

  if (isLoading) {
    return (
      <main className="min-h-screen pb-24 px-5 pt-12">
        <div data-ocid="profile.loading_state" className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 rounded-2xl animate-pulse"
              style={{ background: "oklch(var(--muted) / 0.3)" }}
            />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="px-5 pt-12 pb-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-display font-black gradient-text">
            {t.profile}
          </h1>
          {isLoggedIn && (
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all hover:scale-105"
              style={{
                background: "oklch(var(--destructive) / 0.15)",
                color: "oklch(var(--destructive))",
                border: "1px solid oklch(var(--destructive) / 0.3)",
              }}
            >
              <LogOut size={12} />
              {t.logout}
            </button>
          )}
        </div>
        {!isLoggedIn && (
          <div
            className="mt-2 px-3 py-2 rounded-xl text-xs"
            style={{
              background: "oklch(var(--muted) / 0.3)",
              color: "oklch(var(--muted-foreground))",
            }}
          >
            👁️ {t.guestMode} — {t.loginToSave}
          </div>
        )}
      </header>

      {/* Profile card */}
      <div className="px-5 mb-4">
        <div
          className="rounded-3xl p-5 relative overflow-hidden"
          style={{
            background: "oklch(var(--card) / 0.7)",
            border: "1px solid oklch(var(--primary) / 0.3)",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Top glow bar */}
          <div
            className="absolute top-0 left-0 right-0 h-0.5 rounded-t-3xl"
            style={{
              background:
                "linear-gradient(to right, transparent, oklch(var(--primary)), oklch(var(--secondary)), transparent)",
            }}
          />

          {/* Avatar + name */}
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-display font-black relative"
              style={{
                background: "oklch(var(--primary) / 0.15)",
                border: "2px solid oklch(var(--primary) / 0.4)",
                boxShadow: "0 0 20px oklch(var(--primary) / 0.3)",
              }}
            >
              {displayProfile?.username?.slice(0, 1) ?? "?"}
              {displayProfile?.premium && (
                <Crown
                  size={14}
                  className="absolute -top-1.5 -right-1.5"
                  style={{ color: "oklch(0.8 0.18 85)" }}
                />
              )}
            </div>
            <div className="flex-1">
              {editingName ? (
                <div className="flex gap-2">
                  <input
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
                    className="flex-1 bg-muted/40 rounded-lg px-2 py-1 text-sm outline-none ring-1 ring-primary/50"
                    maxLength={30}
                  />
                  <button
                    type="button"
                    onClick={handleSaveName}
                    className="text-xs px-2 py-1 rounded-lg"
                    style={{
                      background: "oklch(var(--primary) / 0.2)",
                      color: "oklch(var(--primary))",
                    }}
                  >
                    ✓
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-display font-bold text-foreground">
                    {displayProfile?.username ?? "Spinner"}
                  </h2>
                  {isLoggedIn && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingName(true);
                        setNameInput(displayProfile?.username ?? "");
                      }}
                      className="text-xs text-muted-foreground hover:text-foreground"
                    >
                      ✏️
                    </button>
                  )}
                </div>
              )}
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1">
                  <Zap size={11} style={{ color: "oklch(var(--neon-cyan))" }} />
                  <span
                    className="text-xs font-bold"
                    style={{ color: "oklch(var(--neon-cyan))" }}
                  >
                    {displayProfile?.xp?.toString() ?? "0"} XP
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Flame
                    size={11}
                    style={{ color: "oklch(var(--destructive))" }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {displayProfile?.streak?.toString() ?? "0"} {t.days}
                  </span>
                </div>
                {displayProfile?.premium && (
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded-full font-bold"
                    style={{
                      background: "oklch(0.8 0.18 85 / 0.2)",
                      color: "oklch(0.8 0.18 85)",
                    }}
                  >
                    {t.premium} ✨
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* XP Progress bar */}
          <div className="mb-2">
            <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
              <span>Level {xpLevel}</span>
              <span>{xpInLevel}/100 XP</span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: "oklch(var(--muted) / 0.4)" }}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${xpInLevel}%` }}
                transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(to right, oklch(var(--primary)), oklch(var(--secondary)))",
                  boxShadow: "0 0 8px oklch(var(--primary) / 0.5)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Badges */}
      {displayProfile &&
        (displayProfile.badges.length > 0 ||
          displayProfile.isFoundingPlayer) && (
          <div className="px-5 mb-4">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
              {t.badges}
            </p>
            <div className="flex flex-wrap gap-2">
              {displayProfile.isFoundingPlayer && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                  style={{
                    background: "oklch(0.8 0.18 85 / 0.15)",
                    border: "1px solid oklch(0.8 0.18 85 / 0.5)",
                    boxShadow: "0 0 10px oklch(0.8 0.18 85 / 0.25)",
                  }}
                >
                  <Star size={12} style={{ color: "oklch(0.8 0.18 85)" }} />
                  <span
                    className="text-xs font-bold"
                    style={{ color: "oklch(0.8 0.18 85)" }}
                  >
                    {t.foundingPlayer}
                  </span>
                </motion.div>
              )}
              {displayProfile.badges.map((badge) => {
                const info = BADGE_ICONS[badge];
                if (!info) return null;
                return (
                  <motion.div
                    key={badge}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                    style={{
                      background: `${info.color.replace(")", " / 0.1)")}`,
                      border: `1px solid ${info.color.replace(")", " / 0.4)")}`,
                    }}
                  >
                    <span className="text-sm">{info.icon}</span>
                    <span
                      className="text-xs font-bold"
                      style={{ color: info.color }}
                    >
                      {info.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

      {/* Referral section */}
      {displayProfile && (
        <div className="px-5 mb-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            {t.referralCode}
          </p>
          <div
            className="rounded-2xl p-4"
            style={{
              background: "oklch(var(--card) / 0.6)",
              border: "1px solid oklch(var(--border))",
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <code
                className="flex-1 text-center font-display font-bold text-lg tracking-widest px-3 py-2 rounded-xl"
                style={{
                  background: "oklch(var(--muted) / 0.5)",
                  color: "oklch(var(--primary))",
                  textShadow: "0 0 10px oklch(var(--primary) / 0.5)",
                  border: "1px solid oklch(var(--primary) / 0.3)",
                }}
              >
                {displayProfile.referralCode || "SPIN-XXXX"}
              </code>
              <button
                type="button"
                data-ocid="profile.copy_referral_button"
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-105 active:scale-95"
                style={{
                  background: "oklch(var(--primary) / 0.2)",
                  color: "oklch(var(--primary))",
                  border: "1px solid oklch(var(--primary) / 0.4)",
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? t.copied : t.copyCode}
              </button>
            </div>

            {/* Referral progress */}
            <div>
              <div className="flex justify-between text-[11px] mb-1.5">
                <span className="text-muted-foreground">
                  {t.referralProgress}
                </span>
                <span
                  className="font-bold"
                  style={{ color: "oklch(var(--neon-cyan))" }}
                >
                  {referralProgress}/5 —{" "}
                  {displayProfile.premium ? t.premiumUnlocked : t.unlockPremium}
                </span>
              </div>
              <div
                className="h-2 rounded-full overflow-hidden"
                style={{ background: "oklch(var(--muted) / 0.4)" }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(referralProgress / 5) * 100}%` }}
                  transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{
                    background: displayProfile.premium
                      ? "linear-gradient(to right, oklch(0.8 0.18 85), oklch(0.7 0.15 60))"
                      : "linear-gradient(to right, oklch(var(--neon-cyan)), oklch(var(--primary)))",
                    boxShadow: "0 0 8px oklch(var(--neon-cyan) / 0.5)",
                  }}
                />
              </div>
              <div className="flex justify-between mt-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold"
                    style={{
                      background:
                        referralProgress >= n
                          ? "oklch(var(--neon-cyan) / 0.3)"
                          : "oklch(var(--muted) / 0.4)",
                      color:
                        referralProgress >= n
                          ? "oklch(var(--neon-cyan))"
                          : "oklch(var(--muted-foreground))",
                      border: `1px solid ${referralProgress >= n ? "oklch(var(--neon-cyan) / 0.5)" : "oklch(var(--border))"}`,
                    }}
                  >
                    {n}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Language selector */}
      <div className="px-5 mb-4">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
          {t.language}
        </p>
        <div
          className="flex gap-2 flex-wrap"
          data-ocid="profile.language.select"
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <button
              type="button"
              key={opt.value}
              onClick={() => setLanguage(opt.value)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-105"
              style={{
                background:
                  language === opt.value
                    ? "oklch(var(--primary) / 0.2)"
                    : "oklch(var(--muted) / 0.3)",
                color:
                  language === opt.value
                    ? "oklch(var(--primary))"
                    : "oklch(var(--muted-foreground))",
                border:
                  language === opt.value
                    ? "1px solid oklch(var(--primary) / 0.5)"
                    : "1px solid oklch(var(--border))",
                boxShadow:
                  language === opt.value
                    ? "0 0 10px oklch(var(--primary) / 0.3)"
                    : "none",
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="px-5 pb-2">
        <p className="text-center text-[10px] text-muted-foreground">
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
        </p>
      </footer>
    </main>
  );
}
