import { Outlet } from "react-router-dom";
export default function RequireBack() {
  const data = localStorage.getItem("products");
  console.log(data);
  return data === null ? window.history.back() : <Outlet />;
}
