const OneImageSection = () => {
  return (
    <section className="section-padding ">
      <div className="container-section ">
        <div className="row no-wrap column">
          <div className="italic-title">
            <div className="content-header">
              <h3>
                Love and beauty <br />
                are in the air
              </h3>
            </div>
            <div className="paragraph-col padding-text--b">
              <p>
                Flowers always make people better, happier, and more helpful;
                they are sunshine, food and medicine for the soul.
              </p>
            </div>
            <div className="btn-wrapper ">
              <a href="/gallery" className="btn-primary small-button">
                See Services
              </a>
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
