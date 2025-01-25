import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/tanstack-table/BasicTable")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <div className="my-2 flex justify-center gap-2 items-center">
        <Link
          to="/tanstack-table/BasicTable"
          className="btn btn-outline btn-sm"
          activeProps={{ className: "btn-active" }}
          activeOptions={{ exact: true }}
        >
          Preview
        </Link>
        <Link
          to="/tanstack-table/basic-table/code"
          className="btn btn-outline btn-sm"
          activeProps={{ className: "btn-active" }}
        >
          Code
        </Link>
        <Link
          to="/tanstack-table/basic-table/explanation"
          className="btn btn-outline btn-sm"
          activeProps={{ className: "btn-active" }}
        >
          Explanation
        </Link>
      </div>

      <Outlet />
    </div>
  );
}
