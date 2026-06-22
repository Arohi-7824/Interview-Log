import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import type { MatchScore } from "@interview/types";

export function useEmbedResume() {
  return useMutation({
    mutationFn: (data: { label: string; content: string }) =>
      api.post<{ id: string }>("/resume-match/embed", data),
  });
}

export function useMatchResume() {
  return useMutation({
    mutationFn: (resumeId: string) =>
      api.get<MatchScore[]>(`/resume-match/match/${resumeId}`),
  });
}
