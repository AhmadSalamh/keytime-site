import LoadingBtn from "../LoadingBtn/LoadingBtn";

export default function LoadingTable({ classess }) {
  return (
    <div
      className="position-absolute top-0 start-0 w-100 h-100"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.2)" }}
    >
      <div className="position-relative w-100 h-100 d-flex align-items-center justify-content-center">
        <LoadingBtn />
      </div>
    </div>
  );
}
