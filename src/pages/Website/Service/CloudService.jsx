import Header from "../../../components/Header/Header";
import wave from "../../../assets/images/services/MaskedWave.png";
import "./service.scss";
import { useTranslation } from "react-i18next";
import LightAnimation from "../../../components/LightAnimation/LightAnimation";
import video from "../../../assets/videos/cloud.mp4";
import ArticleStructuredData from "../../../components/ArticleStructuredData/ArticleStructuredData";
import { Helmet } from "react-helmet";
import cloud from "../../../components/ServicesSlider/svg/cloud.svg";
import PatternOne from "../../../assets/images/Integration/ShapeOne.svg";
import PatternTwo from "../../../assets/images/Integration/shapetwo.svg";
import Button from '../../../components/Button/Button'

const CloudService = () => {
  const { t } = useTranslation("cloudService");
  document.title =
    document.documentElement.lang === "ar"
      ? "كلاود كول سنتر | KeyTime"
      : "KeyTime | Cloud Call Center";

  return (
    <div className="wrapper">
      <ArticleStructuredData
        title=" Cloud Service"
        description="leverage advanced cloud-based technology to provide scalable, flexible, and cost-effective communication solutions. This eliminates the need for physical infrastructure, offering businesses streamlined operations."
        type="Service"
      />
      <Helmet>
        <meta
          name="title"
          content={
            document.documentElement.lang === "ar"
              ? "كلاود كول سنتر | KeyTime"
              : "KeyTime | Cloud Call Center"
          }
        />
        <meta
          name="description"
          content={
            document.documentElement.lang === "ar"
              ? "تحسين خدمة العملاء عبر حلول فعالة من خدمة الكلاود كول سنتر للتواصل و الدعم السلس."
              : "Optimize customer service with scalable cloud-based solutions for seamless communication and support."
          }
        />
      </Helmet>
      <div className="wrapper__container">
        <div className="service">
          <Header video={video} />
          <h1 className="d-flex gap-3 justify-content-center">
            <img src={cloud} alt="" />
            <span>{t("title")}</span>
          </h1>
          <img src={PatternOne} alt="" />
          <img src={PatternTwo} alt="" />
          <article>
            <p>{t("descOne")}</p>
            <p>{t("descTwo")}</p>
            <p>{t("descThree")} </p>
            <p>{t("P1")}</p>
            <p>{t("P2")}</p>
            <p>{t("P3")}</p>
            <p>{t("P4")}</p>
            <p>{t("P5")}</p>
            <p>{t("descFour")}</p>
            <p>{t("P6")}</p>
            <p>{t("P7")}</p>
            <p>{t("P8")}</p>
          </article>
          <div className="moving-text">{t("title")}</div>
          <div className="service__animation">
            <img src={wave} alt="" />
            <LightAnimation />
            <section className="service__benefits">
              <h3>{t("Keybenefits")}</h3>
              <ul>
                <li> {t("Scalability")}</li>
                <li> {t("Cost-Effectiveness")}</li>
                <li> {t("Advanced")}</li>
                <li> {t("Enhanced")}</li>
                <li> {t("Multi-Channel")}</li>
                <li> {t("IntegrationCapabilities")}</li>
                <li> {t("Disaster")}</li>
              </ul>
            </section>
            <section className="service__keyServices">
              <h3>{t("KeySERVICES")}</h3>
              <ul>
                <li>{t("VirtualCallCenters")}</li>
                <li>{t("AutomaticCallDistribution")}</li>
                <li>{t("InteractiveVoiceResponse")}</li>
                <li>{t("CallRecordingAndAnalytics")}</li>
                <li>{t("RealTime")}</li>
              </ul>
            </section>
          </div>
          <Button text={t('Requesttheservice')} url='/contact-us' />
        </div>
      </div>
    </div>
  );
};

export default CloudService;
