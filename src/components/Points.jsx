import React, { useEffect, useState } from 'react'
import db from '../db/dexieDB'

export default function Points() {
  const [balance, setBalance] = useState(0)

  useEffect(() => {
    loadBalance()
  }, [])

  async function loadBalance() {
    const ledger = await db.points.where('profileId').equals('me').toArray()
    const total = ledger.reduce((s, e) => s + e.delta, 0)
    setBalance(total)
  }

  async function awardPoints(delta, reason) {
    await db.points.add({ profileId: 'me', delta, reason, createdAt: Date.now() })
    loadBalance()
  }

  return (
    <div className="p-4 border rounded bg-white mt-4">
      <h3 className="font-bold">Points: {balance}</h3>
      <button
        onClick={() => awardPoints(10, 'test')}
        className="bg-green-500 text-white px-4 py-1 rounded mt-2"
      >
        Earn +10
      </button>
    </div>
  )
}
