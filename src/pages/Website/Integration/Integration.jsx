import Header from "../../../components/Header/Header";
import Video from "../../../assets/videos/integration.mp4";
import PatternOne from "../../../assets/images/Integration/ShapeOne.svg";
import PatternTwo from "../../../assets/images/Integration/shapetwo.svg";
import logo1 from "../../../assets/images/Integration/logo01.svg";
import logo2 from "../../../assets/images/Integration/logo02.svg";
import logo3 from "../../../assets/images/Integration/logo03.svg";
import logo4 from "../../../assets/images/Integration/logo04.svg";
import logo5 from "../../../assets/images/Integration/logo05.jpeg";
import logo6 from "../../../assets/images/Integration/logo06.svg";
import logo8 from "../../../assets/images/Integration/logo08.svg";
import logo9 from "../../../assets/images/Integration/logo09.svg";
import logo10 from "../../../assets/images/Integration/logo10.svg";
import logo11 from "../../../assets/images/Integration/logo11.svg";
import logo12 from "../../../assets/images/Integration/logo12.svg";
import logo13 from "../../../assets/images/Integration/logo13.svg";
import logo14 from "../../../assets/images/Integration/logo14.svg";
import logo15 from "../../../assets/images/Integration/logo15.svg";
import logo16 from "../../../assets/images/Integration/logo16.svg";
import logo17 from "../../../assets/images/Integration/logo17.svg";
import logo18 from "../../../assets/images/Integration/logo18.svg";
import logo19 from "../../../assets/images/Integration/logo19.svg";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import "./Integration.scss";
import WhySection from "../../../components/WhySection/WhySection";

const Integration = () => {
  const { t } = useTranslation("integration")
  document.title = document.documentElement.lang === "ar" ? 'لماذا تختار Keytime ؟ ' : 'KeyTime | Why choose Keytime? '

  return (
    <div className="wrapper">
      <Helmet>
        <meta name="title" content={document.documentElement.lang === "ar" ? 'لماذا تختار Keytime ؟ ' : 'KeyTime | Why choose Keytime? '} />
        <meta name="description" content={document.documentElement.lang === "ar" ? 'قم بتحسين عملك و افتح إمكانيات جديدة عبر دمج خدمات الإتصالات و التسويق.' : `Elevate efficiency and unlock new potentials with streamlined telecom and marketing services integration.`} />
      </Helmet>
      <div className="wrapper__container">
        <div className="integration">
          <Header
            video={Video}
          />
          <img src={PatternOne} alt=" Pattern One" />
          <img src={PatternTwo} alt=" Pattern Two" />
          <section className="integration__content">
            <WhySection isButton={false} />
            <div>
              <article>
                <h1>{t("title")}</h1>
                <p> {t("subTitle")} </p>
              </article>

              <div className="integration__logos">
                <div><img src={logo1} alt="" /></div>
                <div><img src={logo2} alt="" /></div>
                <div><img src={logo3} alt="" /></div>
                <div><img src={logo4} alt="" /></div>
                <div><img width={150} src={logo5} alt="" /></div>
                <div><img src={logo6} alt="" /></div>
                <div><img src={logo8} alt="" /></div>
                <div><img src={logo9} alt="" /></div>
                <div><img src={logo10} alt="" /></div>
                <div><img src={logo11} alt="" /></div>
                <div><img src={logo12} alt="" /></div>
                <div><img src={logo13} alt="" /></div>
                <div><img src={logo14} alt="" /></div>
                <div><img src={logo15} alt="" /></div>
                <div><img src={logo16} alt="" /></div>
                <div><img src={logo17} alt="" /></div>
                <div><img src={logo18} alt="" /></div>
                <div><img src={logo19} alt="" /></div>
              </div>
              <p>
                {t("footer")}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Integration;
