const Footer = () => {
  return (
    <footer>
      <div className="container-section bg-section-color footer-padding">
        <div className="row-column">
          <a href="#">
            <div className="footer-logo">
              <img src="../public/logo_footer.png" alt="Vale Cvekjara" />
            </div>
          </a>
          <div
            className="paragraph-col padding-text--b"
            style={{ fontSize: 17 }}
          >
            <p>
              Flowers always make people better, happier, they are sunshine and
              medicine for the soul.
            </p>
          </div>
          <div className="btn-wrapper">
            <a href="/contact" className="btn-primary">
              Contact Us
            </a>
          </div>
          <div className="web-info">
            <a className="privacy-info" href="/privacy-policy">
              <span>Privacy Policy </span>
            </a>
            <span className="policy-info">
              / All Rights Reserved © 2026 Vale Cvekjarnica /
            </span>
            <span className="policy-info"> Web By MMDesign</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
