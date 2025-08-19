import { useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";

import { Axios } from "../../../Api/axios";

import { useNavigate, useParams } from "react-router-dom";
import LoadingBtn from "../../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import { JOBS } from "../../../Api/api";

export default function UpdateJob() {
  // Data State
  const [form, setForm] = useState({
    position: "",
    position_ar: "",
    experience: "",
    experience_ar: "",
    description: "",
    description_ar: "",
  });
  const nav = useNavigate("");
  const { id } = useParams();
  const [loading, setLoading] = useState(false);

  // Get Job

  useEffect(() => {
    Axios.get(`${JOBS}/${id}`).then((data) => setForm(data.data));
  }, []);

  // Change And Submit
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await Axios.post(`${JOBS}/${id}`, form);
      nav("/dashboard/jobs");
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

  return (
    <div className="w-100">
      <div className="m-3 mb-4 shadow bg-white p-3 rounded">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="Position">
            <Form.Label>Position :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.position}
              name={"position"}
              type="text"
              placeholder={"Position Title..."}
              ref={focus}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="Position_ar">
            <Form.Label>Position (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.position_ar}
              name={"position_ar"}
              type="text"
              placeholder={"Position Title In Arabic..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="Experience">
            <Form.Label>Experience :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.experience}
              name={"experience"}
              type="text"
              placeholder={"Experience..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="Experience_ar">
            <Form.Label>Experience (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.experience_ar}
              name={"experience_ar"}
              type="text"
              placeholder={"Experience In Arabic..."}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="Experience">
            <Form.Label>Description :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.description}
              name={"description"}
              type="text"
              placeholder={"Description..."}
              required
              as={"textarea"}
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="Experience_ar">
            <Form.Label>Description (Arabic) :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.description_ar}
              name={"description_ar"}
              type="text"
              placeholder={"Description In Arabic..."}
              required
              as={"textarea"}
            />
          </Form.Group>
          <Button className="mt-3" variant="primary" type="submit">
            {loading ? <LoadingBtn /> : "Update Job "}
          </Button>
        </Form>
      </div>
    </div>
  );
}
