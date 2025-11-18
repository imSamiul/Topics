import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export const Route = createFileRoute('/socket-io/chat-app/')({
  component: RouteComponent,
});

type Chat = {
  roomNo: string;
  message: string;
  sender: string;
  time: string;
};

type User = {
  id: string;
  roomNo: string;
};

const socket = io('http://localhost:3000');

function RouteComponent() {
  const [chatFormValue, setChatFormValue] = useState({
    roomNo: '',
    message: '',
  });
  const [users, setUsers] = useState<User[]>([]);
  const [messages, setMessages] = useState<
    (Chat & { type: 'sender' | 'receiver' })[]
  >([]);

  function handleFormValueChange(e: React.ChangeEvent<HTMLInputElement>) {
    setChatFormValue({ ...chatFormValue, [e.target.name]: e.target.value });
  }

  function handleJoinRoom(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    socket.emit('join-room', { roomNo: chatFormValue.roomNo });
    setChatFormValue({ ...chatFormValue, roomNo: '' });
  }

  function handleSendMessage(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    socket.emit('send-message', {
      message: chatFormValue.message,
      roomNo: users.find((user) => user.id === socket.id)?.roomNo,
      sender: users.find((user) => user.id === socket.id)?.id,
      time: new Date().toLocaleTimeString(),
    });
    setChatFormValue({ ...chatFormValue, message: '' });
  }

  useEffect(() => {
    socket.on('joined-room', (data) => {
      setUsers((prev) => {
        if (!prev.find((user) => user.id === data.id)) {
          return [...prev, { id: data.id, roomNo: data.roomNo }];
        }
        return prev;
      });
    });

    socket.on('receive-message', (data) => {
      const currentUser = users.find((user) => user.id === socket.id);
      const messageType =
        data.sender === currentUser?.id ? 'sender' : 'receiver';

      setMessages((prev) => [...prev, { ...data, type: messageType }]);
    });

    return () => {
      socket.off('joined-room');
      socket.off('receive-message');
    };
  }, [users]);

  return (
    <div className="my-8">
      <div className=" mockup-window bg-base-300 border">
        <div className="bg-base-200 px-4 py-2">
          <h1 className="text-xl font-medium my-4 text-center">Chat App</h1>

          <form onSubmit={handleJoinRoom}>
            <div className="label">
              <span className="label-text">Enter your room no:</span>
            </div>
            <div className="flex gap-2 items-center">
              <input
                type="text"
                className="input input-bordered w-full"
                placeholder="Enter your room no"
                value={chatFormValue.roomNo}
                onChange={handleFormValueChange}
                name="roomNo"
              />
              <button className="btn btn-primary">Join Room</button>
            </div>
          </form>

          <div className="mt-4 p-4 bg-base-100 rounded-box">
            <h2 className="text-lg font-medium mb-2">Active Users</h2>
            <div className="flex flex-wrap gap-2">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="badge badge-primary badge-outline p-3"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    {user.id}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat ${message.type === 'sender' ? 'chat-end' : 'chat-start'}`}
              >
                <div className="chat-image avatar">
                  <div className="w-10 rounded-full">
                    <img
                      alt="Tailwind CSS chat bubble component"
                      src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                    />
                  </div>
                </div>
                <div className="chat-header">
                  {message.sender}
                  <time className="text-xs opacity-50">{message.time}</time>
                </div>
                <div className="chat-bubble">{message.message}</div>
              </div>
            ))}

            <form className="mt-4" onSubmit={handleSendMessage}>
              <div className="flex gap-2">
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Type your message..."
                  value={chatFormValue.message}
                  onChange={handleFormValueChange}
                  name="message"
                />

                <button
                  className="btn btn-primary"
                  disabled={users.length === 0}
                  type="submit"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
