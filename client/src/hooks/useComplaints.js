import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getComplaints } from "../services/complaintService";

export const useComplaints = (initialFilters = {}) => {
  const [complaints, setComplaints] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 8 });
  const [stats, setStats] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(false);

  const fetchComplaints = useCallback(
    async (override = {}) => {
      setLoading(true);
      try {
        const data = await getComplaints({ ...filters, ...override });
        setComplaints(data.complaints || []);
        setPagination(data.pagination || { page: 1, pages: 1, total: 0, limit: 8 });
        setStats(data.stats || []);
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  return { complaints, setComplaints, loading, pagination, stats, filters, setFilters, fetchComplaints };
};

