import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../theme'

const CHAT_TABS = ['All', 'Unread', 'Groups', 'Churches']
const MAX_MESSAGE_LENGTH = 2_000

type Props = {
  onThreadChange?: (isOpen: boolean) => void
}

const CONVERSATIONS = [
  {
    name: 'Grace Community Church',
    last: "Pastor: Don't forget about our...",
    time: '9:41 AM',
    unread: 3,
    avatar: 'GC',
    color: '#7c5cfc',
    online: true,
  },
  {
    name: 'Youth Ministry Group',
    last: 'Jessica: See you all Friday! 🙌',
    time: '8:15 AM',
    unread: 2,
    avatar: 'YM',
    color: '#f5c518',
    online: false,
  },
  {
    name: 'John Doe',
    last: 'Hey! Can we talk about the collab?',
    time: 'Yesterday',
    unread: 0,
    avatar: 'JD',
    color: '#10b981',
    online: true,
  },
  {
    name: 'Worship Team',
    last: 'Michael: New song practice...',
    time: 'Yesterday',
    unread: 0,
    avatar: 'WT',
    color: '#f97316',
    online: false,
  },
  {
    name: 'Bible Study Group',
    last: 'Sarah: Chapter 4 for this week',
    time: 'May 13',
    unread: 0,
    avatar: 'BS',
    color: '#3b82f6',
    online: false,
  },
  {
    name: 'Collab Project',
    last: 'David: I shared the docs',
    time: 'May 11',
    unread: 0,
    avatar: 'CP',
    color: '#8b5cf6',
    online: false,
  },
  {
    name: 'New Life Ministries',
    last: 'Event registration is open!',
    time: 'May 10',
    unread: 0,
    avatar: 'NL',
    color: '#22c55e',
    online: true,
  },
  {
    name: 'Pastor Michael Smith',
    last: 'Thank you for your support 🙏',
    time: 'May 9',
    unread: 0,
    avatar: 'PM',
    color: '#ef4444',
    online: false,
  },
]

type Message = {
  from: 'me' | 'other'
  text: string
  time: string
}

const MESSAGES: Message[] = [
  {
    from: 'other',
    text: "Don't forget about our upcoming worship night this Sunday!",
    time: '9:30 AM',
  },
  { from: 'other', text: "We'd love to see the whole community there 🙏", time: '9:31 AM' },
  {
    from: 'me',
    text: "We'll definitely be there! Can we bring some friends along?",
    time: '9:35 AM',
  },
  { from: 'other', text: 'Absolutely! The more the merrier. It starts at 6PM', time: '9:36 AM' },
  { from: 'me', text: 'Amazing, see you Sunday! God bless 🙌', time: '9:38 AM' },
  { from: 'other', text: 'God bless you too! Looking forward to it ✝️', time: '9:41 AM' },
]

const INITIAL_MESSAGES_BY_CHAT: Record<number, Message[]> = Object.fromEntries(
  CONVERSATIONS.map((conversation, index) => [
    index,
    index === 0 ? MESSAGES : [{ from: 'other', text: conversation.last, time: conversation.time }],
  ]),
)

