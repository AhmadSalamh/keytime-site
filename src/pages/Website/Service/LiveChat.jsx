import Header from "../../../components/Header/Header";
// import shapeOne from "../../../assets/images/who-we-are/Shape.png";
// import shapeTwo from "../../../assets/images/who-we-are/Shape2.png";
import "./service.scss";
import { useTranslation } from "react-i18next";
import LightAnimation from "../../../components/LightAnimation/LightAnimation";
import video from "../../../assets/videos/Chatbot.mp4";
import ArticleStructuredData from "../../../components/ArticleStructuredData/ArticleStructuredData";
import { Helmet } from "react-helmet";
import cloud from "../../../components/ServicesSlider/svg/message.svg";
import { Link } from "react-router-dom";
import PatternOne from "../../../assets/images/Integration/ShapeOne.svg";
import PatternTwo from "../../../assets/images/Integration/shapetwo.svg";
import Button from '../../../components/Button/Button'

const LiveChat = () => {
  const { t } = useTranslation("Livechat");

  document.title = document.documentElement.lang === "ar"
    ? "خدمة الشات بوت | KeyTime"
    : "KeyTime | Livechat and Chatbot";

  return (
    <div className="wrapper">
      <ArticleStructuredData
        title=" live chat"
        description="chatbots can enhance business growth by providing real-time customer support. "
        type="Service"
      />
      <Helmet>
        <meta
          name="title"
          content={
            document.documentElement.lang === "ar"
              ? "خدمة الشات بوت | KeyTime"
              : "KeyTime | Livechat and Chatbot"
          }
        />
        <meta
          name="description"
          content={
            document.documentElement.lang === "ar"
              ? "تعزيز مشاركة العملاء و رضاهم مع الدعم في الوقت ذاته من خلال حلول الشات بوت سهلة الإستخدام."
              : "Drive customer engagement and satisfaction with real-time support through user-friendly live chat solutions."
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

          <div>
            <article>
              <h2>{t("titleOne")}</h2>
              <p>{t("descOne")}</p>

              <p>
                <span> {t("descOne_one")}</span>
                <Link to='/service/crm-service'>
                  {t("descOne_link")}
                </Link>
                <span>
                  {t("descOne_desc")}
                </span>
              </p>
              <p>{t("descOne_two")}</p>
              <ul className="list-disc">
                <li>{t("optionTitleOne")}</li>
                <li>{t("optionTitleTwo")}</li>
                <li>{t("optionTitleThree")}</li>
                <li>{t("optionTitleFour")}</li>
              </ul>
            </article>
          </div>
          <div>
            <article>
              <h2>{t("titleOneOne")}</h2>
              <p>{t("titleOneDesc")}</p>
            </article>
          </div>
          <div>
            <article>
              <h2>{t("titleTwo")}</h2>
              <p>{t("descTwo")}</p>
            </article>
          </div>

          <div>
            <article>
              <h2>{t("titleThree")}</h2>
              <p>{t("descThree")}</p>
            </article>
          </div>

          <div>
            <article>
              <h2>{t("titleFour")}</h2>
              <p>{t("descFour")}</p>
            </article>
          </div>

          <div>
            <article>
              <h2>{t("titleFive")}</h2>
              <p>{t("descFive")}</p>
            </article>
          </div>

          <div>
            <article>
              <h2>{t("titleNine")}</h2>
              <p>
                <span> {t("descNine_one")}</span>
                <Link to='/cloud-call-center'>
                  {t("descNine_link")}
                </Link>
                <span>
                  {t("descNine_desc")}
                </span>
              </p>
            </article>
          </div>

          <div>
            <article>
              <h2>{t("titleSix")}</h2>
              <p>{t("descSix")}</p>
            </article>
          </div>

          <div>
            <article>
              <h2>{t("titleSeven")}</h2>
              <p>{t("descSeven")}</p>
            </article>
          </div>

          <div>
            <article>
              <h2>{t("titleEight")}</h2>
              <p>{t("descEight")}</p>
            </article>
          </div>



          <div>
            <article>
              <h2>{t("titleTen")}</h2>
              <p>{t("descTen")}</p>
            </article>
          </div>

          <div>
            <article>
              <h2>{t("titleEleven")}</h2>
              <p>{t("descEleven")}</p>
            </article>
          </div>

          <div>
            <article>
              <p className="conclusion">{t("conclusion")}</p>
            </article>
          </div>

          {/* <div className="service__animation">
            <LightAnimation />
            <section className="service__benefits">
              <h3>{t("Keybenefits")}</h3>
              <ul>
                <li> {t("RealTimeCustomerSupport")}</li>
                <li> {t("EnhancedEngagement")}</li>
                <li> {t("IncreasedEfficiency")}</li>
                <li> {t("PromptQueryResolution")}</li>
                <li> {t("PositiveCustomerExperience")}</li>
                <li> {t("RepetitiveTaskAutomation")}</li>
                <li> {t("TimeResourceSavings")}</li>
                <li> {t("DataCollectionAnalysis")}</li>
                <li> {t("TailoredStrategiesGrowth")}</li>
              </ul>
            </section>
            <section className="service__keyServices">
              <h3>{t("KeySERVICES")}</h3>
              <ul>
                <li>{t("LiveChatSupport")}</li>
                <li>{t("AutomatedCustomerInteractions")}</li>
                <li>{t("FAQAssistance")}</li>
                <li>{t("LeadGeneration")}</li>
                <li>{t("IntegrationCRMSystems")}</li>
              </ul>
            </section>
          </div> */}

          <Button text={t('Requesttheservice')} url='/contact-us' />

        </div>
      </div>
    </div>
  );
};

export default LiveChat;
