import {
  faCopy,
  faEye,
  faPenToSquare,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import { Link } from "react-router-dom";
import AreYouSure from "../AreYouSure/AreYouSure";
import PaginatedItems from "../Pagination/Pagination";
import LoadingTable from "../Loading/TableLoading/LoadingTable";
import "./table.css";

export default function TableShow(props) {
  // States
  //  --- Filter ---
  const [date, setDate] = useState("");
  // --- Delete PopUp States ---
  const [showPopUp, setShowPopUp] = useState(false);
  const [itemId, setItemId] = useState();
  // --- Serach Operations ---
  const searchShow = props.search !== undefined ? props.search : true;
  const dateShow = props.date !== undefined ? props.date : true;

  useEffect(() => {
    props.isSuccess && setShowPopUp(false);
  }, [props.isSuccess]);

  // Filter Data By Date
  const data = props.data?.filter((item) => item.created_at.includes(date));

  // Render Table Data
  const headerShow = props.header.map((item, key) => (
    <th key={key}>{item.name}</th>
  ));
  const dataShow = data?.map((item, key) => (
    <tr key={key}>
      <td>{key + 1}</td>
      {props.header.map((item2, key2) => (
        <td
          style={{
            maxWidth: "0",
            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
          key={key2}
        >
          {item2.key === "created_at" || item2.key === "updated_at" ? (
            new Date(item[item2.key]).toLocaleDateString()
          ) : item2.key === "img" ? (
            <img width={"50px"} src={item[item2.key]} alt="img-banner" />
          ) : item2.key === "cv" ? (
            <a href={item[item2.key]} target="_blank">
              Click To See Cv
            </a>
          ) : item2.key === "partner_images" ? (
            <div className="d-flex align-items-center gap-2">
              {item[item2.key].map((img, key) => (
                <img src={img.img} width="30px" key={key} alt="img" />
              ))}
            </div>
          ) : item2.key === "key_word" ? (
            item[item2.key].map((keyword, key) => (
              <span
                className="bg-primary me-1 rounded p-1 text-white"
                style={{ userSelect: "none" }}
                key={key}
              >
                {keyword.keyword}
              </span>
            ))
          ) : (
            item[item2.key]
          )}
        </td>
      ))}
      {props.action === true ? (
        <td>
          <div className="d-flex align-items-center gap-2">
            <Link to={`${item.id}`}>
              {props.view ? (
                <FontAwesomeIcon fontSize={"19px"} icon={faEye} />
              ) : (
                <FontAwesomeIcon fontSize={"19px"} icon={faPenToSquare} />
              )}
            </Link>
            <FontAwesomeIcon
              onClick={() => {
                setShowPopUp(true);
                setItemId(item.id);
              }}
              cursor={"pointer"}
              fontSize={"19px"}
              color="#BA2551"
              icon={faTrash}
            />
          </div>
        </td>
      ) : (
        ""
      )}
    </tr>
  ));

  return (
    <>
      <AreYouSure
        title={"This action will delete the selection and cannot be undone"}
        showPopUp={showPopUp}
        setShowPopUp={setShowPopUp}
        handleOperation={() => {
          props.delete(itemId);
        }}
        loading={props.deleteLoading}
      />

      <div className="d-flex flex-wrap justify-content-between gap-3">
        <div className="d-flex col-12 col-md-6 ">
          {dateShow && (
            <div className="mb-3 col-6">
              <Form.Group className="pe-1" controlId="formBasicCategories">
                <Form.Control
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </Form.Group>
            </div>
          )}
        </div>
        {searchShow && (
          <Form.Group
            className="mb-3 col-12 col-md-3 "
            controlId="formBasicCategories"
          >
            <Form.Control
              type="search"
              placeholder={`Search By ${props.searchItem}`}
              aria-label="Search"
              onChange={(e) => {
                props.setSearchTable(e.target.value);
              }}
            />
          </Form.Group>
        )}
      </div>
      <div style={{ overflow: "auto" }}>
        <table className="position-relative styled-table">
          {props.isFetching && <LoadingTable />}
          <thead>
            <tr>
              <th>id</th>
              {headerShow}
              {props.action === true ? <th>Action </th> : ""}
            </tr>
          </thead>
          <tbody>
            {props.isLoading ? (
              <tr className="text-center">
                <td colSpan={12}>Loading...</td>
              </tr>
            ) : (
              dataShow
            )}
          </tbody>
        </table>

        <div className="d-flex align-items-center justify-content-end flex-wrap">
          <div className="col-lg-1 col-md-4 col-6">
            <Form.Select
              onChange={(e) => {
                props.setLimit(e.target.value);
              }}
              aria-label="Default select example"
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
            </Form.Select>
          </div>
          <PaginatedItems
            setPage={props.setPage}
            itemsPerPage={props.limit}
            data={props.data}
            total={props.total}
          />
        </div>
      </div>
    </>
  );
}
