"use client";

import { useDraggable } from "@dnd-kit/core";
import { Badge } from "@/components/ui/badge";
import { CSS } from "@dnd-kit/utilities";
import Link from "next/link";

const PRIORITY_COLOR: Record<string, string> = {
  DREAM: "#E15554",
  HIGH: "#E8A93B",
  MEDIUM: "#6B7280",
  LOW: "#A3A3A3",
};

export function PipelineCard({ company }: { company: any }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: company.id });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="bg-white rounded-lg border border-black/5 shadow-sm p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-serif text-[15px] text-ink leading-tight">
          {company.name}
        </p>
        <div
          className="w-2 h-2 rounded-full shrink-0 mt-1.5"
          style={{ backgroundColor: PRIORITY_COLOR[company.priority] }}
        />
      </div>
      <p className="text-xs text-slate mt-1">{company.role}</p>
      {company.location && (
        <p className="text-[11px] text-slate/60 mt-0.5">{company.location}</p>
      )}
      <Link
        href={`/company/${company.id}`}
        className="text-[11px] text-ink/60 hover:text-ink mt-2 inline-block underline underline-offset-2"
        onClick={(e) => e.stopPropagation()}
      >
        View details
      </Link>
    </div>
  );
}
