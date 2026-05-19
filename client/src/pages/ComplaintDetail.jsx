import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Mail, MapPin, User } from "lucide-react";
import AICards from "../components/AICards";
import Badge from "../components/Badge";
import LoadingSpinner from "../components/LoadingSpinner";
import { getComplaint, updateComplaint } from "../services/complaintService";
import { statusTone, statuses } from "../utils/constants";

const ComplaintDetail = () => {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getComplaint(id);
        setComplaint(data.complaint);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const changeStatus = async (status) => {
    setStatusLoading(true);
    try {
      const data = await updateComplaint(id, { status });
      setComplaint(data.complaint);
      toast.success("Status updated");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setStatusLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!complaint) return <p className="text-sm text-slate-600">Complaint not found.</p>;

  return (
    <div className="space-y-5">
      <Link to="/complaints" className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline">
        <ArrowLeft size={16} /> Back to complaints
      </Link>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft sm:p-7">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div>
            <h1 className="text-2xl font-bold text-ink">{complaint.title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{complaint.description}</p>
          </div>
          <Badge tone={statusTone[complaint.status]}>{complaint.status}</Badge>
        </div>
        <div className="mt-6 grid gap-4 text-sm text-slate-600 sm:grid-cols-2 xl:grid-cols-4">
          <span className="inline-flex items-center gap-2"><User size={16} /> {complaint.name}</span>
          <span className="inline-flex items-center gap-2"><Mail size={16} /> {complaint.email}</span>
          <span className="inline-flex items-center gap-2"><MapPin size={16} /> {complaint.location}</span>
          <span className="inline-flex items-center gap-2"><Calendar size={16} /> {new Date(complaint.createdAt).toLocaleString()}</span>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <span className="text-sm font-bold text-slate-700">Update Status</span>
          <select
            value={complaint.status}
            disabled={statusLoading}
            onChange={(event) => changeStatus(event.target.value)}
            className="rounded-md border border-slate-200 px-3 py-2 text-sm"
          >
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
      </section>
      <AICards complaint={complaint} />
    </div>
  );
};

export default ComplaintDetail;

