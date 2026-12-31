import { Outlet } from "react-router";
import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Preloader from "../components/Preloader";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

function MainLayout() {
  const [isPreloaderActive, setIsPreloaderActive] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis once
  useEffect(() => {
    window.history.scrollRestoration = "manual";

    const lenis = new Lenis({
      autoRaf: true,
      duration: 2,
    });

    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    lenis.scrollTo(0, { immediate: true });

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;

    if (isPreloaderActive) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
  }, [isPreloaderActive]);

  return (
    <div className="web-container">
      <Preloader onComplete={() => setIsPreloaderActive(false)} />

      <Navbar />

      <main className="main-web-content">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
