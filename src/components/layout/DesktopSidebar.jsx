import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/jobs', label: 'Jobs' },
  { to: '/estimates', label: 'Estimates' },
  { to: '/customers', label: 'Customers' },
  { to: '/invoices', label: 'Invoices' },
  { to: '/schedule', label: 'Team scheduling' },
]

export function DesktopSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-white/10 bg-navy-900/50 py-6 md:flex">
      <div className="px-5 pb-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-black text-white shadow-lg shadow-accent/30">
            FP
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              FieldPro
            </p>
            <p className="text-sm font-bold text-white">Operations</p>
          </div>
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 px-3" aria-label="Sections">
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? 'bg-white text-navy-950 shadow-sm'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto px-5 pt-4 text-xs text-slate-500">
        Mobile crews · Dispatch-ready
      </div>
    </aside>
  )
}
