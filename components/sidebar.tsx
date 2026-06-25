'use client'

import { useEffect, useState } from 'react'
import { Plus, LogOut, Settings, Home } from 'lucide-react'
import AgentCard from './agent-card'
import CreateAgentModal from './create-agent-modal'

interface Agent {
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

interface SidebarProps {
  onSelectAgent: (agentId: string) => void
  selectedAgentId: string | null
}

export default function Sidebar({ onSelectAgent, selectedAgentId }: SidebarProps) {
  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await fetch('/api/agents')
        const data = await res.json()
        setAgents(data)
      } catch (error) {
        console.error('Failed to fetch agents:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAgents()

    // Poll for updates every 3 seconds
    const interval = setInterval(fetchAgents, 3000)
    return () => clearInterval(interval)
  }, [])

  const handleCreateAgent = async (agentData: any) => {
    try {
      const res = await fetch('/api/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(agentData),
      })
      const newAgent = await res.json()
      setAgents([newAgent, ...agents])
      setShowCreateModal(false)
    } catch (error) {
      console.error('Failed to create agent:', error)
    }
  }

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">🏚️</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">Agent Hideout</h1>
            <p className="text-xs text-muted-foreground">Secret Base</p>
          </div>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2 px-4 rounded-lg hover:bg-primary/90 transition"
        >
          <Plus className="w-4 h-4" />
          New Agent
        </button>
      </div>

      {/* Agents List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {loading ? (
          <div className="text-center py-8 text-muted-foreground">Loading agents...</div>
        ) : agents.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground text-sm">
            No agents yet. Create one to get started!
          </div>
        ) : (
          agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              isSelected={selectedAgentId === agent.id}
              onClick={() => onSelectAgent(agent.id)}
            />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-border space-y-2">
        <button className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition py-2">
          <Settings className="w-4 h-4" />
          Settings
        </button>
        <button className="w-full flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition py-2">
          <Home className="w-4 h-4" />
          Dashboard
        </button>
      </div>

      {/* Create Agent Modal */}
      {showCreateModal && (
        <CreateAgentModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateAgent}
        />
      )}
    </div>
  )
}
