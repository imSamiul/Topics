import { Link, LinkOptions } from '@tanstack/react-router';

type NavItem = {
  label: string;
  to: LinkOptions['to'];
};
const navItems: NavItem[] = [
  {
    label: 'Basic',
    to: '/socket-io/basic',
  },
  {
    label: 'Crud Operation',
    to: '/socket-io/crud-operation',
  },
  {
    label: 'Chat App',
    to: '/socket-io/chat-app',
  },
];

function SocketIONavbar() {
  return (
    <div>
      {navItems.map((item) => (
        <Link key={item.to} to={item.to}>
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export default SocketIONavbar;
