import FrontendLayout from "./layout/FrontendLayout";
import Cart from "./views/front/Cart";
import Home from "./views/front/Home";
import NotFound from "./views/front/NotFound";
import Products from "./views/front/Products";
import SingleProduct from "./views/front/SingleProduct";

const routes = [
  {
    path: "/",
    element: <FrontendLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "product",
        element: <Products />,
      },
      {
        path: "product/:id",
        element: <SingleProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
