import { jobs, jobStatuses } from '../../data/mockData'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

const statusVariant = {
  scheduled: 'navy',
  dispatched: 'warning',
  in_progress: 'accent',
  completed: 'success',
}

function formatWhen(iso) {
  const d = new Date(iso)
  return d.toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function JobStatusBoard() {
  return (
    <div className="space-y-4 lg:space-y-0">
      <div className="lg:hidden space-y-3">
        {jobs.map((job) => (
          <Card key={job.id} className="text-left">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-slate-500">{job.id}</p>
                <p className="font-bold text-white">{job.title}</p>
                <p className="text-sm text-slate-400">{job.customer}</p>
              </div>
              <Badge variant={statusVariant[job.status] ?? 'default'}>
                {jobStatuses.find((s) => s.id === job.status)?.label}
              </Badge>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-400">
              <span className="rounded-lg bg-white/5 px-2 py-1 font-semibold text-slate-300">
                {job.trade}
              </span>
              <span>{job.tech}</span>
            </div>
            <p className="mt-2 text-xs text-slate-500">{formatWhen(job.scheduled)}</p>
          </Card>
        ))}
      </div>

      <div className="hidden gap-3 lg:grid lg:grid-cols-4">
        {jobStatuses.map((col) => (
          <div key={col.id} className="flex flex-col gap-3">
            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-navy-900/60 px-3 py-2">
              <span className="text-sm font-bold text-white">{col.label}</span>
              <span className="text-xs font-bold text-slate-500">
                {jobs.filter((j) => j.status === col.id).length}
              </span>
            </div>
            {jobs
              .filter((j) => j.status === col.id)
              .map((job) => (
                <Card key={job.id} className="text-left" padding="p-4">
                  <p className="text-xs font-bold text-slate-500">{job.id}</p>
                  <p className="mt-1 font-bold text-white">{job.title}</p>
                  <p className="text-sm text-slate-400">{job.customer}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Badge variant="navy">{job.trade}</Badge>
                    <Badge variant="default">{job.tech}</Badge>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">
                    {formatWhen(job.scheduled)}
                  </p>
                </Card>
              ))}
          </div>
        ))}
      </div>
    </div>
  )
}
