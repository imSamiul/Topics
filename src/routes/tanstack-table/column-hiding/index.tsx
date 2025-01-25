import { createFileRoute } from "@tanstack/react-router";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { COLUMNS } from "../../../components/TanStack-Table/columns";
import MOCK_DATA from "../../../components/TanStack-Table/MOCK_DATA.json";

export const Route = createFileRoute("/tanstack-table/column-hiding/")({
  component: RouteComponent,
});

function RouteComponent() {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);
  const [columnVisibility, setColumnVisibility] = useState({});
  const tableInstance = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    state: {
      columnVisibility,
    },
    onColumnVisibilityChange: setColumnVisibility,
  });
  const {
    getHeaderGroups,
    getRowModel,
    getFooterGroups,
    getIsAllColumnsVisible,
    getToggleAllColumnsVisibilityHandler,
    getAllLeafColumns,
  } = tableInstance;

  // select 10 rows from the table
  const rows = getRowModel().rows.slice(0, 10);

  return (
    <div>
      <h1 className="my-4 text-xl font-bold">Preview</h1>
      <div>
        <label className="label cursor-pointer justify-normal gap-2">
          <span className="label-text "> Toggle All</span>
          <input
            type="checkbox"
            checked={getIsAllColumnsVisible()}
            onChange={getToggleAllColumnsVisibilityHandler()}
            className="toggle toggle-sm"
            defaultChecked
          />
        </label>

        {getAllLeafColumns().map((column) => {
          return (
            <label className="label cursor-pointer justify-normal gap-2">
              <span className="label-text "> {column.id}</span>
              <input
                type="checkbox"
                checked={column.getIsVisible()}
                onChange={column.getToggleVisibilityHandler()}
                className="toggle toggle-sm"
                defaultChecked
              />{" "}
            </label>
          );
        })}
      </div>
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
                <th
                  key={header.id}
                  className="border text-center text-base"
                  colSpan={header.colSpan}
                >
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
