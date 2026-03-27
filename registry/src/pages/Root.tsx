import { Outlet } from "react-router";
import Header from "../components/Header";

function Root() {
  return (
    <div className="container mx-auto px-20 mb-10">
      <Header />
      <Outlet />
    </div>
  );
}

export default Root;
