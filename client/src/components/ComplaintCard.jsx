import { Calendar, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import Badge from "./Badge";
import { priorityTone, statusTone } from "../utils/constants";

const ComplaintCard = ({ complaint }) => (
  <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="text-base font-bold text-ink">{complaint.title}</h3>
        <p className="mt-1 text-sm text-slate-600">{complaint.category}</p>
      </div>
      <div className="flex gap-2">
        <Badge tone={statusTone[complaint.status]}>{complaint.status}</Badge>
        <Badge tone={priorityTone[complaint.priority]}>{complaint.priority}</Badge>
      </div>
    </div>
    <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-600">{complaint.description}</p>
    <div className="mt-4 grid gap-2 text-sm text-slate-500 sm:grid-cols-2">
      <span className="inline-flex items-center gap-2">
        <MapPin size={15} /> {complaint.location}
      </span>
      <span className="inline-flex items-center gap-2">
        <Calendar size={15} /> {new Date(complaint.createdAt).toLocaleDateString()}
      </span>
    </div>
    <Link to={`/complaints/${complaint._id}`} className="mt-4 inline-flex text-sm font-bold text-brand hover:underline">
      View details
    </Link>
  </article>
);

export default ComplaintCard;

