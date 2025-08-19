import { useEffect, useRef, useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";

import { Axios } from "../../../Api/axios";

import { useNavigate } from "react-router-dom";
import LoadingBtn from "../../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import { ADMIN } from "../../../Api/api";

export default function AddAdmin() {
  // Data State
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const nav = useNavigate("");
  const [err, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Change And Submit
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    let flag = true;
    if (form.password !== form.password_confirmation) {
      flag = false;
      setError("Password And Password Confirmation Dose not match");
    }
    if (flag) {
      setLoading(true);
      try {
        await Axios.post(`${ADMIN}/add`, form);
        nav("/dashboard/admins");
      } catch (err) {
        console.log(err);
        if (err?.response?.status === 422) {
          setError("Email Has Already Been Taken");
        }
      } finally {
        setLoading(false);
      }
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
          <Form.Group className="mb-3" controlId="formBasicTitle_ar">
            <Form.Label>Name :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.name}
              name={"name"}
              type="text"
              placeholder={"Admin Name..."}
              ref={focus}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicTitle_ar">
            <Form.Label>Email :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.email}
              name={"email"}
              type="email"
              placeholder={"Admin Email..."}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="formBasicTitle_ar">
            <Form.Label>Password :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.password}
              name={"password"}
              type="password"
              placeholder={"Admin Password..."}
              minLength={8}
              required
            />
          </Form.Group>{" "}
          <Form.Group className="mb-3" controlId="formBasicTitle_ar">
            <Form.Label>Password Confirmation :</Form.Label>
            <Form.Control
              onChange={handleChange}
              value={form.password_confirmation}
              name={"password_confirmation"}
              type="password"
              placeholder={"Admin Password Confirmation..."}
              minLength={8}
              required
            />
          </Form.Group>
          {err !== "" && <Alert variant="danger">{err}</Alert>}
          <Button className="mt-3" variant="primary" type="submit">
            {loading ? <LoadingBtn /> : "Add Admin "}
          </Button>
        </Form>
      </div>
    </div>
  );
}
