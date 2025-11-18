import { createFileRoute } from '@tanstack/react-router';
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useMemo, useState } from 'react';
import { COLUMNS } from '../../../components/TanStack-Table/columns';
import MOCK_DATA from '../../../components/TanStack-Table/MOCK_DATA.json';

export const Route = createFileRoute('/tanstack-table/pagination-table/')({
  component: RouteComponent,
});

function RouteComponent() {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);
  const [pagination, setPagination] = useState({
    pageIndex: 0, //initial page index
    pageSize: 10, //default page size
  });
  const tableInstance = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onPaginationChange: setPagination,
    state: {
      pagination,
    },
  });
  const {
    getHeaderGroups,
    getRowModel,
    getFooterGroups,
    firstPage,
    getCanPreviousPage,
    previousPage,
    nextPage,
    getCanNextPage,
    lastPage,
    getState,
    setPageSize,
    getPageCount,
    setPageIndex,
  } = tableInstance;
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
                        header.getContext(),
                      )}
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
                        header.getContext(),
                      )}
                </th>
              ))}
            </tr>
          ))}
        </tfoot>
      </table>
      <div className="my-4 flex justify-center gap-2 flex-wrap">
        <button
          className="btn btn-sm btn-outline "
          onClick={() => firstPage()}
          disabled={!getCanPreviousPage()}
        >
          {'<<'}
        </button>
        <button
          className="btn btn-sm btn-outline "
          onClick={() => previousPage()}
          disabled={!getCanPreviousPage()}
        >
          {'<'}
        </button>

        {Array.from({ length: getPageCount() }).map((_, index) => (
          <button
            key={index}
            className="btn btn-sm btn-outline "
            onClick={() => setPageIndex(index)}
            disabled={getState().pagination.pageIndex === index}
          >
            {index + 1}
          </button>
        ))}

        <button
          className="btn btn-sm btn-outline "
          onClick={() => nextPage()}
          disabled={!getCanNextPage()}
        >
          {'>'}
        </button>
        <button
          className="btn btn-sm btn-outline "
          onClick={() => lastPage()}
          disabled={!getCanNextPage()}
        >
          {'>>'}
        </button>
      </div>
      <div className="flex justify-center gap-2">
        <select
          className="select select-bordered select-sm"
          value={getState().pagination.pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
          }}
          aria-label="Rows per page"
          title="Select rows per page"
        >
          {[10, 20, 30, 40, 50].map((pageSize) => (
            <option key={pageSize} value={pageSize}>
              {pageSize}
            </option>
          ))}
        </select>
        <span className="flex items-center gap-1">
          <label htmlFor="gotoPage">| Go to page:</label>
          <input
            id="gotoPage"
            type="number"
            min="1"
            max={getPageCount()}
            defaultValue={getState().pagination.pageIndex + 1}
            onChange={(e) => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0;
              setPageIndex(page);
            }}
            className="input input-bordered input-sm w-16"
            placeholder="Page #"
            title="Go to page number"
          />
        </span>
      </div>
    </div>
  );
}
