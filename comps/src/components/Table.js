import { useState } from "react";
import classnames from "classnames";
import {
  BiSolidSortAlt,
  BiSolidDownArrow,
  BiSolidUpArrow,
} from "react-icons/bi";
import PropTypes from "prop-types";
import useSort from "../hooks/useSort";

Table.propTypes = {
  data: PropTypes.array.isRequired,
  config: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      render: PropTypes.func.isRequired,
    })
  ).isRequired,
  keyFn: PropTypes.func.isRequired,
};
function Table({ data, config, keyFn }) {
  const { sortedData, sortConfig, handleSort } = useSort(data);

  const renderedIcons = (column) => {
    if (!column.sortable) return null;

    const { sortValue, sortDirection } = sortConfig;
    if (sortValue !== column.label.toLowerCase()) return <BiSolidSortAlt />;

    return sortDirection === "asc" ? <BiSolidUpArrow /> : <BiSolidDownArrow />;
  };

  const headers = config.map((column) => (
    <th
      key={column.label}
      onClick={() => handleSort(column)}
      className={classnames({
        "cursor-pointer flex flex-row items-center gap-1": column.sortable,
      })}
    >
      {renderedIcons(column)}
      {column.label}
    </th>
  ));

  const renderedRows = sortedData.map((rowData) => {
    const renderedCells = config.map((column) => (
      <td key={column.label} className="p-3">
        {column.render(rowData)}
      </td>
    ));

    return (
      <tr key={keyFn(rowData)} className="border-b">
        {renderedCells}
      </tr>
    );
  });

  return (
    <table className="table-auto border-spacing-2">
      <thead>
        <tr className="border-b-2">{headers}</tr>
      </thead>
      <tbody>{renderedRows}</tbody>
    </table>
  );
}

export default Table;
