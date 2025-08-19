import { Link } from "react-router-dom";
import "./button.scss";
const Button = ({ text, url }) => {
  return (
    <Link className="global-btn" to={url}>
      {text}
    </Link>
  );
};

export default Button;
