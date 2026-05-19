import { AlertCircle, CheckCircle2, ClipboardList, Clock3, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import ComplaintCard from "../components/ComplaintCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { useComplaints } from "../hooks/useComplaints";

const Dashboard = () => {
  const { complaints, loading, pagination, stats } = useComplaints({ limit: 6 });
  const countFor = (status) => stats.find((item) => item._id === status)?.count || 0;
  const cards = [
    { label: "Total Complaints", value: pagination.total, icon: ClipboardList, tone: "bg-slate-900" },
    { label: "Pending", value: countFor("Pending"), icon: AlertCircle, tone: "bg-amber-600" },
    { label: "In Progress", value: countFor("In Progress"), icon: Clock3, tone: "bg-blue-600" },
    { label: "Resolved", value: countFor("Resolved"), icon: CheckCircle2, tone: "bg-brand" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">Monitor complaints, AI priorities, and resolution progress.</p>
        </div>
        <Link to="/complaints/new" className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-3 text-sm font-bold text-white">
          <Plus size={18} /> New Complaint
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ label, value, icon: Icon, tone }) => (
          <section key={label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">{label}</p>
                <p className="mt-2 text-3xl font-bold text-ink">{value}</p>
              </div>
              <span className={`flex h-11 w-11 items-center justify-center rounded-md text-white ${tone}`}>
                <Icon size={21} />
              </span>
            </div>
          </section>
        ))}
      </div>
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-ink">Recent Complaints</h2>
          <Link to="/complaints" className="text-sm font-bold text-brand hover:underline">
            View all
          </Link>
        </div>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
            {complaints.map((complaint) => (
              <ComplaintCard key={complaint._id} complaint={complaint} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;

