import { useContext } from "react";
import { DashLinks } from "./DashLinks";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./bars.css";
import { WindowSize } from "../../../context/WindowContext";
import { Menu } from "../../../context/MenuContext";
import { User } from "../../../context/RealUser";
import Logo from "../../../assets/images/navbar/logo.svg";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function SideBarDash() {
  // Responsive Script
  const WindowContext = useContext(WindowSize);
  const windowSize = WindowContext.windowSize;
  const menu = useContext(Menu);
  const isOpen = menu.isOpen;
  const setIsOpen = menu.setIsOpen;

  // Get Current User
  const { role } = useContext(User);
  return (
    <>
      <div
        style={{
          position: "fixed",
          top: "0",
          left: "0",
          width: "100%",
          height: "100vh",
          zIndex: 1,
          backgroundColor: "rgba(0,0,0,0.2)",
          display: windowSize < "768" && isOpen ? "block" : "none",
        }}
      ></div>
      <div
        className="side-bar pt-3"
        style={{
          left: windowSize < "768" ? (isOpen ? 0 : "-100%") : 0,
          width: isOpen ? "220px" : "fit-content",
          position: windowSize < "768" ? "fixed" : "fixed",
        }}
      >
        {windowSize < "768" && (
          <FontAwesomeIcon
            className="text-white position-absolute ms-3"
            onClick={() => setIsOpen(false)}
            style={{ top: "40px" }}
            icon={faArrowLeft}
          />
        )}

        <div className="text-center mb-4">
          <img width="50px" src={Logo} alt="logo" />
        </div>
        {DashLinks.map(
          (link, key) =>
            link.roles.includes(role) && (
              <NavLink
                key={key}
                to={link.path}
                className={"side-bar-link d-flex align-items-center gap-2"}
                style={{
                  padding: isOpen ? "8px 20px" : "10px 13px",
                  textDecoration: "none",
                }}
              >
                <FontAwesomeIcon icon={link.icon} />
                <p
                  className="mb-0"
                  style={{ display: isOpen ? "block" : "none" }}
                >
                  {link.name}
                </p>
              </NavLink>
            )
        )}
      </div>
    </>
  );
}
