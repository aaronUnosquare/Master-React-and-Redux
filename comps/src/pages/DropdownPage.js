import { useState } from "react";
import Dropdown2 from "../components/Dropdown/Dropdown2";

const options = [
  { label: "Red", value: "red" },
  { label: "Green", value: "green" },
  { label: "Blue", value: "blue" },
  { label: "Yellow", value: "yellow" },
  { label: "Black", value: "black" },
];

const DropdownPage = () => {
  const [selected, setSelected] = useState(null);

  const handleChange = (value) => {
    console.log(options.find((option) => option.value === value));
    setSelected(value);
  };

  return (
    <div className="flex flex-row gap-3 m-5">
      <Dropdown2 options={options} value={selected} onChange={handleChange} />
    </div>
  );
};

export default DropdownPage;
