import { io } from 'socket.io-client';

const SOCKET_URL = window.__ENV__.VITE_APP_DOMAIN;

export const socket = io(SOCKET_URL, {
  transports: ['websocket'],
  withCredentials: true,
});
