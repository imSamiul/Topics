import { Column } from "@tanstack/react-table";
import { useDebounce } from "@uidotdev/usehooks";
import { useEffect, useState } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ColumnFilter({ column }: { column: Column<any, unknown> }) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  useEffect(() => {
    column.setFilterValue(debouncedSearchTerm);
  }, [debouncedSearchTerm, column]);

  return (
    <div className="flex justify-center items-center gap-2 my-4">
      <input
        type="text"
        value={searchTerm || ""}
        className="input input-bordered input-xs w-full max-w-xs  text-black"
        placeholder="Search"
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}

export default ColumnFilter;
