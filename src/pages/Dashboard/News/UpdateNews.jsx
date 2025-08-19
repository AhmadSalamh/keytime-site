import { useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";

import { Axios } from "../../../Api/axios";

import { useNavigate, useParams } from "react-router-dom";
import LoadingBtn from "../../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import { NEWS } from "../../../Api/api";
import ReactQuill from "react-quill";
import QuillToolbar, { modules, formats, ArabicModules } from "./Editor";

export default function UpdateNews() {
  // Data State
  const [form, setForm] = useState({
    title: "",
    title_ar: "",
    alt: "",
    new_date: "",
  });
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState("");
  const [arabicValue, setArabicValue] = useState("");
  const [image, setImage] = useState("");
  const [err, setErr] = useState(false);
  const { id } = useParams();

  const nav = useNavigate("");

  // Change And Submit
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (value !== "" || arabicValue !== "") {
      setLoading(true);
      setErr(false);

      try {
        const formData = new FormData();
        formData.append("title", form.title);
        formData.append("title_ar", form.title_ar);
        formData.append("blog", value);
        formData.append("blog_ar", arabicValue);
        formData.append("image", image);
        formData.append("alt", form.alt);
        formData.append("new_date", form.new_date);
        await Axios.post(`${NEWS}/${id}`, formData);
        nav("/dashboard/news");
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

  useEffect(() => {
    Axios.get(`${NEWS}/${id}`).then((data) => {
      setForm(data.data[0]);
      setValue(data.data[0].blog);
      setArabicValue(data.data[0].blog_ar);
    });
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
              placeholder={"News Title..."}
              ref={focus}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="title_ar">
            <Form.Label>Title (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.title_ar}
              name={"title_ar"}
              type="text"
              placeholder={"News Title In Arabic..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="Experience">
            <Form.Label>Image :</Form.Label>
            <Form.Control
              onChange={(e) => setImage(e.target.files[0])}
              name={"image"}
              type="file"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="title_ar">
            <Form.Label>Alternative Text :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.alt}
              name={"alt"}
              type="text"
              placeholder={"Alternative Text..."}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="new_date">
            <Form.Label>New's Date :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.new_date}
              name={"new_date"}
              type="date"
              required
            />
          </Form.Group>
          <hr />
          <h4>Blog Details</h4>
          <QuillToolbar className="test-1" />
          <ReactQuill
            theme="snow"
            className={`react-quill ${err && value === "" && "border-danger"}`}
            value={value}
            onChange={setValue}
            placeholder={"Write something awesome..."}
            modules={modules}
            formats={formats}
          />
          {err && value === "" && (
            <span className="text-danger">News Detail Is Required</span>
          )}
          <h6 className="my-2">Arabic Blog</h6>
          <QuillToolbar className="test-2" />
          <ReactQuill
            theme="snow"
            className={`react-quill ${
              err && arabicValue === "" && "border-danger"
            }`}
            value={arabicValue}
            onChange={setArabicValue}
            placeholder={"Write something awesome..."}
            modules={ArabicModules}
            formats={formats}
          />
          {err && arabicValue === "" && (
            <span className="text-danger">
              News Detail (Arabic) Is Required
            </span>
          )}
          <Button className="mt-5" variant="primary" type="submit">
            {loading ? <LoadingBtn /> : "Update News "}
          </Button>
        </Form>
      </div>
    </div>
  );
}
