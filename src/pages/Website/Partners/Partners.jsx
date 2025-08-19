import { useEffect, useState, useRef } from "react";
import Header from "../../../components/Header/Header";
import PartnerSlider from "../PartnerSlider/PartnerSlider";
import "./Partners.scss";
import { fetchApi } from "../../../fetchApi";
import { useTranslation } from "react-i18next";
import video from '../../../assets/videos/partners.mp4'
import { Helmet } from "react-helmet";
import SuspenseLoader from "../../../components/Loader/SuspenseLoader";


const Partners = () => {
  const { t,i18n } = useTranslation("partners")
  const [myPartners, setMyPartners] = useState([]);
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const tabRefs = useRef([]);


  document.title = i18n.language === "ar" ? 'الشركاء | KeyTime' : 'KeyTime | Partners';

  const getPartners = async () => {
    const response = await fetchApi.get("/partners");
    setMyPartners(response.data);
  };

  useEffect(() => {
    getPartners();
  }, []);

  useEffect(() => {
    if (tabRefs.current[activeTabIndex]) {
      tabRefs.current[activeTabIndex].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [activeTabIndex]);


  const handlePrevClick = () => {
    const newIndex = activeTabIndex > 0 ? activeTabIndex - 1 : myPartners.length - 1;
    setActiveTabIndex(newIndex);
  };

  const handleNextClick = () => {
    const newIndex = activeTabIndex < myPartners.length ? activeTabIndex + 1 : 0;
    setActiveTabIndex(newIndex);
  };



  return (
    <div className="wrapper">
      <SuspenseLoader />

      <Helmet>
        <meta name="title" content={i18n.language === "ar" ? 'الشركاء | KeyTime' : 'KeyTime | Partners'} />
        <meta name="description" content={i18n.language === "ar" ? 'اكتشف شراكات Keytime الشهيرة، وقم بتطوير عملك و تعاون مع شريك مشابه لمشروعك في مجال الاتصالات والتسويق.' : `Explore Keytime's renowned partnerships, elevating your business with industry-leading collaborations in telecom and marketing.`} />
      </Helmet>
      <div className="wrapper__container">
        <div className="partners">
          <Header
            video={video}
          />
          <div className="partners__content">
            <h1>{t('title')}</h1>
            <div className="d-flex align-items-center control">
              <button className="btn p-0" onClick={handlePrevClick}>
                <svg xmlns="http://www.w3.org/2000/svg" width="29.919" height="28.821" viewBox="0 0 29.919 28.821">
                  <path id="Polygon_2" data-name="Polygon 2" d="M11.5,0,23,20H0Z" transform="translate(10) rotate(30)" fill="#fff" />
                </svg>

              </button>

              <ul className="nav nav-tabs" id="myTab" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    ref={el => tabRefs.current[0] = el}
                    className={`nav-link ${activeTabIndex === 0 ? 'active' : ''}`}
                    onClick={() => setActiveTabIndex(0)}
                    id="tab-all" data-bs-toggle="tab" data-bs-target="#tab-pane-all" type="button" role="tab" aria-controls="tab-pane-all" aria-selected={activeTabIndex === 0}>
                    {t('all')}
                  </button>
                </li>
                {
                  myPartners.map((partner, index) =>
                    <li className="nav-item" role="presentation" key={partner.id}>
                      <button
                        ref={el => tabRefs.current[index + 1] = el}
                        onClick={() => setActiveTabIndex(index + 1)}
                        className={`nav-link ${activeTabIndex === index + 1 ? 'active' : ''}`}
                        id={`tab-${index}`} data-bs-toggle="tab"
                        data-bs-target={`#tab-pane-${index}`}
                        type="button" role="tab" aria-controls={`tab-pane-${index}`}
                        aria-selected={activeTabIndex === index + 1}>
                        {i18n.language === "ar" ? partner.title_ar : partner.title}
                      </button>
                    </li>
                  )
                }
              </ul>
              <button className="btn p-0" onClick={handleNextClick}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="23" viewBox="0 0 20 23">
                  <path id="Path_6786" data-name="Path 6786" d="M11.5,0,23,20H0Z" transform="translate(20) rotate(90)" fill="#fff" />
                </svg>

              </button>
            </div>
            <div className="tab-content" id="myTabContent">
              <div
                className={`tab-pane fade ${activeTabIndex === 0 ? 'show active' : ''}`}
                id="tab-pane-all"
                role="tabpanel"
                aria-labelledby="tab-all"
              >
                {myPartners.map((partner, index) => (
                  <div key={partner.id}>
                    <h3>{i18n.language === "ar" ? partner.title_ar : partner.title}</h3>
                    <PartnerSlider partner={partner} />
                  </div>
                ))}
              </div>
              {myPartners.map((partner, index) => (
                <div
                  className={`tab-pane fade ${activeTabIndex === index + 1 ? 'show active' : ''}`}
                  id={`tab-pane-${index}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${index}`}
                  key={partner.id}
                >
                  <h3>{i18n.language === "ar" ? partner.title_ar : partner.title}</h3>
                  <PartnerSlider partner={partner} />
                </div>
              ))}
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};

export default Partners;
