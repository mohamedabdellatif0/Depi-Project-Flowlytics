const sizes = {
  sm: 'h-8 w-8 text-[0.65rem]',
  md: 'h-11 w-11 text-sm',
  lg: 'h-12 w-12 text-base',
}

export default function Avatar({ initials, size = 'md', status, color = 'bg-slate-600' }) {
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${sizes[size]} ${color}`}
    >
      {initials}
      {status && (
        <span
          className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${
            status === 'online' ? 'bg-emerald-600' : 'bg-slate-400'
          }`}
        />
      )}
    </span>
  )
}