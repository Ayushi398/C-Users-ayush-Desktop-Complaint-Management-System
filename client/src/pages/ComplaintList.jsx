import { useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { Eye, Search, Trash2 } from "lucide-react";
import Badge from "../components/Badge";
import ConfirmModal from "../components/ConfirmModal";
import LoadingSpinner from "../components/LoadingSpinner";
import { useComplaints } from "../hooks/useComplaints";
import { categories, priorityTone, statusTone, statuses } from "../utils/constants";
import { deleteComplaint, searchComplaints } from "../services/complaintService";

const ComplaintList = () => {
  const { complaints, setComplaints, loading, pagination, filters, setFilters, fetchComplaints } = useComplaints();
  const [location, setLocation] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const applyFilters = (event) => {
    event.preventDefault();
    setFilters({ ...filters, page: 1 });
    fetchComplaints({ ...filters, page: 1 });
  };

  const handleLocationSearch = async () => {
    if (!location.trim()) return fetchComplaints({ page: 1 });
    try {
      const data = await searchComplaints(location);
      setComplaints(data.complaints || []);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteComplaint(deleteTarget._id);
      toast.success("Complaint deleted");
      setDeleteTarget(null);
      fetchComplaints();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-ink">Complaint List</h1>
        <p className="mt-1 text-sm text-slate-600">Search, filter, view, and remove registered complaints.</p>
      </div>
      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
        <form onSubmit={applyFilters} className="grid gap-3 md:grid-cols-4">
          <select className="rounded-md border border-slate-200 px-3 py-3" value={filters.category || ""} onChange={(event) => setFilters({ ...filters, category: event.target.value })}>
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
          <select className="rounded-md border border-slate-200 px-3 py-3" value={filters.status || ""} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
            <option value="">All statuses</option>
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
          <select className="rounded-md border border-slate-200 px-3 py-3" value={filters.priority || ""} onChange={(event) => setFilters({ ...filters, priority: event.target.value })}>
            <option value="">All priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <button className="rounded-md bg-ink px-4 py-3 text-sm font-bold text-white">Apply Filters</button>
        </form>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            className="min-w-0 flex-1 rounded-md border border-slate-200 px-3 py-3"
            placeholder="Search complaints by location"
          />
          <button onClick={handleLocationSearch} className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-4 py-3 text-sm font-bold text-white">
            <Search size={17} /> Search
          </button>
        </div>
      </section>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {complaints.map((complaint) => (
                  <tr key={complaint._id} className="align-top">
                    <td className="px-4 py-4 font-semibold text-ink">{complaint.title}</td>
                    <td className="px-4 py-4 text-slate-600">{complaint.location}</td>
                    <td className="px-4 py-4 text-slate-600">{complaint.category}</td>
                    <td className="px-4 py-4"><Badge tone={statusTone[complaint.status]}>{complaint.status}</Badge></td>
                    <td className="px-4 py-4"><Badge tone={priorityTone[complaint.priority]}>{complaint.priority}</Badge></td>
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <Link to={`/complaints/${complaint._id}`} className="rounded-md border border-slate-200 p-2 text-slate-700" aria-label="View complaint">
                          <Eye size={17} />
                        </Link>
                        <button onClick={() => setDeleteTarget(complaint)} className="rounded-md border border-red-200 p-2 text-red-700" aria-label="Delete complaint">
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!complaints.length && <p className="p-6 text-center text-sm text-slate-500">No complaints found.</p>}
          <div className="flex items-center justify-between border-t border-slate-200 p-4 text-sm">
            <span className="text-slate-600">Page {pagination.page} of {pagination.pages}</span>
            <div className="flex gap-2">
              <button disabled={pagination.page <= 1} onClick={() => fetchComplaints({ page: pagination.page - 1 })} className="rounded-md border border-slate-200 px-3 py-2 disabled:opacity-50">Prev</button>
              <button disabled={pagination.page >= pagination.pages} onClick={() => fetchComplaints({ page: pagination.page + 1 })} className="rounded-md border border-slate-200 px-3 py-2 disabled:opacity-50">Next</button>
            </div>
          </div>
        </section>
      )}
      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete complaint"
        description={`This will permanently delete "${deleteTarget?.title}".`}
        loading={deleteLoading}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default ComplaintList;

