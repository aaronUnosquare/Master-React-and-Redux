import { CarForm, CarSearch, CarList, CarValue } from "./components";

function App() {
  return (
    <div className="container my-6">
      <div className="is-flex is-flex-direction-column gap-8">
        <CarForm />
        <CarSearch />
        <CarList />
        <CarValue />
      </div>
    </div>
  );
}

export default App;
