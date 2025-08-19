import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import Cookie from "cookie-universal";

import { useNavigate } from "react-router-dom";
import { Menu } from "../../../context/MenuContext";
import { Axios } from "../../../Api/axios";
import { LOGOUT } from "../../../Api/api";

import LoadingBtn from "../Loading/LoadingBtn/LoadingBtn";

export default function TopBarDash() {
  const [loading, setLoading] = useState(false);
  const menu = useContext(Menu);
  const setIsOpen = menu.setIsOpen;
  const cookie = Cookie();
  const nav = useNavigate("");
  // handle Logout
  async function handleLogout() {
    try {
      setLoading(true);
      await Axios.post(`${LOGOUT}`);
      cookie.remove("Bearer");
      nav("/login");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="top-bar py-2">
      <div className="d-flex justify-content-between align-items-center h-100">
        <div className="d-flex gap-3 align-items-center flex-row-reverse">
          <FontAwesomeIcon
            onClick={() => setIsOpen((prev) => !prev)}
            cursor={"pointer"}
            icon={faBars}
          />
        </div>
        <Button variant="primary" onClick={handleLogout}>
          {loading ? <LoadingBtn /> : "Logout"}
        </Button>
      </div>
    </div>
  );
}
