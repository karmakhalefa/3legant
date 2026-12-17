import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "../slide_img.css";

import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.png";


const slides = [slide1, slide2];

function Slide_Img() {
  const [swiper, setSwiper] = useState(null);

  return (
    <div className="Slide_Img">
      <Swiper
        modules={[Pagination, Autoplay]}
        onSwiper={setSwiper}
        loop
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
      >
        {slides.map((src, i) => (
          <SwiperSlide key={i}>
            <img src={src} alt={`Slide ${i + 1}`} />
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        type="button"
        className="hero-arrow hero-prev"
        onClick={() => swiper?.slidePrev()}
        aria-label="Previous slide"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        className="hero-arrow hero-next"
        onClick={() => swiper?.slideNext()}
        aria-label="Next slide"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

export default HeroSlider;