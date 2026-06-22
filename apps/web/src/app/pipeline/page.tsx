"use client";

import { useState, useEffect } from "react";
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { useCompanies, useUpdateCompany } from "@/hooks/useCompanies";
import { PipelineColumn } from "@/components/pipeline/PipelineColumn";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

const STAGES = [
  { key: "APPLIED", label: "Applied" },
  { key: "OA", label: "OA" },
  { key: "PHONE_SCREEN", label: "Phone Screen" },
  { key: "TECHNICAL", label: "Technical" },
  { key: "FINAL_ROUND", label: "Final Round" },
  { key: "OFFER", label: "Offer" },
  { key: "REJECTED", label: "Rejected" },
];

export default function PipelinePage() {
  const { data: companies, isLoading, refetch } = useCompanies();
  const updateCompany = useUpdateCompany();
  const [localCompanies, setLocalCompanies] = useState<any[]>([]);

  useEffect(() => {
    if (companies) setLocalCompanies(companies);
  }, [companies]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const companyId = active.id as string;
    const newStage = over.id as string;

    const company = localCompanies.find((c) => c.id === companyId);
    if (!company || company.stage === newStage) return;

    // optimistic update
    setLocalCompanies((prev) =>
      prev.map((c) => (c.id === companyId ? { ...c, stage: newStage } : c))
    );

    updateCompany.mutate(
      { id: companyId, data: { stage: newStage as any } },
      {
        onSuccess: () => {
          toast.success(`${company.name} moved to ${newStage.replace("_", " ")}`);
        },
        onError: () => {
          toast.error("Failed to update stage");
          refetch();
        },
      }
    );
  }

  if (isLoading) {
    return (
      <div className="p-10">
        <Skeleton className="h-10 w-48 mb-8" />
        <div className="flex gap-4">
          {STAGES.map((s) => (
            <Skeleton key={s.key} className="h-96 w-72 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-10">
      <div className="mb-8">
        <p className="text-xs text-slate uppercase tracking-wide mb-2">
          Drag cards to update stage
        </p>
        <h1 className="font-serif text-4xl text-ink tracking-tight">
          Pipeline
        </h1>
      </div>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STAGES.map((stage) => (
            <PipelineColumn
              key={stage.key}
              stage={stage.key}
              label={stage.label}
              companies={localCompanies.filter((c) => c.stage === stage.key)}
            />
          ))}
        </div>
      </DndContext>
    </div>
  );
}
