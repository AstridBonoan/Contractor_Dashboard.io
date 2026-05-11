import { Link } from 'react-router-dom'

const actions = [
  { to: '/jobs', label: 'New job', sub: 'Dispatch' },
  { to: '/estimates', label: 'New bid', sub: 'Estimate' },
  { to: '/schedule', label: 'Schedule', sub: 'Crew' },
  { to: '/customers', label: 'Add client', sub: 'CRM' },
]

export function QuickActions() {
  return (
    <section
      className="mb-6 rounded-2xl border border-accent/25 bg-gradient-to-br from-accent/20 to-navy-900/60 p-4 shadow-inner shadow-black/20 sm:p-5"
      aria-label="Quick actions"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-orange-100">
            Field actions
          </h2>
          <p className="text-xs text-slate-300 sm:text-sm">
            One tap from the truck or the office.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {actions.map((a) => (
          <Link
            key={a.to}
            to={a.to}
            className="group flex flex-col rounded-xl border border-white/10 bg-navy-950/40 px-3 py-3 transition hover:border-accent/50 hover:bg-navy-950/70 active:scale-[0.98]"
          >
            <span className="text-sm font-bold text-white group-hover:text-accent">
              {a.label}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              {a.sub}
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
