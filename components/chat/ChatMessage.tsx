'use client'

import { Fragment, type ReactNode } from 'react'

import type { ChatMessage as ChatMessageType } from '@/lib/types/chat'

interface ChatMessageProps {
  message: ChatMessageType
}

function formatTimestamp(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value)

  return date.toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

function normalizeCodeBlock(block: string): string {
  const trimmed = block.replace(/^\n+|\n+$/g, '')
  const lines = trimmed.split('\n')
  const firstLine = lines[0]?.trim() ?? ''

  if (/^[a-z0-9_-]+$/i.test(firstLine) && lines.length > 1) {
    return lines.slice(1).join('\n')
  }

  return trimmed
}

function renderInlineCode(text: string, keyPrefix: string): ReactNode[] {
  return text.split('`').map((part, index) => {
    if (index % 2 === 1) {
      return (
        <code
          key={`${keyPrefix}-code-${index}`}
          className="bg-slate-950/60 border border-slate-850 px-1.5 py-0.5 rounded text-cyan-400 font-mono text-[11px]"
        >
          {part}
        </code>
      )
    }

    return <Fragment key={`${keyPrefix}-text-${index}`}>{part}</Fragment>
  })
}

function renderContent(content: string): ReactNode[] {
  return content.split('```').flatMap((part, index) => {
    if (index % 2 === 1) {
      const code = normalizeCodeBlock(part)

      return code
        ? [
            <pre
              key={`block-${index}`}
              className="bg-slate-950 border border-slate-850 rounded-lg p-3 text-xs overflow-x-auto mt-2 text-cyan-300 font-mono shadow-inner"
            >
              <code>{code}</code>
            </pre>,
          ]
        : []
    }

    if (!part) {
      return []
    }

    return [
      <p key={`paragraph-${index}`} className="whitespace-pre-wrap break-words leading-relaxed text-slate-200">
        {renderInlineCode(part, `inline-${index}`)}
      </p>,
    ]
  })
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUserMessage = message.role === 'user'

  return (
    <div className={`flex flex-col ${isUserMessage ? 'items-end' : 'items-start'} space-y-1`}>
      <div
        className={[
          'max-w-[85%] px-4 py-2.5 text-sm leading-6 transition-all duration-300 hover:scale-[1.01]',
          isUserMessage
            ? 'rounded-2xl rounded-tr-none bg-gradient-to-tr from-cyan-600 to-cyan-500 text-white border border-cyan-500/20 shadow-md shadow-slate-950/15'
            : 'rounded-2xl rounded-tl-none bg-slate-900/90 text-slate-100 border border-slate-800 shadow-sm shadow-slate-950/10 backdrop-blur-sm',
        ].join(' ')}
      >
        <div className="space-y-2">{renderContent(message.content)}</div>
      </div>

      <span className="text-[10px] font-medium text-slate-550 px-1">{formatTimestamp(message.createdAt)}</span>
    </div>
  )
}
