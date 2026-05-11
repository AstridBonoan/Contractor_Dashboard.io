export function TopBar({ title }) {
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-navy-950/90 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-black text-white shadow-lg shadow-accent/30">
          FP
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            FieldPro
          </p>
          <p className="text-sm font-bold text-white">{title}</p>
        </div>
      </div>
      <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
        Live
      </div>
    </div>
  )
}
