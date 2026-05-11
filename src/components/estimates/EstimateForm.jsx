import { useState } from 'react'
import { customers, trades } from '../../data/mockData'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'

export function EstimateForm() {
  const [customerId, setCustomerId] = useState(customers[0]?.id ?? '')
  const [trade, setTrade] = useState(trades[0])
  const [lines, setLines] = useState([
    { id: crypto.randomUUID(), desc: 'Diagnostic & scope', qty: 1, rate: 125 },
    { id: crypto.randomUUID(), desc: 'Labor (est.)', qty: 4, rate: 95 },
  ])
  const [sent, setSent] = useState(false)

  const subtotal = lines.reduce((sum, l) => sum + l.qty * l.rate, 0)
  const tax = Math.round(subtotal * 0.0725)
  const total = subtotal + tax

  function addLine() {
    setLines((prev) => [
      ...prev,
      { id: crypto.randomUUID(), desc: '', qty: 1, rate: 0 },
    ])
  }

  function updateLine(id, field, value) {
    setLines((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, [field]: value } : row,
      ),
    )
  }

  function removeLine(id) {
    setLines((prev) => prev.filter((row) => row.id !== id))
  }

  return (
    <Card className="max-w-3xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold text-white">New estimate</h2>
        {sent ? (
          <Badge variant="success">Queued for customer email</Badge>
        ) : (
          <Badge variant="accent">Draft</Badge>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-300">
          Customer
          <select
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-navy-950/60 px-3 py-2.5 text-white outline-none focus:border-accent"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
          >
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-300">
          Trade focus
          <select
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-navy-950/60 px-3 py-2.5 text-white outline-none focus:border-accent"
            value={trade}
            onChange={(e) => setTrade(e.target.value)}
          >
            {trades.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-white/10">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-white/5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-3 py-2">Description</th>
              <th className="px-3 py-2">Qty</th>
              <th className="px-3 py-2">Rate</th>
              <th className="px-3 py-2">Line</th>
              <th className="w-10 px-2 py-2" />
            </tr>
          </thead>
          <tbody>
            {lines.map((row) => (
              <tr key={row.id} className="border-t border-white/5">
                <td className="px-3 py-2">
                  <input
                    className="w-full min-w-[140px] rounded-lg border border-transparent bg-transparent px-2 py-1 text-white outline-none focus:border-accent"
                    value={row.desc}
                    onChange={(e) =>
                      updateLine(row.id, 'desc', e.target.value)
                    }
                    placeholder="Scope item"
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="number"
                    min={0}
                    className="w-16 rounded-lg border border-white/10 bg-navy-950/40 px-2 py-1 text-white"
                    value={row.qty}
                    onChange={(e) =>
                      updateLine(row.id, 'qty', Number(e.target.value))
                    }
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="number"
                    min={0}
                    className="w-24 rounded-lg border border-white/10 bg-navy-950/40 px-2 py-1 text-white"
                    value={row.rate}
                    onChange={(e) =>
                      updateLine(row.id, 'rate', Number(e.target.value))
                    }
                  />
                </td>
                <td className="px-3 py-2 font-semibold text-slate-200">
                  ${(row.qty * row.rate).toLocaleString()}
                </td>
                <td className="px-2 py-2">
                  <button
                    type="button"
                    className="rounded-lg p-1 text-slate-500 hover:bg-white/10 hover:text-rose-300"
                    onClick={() => removeLine(row.id)}
                    aria-label="Remove line"
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Button type="button" variant="secondary" size="sm" onClick={addLine}>
          + Line item
        </Button>
        <div className="text-right text-sm text-slate-400">
          <p>
            Subtotal{' '}
            <span className="font-bold text-white">
              ${subtotal.toLocaleString()}
            </span>
          </p>
          <p>
            Tax (7.25%){' '}
            <span className="font-bold text-white">${tax.toLocaleString()}</span>
          </p>
          <p className="mt-1 text-base font-extrabold text-accent">
            Total ${total.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="secondary"
          onClick={() => setSent(false)}
        >
          Save draft
        </Button>
        <Button type="button" onClick={() => setSent(true)}>
          Send to customer
        </Button>
      </div>
    </Card>
  )
}
