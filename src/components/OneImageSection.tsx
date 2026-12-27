const OneImageSection = () => {
  return (
    <section className="section-padding-b ">
      <div className="container-section bg-section-color container-padding-block">
        <div className="row">
          <div className="content">
            <div className="content-header">
              <h3>
                your one & only <br /> flower shop
              </h3>
            </div>
            <div className="content-subtitle small">
              <p>Crafting beauty since 1997</p>
            </div>
          </div>
          <div className="images">
            <div className="image-wrapper">
              <img src="/public/girls.jpg" alt="Red Flower" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OneImageSection;
