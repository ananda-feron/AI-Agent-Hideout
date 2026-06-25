import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const agents = await prisma.agent.findMany({
      include: {
        resources: true,
        tasks: {
          where: { status: { in: ['running', 'pending'] } },
          take: 5,
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(agents)
  } catch (error) {
    console.error('Error fetching agents:', error)
    return NextResponse.json({ error: 'Failed to fetch agents' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, type, model, systemPrompt, apiKey } = body

    const agent = await prisma.agent.create({
      data: {
        name,
        type,
        model,
        systemPrompt,
        apiKey,
        resources: {
          create: {},
        },
      },
      include: {
        resources: true,
      },
    })

    return NextResponse.json(agent, { status: 201 })
  } catch (error) {
    console.error('Error creating agent:', error)
    return NextResponse.json({ error: 'Failed to create agent' }, { status: 500 })
  }
}
