import Cookie from "cookie-universal";
import { useContext, useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { Axios } from "../../Api/axios";
import { ADMIN } from "../../Api/api";
import { User } from "../../context/RealUser";
import LoadingBtn from "../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import Err403 from "./Errors/403";
export default function RequireAuth({ allowedRoles }) {
  const nav = useNavigate();
  // Get User
  const [user, setUser] = useState("");
  const { role, setRole } = useContext(User);

  console.log(role);
  useEffect(() => {
    Axios.post(`${ADMIN}/current`)
      .then((res) => {
        setUser(res.data);
        setRole(res.data.role);
      })
      .catch(() => nav("/login", { replace: true }));
  }, []);
  // Token & Cookie
  const cookie = Cookie();
  const token = cookie.get("Bearer");
  return token ? (
    user === "" ? (
      <LoadingBtn />
    ) : allowedRoles.includes(role) ? (
      <Outlet />
    ) : (
      <Err403 />
    )
  ) : (
    <Navigate to={"/login"} replace={true} />
  );
}
