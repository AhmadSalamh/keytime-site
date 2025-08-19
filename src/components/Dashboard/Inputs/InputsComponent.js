import { Form } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import InputImage from "./InputImage";

export default function InputsComponent(props) {
  return (
    <>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>{props.mainTitleAr}</Form.Label>
        {props.skeleton ? (
          <div className="col-12 col-lg">
            <Skeleton height={"30px"} />
          </div>
        ) : (
          <Form.Control
            type="text"
            onChange={props.handleChange}
            value={props.value1}
            name={props.name1}
          />
        )}
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>{props.mainTitleEn}</Form.Label>
        {props.skeleton ? (
          <div className="col-12 col-lg">
            <Skeleton height={"30px"} />
          </div>
        ) : (
          <Form.Control
            type="text"
            onChange={props.handleChange}
            value={props.value2}
            name={props.name2}
          />
        )}
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>{props.websiteDescAr}</Form.Label>
        {props.skeleton ? (
          <div className="col-12 col-lg">
            <Skeleton height={"100px"} />
          </div>
        ) : (
          <Form.Control
            onChange={props.handleChange}
            value={props.value3}
            as="textarea"
            rows={3}
            name={props.name3}
          />
        )}
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label> {props.websiteDescEn}</Form.Label>
        {props.skeleton ? (
          <div className="col-12 col-lg">
            <Skeleton height={"100px"} />
          </div>
        ) : (
          <Form.Control
            onChange={props.handleChange}
            value={props.value4}
            as="textarea"
            rows={3}
            name={props.name4}
          />
        )}
      </Form.Group>
      <Form.Group className="mb-0" controlId="formBasicImage">
        <Form.Label>{props.descriptionInput}</Form.Label>
        <Form.Control
          ref={props.openImage}
          onChange={props.handleChangeImage}
          hidden
          type="file"
          name={props.nameImage}
          placeholder="ادخل وصف الخدمة..."
        />
      </Form.Group>
      <InputImage getData={props.get} handleOpenImage={props.handleOpenImage} />
    </>
  );
}
