import { Link } from 'react-router-dom'
import { PageHeader } from '../components/layout/PageHeader'
import { QuickActions } from '../components/layout/QuickActions'
import { RevenueCards } from '../components/dashboard/RevenueCards'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { jobs } from '../data/mockData'

export default function DashboardPage() {
  const today = jobs.filter((j) => j.status !== 'completed').slice(0, 3)

  return (
    <>
      <PageHeader
        title="Operations pulse"
        subtitle="HVAC, plumbing, electrical, and home services — tuned for crews in the field."
      />
      <QuickActions />
      <section className="mb-6">
        <h2 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-slate-500">
          Revenue
        </h2>
        <RevenueCards />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-white">Today&apos;s route</h2>
            <Link
              to="/jobs"
              className="text-sm font-bold text-accent hover:text-orange-300"
            >
              View jobs
            </Link>
          </div>
          <ul className="space-y-3">
            {today.map((j) => (
              <li
                key={j.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-white/5 bg-navy-950/40 px-3 py-3"
              >
                <div>
                  <p className="text-xs font-bold text-slate-500">{j.id}</p>
                  <p className="font-bold text-white">{j.title}</p>
                  <p className="text-sm text-slate-400">{j.customer}</p>
                </div>
                <Badge variant="navy">{j.trade}</Badge>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-2 text-lg font-extrabold text-white">Dispatch note</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Priority callbacks before 3 PM. Stock check on 10 SEER units at
            the warehouse — confirm before second truck rolls.
          </p>
          <Link
            to="/schedule"
            className="mt-4 inline-block text-sm font-bold text-accent hover:text-orange-300"
          >
            Open crew calendar →
          </Link>
        </Card>
      </section>
    </>
  )
}
