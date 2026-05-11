import { Card } from '../ui/Card'
import { revenueSummary } from '../../data/mockData'

function formatCurrency(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}

export function RevenueCards() {
  const { mtd, mtdChange, outstanding, collected, avgTicket } = revenueSummary
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <Card className="border-accent/20 bg-gradient-to-br from-navy-900 to-navy-950">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
          MTD revenue
        </p>
        <p className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
          {formatCurrency(mtd)}
        </p>
        <p className="mt-1 text-sm font-semibold text-emerald-400">
          +{mtdChange}% vs last month
        </p>
      </Card>
      <Card>
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
          Collected
        </p>
        <p className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
          {formatCurrency(collected)}
        </p>
        <p className="mt-1 text-sm text-slate-400">Cash in hand pipeline</p>
      </Card>
      <Card>
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
          Outstanding AR
        </p>
        <p className="mt-2 text-2xl font-extrabold text-orange-200 sm:text-3xl">
          {formatCurrency(outstanding)}
        </p>
        <p className="mt-1 text-sm text-slate-400">Invoices not yet paid</p>
      </Card>
      <Card>
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
          Avg ticket
        </p>
        <p className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
          {formatCurrency(avgTicket)}
        </p>
        <p className="mt-1 text-sm text-slate-400">Blended trades</p>
      </Card>
    </div>
  )
}
