import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useState } from "react";
import BottomNav from "./components/BottomNav";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { I18nProvider } from "./lib/i18nContext";
import ConfessionsPage from "./pages/ConfessionsPage";
import CustomDaresPage from "./pages/CustomDaresPage";
import HomePage from "./pages/HomePage";
import LeaderboardPage from "./pages/LeaderboardPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";

// ── Root Layout ───────────────────────────────────────────────────────────────

function RootLayout() {
  return (
    <div className="max-w-lg mx-auto min-h-screen relative">
      <Outlet />
      <BottomNav />
    </div>
  );
}

// ── Routes ────────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({ component: RootLayout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const confessionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/confessions",
  component: ConfessionsPage,
});

const customDaresRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/custom-dares",
  component: CustomDaresPage,
});

const leaderboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/leaderboard",
  component: LeaderboardPage,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: ProfilePage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  confessionsRoute,
  customDaresRoute,
  leaderboardRoute,
  profileRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// ── App Shell with Auth Gate ──────────────────────────────────────────────────

function AppShell() {
  const { identity, isInitializing } = useInternetIdentity();
  const [guestMode, setGuestMode] = useState(false);

  const isAuthenticated = !!identity || guestMode;

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl animate-pulse"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.68 0.28 300 / 0.3), oklch(0.65 0.28 240 / 0.3))",
              boxShadow: "0 0 30px oklch(0.68 0.28 300 / 0.3)",
            }}
          />
          <p className="text-sm text-muted-foreground">Loading SecretSpin...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="max-w-lg mx-auto min-h-screen">
        <LoginPage onGuestPlay={() => setGuestMode(true)} />
      </div>
    );
  }

  return <RouterProvider router={router} />;
}

// ── Root App ──────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <I18nProvider>
      <AppShell />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "oklch(0.12 0.04 285)",
            border: "1px solid oklch(0.68 0.28 300 / 0.4)",
            color: "oklch(0.96 0.01 285)",
          },
        }}
      />
    </I18nProvider>
  );
}
