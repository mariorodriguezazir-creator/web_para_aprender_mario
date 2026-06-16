import { NextRequest, NextResponse } from 'next/server'

import { getGeminiClient, GEMINI_MODEL, withTimeout } from '@/lib/gemini'
import { prisma } from '@/lib/prisma'
import {
  buildChatSystemPrompt,
  buildConversationHistory,
} from '@/lib/prompts/chat-assistant'
import { createSupabaseServerClient } from '@/lib/supabase/server'
import type { ChatContextType, ChatMessage } from '@/lib/types/chat'

type ChatRequestBody = {
  message: string
  context: ChatContextType
  history: ChatMessage[]
}

function isValidHistory(history: unknown): history is ChatMessage[] {
  return Array.isArray(history)
}

export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json(
      { error: 'Tenés que iniciar sesión para usar el asistente.' },
      { status: 401 }
    )
  }

  // Server-side rate limiting: 20 messages per hour per user
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
  try {
    const messageCount = await prisma.chatRateLimit.count({
      where: {
        userId: user.id,
        createdAt: {
          gte: oneHourAgo,
        },
      },
    })

    if (messageCount >= 20) {
      return NextResponse.json(
        { error: 'Has excedido el límite de 20 mensajes por hora. Por favor intentá de nuevo más tarde.' },
        { status: 429 }
      )
    }

    // Log this message request
    await prisma.chatRateLimit.create({
      data: {
        userId: user.id,
      },
    })
  } catch (error) {
    console.error('Error in chat rate limit check:', error)
  }

  let body: ChatRequestBody

  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { error: 'Cuerpo de la solicitud inválido.' },
      { status: 400 }
    )
  }

  const { message, context, history } = body

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return NextResponse.json(
      { error: 'El mensaje no puede estar vacío.' },
      { status: 400 }
    )
  }

  if (message.length > 1000) {
    return NextResponse.json(
      { error: 'El mensaje es demasiado largo (máximo 1000 caracteres).' },
      { status: 400 }
    )
  }

  if (!context || typeof context !== 'object' || !isValidHistory(history)) {
    return NextResponse.json(
      { error: 'Cuerpo de la solicitud inválido.' },
      { status: 400 }
    )
  }

  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const client = getGeminiClient()
        const model = client.getGenerativeModel({
          model: GEMINI_MODEL,
          systemInstruction: buildChatSystemPrompt(context),
        })

        const geminiHistory = buildConversationHistory(history)

        const chat = model.startChat({
          history: geminiHistory,
        })

        const result = await withTimeout(chat.sendMessageStream(message.trim()))

        for await (const chunk of result.stream) {
          const text = chunk.text()

          if (text) {
            const data = JSON.stringify({ chunk: text })
            controller.enqueue(encoder.encode(`data: ${data}\n\n`))
          }
        }

        controller.enqueue(encoder.encode('data: [DONE]\n\n'))
        controller.close()
      } catch {
        const errData = JSON.stringify({
          error: 'Hubo un problema con el asistente. Intentá de nuevo en unos segundos.',
        })

        controller.enqueue(encoder.encode(`data: ${errData}\n\n`))
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}
