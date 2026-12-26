import Follow from "../components/Follow";
import SwiperComponent from "../components/Swiper";
import { SwiperBigImage } from "../components/SwiperBigImage";
import TwoImageSection from "../components/TwoImageSection";

function Home() {
  return (
    <>
      <SwiperComponent />
      <TwoImageSection />
      <SwiperBigImage />
      <Follow />
    </>
  );
}

export default Home;
