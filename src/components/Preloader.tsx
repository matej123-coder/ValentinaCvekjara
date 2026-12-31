import { useEffect, useState } from "react";
import { Lottie } from "lottie-react";
import animationData from "../assets/preloader.json";

const PRELOADER_KEY = "preloaderCompletedAt";
const TWO_HOURS = 2 * 60 * 60 * 1000;
interface PreloaderProps {
  onComplete: () => void;
}
const Preloader = ({ onComplete }: PreloaderProps) => {
  const [isExiting, setIsExiting] = useState(false);
  const [isVisible, setIsVisible] = useState(() => {
    const lastCompleted = localStorage.getItem(PRELOADER_KEY);

    if (!lastCompleted) return true;

    return Date.now() - Number(lastCompleted) >= TWO_HOURS;
  });

  const handleComplete = () => {
    localStorage.setItem(PRELOADER_KEY, Date.now().toString());
    setIsExiting(true);
  };
  useEffect(() => {
    if (!isVisible) {
      onComplete();
    }
  }, [isVisible, onComplete]);
  if (!isVisible) return null;

  return (
    <div
      className={`preloader ${isExiting ? "preloader-exit" : ""}`}
      onTransitionEnd={(event) => {
        if (event.propertyName === "transform" && isExiting) {
          setIsVisible(false);
        }
      }}
    >
      {!isExiting && (
        <Lottie
          src={animationData}
          autoplay
          loop={false}
          speed={3.2}
          subscriptions={{
            complete: handleComplete,
          }}
        />
      )}
    </div>
  );
};

export default Preloader;
