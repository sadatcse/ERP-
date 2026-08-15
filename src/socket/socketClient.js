import { io } from 'socket.io-client';

let socket = null;

export const initSocket = (onDbChange, onConnectStatus) => {
  if (socket) return socket;

  const serverUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5000';
  socket = io(serverUrl, {
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 10
  });

  socket.on('connect', () => {
    console.log('⚡ React Socket.IO Connected to Server');
    if (onConnectStatus) onConnectStatus(true);
  });

  socket.on('disconnect', () => {
    console.warn('❌ React Socket.IO Disconnected');
    if (onConnectStatus) onConnectStatus(false);
  });

  socket.on('db:change', (event) => {
    console.log('📡 Real-time Socket Event:', event);
    if (onDbChange) onDbChange(event);
  });

  return socket;
};

export const getSocket = () => socket;
