import { useEffect, useState } from "react";

import { Axios } from "../../../Api/axios";

import { useParams } from "react-router-dom";
import { JOBSREQUESTS } from "../../../Api/api";
import TransformDate from "../../../helpers/TransformDate";
import LoadingTable from "../../../components/Dashboard/Loading/TableLoading/LoadingTable";

export default function JobRequest() {
  // Data State
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    speciality: "",
    cv: "",
    cover_letter: "",
    created_at: "",
  });
  const [loading, setLoading] = useState(true);

  const { id } = useParams();

  // Get Job

  useEffect(() => {
    Axios.get(`${JOBSREQUESTS}/${id}`)
      .then((data) => setForm(data.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="w-100">
      {loading ? (
        <LoadingTable />
      ) : (
        <div className="m-3 mb-4 shadow bg-white p-3 rounded">
          <div className="d-flex align-items-center gap-2">
            <h4 className="m-0">Full Name:</h4>
            <h5 className="m-0 text-secondary">{form?.full_name}</h5>
          </div>
          <div className="d-flex align-items-center gap-2 mt-4">
            <h4 className="m-0">Email:</h4>
            <h5 className="m-0 text-secondary">{form?.email}</h5>
          </div>
          <div className="d-flex align-items-center gap-2 mt-4">
            <h4 className="m-0">Phone Number:</h4>
            <h5 className="m-0 text-secondary">{form?.phone}</h5>
          </div>
          <div className="d-flex align-items-center gap-2 mt-4">
            <h4 className="m-0">Speciality:</h4>
            <h5 className="m-0 text-secondary">{form?.speciality}</h5>
          </div>{" "}
          <div className="d-flex align-items-center gap-2 mt-4">
            <h4 className="m-0">Cv:</h4>
            <a
              href={form?.cv}
              target="_blank"
              className="m-0 text-secondary fs-5"
            >
              {form?.cv}
            </a>
          </div>
          <div className="d-flex  flex-column gap-2 mt-4">
            <h4 className="m-0">Cover Letter:</h4>
            <h5 className="m-0 text-secondary">{form?.cover_letter}</h5>
          </div>
          <div className="d-flex  flex-column gap-2 mt-4">
            <h4 className="m-0">Request Sent In:</h4>
            <h5 className="m-0 text-secondary">
              {TransformDate(form?.created_at)}
            </h5>
          </div>
        </div>
      )}
    </div>
  );
}
