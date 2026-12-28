import Follow from "../components/Follow";
import OneImageSection from "../components/OneImageSection";
import SwiperComponent from "../components/Swiper";
import { SwiperBigImage } from "../components/SwiperBigImage";
import TwoImageSection from "../components/TwoImageSection";

function Home() {
  return (
    <>
      <SwiperComponent />
      <TwoImageSection />
      <SwiperBigImage />
      <OneImageSection />
      <Follow />
    </>
  );
}

export default Home;
