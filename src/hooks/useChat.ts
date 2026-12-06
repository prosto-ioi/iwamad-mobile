import { useEffect, useRef, useState } from 'react'
import { DEVICE_ID, subscribeToChat, type ChatMessage } from '../lib/chat'
import { notifyNewMessage } from '../lib/notifications'

type ChatStatus = 'connecting' | 'live' | 'error'

export function useChat(eventId: number, eventTitle: string) {
  const [chatState, setChatState] = useState<{
    eventId: number
    messages: ChatMessage[]
    status: ChatStatus
  }>({ eventId, messages: [], status: 'connecting' })
  const seenIds = useRef<Set<string> | null>(null)

  useEffect(() => {
    seenIds.current = null

    const unsubscribe = subscribeToChat(
      eventId,
      (list) => {
        if (seenIds.current === null) {
          seenIds.current = new Set(list.map((message) => message.id))
        } else {
          for (const message of list) {
            if (!seenIds.current.has(message.id)) {
              seenIds.current.add(message.id)
              if (message.deviceId !== DEVICE_ID) {
                void notifyNewMessage(eventTitle, message)
              }
            }
          }
        }

        setChatState({ eventId, messages: list, status: 'live' })
      },
      () => setChatState({ eventId, messages: [], status: 'error' }),
    )

    return unsubscribe
  }, [eventId, eventTitle])

  if (chatState.eventId !== eventId) {
    return { messages: [], status: 'connecting' as const }
  }

  return { messages: chatState.messages, status: chatState.status }
}
