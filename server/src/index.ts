import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { setupChatRoom } from './chatRoom';
import { setupScoreboard } from './scoreboard';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: 'http://localhost:3001',
    methods: ['GET', 'POST'],
  },
});

io.on('connection', (socket) => {
  setupScoreboard(io, socket);
  setupChatRoom(io, socket);
});

httpServer.listen(3000, () => {
  console.log('Server is running on port 3000');
});
