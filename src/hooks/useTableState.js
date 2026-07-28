import { useState, useCallback, useMemo } from "react";
import { filterData, sortData, paginate } from "@/lib/utils";

export function useTableState(data, searchKeys = [], initialPageSize = 10) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(initialPageSize);
  const [filters, setFilters] = useState({});

  const handleSort = useCallback((key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }, [sortKey]);

  const handleSearch = useCallback((val) => {
    setSearch(val);
    setPage(1);
  }, []);

  const handleFilter = useCallback((key, val) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
    setPage(1);
  }, []);

  const processedData = useMemo(() => {
    let result = filterData(data, search, searchKeys);
    
    // Apply additional filters
    Object.entries(filters).forEach(([key, val]) => {
      if (val && val !== "all") {
        result = result.filter((item) => {
          const itemVal = item[key];
          if (typeof itemVal === "string") return itemVal.toLowerCase() === val.toLowerCase();
          return itemVal === val;
        });
      }
    });
    
    result = sortData(result, sortKey, sortDir);
    return result;
  }, [data, search, searchKeys, filters, sortKey, sortDir]);

  const paginatedResult = useMemo(() => paginate(processedData, page, pageSize), [processedData, page, pageSize]);

  return {
    search, setSearch: handleSearch,
    sortKey, sortDir, handleSort,
    page, setPage,
    pageSize,
    filters, setFilter: handleFilter,
    data: paginatedResult.data,
    total: paginatedResult.total,
    totalPages: paginatedResult.totalPages,
    currentPage: paginatedResult.currentPage,
  };
}
