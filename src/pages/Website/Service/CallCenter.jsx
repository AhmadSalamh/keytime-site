import Header from "../../../components/Header/Header";
import video from "../../../assets/videos/callCenter.mp4";
import "./service.scss";
import { useTranslation } from "react-i18next";
import LightAnimation from "../../../components/LightAnimation/LightAnimation";
import ArticleStructuredData from "../../../components/ArticleStructuredData/ArticleStructuredData";
import { Helmet } from "react-helmet";
import PatternOne from "../../../assets/images/Integration/ShapeOne.svg";
import PatternTwo from "../../../assets/images/Integration/shapetwo.svg";
import Button from '../../../components/Button/Button'
const CallCenterService = () => {
  const { t } = useTranslation("callcenter");
  document.title = document.documentElement.lang === "ar"
    ? "كول سنتر | KeyTime"
    : "KeyTime | Call Center Outsourcing "

  return (
    <div className="wrapper">
      <ArticleStructuredData
        title="Call Center"
        description="proves instrumental in fostering business growth by enabling companies to concentrate on core functions, boosting efficiency and productivity "
        type="Service"
      />
      <Helmet>
        <meta
          name="title"
          content={
            document.documentElement.lang === "ar"
              ? "كول سنتر | KeyTime"
              : "KeyTime | Call Center Outsourcing "
          }
        />
        <meta
          name="description"
          content={
            document.documentElement.lang === "ar"
              ? "التركيز على المهام الأساسية بينما نتولى دعم العملاء بكفاءة من خلال خدمات المصادر الخارجية الموثوقة."
              : "Focus on core tasks while we handle customer support efficiently with reliable outsourcing services."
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
            <p>{t("descFour")} </p>
            <p>{t("descFive")} </p>
          </article>
          <div className="moving-text">{t("title")}</div>

          <div className="service__animation">
            <LightAnimation />
            <section className="service__benefits">
              <h3>{t("Keybenefits")}</h3>
              <ul>
                <li>{t("CoreCompetencies")}</li>
                <li>{t("CostSavings")}</li>
                <li>{t("AdvancedTechnologiesAndExpertise")}</li>
                <li>{t("EnhancedReputation")}</li>
                <li>{t("Scalability")}</li>
                <li>{t("GlobalReach")}</li>
                <li>{t("RiskMitigation")}</li>
                <li>{t("Availability")}</li>
              </ul>
            </section>
            <section className="service__keyServices">
              <h3>{t("KeySERVICES")}</h3>
              {/* <img src={shapeTwo} alt="" /> */}
              <ul>
                <li>{t("InboundOutboundCallHandling")}</li>
                <li>{t("CustomerSupport")}</li>
                <li>{t("TechnicalSupport")}</li>
                <li>{t("OrderProcessing")}</li>
                <li>{t("MarketResearchAndSurveys")}</li>
              </ul>
            </section>
          </div>
          <Button text={t('Requesttheservice')} url='/contact-us' />
        </div>
      </div>
    </div>
  );
};

export default CallCenterService;
