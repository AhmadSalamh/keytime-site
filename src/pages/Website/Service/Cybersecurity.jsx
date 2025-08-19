import Header from "../../../components/Header/Header";
// import shapeOne from "../../../assets/images/who-we-are/Shape.png";
// import shapeTwo from "../../../assets/images/who-we-are/Shape2.png";
import video from "../../../assets/videos/Cybersecurity.mp4";
import cloud from "../../../components/ServicesSlider/svg/CYBERSECURITY.svg";
import PatternOne from "../../../assets/images/Integration/ShapeOne.svg";
import PatternTwo from "../../../assets/images/Integration/shapetwo.svg";
import "./service.scss";
import { useTranslation } from "react-i18next";
import LightAnimation from "../../../components/LightAnimation/LightAnimation";
import ArticleStructuredData from "../../../components/ArticleStructuredData/ArticleStructuredData";
import { Helmet } from "react-helmet";
import Button from '../../../components/Button/Button'


const Cybersecurity = () => {
  const { t } = useTranslation("Cybersecurity");
  document.title = document.documentElement.lang === "ar"
    ? "الأمن السيبرانى | KeyTime"
    : "KeyTime | Cybersecurity";
  return (
    <div className="wrapper">
      <ArticleStructuredData
        title=" cybersecurity"
        description="is instrumental in ensuring the success of businesses by safeguarding their  digital assets, sensitive information, and operations from malicious threats "
        type="Service"
      />
      <Helmet>
        <meta
          name="title"
          content={
            document.documentElement.lang === "ar"
              ? "الأمن السيبرانى | KeyTime"
              : "KeyTime | Cybersecurity"
          }
        />
        <meta
          name="description"
          content={
            document.documentElement.lang === "ar"
              ? "حماية البيانات والعمليات القيمة مع تدابير الأمن السيبراني الشاملة."
              : "Protect valuable data and operations with comprehensive cybersecurity measures."
          }
        />
      </Helmet>
      <div className="wrapper__container">
        <div className="service">
          <Header video={video} />
          <h1 className="d-flex gap-3 justify-content-center">
            <span>{t("title")}</span>
          </h1>
          <img src={PatternOne} alt="" />
          <img src={PatternTwo} alt="" />
          <article>
            <p>{t("descOne")}</p>
            <p>{t("descTwo")}</p>
            <p>{t("descThree")} </p>
            <p>{t("descFour")}</p>
          </article>

          <div className="service__animation">
            <LightAnimation />
            <section className="service__benefits">
              <h3>{t("Keybenefits")}</h3>
              <ul>
                <li> {t("Enhanced Data Protection")}</li>
                <li> {t("Safeguarding Digital Assets")}</li>
                <li> {t("Mitigating Financial Risks")}</li>
                <li> {t("Preserving Reputational Integrity")}</li>
                <li> {t("Ensuring Operational Continuity")}</li>
                <li> {t("Fostering Trust and Confidence")}</li>
                <li> {t("Proactive Risk Management")}</li>
                <li> {t("Improved Regulatory Compliance")}</li>
                <li> {t("Strengthening Resilience")}</li>
                <li> {t("Securing Confidentiality")}</li>
              </ul>
            </section>
            <section className="service__keyServices">
              <h3>{t("KeySERVICES")}</h3>
              {/* <img src={shapeTwo} alt="" /> */}
              <ul>
                <li>{t("Threat Mitigation")}</li>
                <li>{t("Firewall Implementation")}</li>
                <li>{t("Regulatory Compliance")}</li>
                <li>{t("Intrusion Detection and Prevention Systems")}</li>
                <li>{t("Endpoint Protection")}</li>
                <li>{t("Business Continuity")}</li>
                <li>{t("Data Protection")}</li>
              </ul>
            </section>
          </div>
          <Button text={t('Requesttheservice')} url='/contact-us' />

        </div>
      </div>
    </div>
  );
};

export default Cybersecurity;
