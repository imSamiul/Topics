import { createFileRoute } from '@tanstack/react-router';
import CodeViewer from '../../../components/ui/CodeViewer';

export const Route = createFileRoute('/tanstack-table/column-def/explanation')({
  component: RouteComponent,
});
const importCode = `import { createColumnHelper } from "@tanstack/react-table";
import { format } from "date-fns";
import IndeterminateCheckbox from "./IndeterminateCheckbox";`;
const typeDefCode = `type Person = {
  id: number;
  first_name: string;
  last_name: string;
  data_of_birth: string;
  country: string;
  phone: string;
};`;
const columnHelperCode = `const columnHelper = createColumnHelper<Person>();`;
const columnSelectionCode = `columnHelper.display({
  id: "select",
  header: ({ table }) => (
    <IndeterminateCheckbox
      {...{
        checked: table.getIsAllRowsSelected(),
        indeterminate: table.getIsSomeRowsSelected(),
        onChange: table.getToggleAllRowsSelectedHandler(),
      }}
    />
  ),
  cell: ({ row }) => (
    <div className="px-1">
      <IndeterminateCheckbox
        {...{
          checked: row.getIsSelected(),
          disabled: !row.getCanSelect(),
          indeterminate: row.getIsSomeSelected(),
          onChange: row.getToggleSelectedHandler(),
        }}
      />
    </div>
  ),
})`;
const dataColumnCode = `columnHelper.accessor("id", {
  header: "Id",
  footer: "Id",
  enableColumnFilter: false,
});`;
const dataFormatting = `columnHelper.accessor("data_of_birth", {
  header: "Date of Birth",
  footer: "Date of Birth",
  cell: (info) => {
    return format(new Date(info.getValue() as string), "dd/MM/yyyy");
  },
}),`;
const groupExample = `columnHelper.group({
  header: "Name",
  footer: "Name",
  columns: [
    columnHelper.accessor("first_name", {
      header: "First Name",
      footer: "First Name",
    }),
    columnHelper.accessor("last_name", {
      header: "Last Name",
      footer: "Last Name",
    }),
  ],
}),`;
const infoGroup = `columnHelper.group({
  header: "Info",
  footer: "Info",
  columns: [
    columnHelper.accessor("data_of_birth", { header: "Date of Birth", footer: "Date of Birth" }),
    columnHelper.accessor("country", { header: "Country", footer: "Country" }),
    columnHelper.accessor("phone", { header: "Phone", footer: "Phone" }),
  ],
}),`;
const exampleData = `const data = [
  { id: 1, first_name: "Alice", last_name: "Smith" },
  { id: 2, first_name: "Bob", last_name: "Johnson" },
];`;
const idColumnWillDisplay = `Header:   Id
Row 1:    1
Row 2:    2
Footer:   Id`;
function RouteComponent() {
  return (
    <div>
      <p>
        This code defines{' '}
        <span className="font-bold">column configurations</span> for a table
        built with the <span className="font-bold">@tanstack/react-table</span>{' '}
        library. It provides a flexible and extensible structure for rendering
        and interacting with tabular data. Here&#39;s a detailed explanation:
      </p>
      <div className="divider"></div>
      <h3 className="text-lg font-medium my-2">
        Key Concepts and Code Breakdown
      </h3>
      <h4 className="text-lg font-medium my-2">1. Imports</h4>
      <CodeViewer codeBlock={importCode} language="tsx" />

      <ul className="list-disc pl-6 space-y-2">
        <li>
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            createColumnHelper
          </code>
          : A utility provided by{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            @tanstack/react-table
          </code>{' '}
          to simplify creating column definitions.
        </li>
        <li>
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            format
          </code>
          : From{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            date-fns
          </code>
          , used to format dates.
        </li>
        <li>
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            IndeterminateCheckbox
          </code>
          : A custom React component for handling checkboxes with indeterminate
          states (for selecting rows).
        </li>
      </ul>
      <div className="divider"></div>
      <h4 className="text-lg font-medium my-2 ">2. Type Definition</h4>
      <CodeViewer codeBlock={typeDefCode} language="tsx" />

      <ul className="list-disc pl-6">
        <li>
          Defines the{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            Person
          </code>{' '}
          type representing the structure of the table data.
        </li>
        <li>
          This ensures type safety for column definitions and table operations.
        </li>
      </ul>
      <div className="divider"></div>
      <h4 className="text-lg font-medium my-2">3. Column Helper</h4>
      <CodeViewer codeBlock={columnHelperCode} language="tsx" />

      <ul className="list-disc pl-6">
        <li>
          Creates a column helper specifically for the{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            Person
          </code>{' '}
          type.
        </li>
        <li>
          Simplifies defining columns with features like headers, cells, and
          grouping.
        </li>
      </ul>
      <div className="divider"></div>
      <h4 className="text-lg font-medium my-2">
        4.{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          COLUMNS
        </code>{' '}
        Array
      </h4>
      <p>
        The <code className="font-jetbrains-mono font-medium">COLUMNS</code>{' '}
        array defines the structure and behavior of the table's columns.
      </p>
      <h5 className="my-2">
        <span className="font-bold">a. Select Column</span>
      </h5>
      <CodeViewer codeBlock={columnSelectionCode} language="tsx" />
      <ul className="list-disc pl-6">
        <li>
          <span className="font-bold">Purpose</span>: Adds a column for row
          selection with checkboxes.
          <ul>
            <li>
              <span className="font-bold">Header</span>:
              <ul className="list-disc pl-6">
                <li>
                  Displays a top-level checkbox to select/deselect all rows.
                </li>
                <li>
                  Uses table methods to determine the checkbox state (
                  <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                    all selected ,some selected
                  </code>
                  ).
                </li>
              </ul>
            </li>
            <li>
              <span className="font-bold">Cell</span>:
              <ul className="list-disc pl-6">
                <li>Displays a checkbox for each row.</li>
                <li>Uses row methods for row-specific selection handling.</li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          <span className="font-bold">
            <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
              IndeterminateCheckbox
            </code>
          </span>
          :
          <ul className="list-disc pl-6">
            <li>Supports "indeterminate" states for partial selections.</li>
          </ul>
        </li>
      </ul>
      <div className="divider"></div>
      <h5 className="my-2 font-medium">b. Data Columns</h5>
      <CodeViewer codeBlock={dataColumnCode} language="tsx" />
      <ul className="list-disc pl-6">
        <li>
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            accessor
          </code>
          : Defines columns that directly map to properties in the{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            Person
          </code>{' '}
          type.
        </li>
        <li>
          <span className="font-bold">Options</span>:
          <ul className="list-disc pl-6 my-2">
            <li>
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                header
              </code>
              : Text for the column header.
            </li>
            <li>
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                footer
              </code>
              : Text for the column footer.
            </li>
            <li>
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                enableColumnFilter
              </code>
              : Disables column filtering for the "Id"; column.
            </li>
          </ul>
        </li>
      </ul>
      <div className="divider"></div>
      <h5 className="my-2 font-medium">c. Date Formatting</h5>
      <CodeViewer codeBlock={dataFormatting} language="tsx" />
      <ul className="list-disc pl-6">
        <li>
          For the "Date of Birth" column:
          <ul className="list-disc pl-6 my-2">
            <li>
              The{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                cell
              </code>{' '}
              property uses a custom function to format the date value.
            </li>
            <li>
              The{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                format
              </code>{' '}
              function converts the date string into the{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                dd/MM/yyyy
              </code>{' '}
              format.
            </li>
          </ul>
        </li>
      </ul>
      <div className="divider"></div>
      <h4 className="text-lg font-medium my-2">
        5. Grouped Columns (
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          GROUPED_COLUMNS
        </code>
        )
      </h4>
      <p>
        This array demonstrates{' '}
        <span className="font-bold">grouped columns</span>, where multiple
        columns are nested under a common header.
      </p>
      <h5 className="my-2 font-medium">a. Group Example</h5>
      <CodeViewer codeBlock={groupExample} language="tsx" />
      <ul>
        <li>
          Groups the "First Name"; and "Last Name" columns under a common "Name"
          header and footer.
        </li>
      </ul>
      <h5 className="my-2 font-medium">b. Info Group</h5>
      <CodeViewer codeBlock={infoGroup} language="tsx" />
      <ul className="list-disc pl-6">
        <li>
          Groups additional information columns like "Date of Birth", "Country",
          and "Phone" under an "Info" header.
        </li>
      </ul>
      <div className="divider"></div>
      <h4 className="text-lg font-medium my-2">
        6. Alternative Commented Code
      </h4>
      <p>
        The commented sections demonstrate an alternative way of defining
        columns without using the{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          columnHelper
        </code>
        . While functional, this approach can be less concise and harder to
        manage.
      </p>
      <div className="divider"></div>
      <h3 className="text-lg font-medium my-2">Purpose of the Code</h3>
      <ol className="list-decimal list-inside">
        <li>
          <span className="font-bold">Defines Columns</span>:
          <ul className="list-disc pl-6">
            <li>Adds static and dynamic (select) columns.</li>
            <li>Supports grouped columns for hierarchical table structures.</li>
          </ul>
        </li>
        <li>
          <span className="font-bold">Improves Readability</span>:
          <ul className="list-disc pl-6">
            <li>
              Uses{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                createColumnHelper
              </code>{' '}
              for a clean and type-safe way to manage column configurations.
            </li>
          </ul>
        </li>
        <li>
          <span className="font-bold">Custom Behavior</span>:
          <ul className="list-disc pl-6">
            <li>Integrates features like date formatting and row selection.</li>
          </ul>
        </li>
      </ol>
      <div className="divider"></div>
      <h3 className="text-lg font-medium my-2">
        What is{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          columnHelper.accessor('id', {'{....}'});
        </code>
      </h3>
      <CodeViewer codeBlock={dataColumnCode} language="tsx" />
      <p>
        The{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          columnHelper.accessor
        </code>{' '}
        method is used to create a column that directly maps to a property (
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          id
        </code>
        ) in the data object. It specifies how the table should display, filter,
        and interact with this column.
      </p>
      <div className="divider"></div>
      <h3 className="text-lg font-medium my-2">1. Code Breakdown</h3>
      <h4 className="text-lg font-medium my-2">
        a.{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          accessor('id', {'{....}'})
        </code>
      </h4>
      <ul className="list-disc pl-6">
        <li>
          <span className="font-bold">Purpose</span>: Maps the column to the{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            id
          </code>{' '}
          property in the data object.{' '}
          <ul className="list-disc pl-6">
            <li>
              Each row's{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                id
              </code>{' '}
              value will populate this column.
            </li>
            <li>
              For example, if the data object is{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                {"{ id: 1, first_name: 'John'}"}
              </code>
              , the column will display{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                1
              </code>{' '}
              for the{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                id
              </code>{' '}
              field.
            </li>
          </ul>
        </li>
      </ul>
      <div className="divider"></div>
      <h4 className="text-lg font-medium my-2">
        b.{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          header: 'Id'
        </code>
      </h4>
      <ul className="list-disc pl-6">
        <li>
          <span className="font-bold">Purpose</span>: Defines the text displayed
          in the table header for this column.
          <ul className="list-disc pl-6">
            <li>
              In this case, the column header will display{' '}
              <span className="font-bold">'Id'</span>.
            </li>
          </ul>
        </li>
      </ul>
      <div className="divider"></div>

      <h4 className="text-lg font-medium my-2">
        c.{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          footer: 'Id'
        </code>
      </h4>
      <ul className="list-disc pl-6">
        <li>
          <span className="font-bold">Purpose</span>: Specifies the text
          displayed in the table footer for this column.
          <ul className="list-disc pl-6">
            <li>
              Like the header, it will show{' '}
              <span className="font-bold">'Id'</span>.
            </li>
          </ul>
        </li>
      </ul>
      <div className="divider"></div>
      <h4 className="text-lg font-medium my-2">
        d.{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          enableColumnFilter: false
        </code>
      </h4>
      <ul className="list-disc pl-6">
        <li>
          <span className="font-bold">Purpose</span>: Disables filtering for
          this column.
          <ul className="list-disc pl-6">
            <li>
              By default, columns can often have filtering enabled (if the table
              supports it). Setting this to{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                false
              </code>{' '}
              means users cannot filter rows based on the{' '}
              <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
                id
              </code>{' '}
              column.
            </li>
          </ul>
        </li>
      </ul>
      <div className="divider"></div>

      <h3 className="text-lg font-medium my-2">3. How It Works</h3>
      <p>When the table renders:</p>
      <ul className="list-disc pl-6">
        <li>
          The <span className="font-bold">header</span> will display{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            'Id'
          </code>
          .
        </li>
        <li>
          The <span className="font-bold">footer</span> will also display{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            'Id'
          </code>
          .
        </li>
        <li>
          Each cell in this column will show the value of the{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            id
          </code>{' '}
          field from the data object for the corresponding row.
        </li>
        <li>
          <span className="font-bold">Filtering</span> is disabled, meaning this
          column won't appear in any filter-related UI or logic.
        </li>
      </ul>
      <div className="divider"></div>
      <h3 className="text-lg font-medium my-2">4. Example Data</h3>
      <p>Suppose the data looks like this:</p>
      <CodeViewer codeBlock={exampleData} language="tsx" />
      <p>The 'Id' column will display:</p>
      <CodeViewer codeBlock={idColumnWillDisplay} language="yaml" />
      <div className="divider"></div>
      <h3 className="text-lg font-medium my-2">
        5. Why Use{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          enableColumnFilter: false
        </code>
        ?
      </h3>
      <p>
        In many cases, certain columns (like{' '}
        <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
          id
        </code>
        ) are used primarily for identification and may not need filtering. For
        instance:
      </p>
      <ul className="list-disc pl-6">
        <li>
          Filtering on{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            id
          </code>{' '}
          may not provide meaningful results for users.
        </li>
        <li>
          Disabling filtering can improve performance by reducing unnecessary
          processing.
        </li>
      </ul>
      <div className="divider"></div>
      <h3 className="text-lg font-medium my-2">6. Summary</h3>
      <p>This snippet:</p>
      <ol className="list-decimal list-inside">
        <li>
          Maps a column to the{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            id
          </code>{' '}
          property in the data.
        </li>
        <li>Provides a header and footer for the column.</li>
        <li>
          Disables filtering for the{' '}
          <code className="font-bold font-jetbrains-mono bg-base-300 p-1 rounded-md">
            id
          </code>{' '}
          column.
        </li>
      </ol>
    </div>
  );
}
