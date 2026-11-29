import QueryState from '../../../components/ui/QueryState'
import useApi from '../../../hooks/useApi'
import { getDashboardStats } from '../../../services/api'

const buildCards = (s) => [
  { label: 'Active Projects', value: s.activeProjects, color: 'bg-stat-blue' },
  { label: 'Utilization Rate', value: `${s.utilizationRate}%`, color: 'bg-stat-purple' },
  { label: 'Average Time', value: `${s.averageTimeDays} Days`, color: 'bg-stat-green' },
  { label: 'At Risk Projects', value: `${s.atRiskProjects} Projects`, color: 'bg-stat-red' },
]

export default function StatsCards() {
  const { data, loading, error, reload } = useApi(getDashboardStats)

  return (
    <section className="rounded-2xl border border-line p-4">
      <QueryState loading={loading} error={error} onRetry={reload} className="h-32">
        {data && (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {buildCards(data).map(({ label, value, color }) => (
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