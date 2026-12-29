import { useEffect, useState } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // Use a gap between thresholds (e.g., shrink at 80px, expand at 20px)
      setIsScrolled((prev) => {
        if (!prev && currentScroll > 40) return true;
        if (prev && currentScroll < 20) return false;
        return prev;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const closeMenu = () => setIsMenuOpen(false);
  return (
    <header className="header">
      <div className={`navbar-container ${isScrolled ? "scrolled" : ""}`}>
        <a href="/" onClick={closeMenu}>
          <div className="logo">
            <img src="/logo.png" alt="Vale Cvekjara" />
          </div>
        </a>

        {/* Desktop navigation */}
        <div className="nav-list desktop-nav">
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about-us">About Us</a>
            </li>
            <li>
              <a href="/our-services">Our Services</a>
            </li>
            <li>
              <a href="/our-services">Gallery</a>
            </li>
          </ul>
        </div>

        <div className="btn-wrapper desktop-btn">
          <a href="/about-us" className="btn-primary">
            Contact
          </a>
        </div>
        <button
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu ${isMenuOpen ? "open" : ""}`}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <nav className="mobile-nav">
          <ul>
            <li>
              <a href="/" onClick={closeMenu}>
                Home
              </a>
            </li>
            <li>
              <a href="/about-us" onClick={closeMenu}>
                About Us
              </a>
            </li>
            <li>
              <a href="/our-services" onClick={closeMenu}>
                Our Services
              </a>
            </li>
            <li>
              <a href="/our-services" onClick={closeMenu}>
                Gallery
              </a>
            </li>
            <li>
              <a href="/about-us" onClick={closeMenu}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
