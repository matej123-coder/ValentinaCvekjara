import { Navigation, Pagination, Autoplay } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "swiper/css/effect-fade";

export default function SwiperComponent() {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay, EffectFade]}
      spaceBetween={0}
      slidesPerView={1}
      effect="fade"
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
            <div className="content align-center">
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
            <div className="content align-center">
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
export const SwiperBigImageComponent = () => {
  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      navigation={{
        nextEl: ".custom-button-next",
        prevEl: ".custom-button-prev",
      }}
      spaceBetween={0}
      slidesPerView={1}
      speed={1500}
      loop={true}
      className="swiper-big-image"
    >
      {[1, 2, 3, 4].map((index) => (
        <SwiperSlide>
          <div className="big-image">
            <img
              src={`/public/swiper-big-${index}.jpg`}
              alt="Birthday Flowers"
            />
          </div>
        </SwiperSlide>
      ))}
      <div className="arrow-container">
        <div className="custom-button-prev">
          <img src="/src/assets/arrow-left.svg" alt="Previous" />
        </div>
        <div className="custom-button-next">
          <img src="/src/assets/arrow-right.svg" alt="Next" />
        </div>
      </div>
    </Swiper>
  );
};
