import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <div className="web-container">
      <Navbar />
      <main className="main-web-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
