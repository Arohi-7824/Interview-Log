"use client";

import { useParams } from "next/navigation";
import { useCompany } from "@/hooks/useCompanies";
import { EventTimeline } from "@/components/company/EventTimeline";
import { AddEventDialog } from "@/components/company/AddEventDialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ArrowLeft, MapPin, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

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

export default function CompanyDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: company, isLoading } = useCompany(id);

  if (isLoading) {
    return (
      <div className="p-10 max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-12 w-96" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (!company) {
    return (
      <div className="p-10 max-w-3xl mx-auto">
        <p className="text-coral text-sm">Company not found.</p>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <Link
        href="/company"
        className="inline-flex items-center gap-1.5 text-xs text-slate hover:text-ink mb-6 transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to companies
      </Link>

      <div className="bg-white rounded-xl border border-black/5 shadow-sm p-8 mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-serif text-3xl text-ink tracking-tight">
              {company.name}
            </h1>
            <p className="text-sm text-slate mt-1">{company.role}</p>
            {company.team && (
              <p className="text-xs text-slate/70 mt-0.5">{company.team}</p>
            )}
          </div>
          <Badge
            variant="outline"
            style={{
              borderColor: PRIORITY_COLOR[company.priority],
              color: PRIORITY_COLOR[company.priority],
            }}
          >
            {company.priority}
          </Badge>
        </div>

        <div className="flex items-center gap-4 mt-4 text-xs text-slate">
          {company.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {company.location}
            </span>
          )}
          {company.jobUrl && (
            <a
              href={company.jobUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-ink hover:underline"
            >
              <ExternalLink className="h-3 w-3" />
              Job posting
            </a>
          )}
        </div>

        <div className="mt-6 pt-6 border-t border-black/5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-medium text-slate uppercase tracking-wide">
              Stage
            </p>
            <Badge variant="secondary" className="text-[10px]">
              {company.stage.replace("_", " ")}
            </Badge>
          </div>
          <StageThread stage={company.stage} />
        </div>

        {company.jobDescription && (
          <div className="mt-6 pt-6 border-t border-black/5">
            <p className="text-xs font-medium text-slate uppercase tracking-wide mb-2">
              Job description
            </p>
            <p className="text-sm text-ink/80 leading-relaxed">
              {company.jobDescription}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mb-5">
        <h2 className="font-serif text-xl text-ink">Timeline</h2>
        <AddEventDialog companyId={company.id} />
      </div>

      <EventTimeline events={company.events ?? []} />
    </div>
  );
}
