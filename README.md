# 🏚️ AI Agent Hideout

Your **secret hideout to monitor AI agents** working around the clock. A full-stack dashboard to watch multiple AI agents powered by OpenAI/Claude APIs, visualize their thinking process, track system resources, and manage tasks in real-time.

## ✨ Features

- **🤖 Multi-Agent Dashboard** - Monitor multiple concurrent AI agents in one beautiful interface
- **📊 Real-time Monitoring** - Live status updates, system resources (CPU/memory), and activity logs
- **🧠 Thinking Visualization** - See agent reasoning, task execution, and decision-making process
- **💬 Chat History** - View complete conversation history for each agent
- **📈 Resource Tracking** - CPU usage, memory consumption, and system metrics
- **⚡ Task Queue** - Create, monitor, and manage agent tasks with execution timeline
- **🎨 Dark Theme UI** - Beautiful, responsive interface with smooth animations
- **🔗 REST API** - Comprehensive API for agent management and operations

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: PostgreSQL with Prisma ORM
- **Real-time**: Socket.io (ready for WebSocket upgrades)
- **AI Integration**: OpenAI API, Anthropic Claude API
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- OpenAI API key or Anthropic API key (for AI integration)

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd /Users/me/Documents/Projects/AI-Agent-Hideout
npm install
```

### 2. Setup Database

Copy `.env.example` to `.env.local` and configure your PostgreSQL connection:

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/ai-agent-hideout"
OPENAI_API_KEY="your-openai-api-key"
ANTHROPIC_API_KEY="your-claude-api-key"
```

### 3. Initialize Database

```bash
# Push Prisma schema to database
npm run db:push

# Or with migrations
npm run db:migrate
```

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. View Database (Optional)

```bash
npm run db:studio
```

Prisma Studio opens to browse/edit your database.

## 📁 Project Structure

```
ai-agent-hideout/
├── app/
│   ├── api/
│   │   └── agents/
│   │       ├── route.ts           # GET/POST agents
│   │       └── [id]/
│   │           ├── route.ts       # Agent CRUD
│   │           ├── tasks/         # Task management
│   │           └── activities/    # Activity logging
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Main dashboard
│   └── globals.css                # Global styles
├── components/
│   ├── sidebar.tsx                # Agent list sidebar
│   ├── dashboard.tsx              # Main dashboard view
│   ├── agent-detail.tsx           # Agent detail view
│   ├── agent-card.tsx             # Agent card component
│   └── create-agent-modal.tsx     # Create agent form
├── lib/
│   └── prisma.ts                  # Prisma client
├── prisma/
│   └── schema.prisma              # Database schema
└── tailwind.config.ts             # Tailwind config
```

## 🗄️ Database Schema

### Agent
Represents an AI agent instance
- `id`, `name`, `type`, `status`, `model`, `systemPrompt`
- `resources`: System usage metrics
- `tasks`: Associated tasks
- `activities`: Agent activity log
- `conversations`: Chat history

### Task
Represents a task assigned to an agent
- `id`, `agentId`, `title`, `status`, `priority`
- `input`, `output`, `result`, `error`
- `activities`: Task-related activities

### Activity
Represents an agent's action/log entry
- `id`, `agentId`, `taskId`, `type`, `message`, `data`
- Types: `thinking`, `action`, `message`, `error`, `resource`

### Conversation & Message
Chat history for each agent
- Store all interactions with system, user, and assistant

## 🔌 API Endpoints

### Agents
- `GET /api/agents` - List all agents
- `POST /api/agents` - Create new agent
- `GET /api/agents/[id]` - Get agent details
- `PATCH /api/agents/[id]` - Update agent
- `DELETE /api/agents/[id]` - Delete agent

### Tasks
- `GET /api/agents/[id]/tasks` - List agent's tasks
- `POST /api/agents/[id]/tasks` - Create task

### Activities
- `GET /api/agents/[id]/activities` - List agent's activities
- `POST /api/agents/[id]/activities` - Log activity

## 🎯 Usage Examples

### Create an Agent

```bash
curl -X POST http://localhost:3000/api/agents \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Research Agent",
    "type": "openai",
    "model": "gpt-4",
    "apiKey": "sk-...",
    "systemPrompt": "You are a research specialist..."
  }'
```

### Create a Task

```bash
curl -X POST http://localhost:3000/api/agents/[agent-id]/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Research AI Trends",
    "description": "Find latest AI developments",
    "input": { "topic": "AI 2024" }
  }'
```

### Log an Activity

```bash
curl -X POST http://localhost:3000/api/agents/[agent-id]/activities \
  -H "Content-Type: application/json" \
  -d '{
    "type": "thinking",
    "message": "Analyzing search results...",
    "taskId": "[task-id]"
  }'
```

## 🎨 UI Overview

### Dashboard
- System-wide statistics (total agents, active agents, tasks today)
- 24-hour resource usage trends (CPU, memory)
- All agents grid view

### Agent Detail View
- **Overview Tab**: Real-time system resources, agent configuration
- **Tasks Tab**: Task history with status and completion details
- **Activities Tab**: Timestamped activity log (thinking, actions, errors)
- **Chat Tab**: Conversation history with all interactions

## 🌟 Future Enhancements

- [ ] WebSocket real-time updates (Socket.io integration)
- [ ] Agent performance analytics and reports
- [ ] Custom agent scripts and plugins
- [ ] Multi-user authentication & roles
- [ ] Agent collaboration and message passing
- [ ] Advanced filtering and search
- [ ] Export task results and reports
- [ ] Webhook integrations

## 📝 Notes

- **Local Database**: Use Docker for PostgreSQL:
  ```bash
  docker run --name ai-hideout-db -e POSTGRES_PASSWORD=password -e POSTGRES_DB=ai-agent-hideout -p 5432:5432 -d postgres
  ```

- **API Keys**: Consider using a secrets manager in production instead of storing in the database.

- **Real-time Updates**: The dashboard polls every 3-5 seconds. Upgrade to WebSocket for production real-time updates.

## 📄 License

MIT

---

**Ready to build your AI agent empire? Let's go! 🚀**