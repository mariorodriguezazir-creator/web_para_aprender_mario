'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

import type { ChatContextType, ChatMessage as ChatMessageType } from '@/lib/types/chat'

import ChatMessage from './ChatMessage'

interface ChatPanelProps {
  messages: ChatMessageType[]
  onSendMessage: (message: string) => void
  isLoading: boolean
  rateLimitReached: boolean
  messagesRemaining: number
  context: ChatContextType
  onClose: () => void
}

function getContextLabel(context: ChatContextType): string {
  switch (context.type) {
    case 'lesson':
      return `Lección: ${context.lessonTitle}`
    case 'capstone':
      return `Capstone: ${context.moduleTitle}`
    case 'challenge':
      return `Challenge: ${context.moduleTitle}`
  }
}

export default function ChatPanel({
  messages,
  onSendMessage,
  isLoading,
  rateLimitReached,
  messagesRemaining,
  context,
  onClose,
}: ChatPanelProps) {
  const [message, setMessage] = useState('')
  const bottomRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const trimmedMessage = message.trim()
  const rowCount = Math.min(Math.max(message.split('\n').length, 1), 4)
  const isSendDisabled =
    isLoading || rateLimitReached || trimmedMessage.length === 0 || message.length > 1000

  const showTypingIndicator = useMemo(() => {
    const lastMessage = messages.at(-1)

    return (
      isLoading &&
      (!lastMessage || lastMessage.role !== 'assistant' || lastMessage.content.trim().length === 0)
    )
  }, [isLoading, messages])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading])

  useEffect(() => {
    textareaRef.current?.focus()
  }, [])

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [onClose])

  function handleSend() {
    if (isSendDisabled) {
      return
    }

    onSendMessage(trimmedMessage)
    setMessage('')
    textareaRef.current?.focus()
  }

  return (
    <div
      id="chat-panel"
      role="dialog"
      aria-label="Asistente de programación Devly"
      className="fixed bottom-24 right-3 left-3 z-50 flex h-[min(600px,calc(100dvh-7rem))] flex-col rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl sm:left-auto sm:right-6 sm:w-96"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-700 p-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="text-lg">
              🤖
            </span>
            <span className="font-semibold text-cyan-300">Devly</span>
          </div>

          <span className="mt-2 inline-flex max-w-full truncate rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-400">
            {getContextLabel(context)}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 transition-colors hover:text-slate-200"
          aria-label="Cerrar chat"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      {messagesRemaining <= 10 && !rateLimitReached ? (
        <div className="px-4 pt-3 text-center text-xs text-amber-400">Te quedan {messagesRemaining} mensajes</div>
      ) : null}

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 && !showTypingIndicator ? (
          <p className="mt-8 text-center text-sm text-slate-500">
            ¡Hola! Soy Devly, tu tutor de programación. ¿En qué puedo ayudarte hoy?
          </p>
        ) : null}

        {messages.map((currentMessage) => (
          <ChatMessage key={currentMessage.id} message={currentMessage} />
        ))}

        {showTypingIndicator ? (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm bg-slate-700 px-4 py-2 text-slate-100 animate-pulse">
              ...
            </div>
          </div>
        ) : null}

        <div ref={bottomRef} />
      </div>

      <div className="border-t border-slate-700 p-4">
        {rateLimitReached ? (
          <div className="p-4 text-center text-sm text-red-400">
            Alcanzaste el límite de mensajes por hora. Probá de nuevo más tarde.
          </div>
        ) : null}

        <div className="space-y-2">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                handleSend()
              }
            }}
            rows={rowCount}
            maxLength={1000}
            disabled={isLoading || rateLimitReached}
            placeholder={rateLimitReached ? 'Límite alcanzado por ahora.' : 'Escribí tu mensaje...'}
            className="w-full resize-none rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:ring-1 focus:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
          />

          <div className="text-right text-xs text-slate-500">{message.length}/1000</div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSend}
              disabled={isSendDisabled}
              className="rounded-lg bg-cyan-600 px-3 py-2 text-sm text-white transition-colors hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Enviar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
