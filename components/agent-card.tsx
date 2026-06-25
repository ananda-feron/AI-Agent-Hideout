'use client'

import { Activity, Zap, AlertCircle } from 'lucide-react'

interface AgentCardProps {
  agent: {
    id: string
    name: string
    status: string
    type: string
    updatedAt: string
    resources?: {
      cpuUsage: number
      memoryUsage: number
    }
  }
  isSelected: boolean
  onClick: () => void
}

export default function AgentCard({ agent, isSelected, onClick }: AgentCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-green-500/20 text-green-400'
      case 'idle':
        return 'bg-blue-500/20 text-blue-400'
      case 'paused':
        return 'bg-yellow-500/20 text-yellow-400'
      case 'error':
        return 'bg-red-500/20 text-red-400'
      default:
        return 'bg-gray-500/20 text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Activity className="w-3 h-3 animate-pulse" />
      case 'error':
        return <AlertCircle className="w-3 h-3" />
      default:
        return <Zap className="w-3 h-3" />
    }
  }

  return (
    <button
      onClick={onClick}
      className={`w-full p-3 rounded-lg transition border text-left ${
        isSelected
          ? 'bg-primary/20 border-primary'
          : 'bg-card hover:bg-card/80 border-border'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h3 className="font-semibold text-sm text-foreground truncate">{agent.name}</h3>
          <p className="text-xs text-muted-foreground">{agent.type}</p>
        </div>
        <span className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getStatusColor(agent.status)}`}>
          {getStatusIcon(agent.status)}
          {agent.status}
        </span>
      </div>

      {agent.resources && (
        <div className="flex gap-2 text-xs text-muted-foreground">
          <span>CPU: {agent.resources.cpuUsage.toFixed(1)}%</span>
          <span>RAM: {agent.resources.memoryUsage.toFixed(0)}MB</span>
        </div>
      )}
    </button>
  )
}
