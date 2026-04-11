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
          className="bg-slate-800 rounded px-1 text-cyan-300 text-xs"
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
              className="bg-slate-800 rounded p-2 text-xs overflow-x-auto mt-1 text-cyan-300"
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
      <p key={`paragraph-${index}`} className="whitespace-pre-wrap break-words">
        {renderInlineCode(part, `inline-${index}`)}
      </p>,
    ]
  })
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUserMessage = message.role === 'user'

  return (
    <div className={`flex flex-col ${isUserMessage ? 'items-end' : 'items-start'}`}>
      <div
        className={[
          'max-w-[85%] px-4 py-2 text-sm leading-6',
          isUserMessage
            ? 'rounded-2xl rounded-br-sm bg-cyan-600 text-white'
            : 'rounded-2xl rounded-bl-sm bg-slate-700 text-slate-100',
        ].join(' ')}
      >
        <div className="space-y-2">{renderContent(message.content)}</div>
      </div>

      <span className="mt-1 text-xs text-slate-500">{formatTimestamp(message.createdAt)}</span>
    </div>
  )
}
