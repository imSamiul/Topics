import { Server, Socket } from 'socket.io';

export function setupChatRoom(io: Server, socket: Socket) {
  socket.on('join-room', (data) => {
    socket.join(data.roomNo);
    io.to(data.roomNo).emit('joined-room', {
      id: socket.id,
      roomNo: data.roomNo,
    });
    console.log(`${socket.id} joined room ${data.roomNo}`);
  });

  socket.on('send-message', (data) => {
    io.to(data.roomNo).emit('receive-message', data);
  });

  socket.on('leave-room', (data) => {
    socket.leave(data.roomNo);
    socket.emit('left-room', data.roomNo);
    console.log(`${socket.id} left room ${data.roomNo}`);
  });
}
