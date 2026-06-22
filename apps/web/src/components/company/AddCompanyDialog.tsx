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
import { useCompanyForm } from "@/hooks/useCompanyForm";
import { Plus } from "lucide-react";

export function AddCompanyDialog({ onAdded }: { onAdded?: () => void }) {
  const { submit, open, setOpen, isPending } = useCompanyForm(onAdded);

  const [form, setForm] = useState({
    name: "",
    role: "",
    location: "",
    team: "",
    priority: "MEDIUM",
    jobUrl: "",
    jobDescription: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.role) return;
    submit(form);
    setForm({
      name: "",
      role: "",
      location: "",
      team: "",
      priority: "MEDIUM",
      jobUrl: "",
      jobDescription: "",
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-ink text-white hover:bg-ink/90 gap-2">
          <Plus className="h-4 w-4" />
          Add Company
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">
            Add a company
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate mb-1.5 block">
                Company name
              </label>
              <Input
                placeholder="Google"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate mb-1.5 block">
                Role
              </label>
              <Input
                placeholder="SWE Intern"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate mb-1.5 block">
                Location
              </label>
              <Input
                placeholder="Mountain View, CA"
                value={form.location}
                onChange={(e) =>
                  setForm({ ...form, location: e.target.value })
                }
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate mb-1.5 block">
                Priority
              </label>
              <Select
                value={form.priority}
                onValueChange={(v) => setForm({ ...form, priority: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="DREAM">Dream</SelectItem>
                  <SelectItem value="HIGH">High</SelectItem>
                  <SelectItem value="MEDIUM">Medium</SelectItem>
                  <SelectItem value="LOW">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-slate mb-1.5 block">
              Job URL
            </label>
            <Input
              placeholder="https://..."
              value={form.jobUrl}
              onChange={(e) => setForm({ ...form, jobUrl: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-medium text-slate mb-1.5 block">
              Job description{" "}
              <span className="text-slate/60">
                (used for resume matching)
              </span>
            </label>
            <Textarea
              placeholder="Paste the job description here..."
              rows={4}
              value={form.jobDescription}
              onChange={(e) =>
                setForm({ ...form, jobDescription: e.target.value })
              }
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-ink text-white hover:bg-ink/90"
            disabled={isPending}
          >
            {isPending ? "Adding..." : "Add to pipeline"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
