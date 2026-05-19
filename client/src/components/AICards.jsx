import { Bot, Building2, FileText, MessageSquareText, SignalHigh } from "lucide-react";
import Badge from "./Badge";
import { priorityTone } from "../utils/constants";

const items = (complaint) => [
  { label: "Priority Detection", value: complaint.priority, icon: SignalHigh, badge: true },
  { label: "Department Recommendation", value: complaint.department, icon: Building2 },
  { label: "AI Categorization", value: complaint.aiCategory || complaint.category, icon: Bot },
  { label: "Complaint Summary", value: complaint.aiSummary, icon: FileText },
  { label: "Auto Response", value: complaint.aiResponse, icon: MessageSquareText }
];

const AICards = ({ complaint }) => (
  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
    {items(complaint).map(({ label, value, icon: Icon, badge }) => (
      <section key={label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-teal-50 text-brand">
            <Icon size={19} />
          </span>
          <h3 className="font-bold text-ink">{label}</h3>
        </div>
        {badge ? <Badge tone={priorityTone[value]}>{value}</Badge> : <p className="text-sm leading-6 text-slate-600">{value || "Not available"}</p>}
      </section>
    ))}
  </div>
);

export default AICards;

