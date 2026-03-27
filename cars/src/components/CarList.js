import classnames from "classnames";
import { createSelector } from "@reduxjs/toolkit";
import { useSelector, useDispatch } from "react-redux";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { removeCar } from "../store";

const memoizedCars = createSelector(
  [(state) => state.cars.data, (state) => state.cars.searchTerm],
  (data, searchTerm) =>
    data.filter((car) =>
      car.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
);

function CarList() {
  const cars = useSelector(memoizedCars);
  const { name } = useSelector((state) => state.form);
  const dispatch = useDispatch();

  const handleCarDelete = (car) => {
    dispatch(removeCar(car.id));
  };

  return (
    <div>
      {cars.map((car) => {
        const isNameMatch =
          name && car.name.toLowerCase().includes(name.toLowerCase());

        return (
          <CarListItem
            key={car.id}
            car={car}
            onRemove={handleCarDelete}
            isHighlighted={isNameMatch}
          ></CarListItem>
        );
      })}
    </div>
  );
}

function CarListItem({ car, onRemove, isHighlighted }) {
  return (
    <div className="card">
      <div className="card-content">
        <div className="content is-flex is-justify-content-space-between is-align-items-center">
          <p
            className={classnames("mb-0 is-size-3", {
              "has-text-weight-bold": isHighlighted,
            })}
          >{`${car.name} $${car.cost}`}</p>
          <button
            className="button is-danger is-medium has-text-white gap-1"
            onClick={() => onRemove(car)}
          >
            <RiDeleteBin6Fill />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default CarList;
