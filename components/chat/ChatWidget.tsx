'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MessageSquare, X } from 'lucide-react'

import { useRateLimit } from '@/lib/hooks/useRateLimit'
import type { ChatContextType, ChatMessage as ChatMessageType } from '@/lib/types/chat'

import ChatPanel from './ChatPanel'

interface ChatWidgetProps {
  context: ChatContextType
  userId: string
}

function createMessage(role: ChatMessageType['role'], content: string, createdAt = new Date()): ChatMessageType {
  return {
    id: crypto.randomUUID(),
    role,
    content,
    createdAt,
  }
}

function getContextKey(context: ChatContextType): string {
  switch (context.type) {
    case 'lesson':
      return `lesson:${context.moduleTitle}:${context.lessonSlug}`
    case 'capstone':
      return `capstone:${context.moduleSlug}:${context.capstoneBrief}`
    case 'challenge':
      return `challenge:${context.moduleSlug}:${context.difficulty}:${context.challengeDescription}`
  }
}

function getApiErrorMessage(status: number, message?: string): string {
  if (status === 401) {
    return 'Iniciá sesión para usar el asistente.'
  }

  if (status === 429) {
    return message ?? 'Llegaste al límite de mensajes por hora.'
  }

  return message ?? 'Hubo un error al procesar tu mensaje. Probá de nuevo en unos segundos.'
}

export default function ChatWidget({ context, userId }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessageType[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [streamingMessage, setStreamingMessage] = useState('')
  const streamingCreatedAtRef = useRef<Date | null>(null)

  const { canSend, messagesRemaining, recordMessage } = useRateLimit(userId)
  const rateLimitReached = !canSend && messagesRemaining === 0
  const contextKey = useMemo(() => getContextKey(context), [context])

  useEffect(() => {
    setMessages([])
    setStreamingMessage('')
    setIsLoading(false)
    streamingCreatedAtRef.current = null
  }, [contextKey])

  const sendMessage = useCallback(
    async (userMessage: string) => {
      const trimmedMessage = userMessage.trim()
      let accumulated = ''

      if (!trimmedMessage || !canSend || isLoading) {
        return
      }

      const nextUserMessage = createMessage('user', trimmedMessage)
      const history = messages.map(({ role, content }) => ({ role, content }))

      setMessages((currentMessages) => [...currentMessages, nextUserMessage])
      setIsLoading(true)
      setStreamingMessage('')
      streamingCreatedAtRef.current = new Date()
      recordMessage()

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: trimmedMessage,
            context,
            history,
          }),
        })

        if (!response.ok) {
          let errorMessage: string | undefined

          try {
            const payload = (await response.json()) as { message?: string }
            errorMessage = payload.message
          } catch {
            errorMessage = undefined
          }

          throw new Error(getApiErrorMessage(response.status, errorMessage))
        }

        if (!response.body) {
          throw new Error('No se pudo leer la respuesta del asistente.')
        }

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''
        let usesSse = false
        let doneReceived = false

        while (true) {
          const { done, value } = await reader.read()

          if (done) {
            break
          }

          const text = decoder.decode(value, { stream: true })

          if (!usesSse && text.includes('data:')) {
            usesSse = true
          }

          if (!usesSse) {
            accumulated += text
            setStreamingMessage(accumulated)
            continue
          }

          buffer += text
          const lines = buffer.split(/\r?\n/)
          buffer = lines.pop() ?? ''

          for (const line of lines) {
            if (!line.startsWith('data: ')) {
              continue
            }

            const data = line.slice(6)

            if (data === '[DONE]') {
              doneReceived = true
              break
            }

            try {
              const parsed = JSON.parse(data) as { chunk?: string; error?: string }

              if (parsed.error) {
                throw new Error(parsed.error)
              }

              if (parsed.chunk) {
                accumulated += parsed.chunk
                setStreamingMessage(accumulated)
              }
            } catch (error) {
              if (error instanceof Error && error.message !== data) {
                throw error
              }

              if (data) {
                accumulated += data
                setStreamingMessage(accumulated)
              }
            }
          }

          if (doneReceived) {
            break
          }
        }

        if (usesSse && !doneReceived && buffer.startsWith('data: ')) {
          const data = buffer.slice(6).trim()

          if (data && data !== '[DONE]') {
            try {
              const parsed = JSON.parse(data) as { chunk?: string; error?: string }

              if (parsed.error) {
                throw new Error(parsed.error)
              }

              if (parsed.chunk) {
                accumulated += parsed.chunk
              }
            } catch (error) {
              if (error instanceof Error && error.message !== data) {
                throw error
              }

              accumulated += data
            }

            setStreamingMessage(accumulated)
          }
        }

        if (accumulated.trim().length > 0) {
          const createdAt = streamingCreatedAtRef.current ?? new Date()
          setMessages((currentMessages) => [...currentMessages, createMessage('assistant', accumulated, createdAt)])
        }
      } catch (error) {
        if (accumulated.trim().length > 0) {
          const createdAt = streamingCreatedAtRef.current ?? new Date()
          setMessages((currentMessages) => [
            ...currentMessages,
            createMessage('assistant', accumulated, createdAt),
          ])
        }

        const errorMessage =
          error instanceof Error
            ? error.message
            : 'No se pudo conectar. Verificá tu conexión a internet.'

        setMessages((currentMessages) => [...currentMessages, createMessage('assistant', errorMessage)])
      } finally {
        setStreamingMessage('')
        setIsLoading(false)
        streamingCreatedAtRef.current = null
      }
    },
    [canSend, context, isLoading, messages, recordMessage, streamingMessage]
  )

  const panelMessages = useMemo(() => {
    if (!streamingMessage) {
      return messages
    }

    const nextStreamingMessage: ChatMessageType = {
      id: 'streaming-assistant',
      role: 'assistant',
      content: streamingMessage,
      createdAt: streamingCreatedAtRef.current ?? new Date(),
    }

    return [...messages, nextStreamingMessage]
  }, [messages, streamingMessage])

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((currentValue) => !currentValue)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-600 to-cyan-500 text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-cyan-500/35 border border-cyan-400/20"
        aria-label={isOpen ? 'Cerrar chat' : 'Abrir chat'}
        aria-expanded={isOpen}
        aria-controls="chat-panel"
      >
        {isOpen ? (
          <X className="h-6 w-6 transition-transform duration-300 rotate-90" />
        ) : (
          <MessageSquare className="h-6 w-6 transition-transform duration-300" />
        )}
      </button>

      {isOpen ? (
        <ChatPanel
          messages={panelMessages}
          onSendMessage={sendMessage}
          isLoading={isLoading}
          rateLimitReached={rateLimitReached}
          messagesRemaining={messagesRemaining}
          context={context}
          onClose={() => setIsOpen(false)}
        />
      ) : null}
    </>
  )
}
