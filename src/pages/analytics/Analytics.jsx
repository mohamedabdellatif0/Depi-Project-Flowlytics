import { useEffect, useState } from 'react'
import useCurrentUser from '../../hooks/useCurrentUser'
import { subscribeToTasks } from '../../services/tasks'
import { getAnalyticsData } from './analyticsService'
import StatCard from './components/StatCard'
import MonthlyProgress from './components/MonthlyProgress'
import TeamEfficiencyTrend from './components/TeamEfficiencyTrend'
import TasksByCategory from './components/TasksByCategory'
import QuickInsights from './components/QuickInsights'
import ProductivityTrends from './components/ProductivityTrends'
import Header from "../../components/layout/Header";

export default function Analytics() {
  const user = useCurrentUser()
  const workspaceId = user?.workspaceId
  const [retry, setRetry] = useState(0)
  const [result, setResult] = useState({
    workspaceId: null,
    retry: -1,
    tasks: [],
    loading: true,
    error: '',
  })

  useEffect(() => {
    if (!workspaceId) return undefined

    let active = true
    const unsubscribe = subscribeToTasks(
      workspaceId,
      (tasks) => {
        if (active) setResult({ workspaceId, retry, tasks, loading: false, error: '' })
      },
      (error) => {
        console.error('Analytics task subscription error:', error)
        if (active) {
          setResult({
            workspaceId,
            retry,
            tasks: [],
            loading: false,
            error: 'Failed to load analytics data.',
          })
        }
      },
    )

    return () => {
      active = false
      unsubscribe()
    }
  }, [workspaceId, retry])

  const currentResult = result.workspaceId === workspaceId && result.retry === retry
    ? result
    : null
  const missingWorkspace = Boolean(user && !workspaceId)
  const loading = !missingWorkspace && (!currentResult || currentResult.loading)
  const error = currentResult?.error
    || (missingWorkspace ? 'Your account is not linked to a workspace.' : '')
  const analytics = getAnalyticsData(currentResult?.tasks || [])

  return (
    <div className="space-y-6">
            <Header title="Analytics" subtitle="Insights into your team performance" />
      {error && (
        <div className="flex items-center justify-between rounded-xl bg-red-50 p-4 text-sm text-red-600">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => setRetry((value) => value + 1)}
            className="font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800/80 dark:bg-[#111827]">
        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">Loading analytics...</p>
        ) : error ? (
          <p className="py-10 text-center text-sm text-red-500">Analytics are unavailable until the task data can be loaded.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {analytics.stats.map((stat) => (
              <StatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                variant={stat.variant}
              />
            ))}
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MonthlyProgress data={analytics.monthlyProgress} loading={loading} error={error} />
        <TeamEfficiencyTrend loading={loading} error={error} />
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <TasksByCategory data={analytics.categories} loading={loading} error={error} />
        <QuickInsights insights={analytics.insights} loading={loading} error={error} />
        <ProductivityTrends data={analytics.productivity} loading={loading} error={error} />
      </section>
    </div>
  )
}
