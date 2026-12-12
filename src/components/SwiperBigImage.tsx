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
        </div>
      </div>
    </section>
  );
};
