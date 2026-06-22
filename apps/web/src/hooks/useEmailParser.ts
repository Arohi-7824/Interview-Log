import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api-client";
import type { ParsedEmail } from "@interview/types";

export function useParseEmail() {
  return useMutation({
    mutationFn: (emailText: string) =>
      api.post<ParsedEmail>("/parse-email", { emailText }),
  });
}
