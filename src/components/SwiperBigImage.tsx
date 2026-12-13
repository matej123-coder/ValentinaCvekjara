import { SwiperBigImageComponent } from "./Swiper";

export const SwiperBigImage = () => {
  return (
    <section>
      <div className="container-section">
        <div className="row-column">
          <div className="italic-title">
            <div className="italic-subtitle">
              <p>making bouquets with passion</p>
            </div>
            <div className="italic-title-header">
              <h3>Birthday Flowers for Mom</h3>
            </div>
          </div>
          <SwiperBigImageComponent />
          <div className="italic-title container-padding--t row-column ">
            <div className="italic-title-header">
              <h3>
                We’ve Unlimited Flower <br />
                Collections
              </h3>
            </div>
            <div className="paragraph-col padding-text--b">
              <p>
                We are Flower Shop committed to offering only the finest floral
                arrangements and gifts, backed by service that is friendly and
                prompt.
              </p>
            </div>
            <div className="btn-wrapper ">
              <a href="/gallery" className="btn-primary small-button">
                See Gallery
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
