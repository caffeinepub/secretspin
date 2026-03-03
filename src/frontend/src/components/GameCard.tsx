import { SkipForward, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { Mode, QuestionType } from "../backend.d";
import { useCallerProfile, useSaveProfile } from "../hooks/useQueries";
import { useI18n } from "../lib/i18nContext";
import { getLocalQuestion } from "../lib/questions";

interface GameCardProps {
  player: string;
  questionType: QuestionType;
  mode: Mode;
  onClose: () => void;
}

export default function GameCard({
  player,
  questionType,
  mode,
  onClose,
}: GameCardProps) {
  const { t, language } = useI18n();
  const [question, setQuestion] = useState(() =>
    getLocalQuestion(questionType, mode, language),
  );
  const [showXP, setShowXP] = useState(false);
  const [questionKey, setQuestionKey] = useState(0);
  const { data: profile } = useCallerProfile();
  const saveProfile = useSaveProfile();

  const isParty = mode === Mode.party;
  const isExtreme = mode === Mode.extreme;

  const cardColor =
    questionType === QuestionType.truth
      ? "oklch(var(--primary))"
      : "oklch(var(--secondary))";

  const cardGlow =
    questionType === QuestionType.truth
      ? "0 0 30px oklch(0.68 0.28 300 / 0.5), 0 0 60px oklch(0.68 0.28 300 / 0.25)"
      : "0 0 30px oklch(0.65 0.28 240 / 0.5), 0 0 60px oklch(0.65 0.28 240 / 0.25)";

  const getNextQuestion = useCallback(() => {
    setQuestionKey((k) => k + 1);
    setQuestion(getLocalQuestion(questionType, mode, language));
  }, [questionType, mode, language]);

  const handleComplete = useCallback(() => {
    setShowXP(true);

    // Award XP to profile
    if (profile) {
      const updated = {
        ...profile,
        xp: profile.xp + BigInt(10),
        streak: profile.streak,
      };
      saveProfile.mutate(updated);
    }

    setTimeout(() => {
      setShowXP(false);
      onClose();
    }, 1800);
  }, [profile, saveProfile, onClose]);

  // Re-generate when language changes
  useEffect(() => {
    setQuestion(getLocalQuestion(questionType, mode, language));
  }, [language, questionType, mode]);

  const modeEmoji = isExtreme ? "🔥" : isParty ? "🎉" : "🎯";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        background: "oklch(0.04 0.02 285 / 0.9)",
        backdropFilter: "blur(8px)",
      }}
    >
      <motion.div
        initial={{ scale: 0.8, rotateY: -15, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        exit={{ scale: 0.8, rotateY: 15, opacity: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        className="w-full max-w-sm relative"
      >
        {/* Card */}
        <div
          className="rounded-3xl p-6 relative overflow-hidden"
          style={{
            background: "oklch(0.08 0.04 285 / 0.97)",
            border: `1.5px solid ${cardColor.replace(")", " / 0.5)")}`,
            boxShadow: cardGlow,
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Top stripe */}
          <div
            className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
            style={{
              background: `linear-gradient(to right, transparent 5%, ${cardColor} 35%, ${
                questionType === QuestionType.truth
                  ? "oklch(0.75 0.22 195)"
                  : "oklch(0.68 0.28 300)"
              } 65%, transparent 95%)`,
              boxShadow: `0 0 12px ${cardColor.replace(")", " / 0.6)")}`,
            }}
          />

          {/* Close button */}
          <button
            type="button"
            data-ocid="game_card.close_button"
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{
              background: "oklch(var(--muted) / 0.6)",
              color: "oklch(var(--muted-foreground))",
            }}
          >
            <X size={14} />
          </button>

          {/* Mode badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-base">{modeEmoji}</span>
            <span
              className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
              style={{
                color: cardColor,
                background: `${cardColor.replace(")", " / 0.15)")}`,
                border: `1px solid ${cardColor.replace(")", " / 0.3)")}`,
              }}
            >
              {questionType === QuestionType.truth ? t.truth : t.dare}
            </span>
          </div>

          {/* Player name */}
          <div className="mb-5">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">
              {t.selectedPlayer}
            </p>
            <h2
              className="text-2xl font-display font-bold"
              style={{ color: cardColor, textShadow: `0 0 20px ${cardColor}` }}
            >
              {player}
            </h2>
          </div>

          {/* Question */}
          <AnimatePresence mode="wait">
            <motion.div
              key={questionKey}
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative rounded-2xl p-5 mb-6 overflow-hidden"
              style={{
                background:
                  questionType === QuestionType.truth
                    ? "oklch(0.68 0.28 300 / 0.07)"
                    : "oklch(0.62 0.25 240 / 0.07)",
                border: `1px solid ${cardColor.replace(")", " / 0.2)")}`,
              }}
            >
              {/* Ambient inner glow */}
              <div
                className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{
                  background:
                    questionType === QuestionType.truth
                      ? "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.68 0.28 300 / 0.12), transparent)"
                      : "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.62 0.25 240 / 0.12), transparent)",
                }}
              />
              {/* Question mark accent */}
              <div
                className="absolute -top-2 -right-2 text-5xl font-black leading-none pointer-events-none select-none"
                style={{
                  color: cardColor.replace(")", " / 0.08)"),
                  fontFamily: "Bricolage Grotesque, sans-serif",
                }}
              >
                ?
              </div>
              <p
                className="relative text-base leading-relaxed font-semibold"
                style={{
                  color: "oklch(0.97 0.01 285)",
                  textShadow: `0 0 30px ${cardColor.replace(")", " / 0.25)")}`,
                }}
              >
                {question}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              type="button"
              data-ocid="game_card.next_button"
              onClick={getNextQuestion}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-105 active:scale-95"
              style={{
                background: "oklch(var(--muted) / 0.6)",
                color: "oklch(var(--muted-foreground))",
                border: "1px solid oklch(var(--border))",
              }}
            >
              <SkipForward size={14} />
              {t.skipDare}
            </button>
            <button
              type="button"
              data-ocid="game_card.done_button"
              onClick={handleComplete}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${cardColor}, ${
                  questionType === QuestionType.truth
                    ? "oklch(0.72 0.22 195)"
                    : "oklch(0.68 0.28 300)"
                })`,
                color: "oklch(0.05 0.01 285)",
                boxShadow: `0 0 20px ${cardColor.replace(")", " / 0.55)")}, 0 4px 15px oklch(0 0 0 / 0.3)`,
              }}
            >
              <Sparkles size={14} />
              Done! +10 XP
            </button>
          </div>
        </div>

        {/* XP Award Animation */}
        <AnimatePresence>
          {showXP && (
            <motion.div
              initial={{ opacity: 1, y: 0, scale: 1 }}
              animate={{ opacity: 0, y: -80, scale: 1.5 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            >
              <span
                className="text-3xl font-display font-black"
                style={{
                  color: "oklch(var(--neon-cyan))",
                  textShadow: "0 0 20px oklch(var(--neon-cyan))",
                }}
              >
                +10 XP ⚡
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
