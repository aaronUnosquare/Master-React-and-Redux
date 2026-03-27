import { useMemo, useState } from "react";
import PropTypes from "prop-types";

useSort.propTypes = {
  data: PropTypes.array.isRequired,
  config: PropTypes.shape({
    sortValue: PropTypes.string.isRequired,
    sortDirection: PropTypes.string.isRequired,
  }).isRequired,
};

function useSort(data, config) {
  const [sortConfig, setSortConfig] = useState(
    config || {
      sortValue: null,
      sortDirection: null,
    }
  );

  const sortedData = useMemo(() => {
    if (!sortConfig || !sortConfig.sortValue || !sortConfig.sortDirection)
      return data;

    const { sortValue, sortDirection } = sortConfig;
    const direction = sortDirection === "asc" ? 1 : -1;

    return data.toSorted((a, b) =>
      a[sortValue] > b[sortValue] ? direction : -direction
    );
  }, [data, sortConfig]);

  const handleSort = (column) => {
    if (!column.sortable) return;

    setSortConfig((prevConfig) => {
      const isSameColumn = prevConfig.sortValue === column.label.toLowerCase();

      if (isSameColumn && prevConfig.sortDirection === "desc") {
        return {
          sortValue: null,
          sortDirection: null,
        };
      }

      const newDirection =
        isSameColumn && prevConfig.sortDirection === "asc" ? "desc" : "asc";

      return {
        sortValue: column.label.toLowerCase(),
        sortDirection: newDirection,
      };
    });
  };

  return { sortedData, sortConfig, handleSort };
}

export default useSort;
