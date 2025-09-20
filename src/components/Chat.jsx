import React, { useEffect, useState } from 'react'
import { gun } from '../p2p/gunInit'
import db from '../db/dexieDB'
import { showNotification } from '../utils/notify'

export default function Chat() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')

  useEffect(() => {
    // Load messages from Dexie when component mounts
    ;(async () => {
      const msgs = await db.messages.toArray()
      setMessages(msgs.sort((a, b) => a.createdAt - b.createdAt))
    })()

    // Subscribe to Gun messages
    const messagesNode = gun.get('messages')
    messagesNode.map().on(async (data, id) => {
      if (!data) return

      await db.messages.add({
        convId: data.convId || 'global',
        createdAt: data.createdAt || Date.now(),
        senderId: data.sender,
        body: data.body,
      })

      const msgs = await db.messages.toArray()
      setMessages(msgs.sort((a, b) => a.createdAt - b.createdAt))

      // 🔔 Show notification when a new message arrives
      if (data.body) {
        showNotification('New Message', data.body)
      }
    })
  }, [])

  const sendMessage = () => {
    if (!input.trim()) return

    const payload = {
      convId: 'global',
      sender: 'me',
      body: input,
      createdAt: Date.now(),
    }

    gun.get('messages').set(payload)
    db.messages.add(payload)
    setInput('')

    // 🔔 Show notification on send too (optional)
    showNotification('Message Sent', input)
  }

  return (
    <div className="p-4">
      <div className="border h-64 overflow-auto mb-2 p-2 bg-white rounded">
        {messages.map((m, i) => (
          <div key={i}>
            <strong>{m.senderId || m.sender}</strong>: {m.body}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 border p-2 rounded"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
        >
          Send
        </button>
      </div>
    </div>
  )
}
