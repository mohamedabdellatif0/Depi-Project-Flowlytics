import ChartCard from './ChartCard'

export default function TeamEfficiencyTrend({ loading, error }) {
  return (
    <ChartCard
      title="Team Efficiency Trend"
      subtitle="Efficiency metrics are not available from current task data"
      data={[]}
    >
      <div className="flex h-65 items-center justify-center px-4 text-center text-sm text-slate-500">
        {loading
          ? 'Loading analytics...'
          : error || 'Add task timing or sprint data to display this trend.'}
      </div>
    </ChartCard>
  )
}
