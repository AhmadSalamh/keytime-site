import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import arrowNext from "../../../assets/images/home/arrow-next.svg";
import arrowPrev from "../../../assets/images/home/arrow-prev.svg";
import "./PartnerSlider.scss";
import { useRef } from "react";

const PartnerSlider = ({ partner, nextButton, prevButton }) => {
  const nextButtonRef = useRef(null);
  const prevButtonRef = useRef(null);

  return (
    <div className="partner-slider position-relative">
      <div className="arrows d-flex flex-lg-column align-items-end">
        <button
          ref={nextButtonRef}
          className={`btn ${nextButton} p-0`}
          style={{ marginInlineEnd: "50px" }}
        >
          <img src={arrowNext} alt=" arrow next icon" />
        </button>
        <button ref={prevButtonRef} className={`btn ${prevButton} p-0`}>
          <img src={arrowPrev} alt=" arrow prev icon" />
        </button>
      </div>
      <div className="mySlider">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={42}
          slidesPerView={1}
          centeredSlides={true}
          loop={true}
          speed={1000}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          onSwiper={(swiper) => {
            nextButtonRef.current.addEventListener("click", () => {
              swiper.slideNext();
            });
            prevButtonRef.current.addEventListener("click", () => {
              swiper.slidePrev();
            });
          }}
          breakpoints={{
            1600: {
              slidesPerView: 5,
            },
            1400: {
              slidesPerView: 4,
            },
            1200: {
              slidesPerView: 3,
            },
            576: {
              slidesPerView: 2,
            },
          }}
        >
          {partner.partner_images.map((img) => (
            <SwiperSlide key={img.id}>
              <div>
                <img src={img.img} alt="" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default PartnerSlider;