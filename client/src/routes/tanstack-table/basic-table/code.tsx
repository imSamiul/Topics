import { createFileRoute } from '@tanstack/react-router'
import CodeViewer from '../../../components/ui/CodeViewer'

export const Route = createFileRoute('/tanstack-table/basic-table/code')({
  component: RouteComponent,
})
const code = `function RouteComponent() {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);
  const tableInstance = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  });
  const { getHeaderGroups, getRowModel } = tableInstance;
  return (
    <div>
      <h1 className="my-4 text-xl font-bold">Preview</h1>
      <table>
        <thead>
          {getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}`

function RouteComponent() {
  return (
    <div>
      <h1 className="my-4 text-xl font-bold">Code</h1>
      <CodeViewer codeBlock={code} language="tsx" />
    </div>
  )
}
