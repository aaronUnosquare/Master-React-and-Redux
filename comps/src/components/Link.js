import classnames from "classnames";
import useNavigation from "../hooks/useNavigation";
import PropTypes from "prop-types";

const Link = ({ to, children, className, activeClassName }) => {
  const { navigate, currentPath } = useNavigation();

  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey) {
      return;
    }

    event.preventDefault();
    navigate(to);
  };

  const classes = classnames(
    "text-blue-500",
    className,
    currentPath === to && activeClassName
  );

  return (
    <a onClick={handleClick} href={to} className={classes}>
      {children}
    </a>
  );
};

Link.propTypes = {
  to: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  activeClassName: PropTypes.string,
};

export default Link;
