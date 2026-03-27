import PropTypes from "prop-types";
import classnames from "classnames";
import { twMerge } from "tailwind-merge";
import "./styles.css";

Dropdown.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    })
  ).isRequired,
  onChange: PropTypes.func.isRequired,
};
function Dropdown({ options, onChange, ...rest }) {
  const handleChange = (event) => {
    onChange(event.target.value);
  };

  return (
    <select
      className={twMerge(
        classnames(
          rest.className,
          "py-2 pl-3 pr-10 border border-[#D7D9E0] rounded-md text-lg text-[#2E333D] bg-[#FDFDFD] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-blue-500 cursor-pointer appearance-none relative",
          "custom-select"
        )
      )}
      onChange={handleChange}
    >
      <option value="">Select an option</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default Dropdown;
