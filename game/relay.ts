// Carries messages for Penn: The Game when two players' networks will not let their browsers talk directly.
// Nothing is stored. A room exists only while its host is connected.
type Sock = { send(d: string): void; close(code?: number, reason?: string): void; on(e: string, f: (...a: any[]) => void): void }
type Room = { host: Sock; secret: string; guests: Map<string, Sock> }
const rooms = new Map<string, Room>()
const CODE = /^[A-Z]{4}$/, ID = /^[0-9a-f]{24}$/, BIG = 90_000

export function relay(ws: Sock, q: URLSearchParams) {
  const code = q.get('room') ?? '', id = q.get('id') ?? '', host = q.get('host') === '1'
  const put = (s: Sock, o: unknown) => { try { s.send(JSON.stringify(o)) } catch {} }
  if (!CODE.test(code) || !ID.test(id)) return ws.close(1008, 'bad request')
  if (host) {
    const old = rooms.get(code)
    if (old && old.secret !== id) return ws.close(1008, 'taken')
    if (!old && rooms.size >= 300) return ws.close(1013, 'busy')
    const room: Room = { host: ws, secret: id, guests: old?.guests ?? new Map() }
    rooms.set(code, room)
    put(ws, { t: 'up', ids: [...room.guests.keys()] })
    ws.on('message', (d: any) => {
      const s = String(d); if (s.length > BIG) return
      const i = s.indexOf('|'); const g = room.guests.get(s.slice(0, i)); if (!g) return
      if (s.length === i + 1) return g.close(1000, 'done')
      try { g.send(s.slice(i + 1)) } catch {}
    })
    ws.on('close', () => { if (rooms.get(code)?.host !== ws) return; rooms.delete(code); room.guests.forEach((g) => g.close(1001, 'host left')) })
    return
  }
  const room = rooms.get(code)
  if (!room) return ws.close(4004, 'no host here')
  if (!room.guests.has(id) && room.guests.size >= 12) return ws.close(1013, 'full')
  room.guests.get(id)?.close(1000, 'replaced')
  room.guests.set(id, ws)
  const to = (o: unknown) => put(rooms.get(code)?.host ?? room.host, o)
  to({ t: 'in', id }); put(ws, { k: 'relay' })
  let n = 0, at = Date.now()
  ws.on('message', (d: any) => {
    const s = String(d); if (s.length > 2000) return
    if (Date.now() - at > 1000) { at = Date.now(); n = 0 }
    if (++n > 50) return
    try { to({ t: 'm', id, m: JSON.parse(s) }) } catch {}
  })
  ws.on('close', () => { const r = rooms.get(code); if (r?.guests.get(id) === ws) { r.guests.delete(id); to({ t: 'out', id }) } })
}
