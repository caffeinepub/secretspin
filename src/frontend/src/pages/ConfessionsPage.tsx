import { Heart, Lock, Send, Trash2, TrendingUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useConfessions,
  useIsAdmin,
  useRemoveConfession,
  useSubmitConfession,
  useUpvoteConfession,
} from "../hooks/useQueries";
import { useI18n } from "../lib/i18nContext";

// Sample seeded confessions for initial display
const SAMPLE_CONFESSIONS = [
  {
    id: BigInt(-1),
    text: "I once ate my roommate's food and blamed it on the ghost 👻",
    upvotes: BigInt(47),
  },
  {
    id: BigInt(-2),
    text: "I've been pretending to understand what my professor says for 2 whole semesters",
    upvotes: BigInt(89),
  },
  {
    id: BigInt(-3),
    text: "I still cry while watching animated movies... especially when the dog dies 🐶",
    upvotes: BigInt(134),
  },
  {
    id: BigInt(-4),
    text: "I rehearse conversations in my head before making phone calls",
    upvotes: BigInt(62),
  },
  {
    id: BigInt(-5),
    text: "I googled how to act normal at parties",
    upvotes: BigInt(201),
  },
];

export default function ConfessionsPage() {
  const { t } = useI18n();
  const { identity } = useInternetIdentity();
  const isLoggedIn = !!identity;

  const [text, setText] = useState("");
  const { data: confessions = [], isLoading } = useConfessions();
  const { data: isAdmin = false } = useIsAdmin();
  const submitConfession = useSubmitConfession();
  const upvote = useUpvoteConfession();
  const removeConfession = useRemoveConfession();

  // Merge real + sample confessions for display
  const allConfessions = [
    ...confessions,
    ...(confessions.length === 0 ? SAMPLE_CONFESSIONS : []),
  ].sort((a, b) => (b.upvotes > a.upvotes ? 1 : -1));

  const handleSubmit = () => {
    if (!isLoggedIn) {
      toast.error(t.loginToSave);
      return;
    }
    if (!text.trim()) return;
    submitConfession.mutate(text.trim(), {
      onSuccess: () => {
        setText("");
        toast.success("Secret confessed! 🤫");
      },
      onError: () => toast.error("Failed to confess. Try again."),
    });
  };

  const handleUpvote = (id: bigint) => {
    if (!isLoggedIn) {
      toast.error(t.loginToSave);
      return;
    }
    upvote.mutate(id);
  };

  const handleDelete = (id: bigint) => {
    removeConfession.mutate(id, {
      onSuccess: () => toast.success("Confession removed"),
    });
  };

  return (
    <main className="min-h-screen pb-24">
      {/* Header */}
      <header className="px-5 pt-12 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Lock size={16} style={{ color: "oklch(var(--primary))" }} />
          <h1 className="text-2xl font-display font-black gradient-text">
            {t.confessSecret}
          </h1>
        </div>
        <p className="text-xs text-muted-foreground">
          {t.anonymous} · {t.confessions}
        </p>
      </header>

      {/* Submit form */}
      <div className="px-5 mb-5">
        <div
          className="rounded-2xl p-4"
          style={{
            background: "oklch(var(--card) / 0.7)",
            border: "1px solid oklch(var(--primary) / 0.25)",
            backdropFilter: "blur(12px)",
          }}
        >
          <textarea
            data-ocid="confessions.input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.confessionPlaceholder}
            maxLength={280}
            rows={3}
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none"
          />
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-muted-foreground">
              {text.length}/280
            </span>
            <button
              type="button"
              data-ocid="confessions.submit_button"
              onClick={handleSubmit}
              disabled={!text.trim() || submitConfession.isPending}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all hover:scale-105 active:scale-95 disabled:opacity-40"
              style={{
                background: "oklch(var(--primary) / 0.2)",
                color: "oklch(var(--primary))",
                border: "1px solid oklch(var(--primary) / 0.5)",
                boxShadow: "0 0 12px oklch(var(--primary) / 0.25)",
              }}
            >
              <Send size={14} />
              {t.confess}
            </button>
          </div>
        </div>
      </div>

      {/* Sort indicator */}
      <div className="px-5 mb-3 flex items-center gap-1.5">
        <TrendingUp
          size={13}
          style={{ color: "oklch(var(--muted-foreground))" }}
        />
        <span className="text-xs text-muted-foreground font-medium">
          Most upvoted
        </span>
      </div>

      {/* Confessions list */}
      <div className="px-5 space-y-3">
        {isLoading && (
          <div data-ocid="confessions.loading_state" className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-24 rounded-2xl animate-pulse"
                style={{ background: "oklch(var(--muted) / 0.3)" }}
              />
            ))}
          </div>
        )}

        {!isLoading && allConfessions.length === 0 && (
          <div
            data-ocid="confessions.empty_state"
            className="text-center py-12"
          >
            <p className="text-4xl mb-3">🤫</p>
            <p className="text-muted-foreground text-sm">{t.noConfessions}</p>
          </div>
        )}

        <AnimatePresence>
          {allConfessions.map((confession, index) => (
            <motion.div
              key={confession.id.toString()}
              data-ocid={`confessions.item.${index + 1}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-2xl p-4 relative overflow-hidden"
              style={{
                background: "oklch(var(--card) / 0.6)",
                border: "1px solid oklch(var(--border))",
                backdropFilter: "blur(8px)",
              }}
            >
              {/* Rank glow for top confessions */}
              {index < 3 && (
                <div
                  className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
                  style={{
                    background:
                      index === 0
                        ? "linear-gradient(to bottom, gold, goldenrod)"
                        : index === 1
                          ? "linear-gradient(to bottom, #c0c0c0, #a0a0a0)"
                          : "linear-gradient(to bottom, #cd7f32, #b8622a)",
                  }}
                />
              )}

              <p className="text-sm text-foreground leading-relaxed mb-3 pl-1">
                {confession.text}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full"
                    style={{
                      background: "oklch(var(--muted) / 0.5)",
                      color: "oklch(var(--muted-foreground))",
                    }}
                  >
                    {t.anonymous}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {isAdmin && confession.id >= 0 && (
                    <button
                      type="button"
                      data-ocid={`confessions.delete_button.${index + 1}`}
                      onClick={() => handleDelete(confession.id)}
                      className="p-1.5 rounded-lg hover:bg-destructive/20 transition-colors"
                      style={{ color: "oklch(var(--destructive))" }}
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                  <button
                    type="button"
                    data-ocid={`confessions.upvote_button.${index + 1}`}
                    onClick={() => handleUpvote(confession.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all hover:scale-105 active:scale-95"
                    style={{
                      background: "oklch(var(--destructive) / 0.1)",
                      color: "oklch(var(--destructive))",
                      border: "1px solid oklch(var(--destructive) / 0.3)",
                    }}
                  >
                    <Heart size={12} fill="currentColor" />
                    {confession.upvotes.toString()}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </main>
  );
}
