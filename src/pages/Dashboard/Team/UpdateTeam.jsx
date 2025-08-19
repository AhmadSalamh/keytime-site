import { useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";

import { Axios } from "../../../Api/axios";

import { useNavigate, useParams } from "react-router-dom";
import LoadingBtn from "../../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import { TEAM } from "../../../Api/api";

import QuillToolbar from "../Blog/Editor";
import ReactQuill from "react-quill";
import { ArabicModules, formats, modules } from "./Editor";

export default function UpdateTeam() {
  // Data State
  const [form, setForm] = useState({
    title: "",
    title_ar: "",
    Specialization: "",
    Specialization_ar: "",
  });
  const [image, setImage] = useState("");
  const nav = useNavigate("");
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState("");
  const [arabicValue, setArabicValue] = useState("");

  const [err, setErr] = useState(false);
  const { id } = useParams();
  // Change And Submit
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (value !== "") {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("title_ar", form.title_ar);
      formData.append("Specialization", form.Specialization);
      formData.append("Specialization_ar", form.Specialization_ar);
      formData.append("description", value);
      formData.append("description_ar", arabicValue);
      formData.append("image", image);
      try {
        await Axios.post(`${TEAM}/${id}`, formData);
        nav("/dashboard/team");
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    } else {
      setErr(true);
    }
  }

  // Get Job

  useEffect(() => {
    Axios.get(`${TEAM}/${id}`).then((data) => {
      setForm(data.data[0]);
      setValue(data.data[0]?.description);
      setArabicValue(data.data[0]?.description_ar);
    });
  }, []);

  // Change And Submit
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (value !== "" && arabicValue !== "") {
      setLoading(true);
      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("title_ar", form.title_ar);
      formData.append("Specialization", form.Specialization);
      formData.append("Specialization_ar", form.Specialization_ar);
      formData.append("description", value);
      formData.append("description_ar", arabicValue);
      formData.append("image", image);
      try {
        await Axios.post(`${TEAM}/${id}`, formData);
        nav("/dashboard/team");
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    } else {
      setErr(true);
    }
  }

  // Handle Focus
  const focus = useRef(null);
  useEffect(() => {
    focus.current.focus();
  }, []);

  return (
    <div className="w-100">
      <div className="m-3 mb-4 shadow bg-white p-3 rounded">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="title">
            <Form.Label>Title :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.title}
              name={"title"}
              type="text"
              placeholder={"Card Title..."}
              ref={focus}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="Position_ar">
            <Form.Label>Title (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.title_ar}
              name={"title_ar"}
              type="text"
              placeholder={"Card Title In Arabic..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="Specialization">
            <Form.Label>Specialization :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.Specialization}
              name={"Specialization"}
              type="text"
              placeholder={"Specialization..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="Specialization_ar">
            <Form.Label>Specialization (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.Specialization_ar}
              name={"Specialization_ar"}
              type="text"
              placeholder={"Specialization In Arabic..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="image">
            <Form.Label>Team's Card Image:</Form.Label>
            <Form.Control
              onChange={(e) => {
                setImage(e.target.files[0]);
              }}
              type="file"
              accept="image/*"
            />
          </Form.Group>
          <hr />
          <h4>Details</h4>
          <QuillToolbar className="test-1" />
          <ReactQuill
            theme="snow"
            className={`react-quill ${err && value === "" && "border-danger"}`}
            value={value}
            onChange={setValue}
            placeholder={"Write Details..."}
            modules={modules}
            formats={formats}
          />
          {err && value === "" && (
            <span className="text-danger">Details Filed Is Required</span>
          )}
          <hr />
          <h4>Details (Arabic)</h4>
          <QuillToolbar className="test-2" />
          <ReactQuill
            theme="snow"
            className={`react-quill ${
              err && arabicValue === "" && "border-danger"
            }`}
            value={arabicValue}
            onChange={setArabicValue}
            placeholder={"Write Arabic Details..."}
            modules={ArabicModules}
            formats={formats}
          />
          {err && arabicValue === "" && (
            <span className="text-danger">
              Details Filed Arabic Is Required
            </span>
          )}
          <Button className="mt-3" variant="primary" type="submit">
            {loading ? <LoadingBtn /> : "Update"}
          </Button>
        </Form>
      </div>
    </div>
  );
}
