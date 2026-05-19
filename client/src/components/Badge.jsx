const Badge = ({ children, tone = "bg-slate-100 text-slate-700 border-slate-200" }) => (
  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${tone}`}>
    {children}
  </span>
);

export default Badge;

