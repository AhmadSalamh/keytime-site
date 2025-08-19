import { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import LoadingBtn from "../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import axios from "axios";
import { FORGOT, baseURL } from "../../Api/api";
import ResetCode from "./ResetCode";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [openResetCode, setOpenResetCode] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${baseURL}/${FORGOT}`, { email: email });
      setOpenResetCode(true);
    } catch (err) {
      if (err?.response?.status === 422) {
        setErr("Email Not Exist");
      } else {
        setErr("Internal Server ERR");
      }
    } finally {
      setLoading(false);
    }
  }
  return openResetCode ? (
    <ResetCode />
  ) : (
    <div
      className="col-lg-6 col-md-8 col-12 d-flex justify-content-center align-items-center m-auto "
      style={{ height: "100vh" }}
    >
      <div className="w-100 p-3">
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label className="text-white">Email :</Form.Label>
            <Form.Control
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              value={email}
              placeholder="Type Your Email..."
              name="email"
              required
            />

            {err !== "" && (
              <Alert variant="danger" className="mt-3">
                {err}
              </Alert>
            )}
            <Button variant="primary" type="submit" className="mt-2 px-4">
              {loading ? <LoadingBtn /> : "Next"}
            </Button>
          </Form.Group>
        </Form>
      </div>
    </div>
  );
}
