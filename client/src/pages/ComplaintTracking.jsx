import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { CheckCircle2, Circle, Clock3, Search } from "lucide-react";
import Badge from "../components/Badge";
import LoadingSpinner from "../components/LoadingSpinner";
import { getComplaints, searchComplaints } from "../services/complaintService";
import { statusTone, statuses } from "../utils/constants";

const stepState = (current, step) => statuses.indexOf(step) <= statuses.indexOf(current);

const ComplaintTracking = () => {
  const [complaints, setComplaints] = useState([]);
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await getComplaints({ limit: 20 });
      setComplaints(data.complaints || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const search = async () => {
    if (!location.trim()) return load();
    setLoading(true);
    try {
      const data = await searchComplaints(location);
      setComplaints(data.complaints || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-ink">Complaint Tracking</h1>
        <p className="mt-1 text-sm text-slate-600">Track complaint progress from pending to resolution.</p>
      </div>
      <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-soft sm:flex-row">
        <input
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          className="min-w-0 flex-1 rounded-md border border-slate-200 px-3 py-3"
          placeholder="Search by location"
        />
        <button onClick={search} className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-3 text-sm font-bold text-white">
          <Search size={17} /> Track
        </button>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {complaints.map((complaint) => (
            <section key={complaint._id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link to={`/complaints/${complaint._id}`} className="font-bold text-ink hover:text-brand">
                    {complaint.title}
                  </Link>
                  <p className="mt-1 text-sm text-slate-500">{complaint.location} • {complaint.department}</p>
                </div>
                <Badge tone={statusTone[complaint.status]}>{complaint.status}</Badge>
              </div>
              <div className="space-y-4">
                {statuses.map((status) => {
                  const complete = stepState(complaint.status, status);
                  const Icon = complete ? CheckCircle2 : status === "In Progress" ? Clock3 : Circle;
                  return (
                    <div key={status} className="status-step relative flex gap-3 pb-3">
                      <span className={`z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white ${complete ? "text-brand" : "text-slate-300"}`}>
                        <Icon size={20} />
                      </span>
                      <div>
                        <p className={`text-sm font-bold ${complete ? "text-ink" : "text-slate-400"}`}>{status}</p>
                        <p className="text-xs text-slate-500">
                          {status === "Pending" && "Complaint registered and waiting for department review."}
                          {status === "In Progress" && "Department team is working on the issue."}
                          {status === "Resolved" && "Complaint has been resolved and closed."}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintTracking;

