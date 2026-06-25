'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/sidebar'
import Dashboard from '@/components/dashboard'
import AgentDetail from '@/components/agent-detail'

export default function Home() {
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null)

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar onSelectAgent={setSelectedAgentId} selectedAgentId={selectedAgentId} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {selectedAgentId ? (
          <AgentDetail 
            agentId={selectedAgentId} 
            onBack={() => setSelectedAgentId(null)} 
          />
        ) : (
          <Dashboard />
        )}
      </div>
    </div>
  )
}
