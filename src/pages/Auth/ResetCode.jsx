import { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import LoadingBtn from "../../components/Dashboard/Loading/LoadingBtn/LoadingBtn";
import axios from "axios";
import { CHECk, RESET, baseURL } from "../../Api/api";
import { useNavigate } from "react-router-dom";

export default function ResetCode() {
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [showErr, setShowErr] = useState(false);
  const [openPasswords, setOpenPasswords] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirmation, setNewPasswordConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${baseURL}/${CHECk}`, { code: code });
      setOpenPasswords(true);
      setShowErr(false);
    } catch (err) {
      setShowErr(true);
      if (err?.response?.status === 422) {
        setErr(err?.response?.data?.message);
      } else {
        setErr("Internal Server ERR");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmitNewPasswords(e) {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${baseURL}/${RESET}`, {
        code: code,
        password: newPassword,
        password_confirmation: newPasswordConfirmation,
      });
      nav("/login");
    } catch (err) {
      setShowErr(true);
      if (err?.response?.status === 422) {
        setErr(err?.response?.data?.message);
      } else {
        setErr("Internal Server ERR");
      }
    } finally {
      setLoading(false);
    }
  }
  return (
    <div
      className="col-lg-6 col-md-8 col-12 d-flex justify-content-center align-items-center m-auto "
      style={{ height: "100vh" }}
    >
      <div className="w-100 p-3">
        <Form
          onSubmit={openPasswords ? handleSubmitNewPasswords : handleSubmit}
        >
          <Alert variant="success" className="mt-3">
            We Sent Code To Your Email
          </Alert>
          <Form.Group className="mb-3" controlId="formBasicCode">
            <Form.Label className="text-white">Code :</Form.Label>
            <Form.Control
              onChange={(e) => setCode(e.target.value)}
              type="text"
              value={code}
              placeholder="Code..."
              name="code"
              required
              disabled={openPasswords}
            />
          </Form.Group>

          {openPasswords && (
            <>
              <Form.Group className="mb-3" controlId="formBasicNewPassword">
                <Form.Label className="text-white">New Password :</Form.Label>
                <Form.Control
                  onChange={(e) => setNewPassword(e.target.value)}
                  type="text"
                  value={newPassword}
                  placeholder="New Password..."
                  name="newPassword"
                  required
                />
              </Form.Group>
              <Form.Group
                className="mb-3"
                controlId="formBasicNewPasswordConfimation"
              >
                <Form.Label className="text-white">
                  New Password Confirmation :
                </Form.Label>
                <Form.Control
                  onChange={(e) => setNewPasswordConfirmation(e.target.value)}
                  type="text"
                  value={newPasswordConfirmation}
                  placeholder="New Password Confirmation..."
                  name="newPasswordConfirmation"
                  required
                />
              </Form.Group>
            </>
          )}
          {showErr && (
            <Alert variant="danger" className="mt-3">
              {err}
            </Alert>
          )}
          <Button variant="primary" type="submit" className="mt-3 px-4">
            {loading ? <LoadingBtn /> : "Next"}
          </Button>
        </Form>
      </div>
    </div>
  );
}
