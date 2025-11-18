import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export const Route = createFileRoute('/socket-io/basic')({
  component: RouteComponent,
});

interface Player {
  playerName: string;
  score: number;
}

function RouteComponent() {
  const [formValues, setFormValues] = useState({
    playerName: '',
    score: 0,
  });
  const [playersScores, setPlayersScores] = useState<Player[]>([]);

  const socket = io('http://localhost:3000');

  function connectSocket() {
    socket.on('connection', (data) => {
      console.log(data);
    });
  }
  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  }
  function handleScore(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    socket.emit('publish-score', formValues);
    socket.on('players-scores', (data) => {
      setPlayersScores(data);
    });
  }

  useEffect(() => {
    connectSocket();
  }, []);

  return (
    <div>
      <h1>Basic</h1>
      <p>
        Socket.IO is a library that enables real-time, bidirectional and
        event-based communication between the browser and the server.
      </p>
      <p>
        It works on every platform, browser or device. Behind the scenes it
        defaults to a text-based transport, but will use whatever transport is
        available, including WebSocket.
      </p>
      <p>
        Socket.IO is a library that enables real-time, bidirectional and
        event-based communication between the browser and the server.
      </p>
      <p>
        It works on every platform, browser or device. Behind the scenes it
        defaults to a text-based transport, but will use whatever transport is
        available, including WebSocket.
      </p>
      <h1 className="text-2xl font-bold text-center">
        Welcome to Point Five Scoreboard
      </h1>
      <form className="card-body" onSubmit={handleScore}>
        <div className="form-control">
          <input
            type="text"
            placeholder="Enter player name"
            className="input input-bordered"
            name="playerName"
            value={formValues.playerName}
            onChange={(e) => handleInputChange(e)}
          />
        </div>
        <div className="form-control">
          <input
            type="number"
            placeholder="Enter score"
            className="input input-bordered"
            name="score"
            value={formValues.score}
            onChange={(e) => handleInputChange(e)}
          />
        </div>
        <div className="form-control mt-6">
          <button className="btn btn-primary">Publish Score</button>
        </div>
      </form>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Player Name </th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {playersScores.map((player, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{player.playerName}</td>
                <td>{player.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
