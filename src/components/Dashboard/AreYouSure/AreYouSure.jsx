import LoadingBtn from "../Loading/LoadingBtn/LoadingBtn";
import "./AreYouSure.css";
export default function AreYouSure({
  title,
  showPopUp,
  setShowPopUp,
  handleOperation,
  loading,
}) {
  return (
    <>
      {showPopUp && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.2)", zIndex: "9999" }}
        ></div>
      )}
      <div
        className={`position-fixed top-50 start-50 p-5 bg-white text-center col-lg-7 rounded shadow col-md-9 col-11 scale-popup ${
          showPopUp && "scale-popup-scaling"
        }`}
        style={{ zIndex: "99999" }}
      >
        <h1>Are You Sure?</h1>
        <h5>{title}</h5>
        <div className="d-flex align-items-stretch justify-content-center gap-4 mt-4">
          <div
            onClick={handleOperation}
            className="m-0 py-2 col-4 bg-primary text-white rounded pointer d-flex align-items-center justify-content-cetner"
          >
            {loading ? (
              <LoadingBtn classess={"m-auto"} />
            ) : (
              <h1 className="m-auto"> Yes </h1>
            )}
          </div>
          <h1
            onClick={() => setShowPopUp(false)}
            className="m-0 py-2 col-4 bg-secondary text-white rounded pointer"
          >
            No
          </h1>
        </div>
      </div>
    </>
  );
}
