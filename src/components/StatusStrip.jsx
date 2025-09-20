import React, { useEffect, useState } from 'react'
import db from '../db/dexieDB'

export default function StatusStrip() {
  const [statuses, setStatuses] = useState([])
  const [input, setInput] = useState('')

  useEffect(() => {
    ;(async () => {
      const now = Date.now()
      await db.posts.where('expiresAt').below(now).delete()
      const all = await db.posts.toArray()
      setStatuses(all.filter(p => !p.expiresAt || p.expiresAt > now))
    })()
  }, [])

  const postStatus = async () => {
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000
    const status = { postId: `st_${Date.now()}`, authorProfileId: 'me', content: input, createdAt: Date.now(), expiresAt }
    await db.posts.add(status)
    setStatuses([status, ...statuses])
    setInput('')
  }

  return (
    <div className="mb-4 p-2 bg-gray-200 rounded">
      <div className="flex gap-2 mb-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 border p-2 rounded"
          placeholder="Share a 24hr status"
        />
        <button onClick={postStatus} className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600">
          Post
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto">
        {statuses.map(s => (
          <div key={s.postId} className="px-3 py-1 bg-white rounded">{s.content}</div>
        ))}
      </div>
    </div>
  )
}
