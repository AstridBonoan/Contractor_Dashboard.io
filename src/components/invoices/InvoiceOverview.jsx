import { invoices } from '../../data/mockData'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

const statusMap = {
  draft: { label: 'Draft', variant: 'default' },
  sent: { label: 'Sent', variant: 'warning' },
  paid: { label: 'Paid', variant: 'success' },
  overdue: { label: 'Overdue', variant: 'danger' },
}

function formatMoney(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}

export function InvoiceOverview() {
  const open = invoices.filter((i) => i.status !== 'paid')
  const openTotal = open.reduce((s, i) => s + i.amount, 0)

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <Card>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Open invoices
          </p>
          <p className="mt-2 text-2xl font-extrabold text-white">
            {open.length}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Open balance
          </p>
          <p className="mt-2 text-2xl font-extrabold text-orange-200">
            {formatMoney(openTotal)}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Net terms
          </p>
          <p className="mt-2 text-2xl font-extrabold text-white">Net 15</p>
        </Card>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="border-b border-white/10 px-4 py-3">
          <h2 className="text-sm font-extrabold text-white">Recent invoices</h2>
        </div>
        <ul className="divide-y divide-white/5">
          {invoices.map((inv) => {
            const meta = statusMap[inv.status] ?? statusMap.draft
            return (
              <li
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              >
                <div>
                  <p className="font-mono text-xs font-bold text-slate-500">
                    {inv.id}
                  </p>
                  <p className="font-bold text-white">{inv.customer}</p>
                  <p className="text-xs text-slate-500">Due {inv.due}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-lg font-extrabold text-white">
                    {formatMoney(inv.amount)}
                  </p>
                  <Badge variant={meta.variant}>{meta.label}</Badge>
                </div>
              </li>
            )
          })}
        </ul>
      </Card>
    </div>
  )
}
