"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useParseEmail } from "@/hooks/useEmailParser";
import { useCompanies } from "@/hooks/useCompanies";
import { useCreateEvent } from "@/hooks/useEvents";
import { Sparkles, Mail, Check } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

const SAMPLE_EMAIL = `Hi Arohi,

I am reaching out from Meta recruiting. We would love to invite you to complete an online assessment on HackerRank. The deadline to complete is June 28th 2026.

Please let me know if you have any questions.

Best,
Sarah Johnson
University Recruiter at Meta`;

export default function EmailParserPage() {
  const [emailText, setEmailText] = useState("");
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");
  const parseEmail = useParseEmail();
  const createEvent = useCreateEvent();
  const { data: companies } = useCompanies();

  async function handleParse() {
    if (!emailText.trim()) return;
    parseEmail.mutate(emailText, {
      onError: (err: any) => toast.error(err.message ?? "Failed to parse email"),
    });
  }

  async function handleSave() {
    if (!selectedCompanyId || !parseEmail.data) return;
    try {
      await createEvent.mutateAsync({
        companyId: selectedCompanyId,
        type: parseEmail.data.eventType,
        deadline: parseEmail.data.deadline ?? undefined,
        scheduledAt: parseEmail.data.scheduledAt ?? undefined,
        platform: parseEmail.data.platform ?? undefined,
        notes: parseEmail.data.notes ?? undefined,
      });
      toast.success("Event saved to pipeline");
      setEmailText("");
      setSelectedCompanyId("");
    } catch (err: any) {
      toast.error(err.message ?? "Failed to save event");
    }
  }

  const parsed = parseEmail.data;

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <div className="mb-10">
        <p className="text-xs text-slate uppercase tracking-wide mb-2">
          AI-powered extraction
        </p>
        <h1 className="font-serif text-4xl text-ink tracking-tight">
          Email Parser
        </h1>
        <p className="text-sm text-slate mt-2">
          Paste a recruiter email and let AI extract the event details automatically.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input side */}
        <div className="bg-white rounded-xl border border-black/5 shadow-sm p-6">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-medium text-slate uppercase tracking-wide flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              Recruiter email
            </label>
            <button
              onClick={() => setEmailText(SAMPLE_EMAIL)}
              className="text-[11px] text-ink/60 hover:text-ink underline underline-offset-2"
            >
              Use sample
            </button>
          </div>
          <Textarea
            placeholder="Paste the full recruiter email here..."
            rows={14}
            value={emailText}
            onChange={(e) => setEmailText(e.target.value)}
            className="resize-none text-sm"
          />
          <Button
            onClick={handleParse}
            disabled={!emailText.trim() || parseEmail.isPending}
            className="w-full mt-4 bg-ink text-white hover:bg-ink/90 gap-2"
          >
            <Sparkles className="h-4 w-4" />
            {parseEmail.isPending ? "Parsing..." : "Extract details"}
          </Button>
        </div>

        {/* Output side */}
        <div className="bg-white rounded-xl border border-black/5 shadow-sm p-6">
          <p className="text-xs font-medium text-slate uppercase tracking-wide mb-4">
            Extracted details
          </p>

          {!parsed && !parseEmail.isPending && (
            <div className="flex flex-col items-center justify-center h-[280px] text-center">
              <Sparkles className="h-8 w-8 text-slate/30 mb-3" strokeWidth={1.5} />
              <p className="text-sm text-slate">
                Parsed event details will appear here.
              </p>
            </div>
          )}

          {parseEmail.isPending && (
            <div className="flex flex-col items-center justify-center h-[280px] text-center">
              <div className="animate-pulse">
                <Sparkles className="h-8 w-8 text-amber mb-3" strokeWidth={1.5} />
              </div>
              <p className="text-sm text-slate">Reading the email...</p>
            </div>
          )}

          {parsed && (
            <div className="space-y-4">
              <div>
                <p className="text-[11px] text-slate uppercase tracking-wide mb-1">
                  Company
                </p>
                <p className="font-serif text-xl text-ink">{parsed.companyName}</p>
              </div>

              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary" className="text-xs">
                  {parsed.eventType.replace("_", " ")}
                </Badge>
                {parsed.platform && (
                  <Badge variant="outline" className="text-xs">
                    {parsed.platform}
                  </Badge>
                )}
                <Badge
                  variant="outline"
                  className="text-xs"
                  style={{
                    borderColor: parsed.confidence > 0.7 ? "#5B8C5A" : "#E8A93B",
                    color: parsed.confidence > 0.7 ? "#5B8C5A" : "#E8A93B",
                  }}
                >
                  {Math.round(parsed.confidence * 100)}% confident
                </Badge>
              </div>

              {parsed.deadline && (
                <div>
                  <p className="text-[11px] text-slate uppercase tracking-wide mb-1">
                    Deadline
                  </p>
                  <p className="text-sm text-ink">
                    {format(new Date(parsed.deadline), "MMMM d, yyyy 'at' h:mm a")}
                  </p>
                </div>
              )}

              {parsed.scheduledAt && (
                <div>
                  <p className="text-[11px] text-slate uppercase tracking-wide mb-1">
                    Scheduled
                  </p>
                  <p className="text-sm text-ink">
                    {format(new Date(parsed.scheduledAt), "MMMM d, yyyy 'at' h:mm a")}
                  </p>
                </div>
              )}

              {parsed.recruiterName && (
                <div>
                  <p className="text-[11px] text-slate uppercase tracking-wide mb-1">
                    Recruiter
                  </p>
                  <p className="text-sm text-ink">
                    {parsed.recruiterName}
                    {parsed.recruiterEmail && parsed.recruiterEmail !== "null" && (
                      <span className="text-slate"> · {parsed.recruiterEmail}</span>
                    )}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-black/5">
                <p className="text-[11px] text-slate uppercase tracking-wide mb-2">
                  Save to company
                </p>
                <Select value={selectedCompanyId} onValueChange={setSelectedCompanyId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a company..." />
                  </SelectTrigger>
                  <SelectContent>
                    {companies?.map((c: any) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.name} — {c.role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  onClick={handleSave}
                  disabled={!selectedCompanyId || createEvent.isPending}
                  className="w-full mt-3 bg-sage text-white hover:bg-sage/90 gap-2"
                >
                  <Check className="h-4 w-4" />
                  {createEvent.isPending ? "Saving..." : "Save event"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
