import { useDebounce } from "@uidotdev/usehooks";
import { Dispatch, SetStateAction, useEffect, useState } from "react";

type GlobalFilterProps = {
  setFilter: Dispatch<SetStateAction<string>>;
};
function GlobalFilter({ setFilter }: GlobalFilterProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  useEffect(() => {
    setFilter(debouncedSearchTerm);
  }, [debouncedSearchTerm, setFilter]);
  return (
    <input
      type="text"
      value={searchTerm || ""}
      className="input input-bordered w-full"
      placeholder="Search"
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}

export default GlobalFilter;