export default function ChatScreen({ onThreadChange }: Props) {
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState('All')
  const [searchValue, setSearchValue] = useState('')
  const [openChat, setOpenChat] = useState<number | null>(null)
  const [draftsByChat, setDraftsByChat] = useState<Record<number, string>>({})
  const [messagesByChat, setMessagesByChat] =
    useState<Record<number, Message[]>>(INITIAL_MESSAGES_BY_CHAT)
  const [replyingChats, setReplyingChats] = useState<Record<number, boolean>>({})
  const [replyErrors, setReplyErrors] = useState<Record<number, string>>({})
  const [readChats, setReadChats] = useState<Set<number>>(new Set())
  const messageEndRef = useRef<HTMLDivElement>(null)
  const sendingChatsRef = useRef<Set<number>>(new Set())
  const messages = openChat === null ? [] : (messagesByChat[openChat] ?? [])
  const messageText = openChat === null ? '' : (draftsByChat[openChat] ?? '')
  const isReplying = openChat === null ? false : Boolean(replyingChats[openChat])
  const replyError = openChat === null ? '' : (replyErrors[openChat] ?? '')

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isReplying])

  useEffect(() => {
    onThreadChange?.(openChat !== null)
  }, [onThreadChange, openChat])

  useEffect(() => () => onThreadChange?.(false), [onThreadChange])

  const sendMessage = async () => {
    const text = messageText.trim()
    if (!text || isReplying || openChat === null || sendingChatsRef.current.has(openChat)) {
      return
    }

    const chatIndex = openChat
    sendingChatsRef.current.add(chatIndex)
    const nextMessages: Message[] = [
      ...(messagesByChat[chatIndex] ?? []),
      { from: 'me', text, time: 'Now' },
    ]
    setMessagesByChat((current) => ({ ...current, [chatIndex]: nextMessages }))
    setDraftsByChat((current) => ({ ...current, [chatIndex]: '' }))
    setReplyErrors((current) => ({ ...current, [chatIndex]: '' }))
    setReplyingChats((current) => ({ ...current, [chatIndex]: true }))

    try {
      const response = await fetch('/api/chat-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactName: CONVERSATIONS[chatIndex].name,
          messages: nextMessages.slice(-20).map((message) => ({
            role: message.from === 'me' ? 'user' : 'assistant',
            content: message.text,
          })),
        }),
      })
      const result = (await response.json()) as {
        reply?: string
        error?: { message?: string }
      }

      if (!response.ok || !result.reply) {
        throw new Error(result.error?.message || 'The AI could not reply right now.')
      }

      setMessagesByChat((current) => ({
        ...current,
        [chatIndex]: [
          ...(current[chatIndex] ?? []),
          { from: 'other', text: result.reply as string, time: 'Now' },
        ],
      }))
    } catch (error) {
      setReplyErrors((current) => ({
        ...current,
        [chatIndex]: error instanceof Error ? error.message : 'The AI could not reply right now.',
      }))
    } finally {
      sendingChatsRef.current.delete(chatIndex)
      setReplyingChats((current) => ({ ...current, [chatIndex]: false }))
    }
  }

  const visibleConversationIndexes = CONVERSATIONS.map((_, index) => index).filter((index) => {
    const conversation = CONVERSATIONS[index]
    const latestMessage = messagesByChat[index]?.at(-1)
    const matchesSearch = `${conversation.name} ${latestMessage?.text ?? conversation.last}`
      .toLowerCase()
      .includes(searchValue.toLowerCase())
    const unread = readChats.has(index) ? 0 : conversation.unread
    const matchesTab =
      activeTab === 'All' ||
      (activeTab === 'Unread' && unread > 0) ||
      (activeTab === 'Groups' && /group|team|project/i.test(conversation.name)) ||
      (activeTab === 'Churches' && /church|ministries/i.test(conversation.name))
    return matchesSearch && matchesTab
  })

  const openConversation = (index: number) => {
    setReadChats((current) => new Set(current).add(index))
    setOpenChat(index)
  }

  if (openChat !== null) {
    const conv = CONVERSATIONS[openChat]
    return (
      <div className="chat-screen flex flex-col h-full" style={{ background: 'var(--fs-bg)' }}>
        {/* Chat header */}
        <div
          className="chat-thread-header fs-fade-down flex items-center gap-3 px-4 py-3 border-b"
          style={{ borderColor: 'var(--fs-border-soft)' }}
        >
          <button
            type="button"
            onClick={() => setOpenChat(null)}
            className="chat-icon-button fs-press"
            aria-label="Back to conversations"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--fs-text-2)"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
          <div className="relative">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ background: conv.color }}
            >
              {conv.avatar}
            </div>
            {conv.online && (
              <span
                className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2"
                style={{ background: '#22c55e', borderColor: 'var(--fs-bg)' }}
              />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-sm" style={{ color: 'var(--fs-text)' }}>
              {conv.name}
            </p>
            <p
              className="flex items-center gap-1.5 truncate text-xs"
              style={{
                color: isReplying ? '#7c5cfc' : conv.online ? '#22c55e' : 'var(--fs-text-3)',
              }}
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{
                  background: isReplying ? '#7c5cfc' : conv.online ? '#22c55e' : 'var(--fs-text-3)',
                }}
              />
              {isReplying ? 'AI is replying…' : 'AI replies enabled'}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="chat-icon-button fs-press"
              aria-label={`Call ${conv.name}`}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#7c5cfc"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="fs-stagger flex-1 min-h-0 overflow-y-auto scrollbar-hide px-4 py-4 flex flex-col gap-3">
          <div className="text-center">
            <span
              className="text-xs px-3 py-1 rounded-full"
              style={{ color: 'var(--fs-text-3)', background: 'var(--fs-surface)' }}
            >
              Today
            </span>
          </div>
          {messages.map((m, i) => (
            <div
              key={i}
              className={`fs-fade-up flex ${m.from === 'me' ? 'justify-end' : 'justify-start'} gap-2`}
            >
              {m.from === 'other' && (
                <div
                  className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold self-end"
                  style={{ background: conv.color }}
                >
                  {conv.avatar[0]}
                </div>
              )}
              <div
                className="min-w-0 max-w-[82%] rounded-2xl px-4 py-2.5"
                style={
                  m.from === 'me'
                    ? { background: '#7c5cfc', color: '#fff', borderBottomRightRadius: 4 }
                    : {
                        background: 'var(--fs-card)',
                        color: 'var(--fs-text)',
                        borderBottomLeftRadius: 4,
                      }
                }
              >
                <p className="break-words text-sm leading-relaxed [overflow-wrap:anywhere]">
                  {m.text}
                </p>
                <p
                  className="text-[10px] mt-1 text-right"
                  style={{ color: m.from === 'me' ? 'rgba(255,255,255,0.6)' : 'var(--fs-text-3)' }}
                >
                  {m.time}
                </p>
              </div>
            </div>
          ))}
          {isReplying && (
            <div
              className="fs-fade-up flex justify-start gap-2"
              aria-label={`${conv.name} is replying`}
            >
              <div
                className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold self-end"
                style={{ background: conv.color }}
              >
                {conv.avatar[0]}
              </div>
              <div
                className="flex items-center gap-1 rounded-2xl px-4 py-3"
                style={{ background: 'var(--fs-card)' }}
              >
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="h-1.5 w-1.5 animate-pulse rounded-full"
                    style={{ background: 'var(--fs-text-3)', animationDelay: `${dot * 140}ms` }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={messageEndRef} />
        </div>

        {/* Input */}
        <div
          className="bottom-safe px-4 py-3 border-t"
          style={{ borderColor: 'var(--fs-border-soft)', background: 'var(--fs-bg)' }}
        >
          {replyError && (
            <div
              className="mb-2 flex items-center justify-between gap-3 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700"
              role="alert"
            >
              <span className="min-w-0 break-words [overflow-wrap:anywhere]">{replyError}</span>
              <button
                type="button"
                className="font-semibold"
                onClick={() => {
                  if (openChat !== null) {
                    setReplyErrors((current) => ({ ...current, [openChat]: '' }))
                  }
                }}
              >
                Dismiss
              </button>
            </div>
          )}
          <div className="flex items-center gap-3">
            <button type="button" className="chat-icon-button fs-press" aria-label="Add attachment">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--fs-text-3)"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </button>
            <div className="relative min-w-0 flex-1">
              <textarea
                value={messageText}
                onChange={(e) => {
                  const value = e.target.value
                  setDraftsByChat((current) => ({ ...current, [openChat]: value }))
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault()
                    void sendMessage()
                  }
                }}
                rows={1}
                maxLength={MAX_MESSAGE_LENGTH}
                placeholder="Message…"
                aria-label={`Message ${conv.name}`}
                className="chat-composer-input block w-full resize-none rounded-2xl px-4 py-2.5 text-sm outline-none"
                style={{ background: 'var(--fs-input-bg)', color: 'var(--fs-text)' }}
              />
            </div>
            <button
              type="button"
              onClick={() => void sendMessage()}
              disabled={!messageText.trim() || isReplying}
              aria-label="Send message"
              className="fs-press w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all active:scale-95"
              style={{ background: messageText ? '#7c5cfc' : 'var(--fs-chip)' }}
            >
              {messageText ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--fs-text-3)"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                  <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="chat-screen flex flex-col h-full overflow-y-auto scrollbar-hide"
      style={{ background: 'var(--fs-bg)' }}
    >
      {/* Header */}
      <div className="screen-header chat-list-header fs-fade-down px-5 pt-5 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--fs-text)' }}>
            Chats
          </h1>
          <button
            type="button"
            className="fs-press w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: 'var(--fs-chip)' }}
            aria-label="Start a new conversation"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#7c5cfc"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
        <div className="relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--fs-text-3)"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search chats…"
            className="w-full pl-10 pr-4 py-3 rounded-2xl text-sm outline-none"
            style={{ background: 'var(--fs-surface)', color: 'var(--fs-text)' }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 px-5 pb-4 overflow-x-auto scrollbar-hide">
        {CHAT_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className="fs-press flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium"
            style={
              activeTab === t
                ? { background: '#7c5cfc', color: '#fff' }
                : { background: 'var(--fs-chip)', color: '#7c5cfc' }
            }
          >
            {t}
          </button>
        ))}
      </div>

      {/* Appearance / Theme */}
      <div className="fs-fade-up px-5 pb-4">
        <div
          className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 border"
          style={{ background: 'var(--fs-surface)', borderColor: 'var(--fs-border-soft)' }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--fs-chip)' }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#7c5cfc"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate" style={{ color: 'var(--fs-text)' }}>
                Appearance
              </p>
              <p className="text-[11px] truncate" style={{ color: 'var(--fs-text-3)' }}>
                {theme === 'dark' ? 'Dark mode' : 'Light mode'}
              </p>
            </div>
          </div>
          <div
            className="flex items-center gap-1 rounded-full p-1 flex-shrink-0"
            style={{ background: 'var(--fs-chip)' }}
          >
            {(['light', 'dark'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  if (theme !== mode) toggleTheme()
                }}
                className="fs-press flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                style={
                  theme === mode
                    ? { background: '#7c5cfc', color: '#fff' }
                    : { background: 'transparent', color: 'var(--fs-text-2)' }
                }
                aria-pressed={theme === mode}
              >
                {mode === 'light' ? (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                  </svg>
                ) : (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
                  </svg>
                )}
                {mode === 'light' ? 'Light' : 'Dark'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Conversation list */}
      <div className="fs-stagger bottom-safe flex flex-col">
        {visibleConversationIndexes.map((i) => {
          const conv = CONVERSATIONS[i]
          const latestMessage = messagesByChat[i]?.at(-1)
          const unread = readChats.has(i) ? 0 : conv.unread
          return (
            <button
              key={i}
              type="button"
              onClick={() => openConversation(i)}
              className="fs-press fs-fade-up flex items-center gap-3 px-5 py-3 transition-colors text-left"
            >
              <div className="relative flex-shrink-0">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: conv.color }}
                >
                  {conv.avatar}
                </div>
                {conv.online && (
                  <span
                    className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2"
                    style={{ background: '#22c55e', borderColor: 'var(--fs-bg)' }}
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between">
                  <p className="font-semibold text-sm truncate" style={{ color: 'var(--fs-text)' }}>
                    {conv.name}
                  </p>
                  <span
                    className="text-[10px] flex-shrink-0 ml-2"
                    style={{ color: 'var(--fs-text-3)' }}
                  >
                    {conv.time}
                  </span>
                </div>
                <p className="text-xs truncate mt-0.5" style={{ color: 'var(--fs-text-3)' }}>
                  {latestMessage?.text ?? conv.last}
                </p>
              </div>
              {unread > 0 && (
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                  style={{ background: '#7c5cfc' }}
                >
                  {unread}
                </div>
              )}
            </button>
          )
        })}
        {visibleConversationIndexes.length === 0 && (
          <div className="px-5 py-16 text-center text-sm" style={{ color: 'var(--fs-text-3)' }}>
            No conversations match your filters.
          </div>
        )}
      </div>
    </div>
  )
}
