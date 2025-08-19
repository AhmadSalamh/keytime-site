import Header from "../../../components/Header/Header";
import video from "../../../assets/videos/crm.mp4";
import "./service.scss";
import { useTranslation } from "react-i18next";
import LightAnimation from "../../../components/LightAnimation/LightAnimation";
import ArticleStructuredData from "../../../components/ArticleStructuredData/ArticleStructuredData";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import cloud from "../../../components/ServicesSlider/svg/crm.svg";
import PatternOne from "../../../assets/images/Integration/ShapeOne.svg";
import PatternTwo from "../../../assets/images/Integration/shapetwo.svg";
import Button from '../../../components/Button/Button'

const CrmService = () => {
  const { t, i18n } = useTranslation("crm");
  const isArabic = i18n.language === "ar";

  document.title = isArabic
    ? "إدارة علاقات العملاء | KeyTime"
    : "KeyTime | CRM";

  return (
    <div className="wrapper">
      <ArticleStructuredData
        title=" Crm Service"
        description="system can enhance business growth by improving customer interactions, streamlining ,communication, and providing insights into customer preferences. It helps you understand"
        type="Service"
      />
      <Helmet>
        <meta
          name="title"
          content={
            isArabic
              ? "إدارة علاقات العملاء | KeyTime"
              : "KeyTime | CRM"
          }
        />
        <meta
          name="description"
          content={
            isArabic
              ? "تعزيز العلاقات مع العملاء من خلال أنظمة إدارة علاقات العملاء المبتكرة المصممة لزيادة كفاءة مشروعك."
              : "Enhance customer relationships with intuitive CRM systems tailored to boost efficiency."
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
          <div>
            <article>
              <h2>
                {t("titleOne")}
              </h2>
              <p>{t("descOne")}</p>
            </article>
          </div>
          <div>
            <article>
              <h2>
                {t("titleTwo")}
              </h2>
              <p>{t("descTwo")}</p>
            </article>
          </div>
          <div>
            <article>
              <h2>
                {t("titleThree")}
              </h2>
              <p>{t("descThree")}</p>
              <ul className=" list-disc">
                <li>{t("optionThreeOne")}</li>
                <li>{t("optionThreeTwo")}</li>
                <li>{t("optionThreeThree")}</li>
                <li>{t("optionThreeFour")}</li>
                <li>{t("optionThreeFive")}</li>
                <li>{t("optionThreeSix")}</li>
                <li>{t("optionThreeSeven")}</li>
              </ul>
            </article>
          </div>

          <div>
            <article>
              <h2>
                {t("titleFour")}
              </h2>
              <p>{t("descFour")}</p>
              <ul className="list-disc">
                <li>{t("optionFourOne")}</li>
                <li>{t("optionFourTwo")}</li>
                <li>{t("optionFourThree")}</li>
                <li>{t("optionFourFour")}</li>
                <li>{t("optionFourFive")}</li>
                <li>{t("optionFourSix")}</li>
                <li>{t("optionFourSeven")}</li>
                <li>{t("optionFourEight")}</li>
                <li>{t("optionFourNine")}</li>
              </ul>
            </article>
          </div>

          <div>
            <article>
              <h2>
                {t("titleFive")}
              </h2>
              <p>{t("descFive")}</p>
              <ul className="list-disc">
                <li>{t("optionFiveOne")}</li>
                <li>{t("optionFiveTwo")}</li>
                <li>{t("optionFiveThree")}</li>
              </ul>
            </article>
          </div>

          <div>
            <article>
              <h2>
                {t("titleSix")}
              </h2>
              <p>
                {isArabic ? (
                  <>
                    <bdi>
                      يُعد ربط نظام إدارة علاقات العملاء (CRM) مع
                    </bdi>

                    <Link to="/cloud-call-center" className="highlight">نظام  الكول سنتر </Link>
                    خطوة استراتيجية حاسمة لرفع جودة خدمة العملاء وتحسين الكفاءة التشغيلية. من خلال هذا التكامل، يتمكن موظفو خدمة العملاء من الوصول الفوري إلى بيانات العميل، وسجل التفاعلات، والملاحظات السابقة بمجرد ورود المكالمة، مما يُمكّنهم من تقديم دعم شخصي وسريع. كما يتيح النظام تسجيل المكالمات تلقائيًا، وتتبع أداء الفرق، وتحليل اتجاهات الاستفسارات، مما يسهم في تحسين تجربة العميل واتخاذ قرارات مبنية على بيانات دقيقة.
                    هذا التكامل لا يحسّن فقط تجربة العميل، بل يرفع من إنتاجية الفرق، ويقلل من زمن الانتظار، ويساهم في بناء علاقة ثقة وولاء طويلة الأمد مع العملاء
                  </>
                ) : (
                  <>
                    <bdi>
                      Integrating a Customer Relationship Management (CRM) system with a

                    </bdi>

                    <Link to="/cloud-call-center" className="highlight">call center platform    </Link>
                    is a strategic move to enhance customer service quality and operational efficiency. This integration allows customer service agents to instantly access customer profiles, interaction history, and previous notes as soon as a call is received—enabling faster, more personalized support. It also enables automatic call logging, performance tracking, and inquiry trend analysis, which improves customer experience and facilitates data-driven decision-making.
                    This integration not only enhances the customer journey but also boosts team productivity, reduces wait times, and helps build long-term trust and loyalty with customers.
                  </>
                )}
              </p>
            </article>
          </div>

          <div>
            <article>
              <h3>
                {t("titleSeven")}
              </h3>

              <p>
                {isArabic ? (
                  <p>
                    <bdi>
                      أصبح ربط نظام إدارة علاقات العملاء (CRM) مع
                    </bdi>

                    <Link to="/service/live-chat-and-chatbots" className="highlight">   الشات بوت  </Link>
                    من الخطوات الذكية التي تتبناها الشركات الحديثة لتعزيز تجربة العملاء وتحسين استجابتهم الفورية. عند تكامل الشات بوت مع نظام الـ CRM، يتم تسجيل كل المحادثات تلقائيًا داخل الملف الشخصي للعميل، مما يوفر رؤية شاملة ودقيقة لتاريخ التفاعل.
                    يمكن للشات بوت جمع بيانات العملاء، الإجابة على الاستفسارات المتكررة، وتوجيه العملاء إلى الفريق المناسب بناءً على ملفهم داخل الـ CRM. هذا يقلل من وقت الانتظار، ويوفر تجربة أكثر سلاسة، ويزيد من فعالية فرق المبيعات والدعم.
                    التكامل بين الشات بوت وCRM يعني أنك تبني تجربة محادثة ذكية، مستمرة، وشخصية—حتى عندما لا يكون موظف بشري متاحًا.

                  </p>
                ) : (
                  <>
                    <bdi>
                      Integrating a Customer Relationship Management (CRM) system with

                    </bdi>

                    <Link to="/service/live-chat-and-chatbots" className="highlight">chatbots   </Link>
                    is a smart strategy modern businesses adopt to enhance customer experience and deliver instant responses. When a chatbot is connected to the CRM, all conversations are automatically logged under the customer's profile, providing a complete and accurate interaction history.
                    Chatbots can collect customer data, answer frequently asked questions, and route inquiries to the right team based on data. This reduces wait times, streamlines communication, and boosts the efficiency of sales and support teams.
                    A CRM-powered chatbot enables a smarter, more consistent, and personalized customer journey—even when no human agent is available.

                  </>
                )}
              </p>
            </article>
          </div>

          <div>
            <article>
              <h3>
                {t("titleEight")}
              </h3>
              <p>{t("descEight")}</p>
            </article>
          </div>

          <div>
            <article>
              <h2>
                {t("titleNine")}
              </h2>
              <p>{t("descNine")}</p>
            </article>
          </div>

          <div>
            <article>
              <h2>
                {t("titleTen")}
              </h2>
              <div className="faq-section">
                <div className="faq-item">
                  <h6>{t("qOne")}</h6>
                  <p>{t("aOne")}</p>
                </div>
                <div className="faq-item">
                  <h4>{t("qTwo")}</h4>
                  <p>{t("aTwo")}</p>
                </div>
                <div className="faq-item">
                  <h5>{t("qThree")}</h5>
                  <p>{t("aThree")}</p>
                </div>
                <div className="faq-item">
                  <h6>{t("qFour")}</h6>
                  <p>{t("aFour")}</p>
                </div>
                <div className="faq-item">
                  <h5>{t("qFive")}</h5>
                  <p>
                    {isArabic ? (
                      <p>
                        <bdi>
                          بالتأكيد. أنظمة ادارة علاقات العملاء الحديثة مثل
                        </bdi>

                        <a href="https://www.hubspot.com/" target="blanck" className="highlight">   HubSpot   </a>
                        من الخطوات الذكية التي تتبناها الشركات الحديثة لتعزيز تجربة العملاء وتحسين استجابتهم الفورية. عند تكامل الشات بوت مع نظام الـ CRM، يتم تسجيل كل المحادثات تلقائيًا داخل الملف الشخصي للعميل، مما يوفر رؤية شاملة ودقيقة لتاريخ التفاعل.
                        يمكن للشات بوت جمع بيانات العملاء، الإجابة على الاستفسارات المتكررة، وتوجيه العملاء إلى الفريق المناسب بناءً على ملفهم داخل الـ CRM. هذا يقلل من وقت الانتظار، ويوفر تجربة أكثر سلاسة، ويزيد من فعالية فرق المبيعات والدعم.
                        التكامل بين الشات بوت وCRM يعني أنك تبني تجربة محادثة ذكية، مستمرة، وشخصية—حتى عندما لا يكون موظف بشري متاحًا.

                      </p>
                    ) : (
                      <>
                        <bdi>
                          Definitely. Modern systems such as
                        </bdi>

                        <a href="https://www.hubspot.com/" target="blanck" className="highlight">HubSpot   </a>
                        is a smart strategy modern businesses adopt to enhance customer experience and deliver instant responses. When a chatbot is connected to the CRM, all conversations are automatically logged under the customer's profile, providing a complete and accurate interaction history.
                        Chatbots can collect customer data, answer frequently asked questions, and route inquiries to the right team based on data. This reduces wait times, streamlines communication, and boosts the efficiency of sales and support teams.
                        A CRM-powered chatbot enables a smarter, more consistent, and personalized customer journey—even when no human agent is available.

                      </>
                    )}
                  </p>
                </div>
                <div className="faq-item">
                  <h4>{t("qSix")}</h4>
                  <p>{t("aSix")}</p>
                </div>
              </div>
            </article>
          </div>

          <div>
            <article>
              <p>{t("conclusion")}</p>
              <p className="call-to-action">{t("callToAction")}</p>
            </article>
          </div>

          <div className="moving-text">{t("title")}</div>

          <div className="service__animation">
            <LightAnimation />
            {/* <section className="service__benefits">
              <h3>{t("Keybenefits")}</h3>
              <ul>
                <li> {t("EnhancedCustomerRelationships")}</li>
                <li> {t("IncreasedSalesAndRevenue")}</li>
                <li> {t("EfficientMarketing")}</li>
                <li> {t("BetterDecisionMaking")}</li>
                <li> {t("CustomerRetention")}</li>
                <li> {t("ImprovedCustomerService")}</li>
              </ul>
            </section> */}
            {/* <section className="service__keyServices">
              <h3>{t("KeySERVICES")}</h3>
              <ul>
                <li>{t("ContactManagement")}</li>
                <li>{t("LeadAndOpportunityTracking")}</li>
                <li>{t("SalesAutomation")}</li>
                <li>{t("DataAnalyticsAndReporting")}</li>
                <li>{t("AutomatedWorkflows")}</li>
              </ul>
            </section> */}
          </div>

          <Button text={t('Requesttheservice')} url='/contact-us' />

        </div>
      </div>
    </div>
  );
};

export default CrmService;
