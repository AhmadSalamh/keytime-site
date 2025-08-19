import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import AreYouSure from "../AreYouSure/AreYouSure";

export default function CouponTableShow(props) {
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [showPopUp, setShowPopUp] = useState(false);
  const [itemId, setItemId] = useState();
  const searchShow = props.search !== undefined ? props.search : true;
  const dateShow = props.date !== undefined ? props.date : true;

  useEffect(() => {
    props.isSuccess && setShowPopUp(false);
  }, [props.isSuccess]);

  const dataFilter = props.data?.filter((i) =>
    i[props.searchItem]?.toLowerCase().includes(search.toLowerCase())
  );
  const data = dataFilter?.filter((item) => item.created_at.includes(date));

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
          {item2.key === "created_at" || item2.key === "updated_at"
            ? new Date(item[item2.key]).toLocaleDateString()
            : item[item2.key]}
        </td>
      ))}
      <td>
        <div className="d-flex align-items-center justify-content-center gap-2">
          {/* <Link to={`${item.id}`}>
            <FontAwesomeIcon fontSize={"19px"} icon={faPenToSquare} />
          </Link> */}
          <FontAwesomeIcon
            onClick={() => {
              setShowPopUp(true);
              setItemId(item.id);
            }}
            cursor={"pointer"}
            fontSize={"19px"}
            color="red"
            icon={faTrash}
          />
        </div>
      </td>
    </tr>
  ));

  return (
    <>
      <AreYouSure
        title={"هذا الإجراء سيحذف المنتج ولا يمكن التراجع عنه"}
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
              value={search}
              placeholder="Search"
              aria-label="Search"
              onChange={(e) => setSearch(e.target.value)}
            />
          </Form.Group>
        )}
      </div>
      <div style={{ overflow: "auto" }}>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>id</th>
              {headerShow}
              <th>ادارة المشروع</th>
            </tr>
          </thead>
          <tbody>{dataShow}</tbody>
        </Table>
      </div>
    </>
  );
}
