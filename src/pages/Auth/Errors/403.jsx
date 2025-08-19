import { Link } from "react-router-dom";
import "./403.css";
export default function Err403({ role }) {
  return (
    <div className="d-flex align-items-center justify-content-center w-100">
      <div className="text-wrapper">
        <div className="title" data-content={403}>
          403 - ACCESS DENIED
        </div>
        <div className="subtitle">
          Oops, You don't have permission to access this page.
          <Link
            className="d-block text-center btn btn-primary"
            to={"/dashboard"}
          >
            Go To Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
