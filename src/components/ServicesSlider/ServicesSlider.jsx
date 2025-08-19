import call from "./svg/call.svg";
import Voip from "./svg/VOIP ICON.svg";
import video from "./svg/Videoconf.svg";
import message from "./svg/message.svg";
import CYBERSECURITY from "./svg/CYBER SECURITY ICON.svg";
import crm from "./svg/crm.svg";
import cloud from "./svg/cloud.svg";
import Digitalmarketingicon from "./svg/Digitalmarketingicon.svg";

import "./ServicesSlider.scss";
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
            detailsAr: <p>  تشغيل مراكز  الاتصال </p>,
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
            detailsAr: <p> اللايف شات والشات بوت</p>,
            buttonLink: "/service/live-chat-and-chatbots",
        }
    ];

    const dataDigitalMarketing = [
        {
            svg: Digitalmarketingicon,
            detailsEn: <p>Digital Marketing</p>,
            detailsAr: <p> حلول التسويق الرقمي  </p>,
            buttonLink: "/service/digital-marketing",
        },
        {
            svg: video,
            detailsEn: <p>Video Conferencing</p>,
            detailsAr: <p> حلول مؤتمرات الفيديو</p>,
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
            detailsAr: <p> حلول الامن السيبراني </p>,
            buttonLink: "/service/Cybersecurity",
        },
    ];

    return (
        <div
            className="ServicesSlider position-relative"
        >
            <h2
                className="services-title"
            >
                {t("services")}
            </h2>
            <div className="container">
                <section>
                    <div className="mySlider" id="slider-1">
                        <div className="row">
                            {dataTelecommunication.map((item) => (
                                <div className="col-3" key={item.buttonLink}>
                                    <Link to={item.buttonLink}>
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
                                            {/* <Link to={item.buttonLink}>{t("ReadMore")}</Link> */}
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>


                    </div>
                </section>

                <section>
                    <div className="mySlider" id="slider-2">
                        <div className="row">
                            {dataDigitalMarketing.map((item) => (
                                <div className="col-3" key={item.id}>
                                    <Link to={item.buttonLink}>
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
                                            {/* <Link to={item.buttonLink}>{t("ReadMore")}</Link> */}
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>
            </div>

        </div>
    );
};

export default ServicesSlider;
