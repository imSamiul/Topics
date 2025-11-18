import { Server, Socket } from 'socket.io';

let playersScores: any[] = [];

let users: any[] = [];

export function setupScoreboard(io: Server, socket: Socket) {
  socket.on('publish-score', (data) => {
    playersScores.push({ ...data, id: socket.id });
    console.log(playersScores);

    socket.emit('players-scores', playersScores);
  });

  setInterval(() => {
    socket.emit('players-scores', playersScores);
    socket.emit('users', users);
  }, 5000);
  setInterval(() => {}, 5000);
}
