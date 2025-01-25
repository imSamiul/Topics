import { createFileRoute } from "@tanstack/react-router";
import {
  flexRender,
  getCoreRowModel,
  RowSelectionState,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { COLUMNS } from "../../../components/TanStack-Table/columns";
import MOCK_DATA from "../../../components/TanStack-Table/MOCK_DATA.json";

export const Route = createFileRoute("/tanstack-table/row-selection/")({
  component: RouteComponent,
});

function RouteComponent() {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const tableInstance = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection, //hoist up the row selection state to your own scope
    state: {
      rowSelection, //pass the row selection state back to the table instance
    },
  });
  const { getHeaderGroups, getRowModel, getFooterGroups, getSelectedRowModel } =
    tableInstance;

  // select 10 rows from the table
  const rows = getRowModel().rows.slice(0, 10);
  return (
    <div>
      <h1 className="my-4 text-xl font-bold">Preview</h1>
      <table className="table ">
        <thead className="bg-blue-400 text-white">
          {getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  colSpan={header.colSpan}
                  className="border text-center text-base"
                >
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
          {rows.map((row) => (
            <tr
              key={row.id}
              className={`hover ${row.getIsSelected() ? "bg-blue-300" : null}`}
              onClick={row.getToggleSelectedHandler()}
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="border  text-center text-base">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          {getFooterGroups().map((footerGroup) => (
            <tr key={footerGroup.id} className="bg-blue-400 text-white">
              {footerGroup.headers.map((header) => (
                <th key={header.id} className="border text-center text-base">
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.footer,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </tfoot>
      </table>
      {/* display the selected rows */}
      <h1 className="my-4 text-xl font-bold">Selected Rows</h1>
      {getSelectedRowModel().rows.map((row) => (
        <div key={row.id} className="border p-2 my-2">
          {row.original.id} - {row.original.first_name} -{" "}
          {row.original.last_name} - {row.original.country}
        </div>
      ))}
    </div>
  );
}
