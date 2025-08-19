import Header from "../../../components/Header/Header";
import { useTranslation } from "react-i18next";
import img from "../../../assets/images/home/Imgbg.png";

import './Contact.-us.scss'
import Contact from "../../../components/Contact/Contact";

const ContactUS = () => {
    const { t } = useTranslation('home');
    document.title = document.documentElement.lang === "ar" ? ' تواصل معنا | Keytime ' : 'KeyTime | CONTACT US '

    return (
        <div className="wrapper">
            <div className="wrapper__container">
                <div className="contact-us">
                    <Header bgImg={img} />
                    <h1>{t('contactTitle')}</h1>
                    <h2 className="text-center">{t("footerTitle")}</h2>
                    <div className="contact-us__content">
                        <Contact />
                        <div className="map">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d55230043.235838465!2d-12.97097!3d32.339399!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f0175b38200a1%3A0x9cf110d5cb2fb158!2sKey%20Time!5e0!3m2!1sar!2sae!4v1714310543473!5m2!1sar!2sae" width="600" height="550" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUS;
