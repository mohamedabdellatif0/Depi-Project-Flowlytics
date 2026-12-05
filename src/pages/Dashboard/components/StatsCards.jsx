import QueryState from '../../../components/ui/QueryState'

const buildCards = (stats) => [
  { label: 'Active Projects', value: stats.activeProjects, color: 'bg-stat-blue' },
  { label: 'Utilization Rate', value: `${stats.utilizationRate}%`, color: 'bg-stat-purple' },
  {
    label: 'Average Time',
    value: stats.averageTimeDays === null ? '—' : `${stats.averageTimeDays} Days`,
    color: 'bg-stat-green',
  },
  { label: 'At Risk Projects', value: `${stats.atRiskProjects} Projects`, color: 'bg-stat-red' },
]

export default function StatsCards({ stats, loading }) {
  return (
    <section className="rounded-2xl border border-line p-4">
      <QueryState loading={loading} className="h-32">
        {stats && (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {buildCards(stats).map(({ label, value, color }) => (
              <div key={label} className={`rounded-xl px-4 py-8 text-center ${color}`}>
                <p className="text-2xl font-medium text-slate-900">{value}</p>
                <p className="mt-2 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        )}
      </QueryState>
    </section>
  )
}