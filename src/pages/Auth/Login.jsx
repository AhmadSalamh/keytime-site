import axios from "axios";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Cookie from "cookie-universal";
import Alert from "react-bootstrap/Alert";
import { LOGIN, baseURL } from "../../Api/api";
import LoadingBtn from "../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import { Link } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const cookie = Cookie();
  // Handle Change Input
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  // Handle Submit
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${baseURL}/${LOGIN}`, form);
      const token = res.data.data.token;
      cookie.set("Bearer", token);
      setLoading(false);
      window.location.pathname = "/dashboard";
    } catch (err) {
      console.log(err);
      setLoading(false);
      if (err.response.status === 401) {
        setErr("Email or Password is not Correct");
      } else {
        setErr("Internal Server ERR");
      }
    }
  }

  return (
    <>
      <div
        className="col-lg-6 col-md-8 col-12 d-flex justify-content-center align-items-center m-auto "
        style={{ height: "100vh" }}
      >
        <div className="w-100 p-3">
          <h1 className="text-white mb-5">Login Now</h1>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label className="text-white">Email :</Form.Label>
              <Form.Control
                onChange={handleChange}
                type="email"
                placeholder="Email.."
                value={form.email}
                name="email"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label className="text-white">Password :</Form.Label>
              <Form.Control
                onChange={handleChange}
                type="password"
                value={form.password}
                placeholder="Password..."
                name="password"
                required
              />
            </Form.Group>
            {err !== "" && <Alert variant="danger">{err}</Alert>}
            <div className="d-flex align-items-center justify-content-between">
              <Button variant="primary" type="submit" className=" px-4">
                {loading ? <LoadingBtn /> : "Login"}
              </Button>
              <Link
                to="forgot-password"
                className="text-decoration-underline m-0"
              >
                Forgot Password ?
              </Link>
            </div>
          </Form>
        </div>
      </div>
    </>
  );
}
