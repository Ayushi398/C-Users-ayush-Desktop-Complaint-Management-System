import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Badge from "../components/Badge";
import LoadingSpinner from "../components/LoadingSpinner";
import { getComplaints, updateComplaint } from "../services/complaintService";
import { statusTone, statuses } from "../utils/constants";

const StatusUpdate = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const data = await getComplaints({ limit: 50 });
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

  const saveStatus = async (id, status) => {
    setSavingId(id);
    try {
      const data = await updateComplaint(id, { status });
      setComplaints((items) => items.map((item) => (item._id === id ? data.complaint : item)));
      toast.success("Complaint status updated");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSavingId("");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-ink">Complaint Status Update</h1>
        <p className="mt-1 text-sm text-slate-600">Quickly move complaints through Pending, In Progress, and Resolved states.</p>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Complaint</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3">Current</th>
                  <th className="px-4 py-3">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {complaints.map((complaint) => (
                  <tr key={complaint._id}>
                    <td className="px-4 py-4">
                      <p className="font-bold text-ink">{complaint.title}</p>
                      <p className="text-xs text-slate-500">{complaint.location}</p>
                    </td>
                    <td className="px-4 py-4 text-slate-600">{complaint.department}</td>
                    <td className="px-4 py-4"><Badge tone={statusTone[complaint.status]}>{complaint.status}</Badge></td>
                    <td className="px-4 py-4">
                      <select
                        value={complaint.status}
                        disabled={savingId === complaint._id}
                        onChange={(event) => saveStatus(complaint._id, event.target.value)}
                        className="rounded-md border border-slate-200 px-3 py-2"
                      >
                        {statuses.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};

export default StatusUpdate;

