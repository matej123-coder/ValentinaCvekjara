import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Preloader from "../components/Preloader";

function MainLayout() {
  return (
    <div className="web-container">
      <Preloader />
      <Navbar />
      <main className="main-web-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
