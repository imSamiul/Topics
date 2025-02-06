import { createFileRoute } from '@tanstack/react-router';
import CodeViewer from '../../../components/ui/CodeViewer';

export const Route = createFileRoute('/tanstack-table/basic-table/explanation')(
  {
    component: RouteComponent,
  },
);

const tableHeaderCode = `<thead>
  {getHeaderGroups().map((headerGroup) => (
    <tr key={headerGroup.id}>
      {headerGroup.headers.map((header) => (
        <th key={header.id}>
          {header.isPlaceholder
            ? null
            : flexRender(header.column.columnDef.header, header.getContext())}
        </th>
      ))}
    </tr>
  ))}
</thead>`;

const tableBodyCode = `<tbody>
  {getRowModel().rows.map((row) => (
    <tr key={row.id}>
      {row.getVisibleCells().map((cell) => (
        <td key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </td>
      ))}
    </tr>
  ))}
</tbody>`;

function RouteComponent() {
  return (
    <div>
      <h1 className="my-4 text-xl font-bold">Explanation</h1>
      <h2>
        This code defines a <span className="font-medium">RouteComponent</span>{' '}
        that renders a table using{' '}
        <span className="font-medium">TanStack Table v8</span>. Here's an
        explanation of the code:
      </h2>
      <div className="divider"></div>
      <h2 className="text-lg font-medium my-2">1. Imports and Memoization</h2>
      <CodeViewer
        codeBlock="const columns = useMemo(() => COLUMNS, []);"
        language="tsx"
      />
      <p>
        Purpose:Memoizes the{' '}
        <code className="font-medium font-jetbrains-mono">COLUMNS</code> array
        (which defines the table's column structure) to avoid unnecessary
        recalculations when the component re-renders.
        <code className="font-medium font-jetbrains-mono">
          useMemo
        </code> ensures{' '}
        <code className="font-medium font-jetbrains-mono">COLUMNS</code> is only
        recomputed when its dependencies change (in this case, never, because
        the dependency array is empty).
      </p>
      <CodeViewer
        codeBlock="const data = useMemo(() => MOCK_DATA, []);"
        language="tsx"
      />
      <p>
        Purpose: Memoizes the{' '}
        <code className="font-medium font-jetbrains-mono">MOCK_DATA</code> array
        (the table's dataset) for the same reason as above. It keeps the data
        consistent across renders.
      </p>
      <div className="divider"></div>
      <h2 className="text-lg font-medium my-2">2. Table Instance Creation</h2>
      <CodeViewer
        codeBlock="const tableInstance = useReactTable({...});"
        language="tsx"
      />
      <p>
        {' '}
        Purpose: Creates a table instance using the{' '}
        <code className="font-medium font-jetbrains-mono">
          useReactTable
        </code>{' '}
        hook from TanStack Table.{' '}
      </p>
      <p>Options Passed</p>
      <ul className="list-disc list-inside">
        <li>
          <code className="font-medium font-jetbrains-mono">`columns`</code>:
          The column definitions.{' '}
        </li>
        <li>
          <code className="font-medium font-jetbrains-mono">`data`</code>: The
          table's dataset.{' '}
        </li>
        <li>
          <code className="font-medium font-jetbrains-mono">
            `getCoreRowModel`
          </code>{' '}
          : A function that efficiently manages the table's row structure.
        </li>
      </ul>
      <p>
        The
        <code className="font-medium font-jetbrains-mono">`tableInstance`</code>
        contains all the methods and properties needed to render the table and
        manage its state (e.g., sorting, filtering).
      </p>
      <div className="divider"></div>
      <h2 className="text-lg font-medium my-2">4. Table Rendering Logic**</h2>
      <CodeViewer codeBlock={tableHeaderCode} language="tsx" />
      <ul className="list-disc list-inside">
        <li>
          <code className="font-medium font-jetbrains-mono">
            {' '}
            `getHeaderGroups()`
          </code>
          : - Returns the header structure, which includes groups of headers
          (for multi-level headers).
        </li>
        <li>
          <code className="font-medium font-jetbrains-mono">`flexRender`</code>:
          - Renders the header content dynamically, whether it is a string,
          React component, or function. It uses:
          <ul className="list-disc list-inside">
            <li>
              <code className="font-medium font-jetbrains-mono">
                `header.column.columnDef.header`
              </code>
              : The header definition.
            </li>
            <li>
              <code className="font-medium font-jetbrains-mono">
                `header.getContext()`
              </code>
              : Provides context like row/column details.
            </li>
          </ul>
        </li>
        <li>
          Key Points: if the `header` is a placeholder (used in merged cells),
          render `null`. Otherwise, render the header using `flexRender`.
        </li>
      </ul>
      <CodeViewer codeBlock={tableBodyCode} language="tsx" />
      <ul className="list-disc list-inside">
        <li>
          <code className="font-medium font-jetbrains-mono">
            `getRowModel()`
          </code>
          : Retrieves the row data structure, including all rows and their
          visible cells.
        </li>
      </ul>
      <p className="font-medium my-2">Row and Cell Rendering:</p>
      <ul className="list-disc list-inside">
        <li>
          Each row is iterated over using
          <code className="font-medium font-jetbrains-mono">
            `getRowModel().rows`
          </code>
          .
        </li>
        <li>
          For each row, the visible cells (
          <code className="font-medium font-jetbrains-mono">
            `getVisibleCells()`
          </code>
          ) are iterated.
        </li>
        <li>
          <code className="font-medium font-jetbrains-mono">`flexRender`</code>
          is used to render the content of each cell dynamically based on:
          <ul className="list-disc list-inside">
            <li>
              <code className="font-medium font-jetbrains-mono">
                `cell.column.columnDef.cell`
              </code>
              : The cell content definition.
            </li>
            <li>
              <code className="font-medium font-jetbrains-mono">
                `cell.getContext()`
              </code>
              : Provides context like row/column/cell details.
            </li>
          </ul>
        </li>
      </ul>
      <div className="divider"></div>
      <h2 className="text-lg font-medium my-2">5. Return Statement</h2>
      <ul className="list-disc list-inside">
        <li>
          The component renders a{' '}
          <code className="font-medium font-jetbrains-mono">{'<table>'}</code>:
        </li>
        <li>
          <code className="font-medium font-jetbrains-mono">{'<thead>'}</code>{' '}
          for column headers.
        </li>
        <li>
          <code className="font-medium font-jetbrains-mono">{'<tbody>'}</code>{' '}
          for table rows and their corresponding cells.
        </li>
      </ul>
      <div className="divider"></div>
      <h2 className="text-lg font-medium my-2">
        Key Functions and Concepts Used
      </h2>
      <ul className="list-disc list-inside">
        <li>
          <code className="font-medium font-jetbrains-mono">`useMemo`</code>:
          Optimizes performance by memoizing column definitions and data.
        </li>
        <li>
          <code className="font-medium font-jetbrains-mono">
            `useReactTable`
          </code>
          : Creates the table instance with all the necessary methods and
          properties.
        </li>
        <li>
          <code className="font-medium font-jetbrains-mono">
            `getCoreRowModel`
          </code>
          : Manages the core row structure for the table.
        </li>
        <li>
          <code className="font-medium font-jetbrains-mono">`flexRender`</code>:
          Dynamically renders headers and cells, supporting strings, functions,
          and components.
        </li>
        <p className="font-medium my-2">Key Methods:</p>
        <ul className="list-disc list-inside">
          <li>
            <code className="font-medium font-jetbrains-mono">
              `getHeaderGroups`
            </code>
            : Retrieves header group information for rendering the{' '}
            <code className="font-medium font-jetbrains-mono">{'<thead>'}</code>
            .
          </li>
          <li>
            <code className="font-medium font-jetbrains-mono">
              `getRowModel`
            </code>
            : Retrieves rows and their visible cells for rendering the{' '}
            <code className="font-medium font-jetbrains-mono">{'<tbody>'}</code>
            .
          </li>
        </ul>
      </ul>
      <div className="divider"></div>
      <h2 className="text-lg font-medium my-2">Summary</h2>
      <p>
        This component efficiently renders a fully functional table:
        <ul className="list-disc list-inside">
          <li>
            It uses TanStack Table's advanced APIs (
            <code className="font-medium font-jetbrains-mono">
              `useReactTable`
            </code>
            ) to manage rows, columns, and their relationships.
          </li>
          <li>
            It optimizes performance using
            <code className="font-medium font-jetbrains-mono">`useMemo`</code>.
          </li>
          <li>
            It dynamically renders headers and cells using
            <code className="font-medium font-jetbrains-mono">
              `flexRender`
            </code>
            .
          </li>
        </ul>
      </p>
    </div>
  );
}
