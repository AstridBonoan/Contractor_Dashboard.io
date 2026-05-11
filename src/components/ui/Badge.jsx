const variants = {
  default: 'bg-white/10 text-white border border-white/10',
  accent: 'bg-accent/15 text-orange-100 border border-accent/30',
  success: 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/25',
  warning: 'bg-amber-500/15 text-amber-100 border border-amber-500/25',
  danger: 'bg-rose-500/15 text-rose-100 border border-rose-500/25',
  navy: 'bg-navy-800/80 text-slate-100 border border-white/10',
}

export function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide ${variants[variant] ?? variants.default} ${className}`}
    >
      {children}
    </span>
  )
}
