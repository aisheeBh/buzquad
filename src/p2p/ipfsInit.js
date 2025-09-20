import { createHelia } from 'helia'
import { unixfs } from '@helia/unixfs'
import { strings } from '@helia/strings'

let heliaNode = null
let fs = null
let textEncoder = null
let textDecoder = null

export async function initIPFS() {
  if (!heliaNode) {
    heliaNode = await createHelia()
    fs = unixfs(heliaNode)
    textEncoder = new TextEncoder()
    textDecoder = new TextDecoder()
  }
  return { heliaNode, fs }
}

// Add file (Blob or string) to IPFS
export async function addFileToIPFS(file) {
  const { fs } = await initIPFS()
  let cid

  if (file instanceof Blob) {
    const buffer = new Uint8Array(await file.arrayBuffer())
    cid = await fs.addBytes(buffer)
  } else if (typeof file === 'string') {
    const s = strings(heliaNode)
    cid = await s.add(file)
  } else {
    throw new Error('Unsupported file type')
  }

  return cid.toString()
}

// Retrieve file by CID
export async function getFileFromIPFS(cid) {
  const { fs } = await initIPFS()
  const decoder = new TextDecoder()

  let data = ''
  for await (const chunk of fs.cat(cid)) {
    data += decoder.decode(chunk, { stream: true })
  }
  return data
}
