import { createFileRoute } from '@tanstack/react-router';
import CodeViewer from '../../../components/ui/CodeViewer';

export const Route = createFileRoute('/tanstack-table/column-def/')({
  component: RouteComponent,
});
const code = `import { createColumnHelper } from "@tanstack/react-table";
import { format } from "date-fns";
import IndeterminateCheckbox from "./IndeterminateCheckbox";

type Person = {
  id: number;
  first_name: string;
  last_name: string;
  data_of_birth: string;
  country: string;
  phone: string;
};

const columnHelper = createColumnHelper<Person>();

export const COLUMNS = [
  columnHelper.display({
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
  }),
  columnHelper.accessor("id", {
    header: "Id",
    footer: "Id",
    enableColumnFilter: false,
  }),
  columnHelper.accessor("first_name", {
    header: "First Name",
    footer: "First Name",
  }),
  columnHelper.accessor("last_name", {
    header: "Last Name",
    footer: "Last Name",
  }),
  columnHelper.accessor("data_of_birth", {
    header: "Date of Birth",
    footer: "Date of Birth",
    cell: (info) => {
      return format(new Date(info.getValue() as string), "dd/MM/yyyy");
    },
  }),
  columnHelper.accessor("country", {
    header: "Country",
    footer: "Country",
  }),
  columnHelper.accessor("phone", {
    header: "Phone",
    footer: "Phone",
  }),
];

// export const COLUMNS: ColumnDef<Person>[] = [
//   {
//     id: "select",
//     header: ({ table }) => (
//       <IndeterminateCheckbox
//         {...{
//           checked: table.getIsAllRowsSelected(),
//           indeterminate: table.getIsSomeRowsSelected(),
//           onChange: table.getToggleAllRowsSelectedHandler(),
//         }}
//       />
//     ),
//     cell: ({ row }) => (
//       <div className="px-1">
//         <IndeterminateCheckbox
//           {...{
//             checked: row.getIsSelected(),
//             disabled: !row.getCanSelect(),
//             indeterminate: row.getIsSomeSelected(),
//             onChange: row.getToggleSelectedHandler(),
//           }}
//         />
//       </div>
//     ),
//   },
//   {
//     header: "Id",
//     accessorKey: "id",
//     footer: "Id",
//     enableColumnFilter: false,
//   },
//   {
//     header: "First Name",
//     accessorKey: "first_name",
//     footer: "First Name",
//   },
//   {
//     header: "Last Name",
//     accessorKey: "last_name",
//     footer: "Last Name",
//   },
//   {
//     header: "Date of Birth",
//     accessorKey: "data_of_birth",
//     footer: "Date of Birth",
//     cell: (info) => {
//       return format(new Date(info.getValue() as string), "dd/MM/yyyy");
//     },
//   },
//   {
//     header: "Country",
//     accessorKey: "country",
//     footer: "Country",
//   },
//   {
//     header: "Phone",
//     accessorKey: "phone",
//     footer: "Phone",
//   },
// ];

export const GROUPED_COLUMNS = [
  columnHelper.accessor("id", {
    header: "Id",
    footer: "Id",
  }),
  columnHelper.group({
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
  }),
  columnHelper.group({
    header: "Info",
    footer: "Info",
    columns: [
      columnHelper.accessor("data_of_birth", {
        header: "Date of Birth",
        footer: "Date of Birth",
      }),
      columnHelper.accessor("country", {
        header: "Country",
        footer: "Country",
      }),
      columnHelper.accessor("phone", {
        header: "Phone",
        footer: "Phone",
      }),
    ],
  }),
];

// export const GROUPED_COLUMNS = [
//   {
//     header: "Id",
//     accessorKey: "id",
//     footer: "Id",
//   },
//   {
//     header: "Name",
//     footer: "Name",
//     columns: [
//       {
//         header: "First Name",
//         accessorKey: "first_name",
//         footer: "First Name",
//       },
//       {
//         header: "Last Name",
//         accessorKey: "last_name",
//         footer: "Last Name",
//       },
//     ],
//   },
//   {
//     header: "Info",
//     footer: "Info",
//     columns: [
//       {
//         header: "Date of Birth",
//         accessorKey: "data_of_birth",
//         footer: "Date of Birth",
//       },
//       {
//         header: "Country",
//         accessorKey: "country",
//         footer: "Country",
//       },
//       {
//         header: "Phone",
//         accessorKey: "phone",
//         footer: "Phone",
//       },
//     ],
//   },
// ];
`;
const code2 = `import { HTMLProps, useEffect, useRef } from "react";

function IndeterminateCheckbox({
  indeterminate,
  className = "",
  ...rest
}: { indeterminate?: boolean } & HTMLProps<HTMLInputElement>) {
  const ref = useRef<HTMLInputElement>(null!);

  useEffect(() => {
    if (typeof indeterminate === "boolean") {
      ref.current.indeterminate = !rest.checked && indeterminate;
    }
  }, [ref, indeterminate, rest.checked]);

  return (
    <input
      type="checkbox"
      ref={ref}
      className={className + " cursor-pointer"}
      {...rest}
    />
  );
}
export default IndeterminateCheckbox;`;

function RouteComponent() {
  return (
    <div>
      <h1 className="my-4 text-xl font-bold">Code</h1>
      <CodeViewer codeBlock={code2} language="tsx" />
      <CodeViewer codeBlock={code} language="tsx" />
    </div>
  );
}
