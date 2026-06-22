"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateEvent } from "@/hooks/useEvents";
import { Plus } from "lucide-react";
import { toast } from "sonner";

const EVENT_TYPES = [
  "APPLICATION",
  "OA",
  "RECRUITER_CALL",
  "INTERVIEW",
  "FOLLOWUP",
  "OFFER",
  "REJECTION",
];

export function AddEventDialog({ companyId }: { companyId: string }) {
  const [open, setOpen] = useState(false);
  const createEvent = useCreateEvent();

  const [form, setForm] = useState({
    type: "OA",
    scheduledAt: "",
    deadline: "",
    platform: "",
    notes: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createEvent.mutateAsync({
        companyId,
        type: form.type as any,
        scheduledAt: form.scheduledAt ? new Date(form.scheduledAt) : undefined,
        deadline: form.deadline ? new Date(form.deadline) : undefined,
        platform: form.platform || undefined,
        notes: form.notes || undefined,
      });
      toast.success("Event added");
      setOpen(false);
      setForm({ type: "OA", scheduledAt: "", deadline: "", platform: "", notes: "" });
    } catch (err: any) {
      toast.error(err.message ?? "Failed to add event");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2 border-ink/20 text-ink">
          <Plus className="h-4 w-4" />
          Add Event
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">Add an event</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <label className="text-xs font-medium text-slate mb-1.5 block">
              Event type
            </label>
            <Select
              value={form.type}
              onValueChange={(v) => setForm({ ...form, type: v })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {EVENT_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t.replace("_", " ")}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate mb-1.5 block">
                Scheduled date
              </label>
              <Input
                type="datetime-local"
                value={form.scheduledAt}
                onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate mb-1.5 block">
                Deadline
              </label>
              <Input
                type="datetime-local"
                value={form.deadline}
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate mb-1.5 block">
              Platform
            </label>
            <Input
              placeholder="HackerRank, Zoom, Codility..."
              value={form.platform}
              onChange={(e) => setForm({ ...form, platform: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate mb-1.5 block">
              Notes
            </label>
            <Textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-ink text-white hover:bg-ink/90"
            disabled={createEvent.isPending}
          >
            {createEvent.isPending ? "Adding..." : "Add event"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
