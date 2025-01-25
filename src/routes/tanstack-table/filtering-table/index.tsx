import { createFileRoute } from "@tanstack/react-router";
import {
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import ColumnFilter from "../../../components/TanStack-Table/ColumnFilter";
import { COLUMNS } from "../../../components/TanStack-Table/columns";
import GlobalFilter from "../../../components/TanStack-Table/GlobalFilter";
import MOCK_DATA from "../../../components/TanStack-Table/MOCK_DATA.json";

export const Route = createFileRoute("/tanstack-table/filtering-table/")({
  component: RouteComponent,
});

function RouteComponent() {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);
  const [globalFilter, setGlobalFilter] = useState<string>("");
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const tableInstance = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    state: {
      globalFilter,
      columnFilters,
    },
  });
  const { getHeaderGroups, getRowModel, getFooterGroups } = tableInstance;
  return (
    <div>
      <h1 className="my-4 text-xl font-bold">Preview</h1>
      <GlobalFilter setFilter={setGlobalFilter} />
      <table className="table my-2">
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

                  {header.column.getCanFilter() ? (
                    <div>
                      <ColumnFilter column={header.column} />
                    </div>
                  ) : null}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover">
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
    </div>
  );
}
