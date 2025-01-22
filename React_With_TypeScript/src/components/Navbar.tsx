import { Link, NavLink } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

const navLinks = [
  {
    title: 'Typing Props',
    link: 'typing-props',
  },
  {
    title: 'Style Props',
    link: 'style-props',
  },
  {
    title: 'Event Props',
    link: 'event-props',
  },
  {
    title: 'useState Props',
    link: 'useState-props',
  },
  {
    title: 'useReducer Props',
    link: 'useReducer-props',
  },
  {
    title: 'My Day',
    link: 'my-day',
  },
  {
    title: 'Component Props',
    link: 'component-props',
  },
  {
    title: 'Generics',
    link: 'Generics',
  },
  {
    title: 'Template Literal and Exclude',
    link: 'template-literal-exclude',
  },
];

function Navbar() {
  return (
    <div className="navbar bg-yellow-500 text-black">
      <div className="flex-1">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-white rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {navLinks.map((navLink) => (
              <NavLink key={uuidv4()} to={navLink.link}>
                {navLink.title}
              </NavLink>
            ))}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl">
          React With TypeScript
        </Link>
      </div>
      <div className=" hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {navLinks.map((navLink) => (
            <NavLink
              className={({ isActive }) =>
                `mx-1 text-black btn btn-outline ${isActive ? 'bg-black text-white outline-none border-none' : ''}`
              }
              key={uuidv4()}
              to={navLink.link}
            >
              {navLink.title}
            </NavLink>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
