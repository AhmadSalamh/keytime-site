import Header from "../../../components/Header/Header";
import shapeOne from "../../../assets/images/who-we-are/Shape.png";
import shapeTwo from "../../../assets/images/who-we-are/Shape2.png";
import shapeThree from "../../../assets/images/who-we-are/Shape3.png";

import CustomerFocus from "../../../assets/images/who-we-are/CustomerFocus.png";
import INNOVATION from "../../../assets/images/who-we-are/INNOVATION.png";
import Integrity from "../../../assets/images/who-we-are/Integrity.png";
import Respect from "../../../assets/images/who-we-are/Respect.png";
import Teamwork from "../../../assets/images/who-we-are/Teamwork.png";

import "./who-we-are.scss";
import Card from "../../../components/Card/Card";

import img from "../../../assets/images/home/digital-marketing.png";
import { useTranslation } from "react-i18next";
import RoadAndLightAnimation from "../../../components/RoadAndLightAnimation/RoadAndLightAnimation";


const WhoWeAre = () => {
  const { t } = useTranslation('whoweare');
  document.title = " who we are";

  return (
    <div className="wrapper">
      <div className="wrapper__container">
        <div className="WhoWeAre">
          <Header bgImg={img} />
          <h1> {t('title')}</h1>
          <img src={shapeTwo} alt="" />
          <img src={shapeThree} alt="" />

          <article>
            <img src={shapeOne} alt="" />
            <p> {t('descOne')}</p>
            <p> {t('descTwo')}</p>
            <p> {t('descThree')}</p>
          </article>

          <div className="WhoWeAre__content">
            <RoadAndLightAnimation />
            <section className=" our-mission">
              <div>
                <h2>{t('missionTitle')}</h2>
                <p>
                  {t('missionDesc')}
                </p>
                <p>
                  {t('missionDescTwo')}
                </p>
              </div>
            </section>

            <section className="our-value">
              <h2>{t('valueTitle')}</h2>
              <div className="d-flex ">
                <Card
                  img={Integrity}
                  title={t("Integrity")}
                  desc={t('IntegrityDec')}
                />
                <Card
                  img={CustomerFocus}
                  title={t("development")}
                  desc={t('developmentDec')}
                />
                <Card
                  img={INNOVATION}
                  title={t("Innovation")}
                  desc={t('InnovationDesc')}
                />

              </div>
              <div className="d-flex ">
                <Card
                  img={CustomerFocus}
                  title={t("Responsibility")}
                  desc={t('ResponsibilityDec')}
                />
                <Card
                  img={Teamwork}
                  title={t("Savafty")}
                  desc={t('SavaftyDesc')}
                />
                <Card
                  img={Respect}
                  title={t("Respect")}
                  desc={t('RespectDec')}
                />
              </div>
            </section>
          </div>


        </div>
      </div>
    </div>
  );
};

export default WhoWeAre;
