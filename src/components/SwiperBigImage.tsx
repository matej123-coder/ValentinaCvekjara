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
          <div className="row no-wrap column container-padding--t ">
            <div className="small-image">
              <img src="../../public/image-left-flower.jpg" alt="" />
            </div>
            <div className="italic-title row-column ">
              <div className="italic-title-header">
                <h3>
                  <span className="macedonian-script">We've unlimited</span>{" "}
                  <br />
                  Collections
                </h3>
              </div>
              <div className="paragraph-col padding-text--b">
                <p>
                  We are Flower Shop committed to offering only the finest
                  floral arrangements and gifts, backed by service that is
                  friendly and prompt.
                </p>
              </div>
              <div className="btn-wrapper ">
                <a href="/gallery" className="btn-primary small-button">
                  See Gallery
                </a>
              </div>
            </div>
            <div className="small-image">
              <img src="../../public/image-right-flower.jpg" alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
