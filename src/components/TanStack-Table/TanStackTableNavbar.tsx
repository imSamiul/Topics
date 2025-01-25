import { Link, LinkOptions } from "@tanstack/react-router";

type NavItem = {
  title: string;
  link: LinkOptions["to"];
};
const navItem: NavItem[] = [
  {
    title: "Column Definition",
    link: "/tanstack-table/column-def",
  },
  {
    title: "Basic Table",
    link: "/tanstack-table/basic-table",
  },
  {
    title: "Sorting Table",
    link: "/tanstack-table/sorting-table",
  },
  {
    title: "Filtering Table",
    link: "/tanstack-table/filtering-table",
  },
  {
    title: "Pagination Table",
    link: "/tanstack-table/pagination-table",
  },
  {
    title: "Row Selection",
    link: "/tanstack-table/row-selection",
  },
  {
    title: "Column Ordering",
    link: "/tanstack-table/column-ordering",
  },
  {
    title: "Column Hiding",
    link: "/tanstack-table/column-hiding",
  },
];

function TanStackTableNavbar() {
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
                <li>
                  <p className=" ">{item.title}</p>
                </li>
              </Link>
            ))}
          </ul>
        </div>
        <Link to="/tanstack-table" className="btn btn-ghost text-xl">
          TanStack Table: "^8.20.6"
        </Link>
      </div>
      <div className="navbar-end hidden lg:flex">
        <div className="dropdown dropdown-bottom dropdown-end">
          <div tabIndex={0} role="button" className="btn m-1">
            Table Options
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow"
          >
            {navItem.map((item, index) => (
              <li>
                <Link
                  to={item.link}
                  key={index}
                  activeProps={{ className: "bg-base-300 rounded-md" }}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TanStackTableNavbar;
