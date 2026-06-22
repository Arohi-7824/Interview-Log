import { useCreateCompany } from "./useCompanies";
import { useState } from "react";
import { toast } from "sonner";

export function useCompanyForm(onSuccess?: () => void) {
  const createCompany = useCreateCompany();
  const [open, setOpen] = useState(false);

  async function submit(data: {
    name: string;
    role: string;
    location?: string;
    team?: string;
    priority?: string;
    jobUrl?: string;
    jobDescription?: string;
  }) {
    try {
      await createCompany.mutateAsync(data as any);
      toast.success(`${data.name} added to your pipeline`);
      setOpen(false);
      onSuccess?.();
    } catch (err: any) {
      toast.error(err.message ?? "Failed to add company");
    }
  }

  return { submit, open, setOpen, isPending: createCompany.isPending };
}
