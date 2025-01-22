// Layout.jsx

import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/super-heroes">Traditional Super Heroes</Link>
          </li>
          <li>
            <Link to="/rq-super-heroes">RQ Super Heroes</Link>
          </li>
          <li>
            <Link to="/rq-parallel-queries">Parallel Queries</Link>
          </li>
          <li>
            <Link to="/dynamic-queries">Dynamic Queries</Link>
          </li>
          <li>
            <Link to="/dependent-queries">Dependent Queries</Link>
          </li>
          <li>
            <Link to="/paginated-queries">Paginated Queries</Link>
          </li>
          <li>
            <Link to="/infinite-scrolling">Infinite Scrolling</Link>
          </li>
        </ul>
      </nav>
      <main>
        <Outlet /> {/* This will render the matching route component */}
      </main>
    </div>
  );
};

export default Layout;
