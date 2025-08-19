import { useEffect, useState } from "react";
import "./navbar.scss";
import logo from "../../assets/images/navbar/logo.svg";
import logoFixed from "../../assets/images/navbar/logo-fixed.svg";
import { useLanguage } from "../../context/LanguageContext ";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const { t } = useTranslation('navbar');
  const { toggleDirection, language } = useLanguage()
  const [isActive, setIsActive] = useState(false); // State to manage active class toggle
  const location = useLocation(); // Get the current location


  const [isTop, setIsTop] = useState(false);
  const [dropdownState1, setDropdownState1] = useState(false);
  const [dropdownState2, setDropdownState2] = useState(false);

  // Function to close the dropdown when scrolling  // Function to toggle the dropdown state for a specific index
  const closeDropdownsOnScroll = () => {
    setDropdownState1(false);
    setDropdownState2(false);
  };

  const toggleActive = () => {
    setIsActive(!isActive);
  };

  const removeActive = () => {
    setIsActive(false)
  }

  // Function to close all dropdowns when scrolling

  useEffect(() => {
    window.addEventListener('scroll', closeDropdownsOnScroll);
    return () => {
      window.removeEventListener('scroll', closeDropdownsOnScroll);
    };
  }, []);

  // Close all dropdowns and the active menu when the route changes
  useEffect(() => {
    setIsActive(false);
    setDropdownState1(false);
    setDropdownState2(false);
  }, [location]); // Dependency on location to trigger effect when it changes



  useEffect(() => {
    const handleScroll = () => {
      const isTop = window.scrollY > 100;
      isTop ? setIsTop(true) : setIsTop(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  return (
    <div
      className={`d-flex myNavbar justify-content-between ${isTop ? " scrollDown" : ""
        }`}
    >
      <Link to="/"><img className="logo" src={logo} alt="keyTime" /></Link>
      <Link to="/"> <img src={logoFixed} alt="keyTime" /></Link>
      <div onClick={removeActive} className={`overLay ${isActive ? 'active' : ''}`}></div>
      <div className="d-flex align-items-center">
        <ul
          className={`nav d-flex align-items-center  ${isActive ? 'active' : ''}`}
        >
          <li>
            <Link to="/">
              {t("home")}
            </Link>
          </li>
          <li>
            <div className={`open dropdown `}>
              <a
                className="btn p-0 dropdown-toggle"
                type="button"
                id="triggerId"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                aria-expanded="false"
                onClick={() => setDropdownState1(!dropdownState1)}
                ariaExpanded={dropdownState1 ? 'true' : 'false'}
              >
                {t("ourServices")}
              </a>
              <div className={`dropdown-menu drop-1${dropdownState1 ? ' show' : ''}`} aria-labelledby="triggerId">
                <Link to="/service/call-center-outsourcing" className="dropdown-item" href="#">{t('call')}</Link>
                <Link to="/cloud-call-center" className="dropdown-item" href="#">{t('Cloud')}</Link>
                <Link to="/service/crm-service" className="dropdown-item" href="#">{t('CRM')}</Link>
                <Link to="/service/live-chat-and-chatbots" className="dropdown-item" href="#">{t('Livechat')}</Link>
                <Link to="/service/video-conferencing" className="dropdown-item" href="#">{t('Video')}</Link>
                <Link style={{ direction: "ltr" }} to="/service/voip-solutions" className="dropdown-item" href="#">{t('VOIP')}</Link>
                <Link to="/service/Cybersecurity" className="dropdown-item" href="#">{t('CYBERSECURITY')}</Link>
                <Link to="/service/digital-marketing" className="dropdown-item" href="#">{t('DigitalMarketing')}</Link>
              </div>
            </div>
          </li>
          <li>
            <Link to='/partners'>
              {t("partners")}
            </Link>
          </li>
          <li>
            <div className="dropdown open">
              <a
                className="btn p-0 dropdown-toggle"
                type="button"
                id="triggerId"
                data-bs-toggle="dropdown"
                aria-haspopup="true"
                onClick={() => setDropdownState2(!dropdownState2)}
                ariaExpanded={dropdownState2 ? 'true' : 'false'}
              >
                {t('aboutKeyTime')}
              </a>
              <div className={`dropdown-menu drop-2${dropdownState2 ? ' show' : ''}`} aria-labelledby="triggerId">
                <Link to='/who-we-are' className="dropdown-item" href="#">{t("whoweare")}</Link>
                <Link to='/our-team' className="dropdown-item" href="#">{t("ourteam")}</Link>
                <Link to='/why-us' className="dropdown-item" href="#">{t("why")}</Link>
                <Link to='/news' className="dropdown-item" href="#">{t("news")}</Link>
                <Link to='/blogs' className="dropdown-item" href="#">{t("blogs")}</Link>
                <Link to='/faq' className="dropdown-item" href="#">{t("faq")}</Link>
                <Link to='/policy' className="dropdown-item" href="#">{t("policy")}</Link>
              </div>
            </div>

          </li>
          <li>
            <Link to='/jobs'>
              {t("join")}
            </Link>
          </li>
          <li>
            <Link to='/contact-us'>
              {t("contact")}
            </Link>
          </li>
        </ul>
        <div className="lang-buttons">
          <button
            className={`btn ${language === "en" ? "active" : ""}`}
            onClick={() => toggleDirection("en")}
          >
            EN
          </button>
          <button
            className={`btn ${language === "ar" ? "active" : ""}`}
            onClick={() => toggleDirection("ar")}
          >
            AR
          </button>
        </div>
        <div className="hamburger" onClick={toggleActive}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" viewBox="0 0 24 24">
            <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
