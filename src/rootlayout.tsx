import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/Header";
import FooterRental from "./components/FooterRental";

export default function Root() {
    const location = useLocation();
    const hideLayout = ["/login", "/register"];
    const showHideLayouts = hideLayout.includes(location.pathname)
    return (
        <>
            {!showHideLayouts && <Header />}

            <main>
                <Outlet />
            </main>

            {!showHideLayouts && <FooterRental />}
        </>
    )
}