import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Mode, QuestionType } from "../backend.d";
import type { Confession, UserProfile } from "../backend.d";
import { useActor } from "./useActor";

// ── Profile ──────────────────────────────────────────────────────────────────

export function useCallerProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["callerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("No actor");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

export function useCreateProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      language,
    }: { name: string; language: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.createOrUpdateProfile(name, language);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

export function useSetLanguage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (language: string) => {
      if (!actor) throw new Error("No actor");
      return actor.setUserLanguage(language);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

// ── Questions ─────────────────────────────────────────────────────────────────

export function useGenerateQuestion(
  type: QuestionType,
  mode: Mode,
  lang: string,
  enabled: boolean,
) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["question", type, mode, lang, Date.now()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.generateRandomQuestion(type, mode, lang);
    },
    enabled: !!actor && !isFetching && enabled,
    staleTime: 0,
  });
}

// ── Confessions ───────────────────────────────────────────────────────────────

export function useConfessions() {
  const { actor, isFetching } = useActor();
  return useQuery<Confession[]>({
    queryKey: ["confessions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllConfessions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitConfession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (text: string) => {
      if (!actor) throw new Error("No actor");
      return actor.submitConfession(text);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["confessions"] });
    },
  });
}

export function useUpvoteConfession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.upvoteConfession(id);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["confessions"] });
    },
  });
}

export function useRemoveConfession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.removeConfession(id);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["confessions"] });
    },
  });
}

// ── Custom Dares ──────────────────────────────────────────────────────────────

export function useSaveCustomDare() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (text: string) => {
      if (!actor) throw new Error("No actor");
      return actor.saveCustomDare(text);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

export function useRemoveCustomDare() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (dare: string) => {
      if (!actor) throw new Error("No actor");
      return actor.removeCustomDare(dare);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}

// ── Leaderboard ───────────────────────────────────────────────────────────────

export function useLeaderboard() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTop10UsersByXP();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Referral ──────────────────────────────────────────────────────────────────

export function useSendReferral() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error("No actor");
      return actor.sendReferral(code);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}
