import { Flame, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useLeaderboard } from "../hooks/useQueries";
import { useI18n } from "../lib/i18nContext";

// Sample leaderboard data
const SAMPLE_LEADERS = [
  {
    username: "NightSpin_Arjun",
    xp: BigInt(2450),
    streak: BigInt(14),
    premium: true,
    badges: ["founding_player"],
    isFoundingPlayer: true,
  },
  {
    username: "DareQueen_Priya",
    xp: BigInt(2200),
    streak: BigInt(11),
    premium: true,
    badges: [],
    isFoundingPlayer: true,
  },
  {
    username: "TruthBomber99",
    xp: BigInt(1980),
    streak: BigInt(8),
    premium: false,
    badges: [],
    isFoundingPlayer: false,
  },
  {
    username: "SpinMaster_Sam",
    xp: BigInt(1750),
    streak: BigInt(7),
    premium: false,
    badges: [],
    isFoundingPlayer: true,
  },
  {
    username: "SecretKeeper_X",
    xp: BigInt(1540),
    streak: BigInt(5),
    premium: false,
    badges: [],
    isFoundingPlayer: false,
  },
  {
    username: "BoldDare_Kiya",
    xp: BigInt(1300),
    streak: BigInt(4),
    premium: false,
    badges: [],
    isFoundingPlayer: false,
  },
  {
    username: "TruthSeeker_V",
    xp: BigInt(1100),
    streak: BigInt(3),
    premium: false,
    badges: [],
    isFoundingPlayer: false,
  },
  {
    username: "CrazyDare_M",
    xp: BigInt(950),
    streak: BigInt(2),
    premium: false,
    badges: [],
    isFoundingPlayer: false,
  },
  {
    username: "SpinKing_A",
    xp: BigInt(820),
    streak: BigInt(2),
    premium: false,
    badges: [],
    isFoundingPlayer: false,
  },
  {
    username: "Dare_Ninja_S",
    xp: BigInt(680),
    streak: BigInt(1),
    premium: false,
    badges: [],
    isFoundingPlayer: false,
  },
];

const RANK_COLORS = [
  {
    bg: "oklch(0.8 0.18 85)",
    text: "oklch(0.3 0.1 85)",
    glow: "oklch(0.8 0.18 85 / 0.4)",
    icon: "🥇",
  },
  {
    bg: "oklch(0.7 0.05 240)",
    text: "oklch(0.3 0.03 240)",
    glow: "oklch(0.7 0.05 240 / 0.4)",
    icon: "🥈",
  },
  {
    bg: "oklch(0.65 0.1 55)",
    text: "oklch(0.35 0.08 55)",
    glow: "oklch(0.65 0.1 55 / 0.4)",
    icon: "🥉",
  },
];

