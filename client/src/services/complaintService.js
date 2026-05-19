import api from "./api";

export const createComplaint = (payload) => api.post("/complaints", payload).then((res) => res.data);
export const getComplaints = (params = {}) => api.get("/complaints", { params }).then((res) => res.data);
export const getComplaint = (id) => api.get(`/complaints/${id}`).then((res) => res.data);
export const updateComplaint = (id, payload) => api.put(`/complaints/${id}`, payload).then((res) => res.data);
export const deleteComplaint = (id) => api.delete(`/complaints/${id}`).then((res) => res.data);
export const searchComplaints = (location) =>
  api.get("/complaints/search", { params: { location } }).then((res) => res.data);
export const analyzeComplaint = (payload) => api.post("/ai/analyze", payload).then((res) => res.data);

