import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { categories, statuses } from "../utils/constants";
import { createComplaint } from "../services/complaintService";

const initialForm = {
  name: "",
  email: "",
  title: "",
  description: "",
  category: "Water Supply",
  location: "",
  status: "Pending"
};

const ComplaintForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};
    Object.entries(form).forEach(([key, value]) => {
      if (!value.trim()) nextErrors[key] = "This field is required";
    });
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email";
    if (form.description.trim().length < 15) nextErrors.description = "Description must be at least 15 characters";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const data = await createComplaint(form);
      toast.success("Complaint saved and AI analysis completed");
      navigate(`/complaints/${data.complaint._id}`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fieldClass = "mt-2 w-full rounded-md border border-slate-200 px-3 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-teal-100";

  return (
    <section className="mx-auto max-w-5xl rounded-lg border border-slate-200 bg-white p-5 shadow-soft sm:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-ink">Complaint Registration Form</h1>
        <p className="mt-1 text-sm text-slate-600">Submit a complaint and the system will run AI priority, department, summary, and response analysis automatically.</p>
      </div>
      <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
        {[
          ["name", "Name"],
          ["email", "Email"],
          ["title", "Complaint Title"],
          ["location", "Location"]
        ].map(([key, label]) => (
          <label key={key} className="block">
            <span className="text-sm font-semibold text-slate-700">{label}</span>
            <input
              type={key === "email" ? "email" : "text"}
              value={form[key]}
              onChange={(event) => setForm({ ...form, [key]: event.target.value })}
              className={fieldClass}
              placeholder={label}
            />
            {errors[key] && <p className="mt-1 text-xs font-semibold text-red-600">{errors[key]}</p>}
          </label>
        ))}
        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Complaint Category</span>
          <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className={fieldClass}>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Complaint Status</span>
          <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className={fieldClass}>
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="text-sm font-semibold text-slate-700">Complaint Description</span>
          <textarea
            rows={5}
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            className={fieldClass}
            placeholder="Describe the issue with useful details"
          />
          {errors.description && <p className="mt-1 text-xs font-semibold text-red-600">{errors.description}</p>}
        </label>
        <div className="md:col-span-2">
          <button disabled={loading} className="rounded-md bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60">
            {loading ? "Submitting and analyzing..." : "Submit Complaint"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ComplaintForm;

