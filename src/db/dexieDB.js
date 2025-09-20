import Dexie from "dexie"

const db = new Dexie("BuzquadDB")

db.version(2).stores({
  users: "++id, userId, email, displayName",
  profiles: "++id, profileId, userId, name, isPublic",
  messages: "++id, convId, createdAt, senderId, body",
  feed: "++id, cid, createdAt, content",
  posts: "++id, postId, authorProfileId, createdAt, expiresAt, content, mediaCIDs",
  squads: "++id, squadId, name, ownerId",
  points: "++id, profileId, delta, reason, createdAt",
  calls: "++id, callId, startedAt",
  reports: "++id, reportId, createdAt, status"
})

export default db