export default function LeaderboardPage() {
  const { t } = useI18n();
  const { data: leaders = [], isLoading } = useLeaderboard();

  const displayLeaders = leaders.length > 0 ? leaders : SAMPLE_LEADERS;

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="px-5 pt-12 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Trophy size={18} style={{ color: "oklch(0.8 0.18 85)" }} />
          <h1 className="text-2xl font-display font-black gradient-text">
            {t.topPlayers}
          </h1>
        </div>
        <p className="text-xs text-muted-foreground">
          {t.leaderboard} · Weekly XP
        </p>
      </header>

      {/* Top 3 podium */}
      {!isLoading && displayLeaders.length >= 3 && (
        <div className="px-5 mb-6">
          <div className="flex items-end justify-center gap-3">
            {/* 2nd place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center flex-1"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-display font-black mb-2"
                style={{
                  background: "oklch(0.7 0.05 240 / 0.2)",
                  border: "2px solid oklch(0.7 0.05 240 / 0.5)",
                  boxShadow: "0 0 15px oklch(0.7 0.05 240 / 0.3)",
                }}
              >
                {displayLeaders[1].username.slice(0, 1)}
              </div>
              <p className="text-xs font-bold text-center truncate w-full text-foreground">
                {displayLeaders[1].username.split("_")[0]}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {displayLeaders[1].xp.toString()} XP
              </p>
              <div
                className="mt-2 w-full h-12 rounded-t-xl flex items-center justify-center text-xl"
                style={{
                  background: "oklch(0.7 0.05 240 / 0.15)",
                  border: "1px solid oklch(0.7 0.05 240 / 0.3)",
                }}
              >
                🥈
              </div>
            </motion.div>

            {/* 1st place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0 }}
              className="flex flex-col items-center flex-1"
            >
              <div className="text-2xl mb-1 animate-float">👑</div>
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-display font-black mb-2"
                style={{
                  background: "oklch(0.8 0.18 85 / 0.2)",
                  border: "2px solid oklch(0.8 0.18 85 / 0.6)",
                  boxShadow: "0 0 20px oklch(0.8 0.18 85 / 0.4)",
                }}
              >
                {displayLeaders[0].username.slice(0, 1)}
              </div>
              <p className="text-xs font-bold text-center truncate w-full text-foreground">
                {displayLeaders[0].username.split("_")[0]}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {displayLeaders[0].xp.toString()} XP
              </p>
              <div
                className="mt-2 w-full h-16 rounded-t-xl flex items-center justify-center text-xl"
                style={{
                  background: "oklch(0.8 0.18 85 / 0.15)",
                  border: "1px solid oklch(0.8 0.18 85 / 0.4)",
                }}
              >
                🥇
              </div>
            </motion.div>

            {/* 3rd place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center flex-1"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-display font-black mb-2"
                style={{
                  background: "oklch(0.65 0.1 55 / 0.2)",
                  border: "2px solid oklch(0.65 0.1 55 / 0.5)",
                  boxShadow: "0 0 15px oklch(0.65 0.1 55 / 0.3)",
                }}
              >
                {displayLeaders[2].username.slice(0, 1)}
              </div>
              <p className="text-xs font-bold text-center truncate w-full text-foreground">
                {displayLeaders[2].username.split("_")[0]}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {displayLeaders[2].xp.toString()} XP
              </p>
              <div
                className="mt-2 w-full h-10 rounded-t-xl flex items-center justify-center text-xl"
                style={{
                  background: "oklch(0.65 0.1 55 / 0.15)",
                  border: "1px solid oklch(0.65 0.1 55 / 0.3)",
                }}
              >
                🥉
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Full ranked list */}
      <div className="px-5 space-y-2">
        {isLoading && (
          <div data-ocid="leaderboard.loading_state" className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-16 rounded-2xl animate-pulse"
                style={{ background: "oklch(var(--muted) / 0.3)" }}
              />
            ))}
          </div>
        )}

        {!isLoading && displayLeaders.length === 0 && (
          <div
            data-ocid="leaderboard.empty_state"
            className="text-center py-12"
          >
            <p className="text-4xl mb-3">🏆</p>
            <p className="text-muted-foreground text-sm">
              {t.emptyLeaderboard}
            </p>
          </div>
        )}

        {displayLeaders.map((user, index) => {
          const rankStyle = index < 3 ? RANK_COLORS[index] : null;
          return (
            <motion.div
              key={`${user.username}-${index}`}
              data-ocid={`leaderboard.item.${index + 1}`}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl"
              style={{
                background: rankStyle
                  ? `${rankStyle.bg.replace(")", " / 0.08)")}`
                  : "oklch(var(--card) / 0.5)",
                border: rankStyle
                  ? `1px solid ${rankStyle.bg.replace(")", " / 0.3)")}`
                  : "1px solid oklch(var(--border))",
                boxShadow: rankStyle ? `0 0 12px ${rankStyle.glow}` : "none",
              }}
            >
              {/* Rank */}
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black font-display flex-shrink-0"
                style={{
                  background: rankStyle
                    ? `${rankStyle.bg.replace(")", " / 0.2)")}`
                    : "oklch(var(--muted) / 0.4)",
                  color: rankStyle
                    ? rankStyle.bg
                    : "oklch(var(--muted-foreground))",
                }}
              >
                {index < 3 ? rankStyle!.icon : index + 1}
              </div>

              {/* Avatar */}
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: "oklch(var(--primary) / 0.15)",
                  color: "oklch(var(--primary))",
                  border: "1px solid oklch(var(--primary) / 0.3)",
                }}
              >
                {user.username.slice(0, 1)}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-semibold truncate">
                    {user.username}
                  </p>
                  {user.isFoundingPlayer && (
                    <span
                      className="text-[8px] px-1 py-0.5 rounded font-bold"
                      style={{
                        background: "oklch(var(--primary) / 0.2)",
                        color: "oklch(var(--primary))",
                      }}
                    >
                      🌟
                    </span>
                  )}
                  {user.premium && (
                    <span
                      className="text-[8px] px-1 py-0.5 rounded font-bold"
                      style={{
                        background: "oklch(0.8 0.18 85 / 0.2)",
                        color: "oklch(0.8 0.18 85)",
                      }}
                    >
                      PRO
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 mt-0.5">
                  <div className="flex items-center gap-1">
                    <Zap
                      size={10}
                      style={{ color: "oklch(var(--neon-cyan))" }}
                    />
                    <span
                      className="text-[11px] font-bold"
                      style={{ color: "oklch(var(--neon-cyan))" }}
                    >
                      {user.xp.toString()} XP
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame
                      size={10}
                      style={{ color: "oklch(var(--destructive))" }}
                    />
                    <span className="text-[11px] text-muted-foreground">
                      {user.streak.toString()} {t.days}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </main>
  );
}
