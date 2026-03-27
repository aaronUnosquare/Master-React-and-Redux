import { useDispatch, useSelector } from "react-redux";
import { changeName, changeCost, addCar } from "../store";

function CarForm() {
  const { name, cost } = useSelector((state) => state.form);
  const dispatch = useDispatch();

  const handleChangeName = (e) => {
    dispatch(changeName(e.target.value));
  };

  const handleChangeCost = (e) => {
    const pattern = /^[0-9]*$/;

    if (!pattern.test(e.target.value)) {
      return;
    }

    dispatch(changeCost(parseInt(e.target.value) || ""));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addCar({ name, cost }));
  };

  return (
    <form className="is-flex is-align-items-end gap-3" onSubmit={handleSubmit}>
      <div className="field is-grouped mb-0 is-flex-grow-1">
        <div className="is-flex-grow-1">
          <label className="label is-medium" htmlFor="carName">
            Car Name
          </label>
          <div className="control">
            <input
              name="carName"
              className="input is-medium"
              type="text"
              required
              value={name}
              onChange={handleChangeName}
            />
          </div>
        </div>
        <div className="is-flex-grow-1">
          <label className="label is-medium" htmlFor="carName">
            Car Value
          </label>
          <div className="control">
            <input
              name="carValue"
              className="input is-medium"
              type="number"
              pattern="[0-9]*"
              required
              value={cost}
              onChange={handleChangeCost}
            />
          </div>
        </div>
      </div>
      <div className="field">
        <div className="control">
          <button
            type="submit"
            className="button is-success has-text-white is-medium"
          >
            Submit
          </button>
        </div>
      </div>
    </form>
  );
}

export default CarForm;
