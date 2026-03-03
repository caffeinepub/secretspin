import { ChevronDown, ChevronUp, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { Mode, QuestionType } from "../backend.d";
import GameCard from "../components/GameCard";
import LanguageSelector from "../components/LanguageSelector";
import SpinBottle3D from "../components/SpinBottle3D";
import { useI18n } from "../lib/i18nContext";

const MODES = [
  { value: Mode.normal, emoji: "🎯" },
  { value: Mode.party, emoji: "🎉" },
  { value: Mode.extreme, emoji: "🔥" },
];

const DEFAULT_PLAYERS = ["Alex", "Sam", "Riya", "Arjun"];

export default function HomePage() {
  const { t } = useI18n();
  const [mode, setMode] = useState<Mode>(Mode.normal);
  const [players, setPlayers] = useState<string[]>(DEFAULT_PLAYERS);
  const [newPlayer, setNewPlayer] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const [questionType, setQuestionType] = useState<QuestionType>(
    QuestionType.truth,
  );
  const [showGameCard, setShowGameCard] = useState(false);
  const [showPlayers, setShowPlayers] = useState(false);

  const handleAddPlayer = useCallback(() => {
    const trimmed = newPlayer.trim();
    if (!trimmed || players.length >= 8) return;
    setPlayers((prev) => [...prev, trimmed]);
    setNewPlayer("");
  }, [newPlayer, players.length]);

  const handleRemovePlayer = useCallback((index: number) => {
    setPlayers((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handlePlayerSelected = useCallback((player: string) => {
    setSelectedPlayer(player);
  }, []);

  const handleTruth = useCallback(() => {
    if (players.length < 2) return;
    setQuestionType(QuestionType.truth);
    if (selectedPlayer) {
      setShowGameCard(true);
    }
  }, [players.length, selectedPlayer]);

  const handleDare = useCallback(() => {
    if (players.length < 2) return;
    setQuestionType(QuestionType.dare);
    if (selectedPlayer) {
      setShowGameCard(true);
    }
  }, [players.length, selectedPlayer]);

  const handleCloseGameCard = useCallback(() => {
    setShowGameCard(false);
    setSelectedPlayer(null);
  }, []);

  const canPlay = players.length >= 2;

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-12 pb-4">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/generated/secretspin-icon-transparent.dim_512x512.png"
            alt="SecretSpin"
            className="w-9 h-9 object-contain rounded-xl"
            style={{
              filter: "drop-shadow(0 0 8px oklch(0.68 0.28 300 / 0.6))",
            }}
          />
          <div>
            <h1 className="text-lg font-display font-black gradient-text leading-none">
              SecretSpin
            </h1>
            <p className="text-[10px] text-muted-foreground">{t.tagline}</p>
          </div>
        </div>
        <LanguageSelector data-ocid="home.language.select" />
      </header>

      {/* Mode Selector */}
      <div className="px-5 mb-4">
        <div
          className="flex rounded-2xl p-1 gap-1"
          style={{
            background: "oklch(var(--muted) / 0.4)",
            border: "1px solid oklch(var(--border))",
          }}
        >
          {MODES.map(({ value, emoji }) => {
            const isActive = mode === value;
            return (
              <button
                type="button"
                key={value}
                data-ocid="home.mode.tab"
                onClick={() => setMode(value)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-bold transition-all duration-200"
                style={{
                  background: isActive
                    ? "oklch(var(--primary) / 0.2)"
                    : "transparent",
                  color: isActive
                    ? "oklch(var(--primary))"
                    : "oklch(var(--muted-foreground))",
                  border: isActive
                    ? "1px solid oklch(var(--primary) / 0.5)"
                    : "1px solid transparent",
                  boxShadow: isActive
                    ? "0 0 12px oklch(var(--primary) / 0.3)"
                    : "none",
                  textShadow: isActive
                    ? "0 0 10px oklch(var(--primary))"
                    : "none",
                }}
              >
                <span>{emoji}</span>
                <span>{t[value as keyof typeof t] as string}</span>
                {value === Mode.extreme && isActive && (
                  <span className="text-[9px] font-black px-1 py-0.5 rounded-full bg-destructive/80 text-destructive-foreground">
                    18+
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Spin Bottle */}
      <div className="relative px-4 mb-2">
        <div className="relative">
          <SpinBottle3D
            players={players}
            onPlayerSelected={handlePlayerSelected}
            disabled={!canPlay}
          />
          {!canPlay && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="text-xs text-muted-foreground bg-background/80 px-3 py-1.5 rounded-full">
                {t.addMinPlayers}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Selected player indicator */}
      <AnimatePresence>
        {selectedPlayer && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mx-5 mb-4 px-4 py-2.5 rounded-2xl text-center"
            style={{
              background: "oklch(var(--primary) / 0.12)",
              border: "1px solid oklch(var(--primary) / 0.4)",
              boxShadow: "0 0 20px oklch(var(--primary) / 0.2)",
            }}
          >
            <span className="text-xs text-muted-foreground">
              {t.selectedPlayer}
            </span>
            <p
              className="text-lg font-display font-bold"
              style={{
                color: "oklch(var(--primary))",
                textShadow: "0 0 12px oklch(var(--primary))",
              }}
            >
              {selectedPlayer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Truth & Dare buttons */}
      <div className="flex gap-3 px-5 mb-5">
        <button
          type="button"
          data-ocid="home.truth_button"
          onClick={handleTruth}
          disabled={!canPlay || !selectedPlayer}
          className="flex-1 py-4 rounded-2xl font-display font-black text-lg transition-all duration-200 hover:scale-105 active:scale-95 disabled:cursor-not-allowed"
          style={
            canPlay && selectedPlayer
              ? {
                  background: "oklch(0.68 0.28 300 / 0.18)",
                  color: "oklch(0.88 0.22 300)",
                  border: "2px solid oklch(0.68 0.28 300 / 0.7)",
                  boxShadow:
                    "0 0 28px oklch(0.68 0.28 300 / 0.5), inset 0 0 18px oklch(0.68 0.28 300 / 0.12)",
                  textShadow: "0 0 18px oklch(0.68 0.28 300)",
                }
              : {
                  background: "oklch(0.68 0.28 300 / 0.06)",
                  color: "oklch(0.68 0.28 300 / 0.55)",
                  border: "2px solid oklch(0.68 0.28 300 / 0.25)",
                  boxShadow: "none",
                }
          }
        >
          <div>
            <div className="text-xl mb-0.5">🤫</div>
            <div>{t.truth}</div>
            {!selectedPlayer && canPlay && (
              <div className="text-[10px] font-normal mt-0.5 opacity-70">
                Spin first
              </div>
            )}
          </div>
        </button>
        <button
          type="button"
          data-ocid="home.dare_button"
          onClick={handleDare}
          disabled={!canPlay || !selectedPlayer}
          className="flex-1 py-4 rounded-2xl font-display font-black text-lg transition-all duration-200 hover:scale-105 active:scale-95 disabled:cursor-not-allowed"
          style={
            canPlay && selectedPlayer
              ? {
                  background: "oklch(0.62 0.25 240 / 0.18)",
                  color: "oklch(0.82 0.2 240)",
                  border: "2px solid oklch(0.62 0.25 240 / 0.7)",
                  boxShadow:
                    "0 0 28px oklch(0.62 0.25 240 / 0.5), inset 0 0 18px oklch(0.62 0.25 240 / 0.12)",
                  textShadow: "0 0 18px oklch(0.62 0.25 240)",
                }
              : {
                  background: "oklch(0.62 0.25 240 / 0.06)",
                  color: "oklch(0.62 0.25 240 / 0.55)",
                  border: "2px solid oklch(0.62 0.25 240 / 0.25)",
                  boxShadow: "none",
                }
          }
        >
          <div>
            <div className="text-xl mb-0.5">⚡</div>
            <div>{t.dare}</div>
            {!selectedPlayer && canPlay && (
              <div className="text-[10px] font-normal mt-0.5 opacity-70">
                Spin first
              </div>
            )}
          </div>
        </button>
      </div>

      {/* Player List Toggle */}
      <div className="px-5">
        <button
          type="button"
          onClick={() => setShowPlayers((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all"
          style={{
            background: "oklch(var(--muted) / 0.3)",
            border: "1px solid oklch(var(--border))",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">
              {t.players}
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded-full font-bold"
              style={{
                background: "oklch(var(--primary) / 0.2)",
                color: "oklch(var(--primary))",
              }}
            >
              {players.length}/8
            </span>
          </div>
          {showPlayers ? (
            <ChevronUp size={16} className="text-muted-foreground" />
          ) : (
            <ChevronDown size={16} className="text-muted-foreground" />
          )}
        </button>

        <AnimatePresence>
          {showPlayers && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="pt-3 space-y-2">
                {/* Add player input */}
                <div className="flex gap-2">
                  <input
                    data-ocid="home.players.input"
                    value={newPlayer}
                    onChange={(e) => setNewPlayer(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddPlayer()}
                    placeholder={t.addPlayerPlaceholder}
                    maxLength={20}
                    className="flex-1 bg-muted/40 rounded-xl px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 ring-primary/50 border border-border"
                  />
                  <button
                    type="button"
                    data-ocid="home.players.add_button"
                    onClick={handleAddPlayer}
                    disabled={players.length >= 8 || !newPlayer.trim()}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-40"
                    style={{
                      background: "oklch(var(--primary) / 0.2)",
                      color: "oklch(var(--primary))",
                      border: "1px solid oklch(var(--primary) / 0.4)",
                    }}
                  >
                    <Plus size={18} />
                  </button>
                </div>

                {/* Player list */}
                {players.map((player, index) => (
                  <motion.div
                    key={player}
                    data-ocid={`home.players.item.${index + 1}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl"
                    style={{
                      background: "oklch(var(--muted) / 0.25)",
                      border: "1px solid oklch(var(--border))",
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          background: "oklch(var(--primary) / 0.2)",
                          color: "oklch(var(--primary))",
                        }}
                      >
                        {player.slice(0, 1).toUpperCase()}
                      </div>
                      <span className="text-sm font-medium">{player}</span>
                    </div>
                    <button
                      type="button"
                      data-ocid={`home.players.delete_button.${index + 1}`}
                      onClick={() => handleRemovePlayer(index)}
                      className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-destructive/20 transition-colors"
                      style={{ color: "oklch(var(--muted-foreground))" }}
                    >
                      <X size={12} />
                    </button>
                  </motion.div>
                ))}

                {players.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground py-4">
                    {t.noPlayers}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Game Card overlay */}
      <AnimatePresence>
        {showGameCard && selectedPlayer && (
          <GameCard
            player={selectedPlayer}
            questionType={questionType}
            mode={mode}
            onClose={handleCloseGameCard}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
