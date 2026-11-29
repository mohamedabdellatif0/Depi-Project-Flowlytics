export default function QueryState({ loading, error, onRetry, children, className = 'h-40' }) {
  if (loading) {
    return <div className={`animate-pulse rounded-xl bg-surface ${className}`} />
  }

  if (error) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 text-sm text-slate-500 ${className}`}
      >
        <p>{error}</p>
        <button onClick={onRetry} className="font-medium text-primary hover:underline">
          Try again
        </button>
      </div>
    )
  }

  return children
}