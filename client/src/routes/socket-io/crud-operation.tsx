import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export const Route = createFileRoute('/socket-io/crud-operation')({
  component: RouteComponent,
});

interface User {
  id: string;
  name: string;
  age: string;
  phone: string;
}

function RouteComponent() {
  const socket = io('http://localhost:3000');
  const [formValues, setFormValues] = useState({
    name: '',
    age: '',
    phone: '',
  });
  const [users, setUsers] = useState<User[]>([]);
  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  }
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    socket.emit('add-user', formValues);
    socket.on('users', (data) => {
      setUsers(data);
    });
    setFormValues({ name: '', age: '', phone: '' });
  }
  useEffect(() => {
    socket.on('users', (data) => {
      setUsers(data);
    });
  }, []);
  return (
    <div>
      <h1>Crud Operation</h1>
      <form className="card-body" onSubmit={handleSubmit}>
        <div className="form-control">
          <input
            type="text"
            placeholder="Enter Your Name"
            className="input input-bordered"
            name="name"
            value={formValues.name}
            onChange={(e) => handleInputChange(e)}
          />
        </div>
        <div className="form-control">
          <input
            type="text"
            placeholder="Your Age"
            className="input input-bordered"
            name="age"
            value={formValues.age}
            onChange={(e) => handleInputChange(e)}
          />
        </div>
        <div className="form-control">
          <input
            type="text"
            placeholder="Your Phone Number"
            className="input input-bordered"
            name="phone"
            value={formValues.phone}
            onChange={(e) => handleInputChange(e)}
          />
        </div>
        <div className="form-control mt-6">
          <button className="btn btn-primary">Add User</button>
        </div>
      </form>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
