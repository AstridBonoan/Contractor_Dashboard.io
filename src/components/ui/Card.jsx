export function Card({ children, className = '', padding = 'p-4 sm:p-5' }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-navy-900/80 shadow-lg shadow-black/20 backdrop-blur-sm ${padding} ${className}`}
    >
      {children}
    </div>
  )
}
