import { scheduleSlots, team } from '../../data/mockData'
import { Card } from '../ui/Card'

function techById(id) {
  return team.find((t) => t.id === id)
}

export function ScheduleCalendar() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {team.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-white"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: t.color }}
              aria-hidden
            />
            {t.name} · {t.trade}
          </div>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        {scheduleSlots.map((day) => (
          <Card key={day.day} className="min-h-[200px]" padding="p-3 sm:p-4">
            <div className="mb-3 border-b border-white/10 pb-2">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                {day.day}
              </p>
              <p className="text-lg font-extrabold text-white">{day.date}</p>
            </div>
            <ul className="space-y-2">
              {day.blocks.map((b, idx) => {
                const tech = techById(b.techId)
                return (
                  <li
                    key={`${day.day}-${idx}`}
                    className="rounded-xl border border-white/10 bg-navy-950/50 p-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ background: tech?.color ?? '#94a3b8' }}
                        aria-hidden
                      />
                      <span className="font-bold text-slate-200">
                        {b.start}–{b.end}
                      </span>
                    </div>
                    <p className="mt-1 font-semibold text-white">{b.label}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {tech?.name}
                    </p>
                  </li>
                )
              })}
              {day.blocks.length === 0 ? (
                <li className="text-xs text-slate-600">No jobs</li>
              ) : null}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}
