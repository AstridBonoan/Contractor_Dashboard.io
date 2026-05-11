import { customers } from '../../data/mockData'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

function formatMoney(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}

export function CustomerTable() {
  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-white/5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Trade</th>
              <th className="px-4 py-3">Jobs YTD</th>
              <th className="px-4 py-3">Lifetime</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr
                key={c.id}
                className="border-b border-white/5 transition hover:bg-white/[0.03]"
              >
                <td className="px-4 py-3">
                  <p className="font-bold text-white">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.id}</p>
                </td>
                <td className="px-4 py-3 text-slate-300">
                  <p>{c.phone}</p>
                  <p className="text-xs text-slate-500">{c.email}</p>
                </td>
                <td className="px-4 py-3">
                  <Badge variant="navy">{c.tradeFocus}</Badge>
                </td>
                <td className="px-4 py-3 font-semibold text-white">
                  {c.jobsYtd}
                </td>
                <td className="px-4 py-3 font-bold text-accent">
                  {formatMoney(c.lifetime)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
