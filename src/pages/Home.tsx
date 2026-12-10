function Home() {
  return (
    <div className="hero-container">
      <div className="hero-image">
        <img src="/public/slider-1.jpg" alt="" />
      </div>
      <div className="image-content">
        <div className="content">
          <div className="content-subtitle">
            <p>crafting beauty since 1997</p>
          </div>
          <div className="content-header">
            <h2>
              Floristry & Decor <br /> Creative Studio
            </h2>
          </div>
        </div>
        <div className="btn-wrapper ">
          <a href="/about" className="btn-primary small-button">
            Send Flowers
          </a>
        </div>
      </div>
    </div>
  );
}

export default Home;
