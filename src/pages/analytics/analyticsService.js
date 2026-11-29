// Mock tasks for testing the completion calculation
 // Tasks Completion Rate 
const mockTasks = [
  { id: 1, status: "completed" },
  { id: 2, status: "completed" },
  { id: 3, status: "completed" },
  { id: 4, status: "completed" },
  { id: 5, status: "completed" },
  { id: 6, status: "completed" },
  { id: 7, status: "completed" },
  { id: 8, status: "completed" },
  { id: 9, status: "completed" },
  { id: 10, status: "in progress" },
];

function getTaskCompletionRate(tasks){
  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  )

  if (tasks.length === 0){
    return 0;
  }
  return (completedTasks.length/tasks.length)*100
}

// Avarage Response Time 
const mockResponseTimes = [1.5, 2, 3, 2.5, 3];

function getAvrageResponseRime(responseTimes){
  if (responseTimes.length ===0){
    return 0
  }
  const totalTime = responseTimes.reduce(
    (total, time) => total+time
  ,0)
  return totalTime/ responseTimes.length
  }
  
  // Team Velocity 
  const mockSprintVelocities = [16, 18, 20, 20];
  function getTeamVelocity(sprintVelocities){
    if(sprintVelocities.length === 0){
      return 0
    }
    const totalVelocity = sprintVelocities.reduce(
      (total,velocity) => total +velocity
    ,0)
    return totalVelocity/sprintVelocities.length
  }

  // Sprint Success Rate 
  const mockSprintResults = [
  { plannedPoints: 20, completedPoints: 18 },
  { plannedPoints: 25, completedPoints: 22 },
  { plannedPoints: 30, completedPoints: 26 },
  { plannedPoints: 25, completedPoints: 21 },
];
  function getSprintSuccessRate(sprints){
    const totalPlanned =sprints.reduce((total, sprint) => total +sprint.plannedPoints,0)
    const totalCompleted =sprints.reduce((total , sprint) => total +sprint.completedPoints,0)
    if(totalPlanned === 0){
      return 0
    }
    return (totalCompleted/totalPlanned)*100
  }

export function getAnalyticsStats() {
  const completionRate = getTaskCompletionRate(mockTasks);
  const avarageResponseTime =getAvrageResponseRime(mockResponseTimes)
  const velocity = getTeamVelocity(mockSprintVelocities)
  const sprintSuccess = getSprintSuccessRate(mockSprintResults)
  const mockStats = [
    {
      title: "Task Completion Rate",
      value: `${completionRate}%`,
      variant: "green",
    },
    {
      title: "Average Response Time",
      value: `${avarageResponseTime}h`,
      variant: "blue",
    },
    {
      title: "Team Velocity",
      value: `${velocity}`,
      variant: "indigo",
    },
    {
      title: "Sprint Success Rate",
      value: `${sprintSuccess}%`,
      variant: "rose",
    },
  ];

  return Promise.resolve(mockStats);
}




const mockMonthlyProgress = [
  { month: "Jan", completed: 66, created: 40 },
  { month: "Feb", completed: 68, created: 38 },
  { month: "Mar", completed: 80, created: 47 },
  { month: "Apr", completed: 68, created: 43 },
  { month: "May", completed: 78, created: 40 },
  { month: "Jun", completed: 118, created: 39 },
];

export function getMonthlyProgress() {
  return Promise.resolve(mockMonthlyProgress);
}

const mockEfficiencyTrend = [
  { month: "Jan", value: 55 , highlight:true},
  { month: "Feb", value: 92 },
  { month: "Mar", value: 35 },
  { month: "Apr", value: 120, highlight: true },
  { month: "May", value: 88 },
  { month: "Jun", value: 72 },
];

export function getEfficiencyTrend() {
  return Promise.resolve(mockEfficiencyTrend);
}

const mockTasksByCategory = [
  { category: "Development", count: 60 },
  { category: "Design", count: 42},
  { category: "Testing", count: 55},
  { category: "Documentation", count: 35 },
  { category: "Planning", count: 28 },
  { category: "Other", count: 12 },
];

export function getTasksByCategory() {
  return Promise.resolve(mockTasksByCategory);
}

const mockQuickInsights = [
  {
    id: 1,
    type: "trophy",
    title: "Best day: Wednesday (95%)",
    description: "Highest task completion rate recorded midweek.",
    bgColor: "bg-blue-50 dark:bg-blue-950/40",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: 2,
    type: "warning",
    title: "Overdue Tasks Increased by 5%",
    description: "Slight rise in delayed tasks compared to last week.",
    bgColor: "bg-amber-50 dark:bg-amber-950/40",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  {
    id: 3,
    type: "trend",
    title: "Team Velocity Up 12% This Week",
    description: "More tasks completed with improved efficiency.",
    bgColor: "bg-emerald-50 dark:bg-emerald-950/40",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    id: 4,
    type: "target",
    title: "At-Risk Projects: 3 (+1)",
    description: "Slight increase from previous period.",
    bgColor: "bg-slate-100 dark:bg-slate-800",
    iconColor: "text-slate-600 dark:text-slate-300",
  },
];

export function getQuickInsights() {
  return Promise.resolve(mockQuickInsights);
}

const mockProductivityTrends = [
  { day: "Sun", value: 87, color: "#08519C" },
  { day: "Mon", value: 92, color: "#2171B5" },
  { day: "Tue", value: 92, color: "#9ECAE1" },
  { day: "Wed", value: 95, color: "#CBD5E1" },
  { day: "Thu", value: 63, color: "#C6DBEF" },
];

export function getProductivityTrends() {
  return Promise.resolve(mockProductivityTrends);
}
