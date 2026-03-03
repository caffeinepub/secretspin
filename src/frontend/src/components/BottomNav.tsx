import { Link, useRouterState } from "@tanstack/react-router";
import { Home, MessageCircle, Trophy, User, Zap } from "lucide-react";
import { useI18n } from "../lib/i18nContext";

const navItems = [
  { path: "/", icon: Home, labelKey: "home" as const, ocid: "nav.home_link" },
  {
    path: "/confessions",
    icon: MessageCircle,
    labelKey: "confessions" as const,
    ocid: "nav.confessions_link",
  },
  {
    path: "/custom-dares",
    icon: Zap,
    labelKey: "customDares" as const,
    ocid: "nav.custom_dares_link",
  },
  {
    path: "/leaderboard",
    icon: Trophy,
    labelKey: "leaderboard" as const,
    ocid: "nav.leaderboard_link",
  },
  {
    path: "/profile",
    icon: User,
    labelKey: "profile" as const,
    ocid: "nav.profile_link",
  },
];

export default function BottomNav() {
  const { t } = useI18n();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-bottom">
      <div
        className="glass-card border-t border-primary/20 px-2 py-2"
        style={{
          background: "oklch(0.06 0.03 285 / 0.95)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="flex items-center justify-around max-w-lg mx-auto">
          {navItems.map(({ path, icon: Icon, labelKey, ocid }) => {
            const isActive = currentPath === path;
            return (
              <Link
                key={path}
                to={path}
                data-ocid={ocid}
                className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all duration-200 relative"
                style={{
                  color: isActive
                    ? "oklch(var(--primary))"
                    : "oklch(var(--muted-foreground))",
                }}
              >
                {isActive && (
                  <span
                    className="absolute inset-0 rounded-xl opacity-20"
                    style={{ background: "oklch(var(--primary))" }}
                  />
                )}
                <Icon
                  size={20}
                  style={{
                    filter: isActive
                      ? "drop-shadow(0 0 6px oklch(var(--primary)))"
                      : "none",
                  }}
                />
                <span className="text-[10px] font-medium">{t[labelKey]}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
