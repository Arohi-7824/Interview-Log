"use client";

import { useCompanies } from "@/hooks/useCompanies";
import { AddCompanyDialog } from "@/components/company/AddCompanyDialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import Link from "next/link";

const STAGES = ["APPLIED", "OA", "PHONE_SCREEN", "TECHNICAL", "FINAL_ROUND", "OFFER"];

const PRIORITY_COLOR: Record<string, string> = {
  DREAM: "#E15554",
  HIGH: "#E8A93B",
  MEDIUM: "#6B7280",
  LOW: "#A3A3A3",
};

function StageThread({ stage }: { stage: string }) {
  const currentIndex = STAGES.indexOf(stage);
  return (
    <div className="stage-thread">
      {STAGES.map((s, i) => (
        <div
          key={s}
          className={cn(
            "stage-dot",
            i < currentIndex && "filled",
            i === currentIndex && "current"
          )}
        />
      ))}
    </div>
  );
}

export default function CompaniesPage() {
  const { data: companies, isLoading, refetch } = useCompanies();

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <div className="flex items-start justify-between mb-10">
        <div>
          <p className="text-xs text-slate uppercase tracking-wide mb-2">
            {companies?.length ?? 0} companies tracked
          </p>
          <h1 className="font-serif text-4xl text-ink tracking-tight">
            Companies
          </h1>
        </div>
        <AddCompanyDialog onAdded={() => refetch()} />
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
        </div>
      )}

      {!isLoading && companies?.length === 0 && (
        <div className="text-center py-20 bg-white rounded-xl border border-black/5">
          <p className="font-serif text-xl text-ink mb-2">
            No companies yet
          </p>
          <p className="text-sm text-slate">
            Add your first company to start tracking your pipeline.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {companies?.map((company: any) => (
          <Link
            key={company.id}
            href={`/company/${company.id}`}
            className="bg-white rounded-xl border border-black/5 shadow-sm p-6 hover:shadow-md hover:border-black/10 transition-all"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-serif text-lg text-ink">{company.name}</p>
                <p className="text-xs text-slate mt-0.5">{company.role}</p>
                {company.location && (
                  <p className="text-xs text-slate/70 mt-0.5">
                    {company.location}
                  </p>
                )}
              </div>
              <Badge
                variant="outline"
                className="text-[10px] shrink-0"
                style={{
                  borderColor: PRIORITY_COLOR[company.priority],
                  color: PRIORITY_COLOR[company.priority],
                }}
              >
                {company.priority}
              </Badge>
            </div>

            <div className="flex items-center justify-between mt-5">
              <StageThread stage={company.stage} />
              <Badge variant="secondary" className="text-[10px]">
                {company.stage.replace("_", " ")}
              </Badge>
            </div>

            {company.events?.length > 0 && (
              <p className="text-[11px] text-slate/70 mt-3">
                {company.events.length} event
                {company.events.length !== 1 ? "s" : ""} tracked
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
