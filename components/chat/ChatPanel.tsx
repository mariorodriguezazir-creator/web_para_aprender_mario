'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Bot, X, SendHorizontal, AlertCircle } from 'lucide-react'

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
      className="fixed bottom-24 right-3 left-3 z-50 flex h-[min(600px,calc(100dvh-7rem))] flex-col rounded-2xl border border-slate-800 bg-slate-950/90 backdrop-blur-lg shadow-2xl sm:left-auto sm:right-6 sm:w-96 overflow-hidden animate-in slide-in-from-bottom-4 duration-300"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-850 bg-slate-950/45 p-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-cyan-400 shrink-0" />
            <span className="font-bold tracking-tight text-slate-100">Devly</span>
          </div>

          <span className="mt-2 inline-flex max-w-full truncate rounded-full bg-slate-900/60 border border-slate-800 px-2.5 py-0.5 text-xs text-slate-400">
            {getContextLabel(context)}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1.5 text-slate-550 transition-all hover:bg-slate-900 hover:text-slate-200 border border-transparent hover:border-slate-800"
          aria-label="Cerrar chat"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {messagesRemaining <= 10 && !rateLimitReached ? (
        <div className="mx-4 mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-1.5 text-xs text-amber-400">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>Te quedan {messagesRemaining} mensajes esta hora</span>
        </div>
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
            <div className="rounded-2xl rounded-tl-none border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-slate-400 flex items-center gap-1 shadow-md shadow-slate-950/10">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" style={{ animationDelay: '0ms' }} />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" style={{ animationDelay: '150ms' }} />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        ) : null}

        <div ref={bottomRef} />
      </div>

      <div className="border-t border-slate-850 p-4 bg-slate-950/20">
        {rateLimitReached ? (
          <div className="p-3 mb-3 text-center text-xs border border-red-500/25 bg-red-500/5 text-red-400 rounded-lg flex items-center gap-2 justify-center">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>Límite de mensajes alcanzado. Probá más tarde.</span>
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
            className="w-full resize-none rounded-lg bg-slate-900/60 border border-slate-800 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300"
          />

          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-slate-550">{message.length}/1000</span>
            <button
              type="button"
              onClick={handleSend}
              disabled={isSendDisabled}
              className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-cyan-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-cyan-950/15 transition-all hover:from-cyan-500 hover:to-cyan-400 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-none disabled:bg-slate-850"
            >
              <SendHorizontal className="h-3.5 w-3.5" />
              <span>Enviar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
