import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar';

function AppLayout() {
  return (
    <div className="bg-white text-black">
      <Navbar />
      <Outlet />
    </div>
  );
}

export default AppLayout;
