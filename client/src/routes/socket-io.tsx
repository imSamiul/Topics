import { Outlet, createFileRoute } from '@tanstack/react-router';
import SocketIONavbar from '../components/Socket-IO/SocketIONavbar';
export const Route = createFileRoute('/socket-io')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <SocketIONavbar />
      <Outlet />
    </div>
  );
}
