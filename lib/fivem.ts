export type ServerStatus = {
  online: boolean
  players: number
  maxPlayers: number
}

const CFX_ID = 'a4x4l53'

export async function getServerStatus(): Promise<ServerStatus> {
  try {
    const res = await fetch(
      `https://fivem.net{CFX_ID}`,
      {
        next: { revalidate: 30 },
        headers: { 'User-Agent': 'PalmShoresRP-Portal/1.0' },
      },
    )

    if (!res.ok) {
      return { online: false, players: 0, maxPlayers: 10 }
    }

    const json = await res.json()
    const data = json?.Data

    if (!data) {
      return { online: false, players: 0, maxPlayers: 10 }
    }

    return {
      online: true,
      players: Number(data.clients ?? 0),
      maxPlayers: Number(data.sv_maxclients ?? 10),
    }
  } catch {
    return { online: false, players: 0, maxPlayers: 10 }
  }
}
