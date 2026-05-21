import { Outlet } from "react-router-dom";
import ScrollToTop from "../components/ScrollToTop";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

// Layout base de la aplicación.
export const Layout = () => {
    return (
        <ScrollToTop>
            <div className="app-layout">
                <Navbar />

                <main className="main-content">
                    <Outlet />
                </main>

                <Footer />
            </div>
        </ScrollToTop>
    );
};