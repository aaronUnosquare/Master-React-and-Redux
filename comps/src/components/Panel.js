import PropTypes from "prop-types";
import classnames from "classnames";
import { twMerge } from "tailwind-merge";

Panel.propTypes = {
  children: PropTypes.node.isRequired,
};

function Panel({ children, ...rest }) {
  return (
    <div
      {...rest}
      className={twMerge(
        classnames("border rounded p-3 shadow bg-white w-full", rest.className)
      )}
    >
      {children}
    </div>
  );
}

export default Panel;
