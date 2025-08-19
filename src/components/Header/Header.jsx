import "./header.scss";
import CloseImage from "../../assets/images/services/close.svg";
import arrowBack from "../../assets/images/blog-details/arrow.svg";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";


const Header = (children) => {
  const { t } = useTranslation('blogs');
  return (
    <header
      className="inner-header"
      style={{ backgroundImage: `url(${children?.bgImg})` }}
    >
      {
        children?.video ? <video src={children?.video} autoPlay loop muted playsInline className="video"></video> : null
      }
      <Link to="/">
        <img className="d-none" src={CloseImage} alt="close icon" />
      </Link>
      <div className="back">
        {children?.arrowBack ? (
          <Link to={children?.url}>
            <img src={arrowBack} alt="arrowBack icon" />
            <span>{t("Back")}</span>
          </Link>
        ) : null}
        <h5>{children?.desc}</h5>
      </div>
    </header >
  );
};

export default Header;
