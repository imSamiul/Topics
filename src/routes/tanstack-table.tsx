import { createFileRoute, Outlet } from "@tanstack/react-router";
import TanStackTableNavbar from "../components/TanStack-Table/TanStackTableNavbar";

export const Route = createFileRoute("/tanstack-table")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <TanStackTableNavbar />
      <div className="my-2">
        <Outlet />
      </div>
    </div>
  );
}
