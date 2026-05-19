import { useState } from "react";
import toast from "react-hot-toast";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const { signup, authLoading, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "user" });

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await signup(form);
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-soft">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-brand text-white">
            <UserPlus size={24} />
          </div>
          <h1 className="text-2xl font-bold text-ink">Create account</h1>
          <p className="mt-2 text-sm text-slate-600">Signup to register and monitor complaints.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Name</span>
            <input
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              className="mt-2 w-full rounded-md border border-slate-200 px-3 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-teal-100"
              placeholder="Your name"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Email</span>
            <input
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              className="mt-2 w-full rounded-md border border-slate-200 px-3 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-teal-100"
              placeholder="you@example.com"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Password</span>
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              className="mt-2 w-full rounded-md border border-slate-200 px-3 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-teal-100"
              placeholder="Minimum 6 characters"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Role</span>
            <select
              value={form.role}
              onChange={(event) => setForm({ ...form, role: event.target.value })}
              className="mt-2 w-full rounded-md border border-slate-200 px-3 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-teal-100"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button disabled={authLoading} className="w-full rounded-md bg-brand px-4 py-3 font-bold text-white hover:bg-teal-800 disabled:opacity-60">
            {authLoading ? "Creating..." : "Signup"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Already registered?{" "}
          <Link to="/login" className="font-bold text-brand hover:underline">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
};

export default Signup;

