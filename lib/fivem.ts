export type ServerStatus = {
  online: boolean
  players: number
  maxPlayers: number
}

const CFX_ID = process.env.FIVEM_CFX_ID || 'a4x4l53'
const DIRECT_ADDRESS = process.env.FIVEM_SERVER_IP || '206.168.173.71:30126'

async function checkDirectServer(address: string): Promise<ServerStatus | null> {
  try {
    const clean = address.replace(/^https?:\/\//, '').replace(/\/$/, '')
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3000)

    const [infoRes, playersRes] = await Promise.all([
      fetch(`http://${clean}/info.json`, { cache: 'no-store', signal: controller.signal }),
      fetch(`http://${clean}/players.json`, { cache: 'no-store', signal: controller.signal }),
    ])
    clearTimeout(timeout)

    if (!infoRes.ok) return null
    const info = await infoRes.json()
    const playersList = playersRes.ok ? await playersRes.json() : []

    return {
      online: true,
      players: Array.isArray(playersList) ? playersList.length : 0,
      maxPlayers: Number(info?.vars?.sv_maxClients ?? 10),
    }
  } catch {
    return null
  }
}

async function checkCfxApi(cfxId: string): Promise<ServerStatus | null> {
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3000)

    const url = ['https://fivem.net', 'api/servers/single', cfxId].join('/')
    const res = await fetch(url, {
      cache: 'no-store',
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        Accept: 'application/json',
      },
    })
    clearTimeout(timeout)

    if (!res.ok) return null
    const json = await res.json()
    const data = json?.Data
    if (!data) return null

    return {
      online: true,
      players: Number(data.clients ?? 0),
      maxPlayers: Number(data.sv_maxclients ?? 10),
    }
  } catch {
    return null
  }
}

export async function getServerStatus(): Promise<ServerStatus> {
  const direct = await checkDirectServer(DIRECT_ADDRESS)
  if (direct) return direct

  const cfx = await checkCfxApi(CFX_ID)
  if (cfx) return cfx

  return { online: false, players: 0, maxPlayers: 10 }
}
