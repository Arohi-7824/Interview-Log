"use client";

import { useDashboard } from "@/hooks/useCompanies";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import { AlertCircle, Clock, Mail, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES = ["APPLIED", "OA", "PHONE_SCREEN", "TECHNICAL", "FINAL_ROUND", "OFFER"];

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

function EventRow({ event, accent }: { event: any; accent: string }) {
  const dateField = event.deadline ?? event.scheduledAt;
  return (
    <div className="flex items-center justify-between py-4 border-b border-black/5 last:border-0 group">
      <div className="flex items-start gap-3">
        <div className={cn("w-1 h-10 rounded-full mt-0.5", accent)} />
        <div>
          <p className="font-serif text-[15px] text-ink">{event.company.name}</p>
          <p className="text-xs text-slate mt-0.5">
            {event.company.role} · {event.type.replace("_", " ").toLowerCase()}
          </p>
        </div>
      </div>
      <div className="text-right shrink-0 ml-4">
        {dateField && (
          <p className="text-xs font-medium text-ink/70">
            {formatDistanceToNow(new Date(dateField), { addSuffix: true })}
          </p>
        )}
        {event.platform && (
          <Badge variant="secondary" className="mt-1.5 text-[10px] font-normal">
            {event.platform}
          </Badge>
        )}
      </div>
    </div>
  );
}

function PanelCard({
  icon: Icon,
  iconColor,
  title,
  count,
  countBg,
  emptyText,
  children,
}: any) {
  return (
    <div className="bg-white rounded-xl border border-black/5 shadow-sm overflow-hidden">
      <div className="flex items-center gap-2.5 px-6 py-5 border-b border-black/5">
        <Icon className="h-4 w-4" style={{ color: iconColor }} strokeWidth={2} />
        <h3 className="font-serif text-base text-ink">{title}</h3>
        <span
          className="ml-auto text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ backgroundColor: countBg, color: iconColor }}
        >
          {count}
        </span>
      </div>
      <div className="px-6 py-2 min-h-[120px]">
        {count > 0 ? (
          children
        ) : (
          <p className="text-sm text-slate py-6">{emptyText}</p>
        )}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { data, isLoading, error } = useDashboard();

  if (isLoading) {
    return (
      <div className="p-10 max-w-6xl mx-auto space-y-6">
        <Skeleton className="h-10 w-64" />
        <div className="grid grid-cols-3 gap-5">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10">
        <p className="text-coral text-sm">
          Couldn't reach the API. Make sure it's running on localhost:8080.
        </p>
      </div>
    );
  }

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <div className="mb-10">
        <p className="text-xs text-slate uppercase tracking-wide mb-2">{today}</p>
        <h1 className="font-serif text-4xl text-ink tracking-tight">
          What needs you today
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <PanelCard
          icon={AlertCircle}
          iconColor="#E15554"
          countBg="#FBEAEA"
          title="Overdue"
          count={data?.overdue?.length ?? 0}
          emptyText="Nothing overdue — you're on top of it."
        >
          {data?.overdue?.map((event: any) => (
            <EventRow key={event.id} event={event} accent="bg-coral" />
          ))}
        </PanelCard>

        <PanelCard
          icon={Clock}
          iconColor="#E8A93B"
          countBg="#FBF1DF"
          title="Due This Week"
          count={data?.upcoming?.length ?? 0}
          emptyText="Nothing due in the next 7 days."
        >
          {data?.upcoming?.map((event: any) => (
            <EventRow key={event.id} event={event} accent="bg-amber" />
          ))}
        </PanelCard>

        <PanelCard
          icon={Mail}
          iconColor="#5B8C5A"
          countBg="#E9F2E8"
          title="Awaiting Response"
          count={data?.awaitingResponse?.length ?? 0}
          emptyText="No pending follow-ups."
        >
          {data?.awaitingResponse?.map((event: any) => (
            <EventRow key={event.id} event={event} accent="bg-sage" />
          ))}
        </PanelCard>
      </div>

      {data?.recentlyAdded?.length > 0 && (
        <div className="mt-12">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-4 w-4 text-slate" strokeWidth={1.75} />
            <h2 className="text-xs font-semibold text-slate uppercase tracking-wide">
              Recently Added
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.recentlyAdded.map((company: any) => (
              <div
                key={company.id}
                className="bg-white rounded-xl border border-black/5 shadow-sm p-5 hover:shadow-md transition-shadow"
              >
                <p className="font-serif text-lg text-ink">{company.name}</p>
                <p className="text-xs text-slate mt-1">{company.role}</p>
                <div className="mt-4">
                  <StageThread stage={company.stage} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
