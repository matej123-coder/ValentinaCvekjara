// import Swiper core and required modules
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "swiper/css/effect-fade";

export default function SwiperComponent() {
  return (
    <Swiper
      // install Swiper modules
      modules={[Navigation, Pagination, Autoplay, EffectFade]}
      spaceBetween={0}
      slidesPerView={1}
      effect="fade"
      fadeEffect={{
        crossFade: true,
      }}
      speed={1500}
      loop={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      navigation
      className="hero-swiper"
    >
      <SwiperSlide>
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
      </SwiperSlide>
      <SwiperSlide>
        <div className="hero-container">
          <div className="hero-image">
            <img src="/public/slider-2.jpg" alt="" />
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
      </SwiperSlide>
      ...
    </Swiper>
  );
}
