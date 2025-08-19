import call from "./svg/call.svg";
import Voip from "./svg/Voip.svg";
import video from "./svg/video.svg";
import message from "./svg/message.svg";
import CYBERSECURITY from "./svg/CYBERSECURITY.svg";
import crm from "./svg/crm.svg";
import cloud from "./svg/cloud.svg";

import webDevelopment from "./svg/webDevelopment.svg";
import design from "./svg/design.svg";
import paid from "./svg/paid.svg";
import seo from "./svg/seo.svg";
import digitalStrategy from "./svg/digitalStrategy.svg";
import content from "./svg/content.svg";
import socail from "./svg/socail.svg";
import account from "./svg/account.svg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import arrowNext from "../../assets/images/home/arrow-next.svg";
import arrowPrev from "../../assets/images/home/arrow-prev.svg";
import "./ServicesSlider.scss";
import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext ";
import { useTranslation } from "react-i18next";

const ServicesSlider = () => {
    const { t } = useTranslation("home");
    const { language } = useLanguage();

    const dataTelecommunication = [
        {
            svg: call,
            detailsEn: (
                <p>
                    Call center <br /> outsourcing
                </p>
            ),
            detailsAr: <p>خدمة مراكز الإتصال  </p>,
            buttonLink: "/service/call-center-outsourcing",
        },
        {
            svg: crm,
            detailsEn: <p>CRM</p>,
            detailsAr: <p> إدارة علاقات العملاء (CRM) </p>,
            buttonLink: "/service/crm-service",
        },
        {
            svg: cloud,
            detailsEn: <p>Cloud call center</p>,
            detailsAr: <p>مركز الإتصال السحابي </p>,
            buttonLink: "/cloud-call-center",
        },
        {
            svg: message,
            detailsEn: <p>Livechat & chatbots</p>,
            detailsAr: <p>الدردشة المباشرة مع الذكاء الإصطناعي </p>,
            buttonLink: "/service/live-chat-and-chatbots",
        },
        {
            svg: video,
            detailsEn: <p>Video Conferencing</p>,
            detailsAr: <p>مؤتمرات الفيديو</p>,
            buttonLink: "/service/video-conferencing",
        },
        {
            svg: Voip,
            detailsEn: <p>VOIP SOLUTIONS</p>,
            detailsAr: <p>VOIP حلول</p>,
            buttonLink: "/service/voip-solutions",
        },
        {
            svg: CYBERSECURITY,
            detailsEn: <p>CYBERSECURITY</p>,
            detailsAr: <p> خدمة الامن السيبراني </p>,
            buttonLink: "/service/Cybersecurity",
        },
    ];

    const dataDigitalMarketing = [
        {
            svg: webDevelopment,
            detailsEn: <p>Web Development</p>,
            detailsAr: <p> تطوير موقع الويب </p>,
            buttonLink: "/service/webdevelopment",
        },
        {
            svg: design,
            detailsEn: <p>Design & Branding</p>,
            detailsAr: <p>  العلامات التجارية و التصميم</p>,
            buttonLink: "/service/marketing",
        },
        {
            svg: paid,
            detailsEn: <p>Paid Ads</p>,
            detailsAr: <p>الإعلانات المدفوعة</p>,
            buttonLink: "/service/paid-advertising",
        },
        {
            svg: seo,
            detailsEn: <p>SEO</p>,
            detailsAr: <p>تحسين محركات البحث </p>,
            buttonLink: "/service/seo",
        },
        {
            svg: digitalStrategy,
            detailsEn: <p>Digital Strategy</p>,
            detailsAr: <p>الإستراتيجية الرقمية</p>,
            buttonLink: "/service/Digital-strategy",
        },
        {
            svg: content,
            detailsEn: <p>Content Creation</p>,
            detailsAr: <p>صناعة المحتوى</p>,
            buttonLink: "/service/content-creation",
        },

        {
            svg: socail,
            detailsEn: <p>Socail Media </p>,
            detailsAr: <p>إدارة وسائل التواصل الإجتماعي </p>,
            buttonLink: "/service/social-media-management",
        },
        {
            svg: account,
            detailsEn: <p>Account Management </p>,
            detailsAr: <p>إدارة حسابات</p>,
            buttonLink: "/service/account-management",
        },
    ];

    const [titlePosition, setTitlePosition] = useState(0);
    const sectionRef = useRef(null); // Reference to the section
    const titleRef = useRef(null); // Reference to the title

    useEffect(() => {
        const handleScroll = () => {
            if (sectionRef.current && titleRef.current) {
                const sectionTop = sectionRef.current.offsetTop;
                const sectionHeight = sectionRef.current.offsetHeight;
                const titleHeight = titleRef.current.offsetHeight;
                const scrollPosition = window.pageYOffset;
                const relativeScroll = scrollPosition - sectionTop;

                // Calculate the maximum title position to prevent it from moving outside the section
                const maxTitlePosition = sectionHeight - titleHeight;

                // Check if the scroll is within the section
                if (
                    scrollPosition >= sectionTop &&
                    scrollPosition <= sectionTop + sectionHeight
                ) {
                    // Limit the title's position to the maximum allowed
                    const newPosition = Math.min(relativeScroll, maxTitlePosition);
                    setTitlePosition(newPosition);
                } else if (scrollPosition < sectionTop) {
                    setTitlePosition(0); // Reset position if above section
                }
                // No need to move the title if the scroll is past the section
            }
            console.log("ssss");
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div
            className="ServicesSlider position-relative"
            id="what"
            ref={sectionRef}
        >
            <h2
                ref={titleRef}
                className="services-title"
                style={{ top: `${titlePosition}px` }}
            >
                {t("services")}
            </h2>
            <section>
                <div className="arrows d-flex flex-xl-column align-items-end align-self-center align-self-end">
                    <button
                        className={`btn custom-next-one  p-0`}
                        style={{ marginInlineEnd: "35px" }}
                    >
                        <img src={arrowNext} alt="arrow next icon  " />
                    </button>
                    <button className={`btn custom-prev-one p-0`} style={{ marginTop: '-22px' }}>
                        <img src={arrowPrev} alt=" arrow prev icon" />
                    </button>
                </div>
                <div className="mySlider" id="slider-1">
                    {/* <h2>{t('Telecommunication')}</h2> */}
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={42}
                        slidesPerView={1}
                        // centeredSlides={true}
                        loop={true}
                        speed={1000}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        navigation={{
                            nextEl: ".custom-next-one",
                            prevEl: ".custom-prev-one",
                        }}
                        breakpoints={{
                            1750: {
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
                        {dataTelecommunication.map((item) => (
                            <SwiperSlide key={item.id}>
                                <span className="boll">
                                    <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="159" height="185" viewBox="0 0 159 185">
                                        <defs>
                                            <filter id="Glow" x="0" y="0" width="159" height="185" filterUnits="userSpaceOnUse">
                                                <feOffset dy="3" input="SourceAlpha" />
                                                <feGaussianBlur stdDeviation="23.5" result="blur" />
                                                <feFlood flood-color="#75f7ff" />
                                                <feComposite operator="in" in2="blur" />
                                            </filter>
                                            <radialGradient id="radial-gradient" cx="0.5" cy="0.5" r="0.5" gradientUnits="objectBoundingBox">
                                                <stop offset="0" stop-color="#fff" />
                                                <stop offset="0.143" stop-color="#fff" />
                                                <stop offset="0.813" stop-color="#adffff" />
                                                <stop offset="1" stop-color="#36fdfd" />
                                            </radialGradient>
                                            <filter id="Ellipse_13" x="45" y="54" width="69" height="69" filterUnits="userSpaceOnUse">
                                                <feOffset input="SourceAlpha" />
                                                <feGaussianBlur stdDeviation="8.5" result="blur-2" />
                                                <feFlood flood-color="#fff" />
                                                <feComposite operator="in" in2="blur-2" />
                                                <feComposite in="SourceGraphic" />
                                            </filter>
                                        </defs>
                                        <g id="glowing-dot" transform="translate(-1272.5 -254.834)">
                                            <g transform="matrix(1, 0, 0, 1, 1272.5, 254.83)" filter="url(#Glow)">
                                                <ellipse id="Glow-2" data-name="Glow" cx="9" cy="22" rx="9" ry="22" transform="translate(70.5 67.5)" fill="#fff" />
                                            </g>
                                            <g transform="matrix(1, 0, 0, 1, 1272.5, 254.83)" filter="url(#Ellipse_13)">
                                                <circle id="Ellipse_13-2" data-name="Ellipse 13" cx="9" cy="9" r="9" transform="translate(70.5 79.5)" fill="url(#radial-gradient)" />
                                            </g>
                                        </g>
                                    </svg>

                                </span>
                                <div>
                                    <img src={item.svg} alt="" />
                                    <p>{language === "ar" ? item.detailsAr : item.detailsEn}</p>
                                    <Link to={item.buttonLink}>{t("ReadMore")}</Link>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </section>

            <section>
                <div className="mySlider" id="slider-2">
                    {/* <h2>{t('Digital Marketing')}</h2> */}
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        spaceBetween={42}
                        slidesPerView={1}
                        // centeredSlides={true}
                        loop={true}
                        speed={1000}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        navigation={{
                            nextEl: ".custom-next-two",
                            prevEl: ".custom-prev-two",
                        }}
                        breakpoints={{
                            1750: {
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
                        {dataDigitalMarketing.map((item) => (
                            <SwiperSlide key={item.id}>
                                <div>
                                    <img src={item.svg} alt="" />
                                    <p>{language === "ar" ? item.detailsAr : item.detailsEn}</p>
                                    <Link to={item.buttonLink}>{t("ReadMore")}</Link>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <div className="arrows d-flex flex-xl-column align-items-end align-self-center align-xl-self-end">
                    <button
                        className={`btn custom-next-two  p-0`}
                        style={{ marginInlineEnd: "35px" }}
                    >
                        <img src={arrowNext} alt=" arrow next icon" />
                    </button>
                    <button className={`btn custom-prev-two p-0`} style={{ marginTop: '-22px' }}>
                        <img src={arrowPrev} alt=" arrow prev icon" />
                    </button>
                </div>
            </section>
        </div>
    );
};

export default ServicesSlider;
