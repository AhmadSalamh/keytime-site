import Header from "../../../components/Header/Header";
// import shapeOne from "../../../assets/images/who-we-are/Shape.png";
// import shapeTwo from "../../../assets/images/who-we-are/Shape2.png";
import "./service.scss";
import { useTranslation } from "react-i18next";
import LightAnimation from "../../../components/LightAnimation/LightAnimation";
import video from "../../../assets/videos/voip.mp4";
import ArticleStructuredData from "../../../components/ArticleStructuredData/ArticleStructuredData";
import { Helmet } from "react-helmet";
import cloud from "../../../components/ServicesSlider/svg/Voip.svg";
import PatternOne from "../../../assets/images/Integration/ShapeOne.svg";
import PatternTwo from "../../../assets/images/Integration/shapetwo.svg";
import Button from '../../../components/Button/Button'


const VoipSolutions = () => {
  const { t } = useTranslation("VoipSolutions");
  document.title = document.documentElement.lang === "ar" ? 'VOIP حلول | KeyTime' : 'KeyTime | VOIP solutions ';


  return (
    <div className="wrapper">
      <ArticleStructuredData
        title='Voip Solutions'
        description="Voice over Internet Protocol system can enhance business growth by improving customer interactions, streamlining ,communication, and providing insights into customer preferences. It helps you understand(VOIP) solutions play a pivotal role in enhancing business success by providing cost-effective and flexible communication infrastructure."
        type="Service"
      />
      <Helmet>
        <meta name="title" content={document.documentElement.lang === "ar" ? 'VOIP حلول | KeyTime' : 'KeyTime | VOIP solutions '} />
        <meta name="description" content={document.documentElement.lang === "ar" ? 'تحسين خدمة الإتصالات مع حلول قابلة للتخصيص، مما يضمن إتصال موثوق به.' : 'Upgrade communication efficiency with customizable solutions, ensuring reliable connectivity.'} />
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
            <p>
              {t("descOne")}
            </p>
            <p>
              {t("descTwo")}
            </p>
            <p>{t("descThree")} </p>
            <p>{t("descFour")}</p>
            <p>{t("descFour")}</p>
            <p>{t("descFive")}</p>
          </article>

          <div className="service__animation">
            <LightAnimation />
            <section className="service__benefits">
              <h3>{t("Keybenefits")}</h3>
              <ul>
                <li> {t("Mobility")}</li>
                <li> {t("EnhancedFeatures")}</li>
                <li> {t("IntegrationCapabilities")}</li>
                <li> {t("GlobalReach")}</li>
                <li> {t("ImprovedCollaboration")}</li>
                <li> {t("EasyMaintenance")}</li>
                <li> {t("EfficientResourceUtilization")}</li>
              </ul>
            </section>
            <section className="service__keyServices">
              <h3>{t("KeySERVICES")}</h3>
              {/* <img src={shapeTwo} alt="" /> */}
              <ul>
                <li>{t("VoIP")}</li>
                <li> {t("Unified")}</li>
                <li>{t("Cloud PBX")}</li>
              </ul>
            </section>
          </div>

          <Button text={t('Requesttheservice')} url='/contact-us' />

        </div>
      </div>
    </div>
  );
};

export default VoipSolutions;
