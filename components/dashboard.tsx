'use client'

import { useEffect, useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Users, Activity, Clock, AlertCircle } from 'lucide-react'

interface Agent {
  id: string
  name: string
  status: string
  type: string
}

export default function Dashboard() {
  const [agents, setAgents] = useState<Agent[]>([])
  const [stats, setStats] = useState({
    totalAgents: 0,
    activeAgents: 0,
    tasksCompleted: 0,
    avgUptime: 0,
  })
  const [chartData, setChartData] = useState<any[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/agents')
        const data = await res.json()
        setAgents(data)

        const activeCount = data.filter(
          (a: Agent) => a.status === 'running'
        ).length

        setStats({
          totalAgents: data.length,
          activeAgents: activeCount,
          tasksCompleted: Math.floor(Math.random() * 1000),
          avgUptime: Math.floor(Math.random() * 1000),
        })

        // Generate mock chart data
        const mockData = Array.from({ length: 24 }).map((_, i) => ({
          time: `${i}:00`,
          cpu: Math.random() * 100,
          memory: Math.random() * 80,
          tasks: Math.floor(Math.random() * 20),
        }))
        setChartData(mockData)
      } catch (error) {
        console.error('Failed to fetch data:', error)
      }
    }

    fetchData()
    const interval = setInterval(fetchData, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Welcome to Your Secret Base 🏚️
          </h1>
          <p className="text-muted-foreground">
            Monitor all your AI agents working around the clock
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            icon={<Users className="w-6 h-6" />}
            title="Total Agents"
            value={stats.totalAgents}
            subtitle={`${stats.activeAgents} active`}
          />
          <StatCard
            icon={<Activity className="w-6 h-6" />}
            title="Active Now"
            value={stats.activeAgents}
            subtitle="Running"
          />
          <StatCard
            icon={<AlertCircle className="w-6 h-6" />}
            title="Tasks Today"
            value={stats.tasksCompleted}
            subtitle="Completed"
          />
          <StatCard
            icon={<Clock className="w-6 h-6" />}
            title="System Uptime"
            value={`${stats.avgUptime}h`}
            subtitle="Average"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              System Resources (24h)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="time"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '0.75rem' }}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="cpu"
                  stroke="hsl(var(--accent))"
                  strokeWidth={2}
                  dot={false}
                  name="CPU %"
                />
                <Line
                  type="monotone"
                  dataKey="memory"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                  name="Memory %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Tasks Per Hour
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="time"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '0.75rem' }}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                  }}
                />
                <Bar
                  dataKey="tasks"
                  fill="hsl(var(--accent))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Agents List */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            All Agents
          </h3>
          {agents.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No agents yet. Create your first agent to get started!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {agents.map((agent) => (
                <div
                  key={agent.id}
                  className="p-4 bg-input border border-border rounded-lg"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{agent.name}</h4>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        agent.status === 'running'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {agent.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{agent.type}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function StatCard({
  icon,
  title,
  value,
  subtitle,
}: {
  icon: React.ReactNode
  title: string
  value: string | number
  subtitle: string
}) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-start justify-between mb-3">
        <div className="text-primary opacity-80">{icon}</div>
      </div>
      <h3 className="text-sm font-medium text-muted-foreground mb-1">
        {title}
      </h3>
      <p className="text-3xl font-bold text-foreground mb-1">{value}</p>
      <p className="text-xs text-muted-foreground">{subtitle}</p>
    </div>
  )
}
