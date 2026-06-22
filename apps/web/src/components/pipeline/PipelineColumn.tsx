"use client";

import { useDroppable } from "@dnd-kit/core";
import { PipelineCard } from "./PipelineCard";
import { cn } from "@/lib/utils";

export function PipelineColumn({
  stage,
  label,
  companies,
}: {
  stage: string;
  label: string;
  companies: any[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: stage });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex flex-col w-72 shrink-0 rounded-xl bg-black/[0.02] border border-black/5 transition-colors",
        isOver && "bg-black/[0.05] border-ink/20"
      )}
    >
      <div className="px-4 py-3 border-b border-black/5 flex items-center justify-between">
        <h3 className="text-xs font-semibold text-ink uppercase tracking-wide">
          {label}
        </h3>
        <span className="text-[11px] text-slate bg-white px-2 py-0.5 rounded-full border border-black/5">
          {companies.length}
        </span>
      </div>
      <div className="flex-1 p-3 space-y-2.5 min-h-[200px] overflow-y-auto">
        {companies.map((company) => (
          <PipelineCard key={company.id} company={company} />
        ))}
      </div>
    </div>
  );
}
