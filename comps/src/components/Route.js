import PropTypes from "prop-types";
import useNavigation from "../hooks/useNavigation";

function Route({ path, children }) {
  const { currentPath } = useNavigation();
  return currentPath === path ? children : null;
}

Route.propTypes = {
  path: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default Route;
