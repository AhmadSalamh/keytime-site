import Header from "../../../components/Header/Header";
// import shapeOne from "../../../assets/images/who-we-are/Shape.png";
// import shapeTwo from "../../../assets/images/who-we-are/Shape2.png";
import "./service.scss";
import { useTranslation } from "react-i18next";
import LightAnimation from "../../../components/LightAnimation/LightAnimation";
import video from "../../../assets/videos/Videoconference.mp4";
import ArticleStructuredData from "../../../components/ArticleStructuredData/ArticleStructuredData";
import { Helmet } from "react-helmet";
import cloud from "../../../components/ServicesSlider/svg/video.svg";
import PatternOne from "../../../assets/images/Integration/ShapeOne.svg";
import PatternTwo from "../../../assets/images/Integration/shapetwo.svg";
import Button from '../../../components/Button/Button'


const VideoConferencing = () => {
  const { t } = useTranslation("videoConferencing");
  document.title = document.documentElement.lang === "ar"
    ? "مؤتمرات الفيديو | KeyTime"
    : "KeyTime | Video conferencing";

  return (
    <div className="wrapper">
      <ArticleStructuredData
        title=" Video Conferencing"
        description="VIDEO CONFERENCING benefits businesses by facilitating real-time communication, fostering collaboration among remote teams, reducing travel costs, and enhancing overall efficiency.  "
        type="Service"
      />
      <Helmet>
        <meta
          name="title"
          content={
            document.documentElement.lang === "ar"
              ? "مؤتمرات الفيديو | KeyTime"
              : "KeyTime | Video conferencing"
          }
        />
        <meta
          name="description"
          content={
            document.documentElement.lang === "ar"
              ? "تعزيز التعاون والتواصل مع مؤتمرات الفيديو عالية الجودة للفرق البعيدة."
              : "Foster collaboration and communication with high-definition video conferencing for remote teams."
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
          <div className="service__animation">
            <LightAnimation />
            <section className="service__benefits">
              <h3>{t("Keybenefits")}</h3>
              <ul>
                <li> {t("GlobalConnectivity")}</li>
                <li> {t("EnhancedCollaboration")}</li>
                <li> {t("Flexibility")}</li>
                <li> {t("IncreasedProductivity")}</li>
                <li> {t("DocumentSharing")}</li>
                <li> {t("RecordingPlayback")}</li>
              </ul>
            </section>
            <section className="service__keyServices">
              <h3>{t("KeySERVICES")}</h3>
              {/* <img src={shapeTwo} alt="" /> */}
              <ul>
                <li>{t("HDVideoMeetings")}</li>
                <li>{t("ScreenSharing")}</li>
                <li> {t("Webinars")}</li>
                <li>{t("Integration")}</li>
                <li> {t("Security")}</li>
              </ul>
            </section>
          </div>
          <Button text={t('Requesttheservice')} url='/contact-us' />

        </div>
      </div>
    </div>
  );
};

export default VideoConferencing;
