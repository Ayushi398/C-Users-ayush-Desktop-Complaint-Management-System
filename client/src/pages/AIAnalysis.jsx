import { useState } from "react";
import toast from "react-hot-toast";
import AICards from "../components/AICards";
import { analyzeComplaint } from "../services/complaintService";
import { categories } from "../utils/constants";

const AIAnalysis = () => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Water Supply",
    location: ""
  });
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (form.description.trim().length < 15) {
      toast.error("Description must be at least 15 characters");
      return;
    }
    setLoading(true);
    try {
      const data = await analyzeComplaint(form);
      setAnalysis({
        ...form,
        priority: data.analysis.priority,
        department: data.analysis.department,
        aiCategory: data.analysis.category,
        aiSummary: data.analysis.summary,
        aiResponse: data.analysis.response
      });
      toast.success("AI analysis generated");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "mt-2 w-full rounded-md border border-slate-200 px-3 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-teal-100";

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-ink">AI Analysis Result Display</h1>
        <p className="mt-1 text-sm text-slate-600">Test urgency detection, department recommendation, categorization, summary, and automatic user response.</p>
      </div>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft sm:p-7">
        <form onSubmit={submit} className="grid gap-5 md:grid-cols-2">
          <label>
            <span className="text-sm font-semibold text-slate-700">Complaint Title</span>
            <input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className={inputClass} />
          </label>
          <label>
            <span className="text-sm font-semibold text-slate-700">Location</span>
            <input required value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} className={inputClass} />
          </label>
          <label>
            <span className="text-sm font-semibold text-slate-700">Category</span>
            <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className={inputClass}>
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label className="md:col-span-2">
            <span className="text-sm font-semibold text-slate-700">Description</span>
            <textarea required rows={5} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className={inputClass} />
          </label>
          <div className="md:col-span-2">
            <button disabled={loading} className="rounded-md bg-brand px-5 py-3 text-sm font-bold text-white disabled:opacity-60">
              {loading ? "Analyzing..." : "Run AI Analysis"}
            </button>
          </div>
        </form>
      </section>
      {analysis && <AICards complaint={analysis} />}
    </div>
  );
};

export default AIAnalysis;

