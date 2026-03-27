import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";

const memoizedTotalCost = createSelector(
  [(state) => state.cars.data, (state) => state.cars.searchTerm],
  (data, searchTerm) => {
    const filteredCars = data.filter((car) =>
      car.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return filteredCars.reduce((acc, car) => acc + car.cost, 0);
  }
);

function CarValue() {
  const totalCost = useSelector(memoizedTotalCost);

  return (
    <div className="is-flex is-justify-content-end">
      <p className="is-size-5 has-text-weight-bold is-uppercase">
        Cars Value:{" "}
        {Intl.NumberFormat("es-MX", {
          style: "currency",
          currency: "MXN",
        }).format(totalCost)}
      </p>
    </div>
  );
}

export default CarValue;
