import { useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";

import { Axios } from "../../../Api/axios";

import { useNavigate, useParams } from "react-router-dom";
import LoadingBtn from "../../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import { PARTNERS } from "../../../Api/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

export default function UpdatePartner() {
  // Data State
  const [form, setForm] = useState({
    title: "",
    title_ar: "",
  });

  const [partner_images, setPartnerImages] = useState([]);
  const [deletedImages, setDeletedImages] = useState([]);

  const nav = useNavigate("");
  const { id } = useParams();
  const [loading, setLoading] = useState(false);

  // Get Job

  useEffect(() => {
    Axios.get(`${PARTNERS}/${id}`).then((data) => {
      setForm(data.data[0]);
      setPartnerImages(data.data[0].partner_images);
    });
  }, []);

  // Handle Delete Img
  function handleDeleteImg(id, realId) {
    setPartnerImages((prev) => prev.filter((_, index) => index !== id));
    setDeletedImages((prev) => [...prev, realId]);
  }

  console.log(partner_images);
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
    for (let i = 0; i < partner_images.length; i++) {
      formData.append(
        "images[]",
        partner_images[i].img ? partner_images[i].img : partner_images[i]
      );
    }
    for (let i = 0; i < deletedImages.length; i++) {
      formData.append("images_ids[]", deletedImages[i]);
    }

    try {
      await Axios.post(`${PARTNERS}/${id}`, formData);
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

  const showImages = partner_images?.map((img, key) => (
    <div key={key} className="position-relative">
      <img
        width="100px"
        src={img.name ? URL.createObjectURL(img) : img?.img}
        alt="img"
      />

      <p
        className="m-0 position-absolute rounded-circle text-center"
        onClick={() => handleDeleteImg(key, img.id)}
        style={{
          backgroundColor: "red",
          cursor: "pointer",
          display: "block",
          width: "20px",
          height: "20px",
          lineHeight: "20px",
          top: "-7px",
          right: "-7px",
        }}
      >
        <FontAwesomeIcon icon={faXmark} />
      </p>
    </div>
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
                setPartnerImages((prev) => [...prev, ...e.target.files]);
              }}
              type="file"
              multiple
              accept="image/*"
            />
          </Form.Group>
          <div className="d-flex align-items-center gap-2 flex-wrap">
            {showImages}
          </div>
          <Button className="mt-3" variant="primary" type="submit">
            {loading ? <LoadingBtn /> : "Update Partner "}
          </Button>
        </Form>
      </div>
    </div>
  );
}
