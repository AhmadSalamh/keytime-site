import { useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";

import { Axios } from "../../../Api/axios";

import { useNavigate } from "react-router-dom";
import LoadingBtn from "../../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import { PARTNERS } from "../../../Api/api";

export default function AddPartner() {
  // Data State
  const [form, setForm] = useState({
    title: "",
    title_ar: "",
  });
  const [imagesToShow, setImagesToShow] = useState([]);
  const [images, setImages] = useState([]);
  const nav = useNavigate("");
  const [loading, setLoading] = useState(false);

  // Change And Submit
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("title_ar", form.title_ar);
    for (let i = 0; i < images.length; i++) {
      formData.append("images[]", images[i]);
    }
    try {
      await Axios.post(`${PARTNERS}`, formData);
      nav("/dashboard/partners");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  // Handle Focus
  const focus = useRef(null);
  useEffect(() => {
    focus.current.focus();
  }, []);

  console.log(images);

  function handleImageChange(e) {
    const fileList = e.target.files;
    const fileListArray = Array.from(fileList); // Convert FileList to an array

    const newImages = fileListArray.map((file) => URL.createObjectURL(file));
    setImagesToShow((prevImages) => [...prevImages, ...newImages]);
  }

  const showImages = imagesToShow.map((img, key) => (
    <img width="100px" src={img} key={key} alt="img" />
  ));

  return (
    <div className="w-100">
      <div className="m-3 mb-4 shadow bg-white p-3 rounded">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="title">
            <Form.Label>Name :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.title}
              name={"title"}
              type="text"
              placeholder={"Partner Name..."}
              ref={focus}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="Position_ar">
            <Form.Label>Name (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.title_ar}
              name={"title_ar"}
              type="text"
              placeholder={"Partner Name In Arabic..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="Experience_ar">
            <Form.Label>Partner Images:</Form.Label>
            <Form.Control
              onChange={(e) => {
                handleImageChange(e);
                setImages(e.target.files);
              }}
              type="file"
              multiple
              placeholder={"Description In Arabic..."}
              required
              accept="image/*"
            />
          </Form.Group>
          <div className="d-flex align-items-center gap-2 flex-wrap">
            {showImages}
          </div>
          <Button className="mt-3" variant="primary" type="submit">
            {loading ? <LoadingBtn /> : "Add Partner "}
          </Button>
        </Form>
      </div>
    </div>
  );
}
