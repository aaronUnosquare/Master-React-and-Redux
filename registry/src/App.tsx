import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./pages/Root";
import HomePage from "./pages/home/HomePage";
import homeLoader from "./pages/home/homeLoader";
import SearchPage from "./pages/search/SearchPage";
import searchLoader from "./pages/search/searchLoader";
import DetailsPage from "./pages/details/DetailsPage";
import detailsLoader from "./pages/details/detailsLoader";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <HomePage />,
        loader: homeLoader,
        HydrateFallback: () => <div>Loading...</div>,
      },
      {
        path: "/search",
        element: <SearchPage />,
        loader: searchLoader,
        HydrateFallback: () => <div>Loading...</div>,
      },
      {
        path: "/packages/:name",
        element: <DetailsPage />,
        loader: detailsLoader,
        HydrateFallback: () => <div>Loading...</div>,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
