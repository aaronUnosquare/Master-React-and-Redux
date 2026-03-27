import { BiSolidSortAlt } from "react-icons/bi";
import Table from "../components/Table";

function TablePage() {
  const Fruits = [
    { name: "Orange", color: "bg-orange-500", score: 5 },
    { name: "Apple", color: "bg-red-500", score: 3 },
    { name: "Lemon", color: "bg-yellow-500", score: 1 },
    { name: "Lime", color: "bg-green-500", score: 4 },
    { name: "Banana", color: "bg-yellow-300", score: 2 },
  ];

  const config = [
    {
      label: "Name",
      render: (item) => item.name,
      icon: <BiSolidSortAlt />,
      sortable: true,
    },
    {
      label: "Color",
      render: (item) => <div className={`p-3 m-2 ${item.color}`} />,
    },
    {
      label: "Score",
      render: (item) => item.score,
      icon: <BiSolidSortAlt />,
      sortable: true,
      header: () => <th className="bg-red-500">Score</th>,
    },
    {
      label: "Score Squared",
      render: (item) => item.score * item.score,
    },
  ];

  const keyFn = (item) => item.name;

  return (
    <div>
      <Table data={Fruits} config={config} keyFn={keyFn} />
    </div>
  );
}

export default TablePage;
