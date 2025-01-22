import { Link, LinkOptions } from "@tanstack/react-router";
import { useState } from "react";

type NavItem = {
  title: string;
  link: LinkOptions["to"];
};
const navItem: NavItem[] = [
  {
    title: "TanStack Table",
    link: "/tanstack-table",
  },
];

function Navbar() {
  const [title, setTitle] = useState("Topics");
  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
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
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {navItem.map((item, index) => (
              <Link to={item.link} key={index}>
                {({ isActive }) => {
                  if (isActive) {
                    setTitle(item.title);
                  }
                  return (
                    <li>
                      <p className=" ">{item.title}</p>
                    </li>
                  );
                }}
              </Link>
            ))}
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl">
          {title}
        </Link>
      </div>
      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {navItem.map((item, index) => (
            <Link
              to={item.link}
              key={index}
              activeProps={{ className: "bg-base-300 rounded-md" }}
            >
              {({ isActive }) => {
                if (isActive) {
                  setTitle(item.title);
                }
                return <li className="p-2">{item.title}</li>;
              }}
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
