import { Outlet } from "react-router-dom";
import "./dashboard.css";
import { useContext } from "react";
import { WindowSize } from "../../context/WindowContext";
import { Menu } from "../../context/MenuContext";
import TopBarDash from "../../components/Dashboard/Bars/TopBarDash";
import SideBarDash from "../../components/Dashboard/Bars/SideBarDash";

export default function Dashboard() {
  // useContext
  const windowContext = useContext(WindowSize);
  console.log(windowContext?.windowSize);

  const windowSize = windowContext?.windowSize;
  const menu = useContext(Menu);
  const isOpen = menu.isOpen;
  return (
    <div className="dashboard position-relative">
      <div className="d-flex">
        <div
          style={{
            marginRight: windowSize > 768 ? (isOpen ? "220px" : "65px") : 0,
          }}
        >
          <SideBarDash />
        </div>
        <div className="w-100">
          <TopBarDash />
          <Outlet />
        </div>
      </div>
    </div>
  );
}
