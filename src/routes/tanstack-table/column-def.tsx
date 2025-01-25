import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/tanstack-table/column-def")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <h1 className="text-center my-5 text-lg font-medium">
        Column Definition
      </h1>
      <div className="my-2 flex justify-center gap-2 items-center">
        <Link
          to="/tanstack-table/column-def"
          className="btn btn-outline btn-sm"
          activeProps={{ className: "btn-active" }}
          activeOptions={{ exact: true }}
        >
          Code
        </Link>
        <Link
          to="/tanstack-table/column-def/explanation"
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
