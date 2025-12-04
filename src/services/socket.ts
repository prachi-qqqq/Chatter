import { io, Socket } from 'socket.io-client'

let socket: Socket | null = null
let reconnectAttempt = 0

export function connectSocket(): Socket {
  const apiUrl = import.meta.env.VITE_SOCKET_URL || undefined

  if (socket?.connected) return socket

  socket = io(apiUrl || '/', {
    withCredentials: true,
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 30000,
    randomizationFactor: 0.5
  })

  socket.on('connect', () => {
    console.log('[socket] connected', socket?.id)
    reconnectAttempt = 0
  })

  socket.on('disconnect', (reason) => {
    console.log('[socket] disconnected', reason)
  })

  socket.on('connect_error', (err) => {
    reconnectAttempt++
    const delay = Math.min(1000 * 2 ** reconnectAttempt, 30000)
    console.log(`[socket] connect error, retry in ${delay}ms`, err.message)
  })

  return socket
}

export function getSocket(): Socket | null {
  return socket
}

export function disconnectSocket() {
  socket?.disconnect()
  socket = null
}
