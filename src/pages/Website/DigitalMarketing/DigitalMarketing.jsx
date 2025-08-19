import Header from "../../../components/Header/Header";
import { useTranslation } from "react-i18next";
import img from "../../../assets/images/home/digital-marketing.png";
import BRAND from "../../../components/ServicesSlider/svg/design.svg";
import webDevelopment from "../../../components/ServicesSlider/svg/webDevelopment.svg";
import paid from "../../../components/ServicesSlider/svg/paid.svg";
import seo from "../../../components/ServicesSlider/svg/seo.svg";
import content from "../../../components/ServicesSlider/svg/content.svg";
import socail from "../../../components/ServicesSlider/svg/socail.svg";
import account from "../../../components/ServicesSlider/svg/account.svg";
import video from '../../../assets/videos/Digital.mp4'
import Button from '../../../components/Button/Button'


import "./DigitalMarketing.scss";

const DigitalMarketing = () => {
    const { t } = useTranslation("DigitalMarketing");
    document.title = "Digital Marketing";

    return (
        <div className="wrapper">
            <div className="wrapper__container">
                <div className="DigitalMarketing">
                    <Header video={video} />
                    <h1> {t("DigitalMarketing")}</h1>
                    <div className="DigitalMarketing__content">
                        <div className="row">
                            <div className="col-12 col-md-10 col-lg-6">
                                <div>
                                    <img src={BRAND} alt="" />
                                    <h2>{t("BRANDINGANDDESIGN")}</h2>
                                    <p>{t("BrandDec")}</p>
                                    <div>
                                        <h3>{t("Keybenefits")}</h3>
                                        <ul>
                                            <li>{t("Professionaldesign")} </li>
                                            <li>{t("Consistency")} </li>
                                            <li>{t("Competitivequality")} </li>
                                            <li>{t("Uniquebrandidentity")} </li>
                                            <li>{t("Eyefriendly")} </li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3>{t("KeyServices")}</h3>
                                        <ul>
                                            <li>{t("Logo Design")}</li>
                                            <li>{t("Brand Identity Development")}</li>
                                            <li>{t("Graphic Design")}</li>
                                            <li>{t("Cover Design")}</li>
                                            <li>{t("Brand Guidelines")}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-10 col-lg-6">
                                <div>
                                    <img src={webDevelopment} alt="" />
                                    <h2>{t("WEBDEVELOPMENT")}</h2>
                                    <p> {t("WEBdDec")}</p>
                                    <div>
                                        <h3>{t("Keybenefits")}</h3>
                                        <ul>
                                            <li>{t("Easy")} </li>
                                            <li>{t("Improved")} </li>
                                            <li>{t("Global")} </li>
                                            <li>{t("Valuable")} </li>
                                            <li>{t("Immediate")} </li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3>{t("KeyServices")}</h3>
                                        <ul>
                                            <li>{t("Website")}</li>
                                            <li>{t("Front-end")}</li>
                                            <li>{t("Back-end")}</li>
                                            <li>{t("E-commerce")}</li>
                                            <li>{t("Contentmanagement")}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-10 col-lg-6">
                                <div>
                                    <img src={paid} alt="" />
                                    <h2>{t("PAID")}</h2>
                                    <p> {t("decPaid")}</p>
                                    <div>
                                        <h3>{t("Keybenefits")}</h3>
                                        <ul>
                                            <li>{t("Enhance")} </li>
                                            <li>{t("Reach")} </li>
                                            <li>{t("Increase")} </li>
                                            <li>{t("Acquire")} </li>
                                            <li>{t("Boost")} </li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3>{t("Advertising")}</h3>
                                        <ul>
                                            <li>{t("Search")}</li>
                                            <li>{t("Social")}</li>
                                            <li>{t("Video")}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-md-10 col-lg-6">
                                <div>
                                    <img src={seo} alt="" />
                                    <h2>{t("SEO")}</h2>
                                    <p> {t("descSEO")}</p>
                                    <div>
                                        <h3>{t("Keybenefits")}</h3>
                                        <ul>
                                            <li>{t("visibility")} </li>
                                            <li>{t("credibility")} </li>
                                            <li>{t("traffic")} </li>
                                            <li>{t("performance")} </li>
                                            <li>{t("audience")} </li>
                                            <li>{t("marketing")} </li>
                                            <li>{t("Long")} </li>
                                            <li>{t("advantage")} </li>
                                            <li>{t("Analytics")} </li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3>{t("KeyStrategies")}</h3>
                                        <ul>
                                            <li>{t("Onpage")}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 col-md-10 col-lg-6">
                                <div>
                                    <img src={content} alt="" />
                                    <h2>{t("Content")}</h2>
                                    <p> {t("decContent")}</p>
                                    <div>
                                        <h3>{t("Keybenefits")}</h3>
                                        <ul>
                                            <li>{t("target")} </li>
                                            <li>{t("Build")} </li>
                                            <li>{t("engagement")} </li>
                                            <li>{t("engine")} </li>
                                            <li>{t("wider")} </li>

                                        </ul>
                                    </div>

                                    <div>
                                        <h3>{t("TypesofContent")}</h3>
                                        <ul>
                                            <li>{t("Blog")}</li>
                                            <li>{t("images")} </li>
                                            <li>{t("Socialmedia")} </li>
                                            <li>{t("Ebooks")} </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 col-md-10 col-lg-6">
                                <div>
                                    <img src={socail} alt="" />
                                    <h2>{t("SocialMediaManagement")}</h2>
                                    <p> {t("decSocialMediaManagement")}</p>
                                    <div>
                                        <h3>{t("Keybenefits")}</h3>
                                        <ul>
                                            <li>{t("Enhancebrandpresence")} </li>
                                            <li>{t("Engagewithaudience")} </li>
                                            <li>{t("Enhancedonlinepresence")} </li>
                                            <li>{t("Keepupwithtrends")} </li>
                                            <li>{t("Easypromotionofservices")} </li>

                                        </ul>
                                    </div>

                                    <div>
                                        <h3>{t("PrimaryServices")}</h3>
                                        <ul>
                                            <li>{t("Posting")}</li>
                                            <li>{t("Customer")} </li>
                                            <li>{t("Advertising")} </li>
                                            <li>{t("reports")} </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="col-12 col-md-10 col-lg-6">
                                <div>
                                    <img src={account} alt="" />
                                    <h2>{t("AccountManagement")}</h2>
                                    <p> {t("decAccountManagement")}</p>
                                    <div>
                                        <h3>{t("Keybenefits")}</h3>
                                        <ul>
                                            <li>{t("Enhanceonlinepresence")} </li>
                                            <li>{t("Strongerbrandloyalty")} </li>
                                            <li>{t("Directcustomertargeting")} </li>
                                            <li>{t("Monitoringfeedbackandpreferences")} </li>
                                            <li>{t("Keepingupwithtrends")} </li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h3>{t("KeyServices")}</h3>
                                        <ul>
                                            <li>{t("Customersupport")}</li>
                                            <li>{t("Customerrelationshipmanagement")}</li>
                                            <li>{t("Projectcoordinationandplanning")}</li>
                                            <li>{t("Strategicconsultation")}</li>
                                            <li>{t("Marketingcampaignperformancereviews")}</li>
                                            <li>{t("Problemsolvingandcustomersupport")}</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Button text={t('Requesttheservice')} url='/contact-us' />

                </div>
            </div>
        </div>
    );
};

export default DigitalMarketing;
