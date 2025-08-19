import React, { useEffect, useRef, useState } from 'react';
import Button from "../../../components/Button/Button";
import myVideo from "../../../assets/images/home/video.mp4";
import newVideo from "../../../assets/videos/newVideo.mp4";
import TopWave from "../../../assets/images/home/TopWave.png";
import WaveBottom from "../../../assets/images/home/Wave-Bottom.png";

import STC from "../../../assets/images/home/STC.png";
import t2 from "../../../assets/images/home/t2.png";
import Beem from "../../../assets/images/home/Beem.png";
import Digitalplanets from "../../../assets/images/home/Digital planets.png";
import Networks from "../../../assets/images/home/Networks.png";
import DPT from "../../../assets/images/home/DPT.png";
import zi from "../../../assets/images/home/zi.jpeg";
import dig from "../../../assets/images/home/DMS.png";

import DashedLines from "../../../assets/images/home/DashedLines.png";
import dd from '../../../assets/videos/00.mp4'
import SuspenseLoader from "../../../components/Loader/SuspenseLoader";

import Thidesoft from "../../../assets/images/home/Thidesoft.png"
import Kaspersky from "../../../assets/images/home/Kaspersky.png"
import Fortinet from "../../../assets/images/home/Fortinet.png"
import DeadCult from "../../../assets/images/home/Dead cult.png"

import { Element } from "react-scroll";
import "./home.scss";
import { useTranslation } from "react-i18next";
import TitleRotator from "../../../components/GlushTitle/GlushTitle";
import ServicesSlider from "../../../components/ServicesSlider/ServicesSlider";
import Contact from "../../../components/Contact/Contact";
import { Helmet } from "react-helmet";
import WhySection from "../../../components/WhySection/WhySection";
// import Modal from '../../../components/modal/Modal';
// import Banner from '../../../assets/images/home/banner.jpeg'

function Home() {
  const { t } = useTranslation('home');
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const [showModal, setShowModal] = useState(true);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;

    const handleMouseClick = () => {
      if (video && window.scrollY == 0) {
        video.play().catch(error => {
          console.log('Video play failed:', error);
        });

        video.muted = false;

        document.body.removeEventListener('click', handleMouseClick);
      }
    };

    const handleScroll = () => {
      if (video) {
        if (window.scrollY > 0) {
          video.muted = true;
        }
      }
    };

    document.body.addEventListener('click', handleMouseClick);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.body.removeEventListener('click', handleMouseClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  document.title = document.documentElement.lang === "ar" ? 'KeyTime | الأفضل في حلول التقنية ومراكز الاتصال المتكاملة' : 'KeyTime | The best in technology solutions and integrated call centers'
  return (
    <div className="home min-vh-100" ref={containerRef}>
      <SuspenseLoader />
      {/* <Modal show={showModal} onClose={handleCloseModal} imageSrc={Banner} /> */}
      <Helmet>
        <meta name="title" content={document.documentElement.lang === "ar" ? 'KeyTime | الأفضل في حلول التقنية ومراكز الاتصال المتكاملة' : 'KeyTime | The best in technology solutions and integrated call centers'} />
        <meta name="description" content={document.documentElement.lang === "ar" ? 'تعرف على مستقبل الإتصالات والتسويق مع Keytime. طوّر مشروعك بإستخدام حلول مبتكرة وخدمات متكاملة.' : `Experience the future of telecom and marketing at Keytime's. Transform your business with innovative solutions and integrated services.`} />
      </Helmet>
      <img src={TopWave} alt="TopWave" />
      <img src={WaveBottom} alt="WaveBottom" />
      <video
        src={dd}
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="sections">
        <Element name="hero" className="element">
          <section
            id="hero"
            className="hero d-flex flex-column align-items-center justify-content-center"
          >
            {/* <h2>{t('title')}</h2> */}
          </section>
        </Element>

        <Element name="who" className="element">
          <section id="who" className="who-we-are">
            <div className="container">
              <div className="row align-items-center ">
                <div className="col-lg-4 order-1 order-lg-0">
                  <img src={DashedLines} alt="DashedLines" />
                  <video
                    src={newVideo}
                    autoPlay
                    loop
                    muted
                    controls
                    playsInline
                    className="w-100"
                  ></video>
                  <div className="d-lg-none">
                    <Button text={t('readMore')} url="/who-we-are" />
                  </div>
                </div>
                <div className="col-lg-8 order-0 order-lg-1 ">
                  <article>
                    <h2>{t('who')}</h2>
                    <p>
                      {t('establishedText')}
                    </p>
                    <div className="d-none d-lg-flex">
                      <Button text={t('readMore')} url="/who-we-are" />

                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
        </Element>

        <Element name="what" className="element">
          <ServicesSlider />
        </Element>

        <Element name="why" className="element">
          <WhySection isButton={true} />
        </Element>

        <section className="strategic">
          <div className="container">
            <h2>
              {t('strategic')}
            </h2>
            <div className="d-flex flex-wrap">
              <figure>
                <img src={STC} alt="" />
              </figure>
              <figure>
                <img src={Beem} alt="" />
              </figure>
              <figure>
                <img src={Digitalplanets} alt="" />
              </figure>
              <figure>
                <img src={DPT} alt="" />
              </figure>
              <figure>
                <img src={dig} alt="" />
              </figure>
            </div>

            <div className="d-flex flex-wrap">
              <figure>
                <img src={Thidesoft} alt="" />
              </figure>
              <figure>
                <img src={Kaspersky} alt="" />
              </figure>
              <figure>
                <img src={Fortinet} alt="" />
              </figure>
              <figure>
                <img src={DeadCult} alt="" />
              </figure>
              <figure>
                <img src={Networks} alt="" />
              </figure>
            </div>

            {/* <figure>
                <img src={zi} alt="" />
              </figure> */}

            {/* <figure>
                <img src={t2} alt="" />
              </figure> */}
          </div>
        </section>

        <Element name="contact" className="element">
          <Contact />
        </Element>

      </div>
    </div>
  );
}

export default Home;
