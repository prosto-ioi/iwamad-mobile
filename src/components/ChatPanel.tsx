import { useEffect, useState } from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { useChat } from '../hooks/useChat'
import { sendMessage } from '../lib/chat'
import { askNotificationPermission } from '../lib/notifications'

type ChatPanelProps = {
  eventId: number
  eventTitle: string
}

export default function ChatPanel({ eventId, eventTitle }: ChatPanelProps) {
  const { messages, status } = useChat(eventId, eventTitle)
  const [text, setText] = useState('')

  useEffect(() => {
    void askNotificationPermission()
  }, [])

  function handleSend() {
    const trimmedText = text.trim()
    if (!trimmedText) return
    void sendMessage(eventId, trimmedText)
    setText('')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live chat</Text>
      <TextInput
        style={styles.input}
        placeholder="Write a message"
        value={text}
        onChangeText={setText}
        maxLength={200}
      />
      <Pressable
        style={[styles.sendButton, !text.trim() && styles.sendButtonDisabled]}
        onPress={handleSend}
        disabled={!text.trim()}
      >
        <Text style={styles.sendText}>Send</Text>
      </Pressable>
      {status === 'connecting' && <Text style={styles.status}>Connecting</Text>}
      {status === 'error' && <Text style={styles.status}>Chat unavailable</Text>}
      {status === 'live' && messages.length === 0 && <Text style={styles.status}>No messages yet</Text>}
      {[...messages].reverse().map((message) => (
        <Text key={message.id} style={styles.message}>{`${message.author}: ${message.text}`}</Text>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { marginTop: 20, gap: 10 },
  title: { fontSize: 22, fontWeight: '700', color: '#1f2937' },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  sendButton: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#2563eb',
  },
  sendButtonDisabled: { backgroundColor: '#9ca3af' },
  sendText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  status: { color: '#4b5563', fontSize: 15 },
  message: { color: '#1f2937', fontSize: 16 },
})
