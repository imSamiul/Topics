import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/tanstack-table/BasicTable')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/tanstack-table/components/BasicTable"!</div>
}
