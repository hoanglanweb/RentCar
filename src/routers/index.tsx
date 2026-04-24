import { createBrowserRouter } from "react-router-dom";
import Main from "../pages/Main";
import ConsignCarForm from "../pages/ConsignCarForm";
import rootlayout from "../rootlayout";
import RentCarListDetail from "../pages/Products/RentCarListDetail";
import RentCarList from "../pages/Products/RentCarList";
import Cart from "../pages/cart";
import Login from "../pages/login";
import Register from "../pages/register";
import NotFound from "../components/404notfound";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: rootlayout,
        children: [
            { index: true, Component: Main },

            { path: "ConsignCarForm", Component: ConsignCarForm },

            //?: LIST
            { path: "rentcar", Component: RentCarList },

            //?: DETAIL (QUAN TRỌNG)
            { path: "cars/:id", Component: RentCarListDetail },
            { path: "cart", Component: Cart },

            //?: LOGIN & REGISTER
            { path: "login", Component: Login },

            { path: "register", Component: Register },

        ],
    },

    {
        path: "*",
        Component: () => <>
            <NotFound />
        </>,
    },
]);