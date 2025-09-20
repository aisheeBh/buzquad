import React, { useState, useEffect } from "react"
import { gun } from "../p2p/gunInit"
import db from "../db/dexieDB"
import { addFileToIPFS, getFileFromIPFS } from "../p2p/ipfsInit"

export default function Feed() {
  const [posts, setPosts] = useState([])
  const [input, setInput] = useState("")

  useEffect(() => {
    // Load cached posts first
    ;(async () => {
      const cached = await db.feed.toArray()
      setPosts(cached.sort((a, b) => b.createdAt - a.createdAt))
    })()

    // Subscribe to Gun posts
    gun.get("feed").map().on(async (data, id) => {
      if (!data) return

      // fetch content from IPFS
      const content = await getFileFromIPFS(data.cid)

      const post = {
        id,
        cid: data.cid,
        content,
        createdAt: data.createdAt || Date.now(),
      }

      await db.feed.put(post)
      const all = await db.feed.toArray()
      setPosts(all.sort((a, b) => b.createdAt - a.createdAt))
    })
  }, [])

  const addPost = async () => {
    if (!input.trim()) return

    // save text into IPFS
    const cid = await addFileToIPFS(input)

    const post = {
      cid,
      createdAt: Date.now(),
    }

    gun.get("feed").set(post)
    await db.feed.add({ ...post, content: input })

    setInput("")
  }

  return (
    <div className="p-4">
      <div className="mb-4 flex gap-2">
        <input
          className="flex-1 border p-2 rounded"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="What's on your mind?"
        />
        <button
          onClick={addPost}
          className="bg-green-500 text-white px-4 rounded hover:bg-green-600"
        >
          Post
        </button>
      </div>

      <div className="space-y-2">
        {posts.map((p, i) => (
          <div key={i} className="border p-2 bg-white rounded shadow-sm">
            <p>{p.content}</p>
            <small className="text-gray-500">
              {new Date(p.createdAt).toLocaleString()}
            </small>
          </div>
        ))}
      </div>
    </div>
  )
}
