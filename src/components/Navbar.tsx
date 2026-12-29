const Navbar = () => {
  return (
    <header className="header">
      <div className="navbar-container">
        <a href="#">
          <div className="logo">
            <img src="../public/logo.png" alt="Vale Cvekjara" />
          </div>
        </a>
        <div className="nav-list">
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
              <a href="/our-services">Gallery </a>
            </li>
          </ul>
        </div>
        <div className="btn-wrapper">
          <a href="/about-us" className="btn-primary">
            Contact
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
