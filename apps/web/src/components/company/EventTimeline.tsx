"use client";

import { format, isPast } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCompleteEvent, useDeleteEvent } from "@/hooks/useEvents";
import { Check, Trash2, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const STATUS_COLOR: Record<string, string> = {
  PENDING: "#E8A93B",
  COMPLETED: "#5B8C5A",
  MISSED: "#E15554",
};

export function EventTimeline({ events }: { events: any[] }) {
  const completeEvent = useCompleteEvent();
  const deleteEvent = useDeleteEvent();

  if (!events?.length) {
    return (
      <div className="text-center py-12 bg-white rounded-xl border border-black/5">
        <Calendar className="h-8 w-8 text-slate/40 mx-auto mb-3" strokeWidth={1.5} />
        <p className="text-sm text-slate">No events yet for this company.</p>
      </div>
    );
  }

  const sorted = [...events].sort((a, b) => {
    const dateA = new Date(a.scheduledAt ?? a.deadline ?? a.createdAt).getTime();
    const dateB = new Date(b.scheduledAt ?? b.deadline ?? b.createdAt).getTime();
    return dateA - dateB;
  });

  return (
    <div className="relative pl-6">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-black/10" />

      <div className="space-y-5">
        {sorted.map((event) => {
          const dateField = event.deadline ?? event.scheduledAt;
          const overdue =
            event.status === "PENDING" && dateField && isPast(new Date(dateField));

          return (
            <div key={event.id} className="relative">
              <div
                className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white"
                style={{
                  backgroundColor: overdue
                    ? "#E15554"
                    : STATUS_COLOR[event.status],
                }}
              />

              <div className="bg-white rounded-lg border border-black/5 shadow-sm p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-serif text-base text-ink">
                      {event.type.replace("_", " ")}
                    </p>
                    {dateField && (
                      <p
                        className={cn(
                          "text-xs mt-0.5",
                          overdue ? "text-coral font-medium" : "text-slate"
                        )}
                      >
                        {overdue ? "Overdue · " : ""}
                        {format(new Date(dateField), "MMM d, yyyy 'at' h:mm a")}
                      </p>
                    )}
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px] shrink-0"
                    style={{
                      borderColor: STATUS_COLOR[event.status],
                      color: STATUS_COLOR[event.status],
                    }}
                  >
                    {event.status}
                  </Badge>
                </div>

                {event.platform && (
                  <Badge variant="secondary" className="mt-2 text-[10px]">
                    {event.platform}
                  </Badge>
                )}

                {event.notes && (
                  <p className="text-xs text-slate mt-2 leading-relaxed">
                    {event.notes}
                  </p>
                )}

                <div className="flex items-center gap-2 mt-3">
                  {event.status === "PENDING" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 text-xs gap-1 text-sage hover:text-sage hover:bg-sage/10"
                      onClick={() => {
                        completeEvent.mutate(event.id);
                        toast.success("Marked as complete");
                      }}
                    >
                      <Check className="h-3 w-3" />
                      Mark complete
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs gap-1 text-coral hover:text-coral hover:bg-coral/10"
                    onClick={() => {
                      deleteEvent.mutate(event.id);
                      toast.success("Event removed");
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                    Remove
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
