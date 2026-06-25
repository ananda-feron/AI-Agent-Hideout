'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, Plus, Trash2, Play, Pause } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface AgentDetailProps {
  agentId: string
  onBack: () => void
}

interface Agent {
  id: string
  name: string
  status: string
  type: string
  model: string
  systemPrompt?: string
  resources?: {
    cpuUsage: number
    memoryUsage: number
    memoryLimit: number
    uptime: number
  }
  tasks: any[]
  activities: any[]
  conversations: any[]
}

export default function AgentDetail({ agentId, onBack }: AgentDetailProps) {
  const [agent, setAgent] = useState<Agent | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'activities' | 'chat'>('overview')
  const [resourceHistory, setResourceHistory] = useState<any[]>([])

  useEffect(() => {
    const fetchAgent = async () => {
      try {
        const res = await fetch(`/api/agents/${agentId}`)
        const data = await res.json()
        setAgent(data)

        // Generate mock resource history
        const mockHistory = Array.from({ length: 20 }).map((_, i) => ({
          time: `${i * 5}m`,
          cpu: Math.random() * 100,
          memory: Math.random() * (data.resources?.memoryLimit || 1024),
        }))
        setResourceHistory(mockHistory)
      } catch (error) {
        console.error('Failed to fetch agent:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAgent()
    const interval = setInterval(fetchAgent, 3000)
    return () => clearInterval(interval)
  }, [agentId])

  const handleToggleStatus = async () => {
    if (!agent) return
    const newStatus = agent.status === 'running' ? 'paused' : 'running'
    try {
      const res = await fetch(`/api/agents/${agentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })
      const updated = await res.json()
      setAgent(updated)
    } catch (error) {
      console.error('Failed to update agent:', error)
    }
  }

  const handleDeleteAgent = async () => {
    if (!confirm(`Are you sure you want to delete ${agent?.name}?`)) return
    try {
      await fetch(`/api/agents/${agentId}`, { method: 'DELETE' })
      onBack()
    } catch (error) {
      console.error('Failed to delete agent:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading agent details...</p>
        </div>
      </div>
    )
  }

  if (!agent) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">Agent not found</p>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto flex flex-col">
      {/* Header */}
      <div className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-10">
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleStatus}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  agent.status === 'running'
                    ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30'
                    : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                }`}
              >
                {agent.status === 'running' ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Resume
                  </>
                )}
              </button>
              <button
                onClick={handleDeleteAgent}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{agent.name}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                {agent.status}
              </span>
              <span>{agent.type}</span>
              <span>{agent.model}</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-t border-border/50 pt-4 -mx-6 px-6">
            {(['overview', 'tasks', 'activities', 'chat'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 transition border-b-2 ${
                  activeTab === tab
                    ? 'border-primary text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* System Resources */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                System Resources
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <ResourceMetric
                  label="CPU Usage"
                  value={`${agent.resources?.cpuUsage.toFixed(1) || 0}%`}
                  max={100}
                />
                <ResourceMetric
                  label="Memory Usage"
                  value={`${agent.resources?.memoryUsage.toFixed(0) || 0}MB`}
                  max={agent.resources?.memoryLimit || 1024}
                />
                <ResourceMetric
                  label="Uptime"
                  value={`${Math.floor((agent.resources?.uptime || 0) / 3600)}h`}
                  max={200}
                />
              </div>

              <h4 className="text-sm font-semibold text-foreground mb-4">
                Resource Trend
              </h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={resourceHistory}>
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
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Agent Configuration */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Configuration
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm text-muted-foreground">Type</label>
                  <p className="text-foreground font-medium">{agent.type}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Model</label>
                  <p className="text-foreground font-medium">{agent.model}</p>
                </div>
                {agent.systemPrompt && (
                  <div>
                    <label className="text-sm text-muted-foreground">System Prompt</label>
                    <p className="text-foreground text-sm bg-input p-3 rounded border border-border mt-1">
                      {agent.systemPrompt}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="space-y-4">
            {agent.tasks.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No tasks yet. Create one to get started!
              </p>
            ) : (
              agent.tasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-card border border-border rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-foreground">{task.title}</h4>
                      {task.description && (
                        <p className="text-sm text-muted-foreground">
                          {task.description}
                        </p>
                      )}
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        task.status === 'completed'
                          ? 'bg-green-500/20 text-green-400'
                          : task.status === 'running'
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Created: {new Date(task.createdAt).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'activities' && (
          <div className="space-y-2">
            {agent.activities.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No activities yet
              </p>
            ) : (
              agent.activities.map((activity) => (
                <div
                  key={activity.id}
                  className="bg-card border border-border rounded-lg p-3 text-sm"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        activity.type === 'error'
                          ? 'bg-red-500/20 text-red-400'
                          : activity.type === 'thinking'
                          ? 'bg-purple-500/20 text-purple-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}
                    >
                      {activity.type}
                    </span>
                    <div className="flex-1">
                      <p className="text-foreground">{activity.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(activity.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="space-y-4 max-w-2xl">
            {agent.conversations.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No conversations yet
              </p>
            ) : (
              agent.conversations.map((conv) => (
                <div key={conv.id} className="space-y-2">
                  <div className="space-y-2">
                    {conv.messages.map((msg: any) => (
                      <div
                        key={msg.id}
                        className={`p-3 rounded-lg ${
                          msg.role === 'assistant'
                            ? 'bg-primary/20 text-foreground'
                            : 'bg-input text-foreground'
                        }`}
                      >
                        <p className="text-xs font-semibold text-muted-foreground mb-1">
                          {msg.role}
                        </p>
                        <p className="text-sm">{msg.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function ResourceMetric({
  label,
  value,
  max,
}: {
  label: string
  value: string
  max: number
}) {
  const numValue = parseFloat(value)
  const percentage = (numValue / max) * 100

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-semibold text-foreground">{value}</span>
      </div>
      <div className="w-full h-2 bg-input rounded-full overflow-hidden">
        <div
          className={`h-full transition-all ${
            percentage > 80
              ? 'bg-red-500'
              : percentage > 60
              ? 'bg-yellow-500'
              : 'bg-green-500'
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        ></div>
      </div>
    </div>
  )
}
