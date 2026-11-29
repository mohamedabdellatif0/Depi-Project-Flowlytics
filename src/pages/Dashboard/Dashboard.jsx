import Header from '../../components/layout/Header'
import useCurrentUser from '../../hooks/useCurrentUser'
import StatsCards from './components/StatsCards'
import TaskStatus from './components/TaskStatus'
import TaskPriority from './components/TaskPriority'
import TeamActivity from './components/TeamActivity'
import WebsiteRedesign from './components/WebsiteRedesign'

export default function Dashboard() {
  const user = useCurrentUser()
  const firstName = user?.name.split(' ')[0]

  return (
    <>
      <Header
        title={firstName ? `Welcome back, ${firstName} 👋` : 'Welcome back 👋'}
        subtitle="Here's what's happening with your team today"
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <StatsCards />
          <TaskStatus />
        </div>
        <TaskPriority />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-5">
  <div className="flex flex-col xl:col-span-2">
    <TeamActivity />
  </div>
  <div className="flex flex-col xl:col-span-3">
    <WebsiteRedesign />
  </div>
</div>
    </>
  )
}