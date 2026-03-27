import { useSelector, useDispatch } from "react-redux";
import { changeSearchTerm } from "../store";

function CarSearch() {
  const { searchTerm } = useSelector((state) => state.cars);
  const dispatch = useDispatch();

  const handleSearchTermChange = (e) => {
    dispatch(changeSearchTerm(e.target.value));
  };

  return (
    <div className="is-flex is-align-items-center is-justify-content-space-between">
      <h1 className="is-size-3 is-uppercase has-text-weight-bold">Cars</h1>
      <div className="field">
        <div className="control">
          <input
            className="input is-medium"
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={handleSearchTermChange}
          />
        </div>
      </div>
    </div>
  );
}

export default CarSearch;
