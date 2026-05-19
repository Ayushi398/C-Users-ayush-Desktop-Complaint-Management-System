import { BarChart3, Bot, ClipboardList, FilePlus2, SearchCheck, Settings2, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", icon: BarChart3 },
  { to: "/complaints/new", label: "Register Complaint", icon: FilePlus2 },
  { to: "/complaints", label: "Complaint List", icon: ClipboardList },
  { to: "/tracking", label: "Complaint Tracking", icon: SearchCheck },
  { to: "/status-update", label: "Status Update", icon: Settings2 },
  { to: "/ai-analysis", label: "AI Analysis", icon: Bot }
];

const Sidebar = ({ open, onClose }) => (
  <>
    <div className={`fixed inset-0 z-40 bg-slate-900/30 lg:hidden ${open ? "block" : "hidden"}`} onClick={onClose} />
    <aside
      className={`fixed left-0 top-0 z-50 h-full w-72 border-r border-slate-200 bg-white p-4 transition-transform lg:sticky lg:top-16 lg:z-20 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="mb-5 flex items-center justify-between lg:hidden">
        <p className="font-bold text-ink">Navigation</p>
        <button onClick={onClose} className="rounded-md border border-slate-200 p-2 text-slate-700" aria-label="Close navigation">
          <X size={18} />
        </button>
      </div>
      <nav className="space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold ${
                isActive ? "bg-brand text-white" : "text-slate-700 hover:bg-slate-100"
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  </>
);

export default Sidebar;

