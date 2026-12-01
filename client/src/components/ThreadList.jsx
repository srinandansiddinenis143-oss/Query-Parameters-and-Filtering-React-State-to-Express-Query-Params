import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getThreads } from "../services/threads.service";
import { useDebounce } from "../hooks/useDebounce";
import SearchBar from "./SearchBar.jsx";
import SortDropdown from "./SortDropdown.jsx";

export default function ThreadList() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  // Only the search is debounced: one request per typing pause.
  // The sort refetches immediately.
  const debouncedSearch = useDebounce(search, 300);

  const { data, isPending, isError, error, isFetching } = useQuery({
    // Each search + sort combination gets its own cache entry.
    queryKey: ["threads", { search: debouncedSearch, sort }],
    queryFn: ({ queryKey }) => getThreads(queryKey[1]),
    // Keep showing the previous list while the next one loads.
    placeholderData: keepPreviousData,
  });

  return (
    <div>
      <div className="filters">
        <SearchBar value={search} onChange={setSearch} />
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      {isError && <p className="err">Error: {error.message}</p>}

      {isPending ? (
        <p>Loading threads…</p>
      ) : (
        <ul className="threads" style={{ opacity: isFetching ? 0.6 : 1 }}>
          {data.length === 0 && <li className="card">No threads match your search.</li>}
          {data.map((t) => (
            <li className="card" key={t.id}>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
