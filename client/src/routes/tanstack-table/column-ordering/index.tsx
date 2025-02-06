import { faker } from "@faker-js/faker";
import { createFileRoute } from "@tanstack/react-router";
import {
  ColumnOrderState,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { COLUMNS } from "../../../components/TanStack-Table/columns";
import MOCK_DATA from "../../../components/TanStack-Table/MOCK_DATA.json";

export const Route = createFileRoute("/tanstack-table/column-ordering/")({
  component: RouteComponent,
});

function RouteComponent() {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);
  const [columnOrder, setColumnOrder] = useState<ColumnOrderState>([]);
  const [columnPinning, setColumnPinning] = useState({});

  const tableInstance = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    state: {
      columnOrder,
      columnPinning,
    },
    onColumnOrderChange: setColumnOrder,
    onColumnPinningChange: setColumnPinning,
  });
  const {
    getHeaderGroups,
    getRowModel,
    getFooterGroups,

    getAllLeafColumns,
  } = tableInstance;

  const randomizeColumns = () => {
    tableInstance.setColumnOrder(
      faker.helpers.shuffle(getAllLeafColumns().map((d) => d.id))
    );
  };

  // select 10 rows from the table
  const rows = getRowModel().rows.slice(0, 10);

  return (
    <div>
      <div className="flex justify-between">
        <h1 className="my-4 text-xl font-bold">Preview</h1>
        <button onClick={() => randomizeColumns()} className="btn">
          Shuffle Columns
        </button>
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
                  {!header.isPlaceholder && header.column.getCanPin() && (
                    <div className="flex gap-1 justify-center">
                      {header.column.getIsPinned() !== "left" ? (
                        <button
                          className="border rounded px-2"
                          onClick={() => {
                            header.column.pin("left");
                          }}
                        >
                          {"⬅️"}
                        </button>
                      ) : null}
                      {header.column.getIsPinned() ? (
                        <button
                          className="border rounded px-2"
                          onClick={() => {
                            header.column.pin(false);
                          }}
                        >
                          {"🔓"}
                        </button>
                      ) : null}
                      {header.column.getIsPinned() !== "right" ? (
                        <button
                          className="border rounded px-2"
                          onClick={() => {
                            header.column.pin("right");
                          }}
                        >
                          {"➡️"}
                        </button>
                      ) : null}
                    </div>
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
