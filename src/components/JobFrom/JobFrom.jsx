import { useEffect, useState } from "react";
import { fetchApi } from "../../fetchApi";
import { Form, Button, Row, Col } from "react-bootstrap";
import fileIcon from "../../assets/images/join-us/file.svg";
import uploadIcon from "../../assets/images/join-us/upload.svg";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

import { Navigate } from "react-router-dom";
import SuspenseLoader from "../../components/Loader/SuspenseLoader";
import Loader from "../../components/Loader/Loader";
import { useTranslation } from "react-i18next";
import './JobFrom.scss'


const JobFrom = () => {
    const navigate = useNavigate()
    const { t } = useTranslation('join');

    const [isLoading, setIsLoading] = useState(false);

    const MySwal = withReactContent(Swal);
    // Form fields
    const [full_name, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [speciality, setSpeciality] = useState("");

    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState("My Resume - Job Vacancy");
    const [fileUploaded, setFileUploaded] = useState(false);

    // Error messages for each field
    const [fullNameError, setFullNameError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [phoneError, setPhoneError] = useState("");
    const [specialityError, setSpecialityError] = useState("");
    const [fileError, setFileError] = useState("");


    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
            setFileName(e.target.files[0].name);
            setFileUploaded(true);
            setFileError(""); // Clear file error if file is selected
        }
    };

    const validateForm = () => {
        let isValid = true;
        // Reset error messages
        setFullNameError("");
        setEmailError("");
        setPhoneError("");
        setSpecialityError("");
        setFileError("");

        if (!full_name) {
            setFullNameError(t('fullNameError'));
            isValid = false;
        }
        if (!email.includes("@")) {
            setEmailError(t("emailError"));
            isValid = false;
        }
        if (!phone || !/^\d+$/.test(phone)) {
            setPhoneError(t('phoneNumberError'));
            isValid = false;
        }
        if (!speciality) {
            setSpecialityError(t('specialtyError'));
            isValid = false;
        }
        if (!file) {
            setFileError(t('resumeError'));
            isValid = false;
        }
        return isValid;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            console.log("Form submitted");
            let formData = new FormData();
            formData.append('full_name', full_name);
            formData.append('email', email);
            formData.append('phone', phone);
            formData.append('speciality', speciality);
            formData.append('cv', file, fileName);
            try {
                setIsLoading(true);
                const response = await fetchApi.post('/job-requests', formData)
                setIsLoading(false);
                console.log(response.data);
                MySwal.fire({
                    title: t('Success'),
                    text: t('successfully'),
                    icon: 'success',
                    confirmButtonText: t('confirmButtonText')
                }).then((result) => {
                    if (result.isConfirmed) {
                        navigate('/jobs')
                    }
                });
            } catch (error) {
                setIsLoading(false);
                MySwal.fire({
                    title: t('Error'),
                    text: t('Failed'),
                    icon: 'error',
                    confirmButtonText: t('confirmButtonText')
                });
                console.log(error);
            }
        } else {
            console.log("Form is invalid");
        }
    };


    const handleFullNameChange = (value) => {
        setFullName(value);
        if (!value) {
            setFullNameError(t('fullNameError'));
        } else {
            setFullNameError("");
        }
    };

    const handleEmailChange = (value) => {
        setEmail(value);
        if (!value.includes("@")) {
            setEmailError(t("emailError"));
        } else {
            setEmailError("");
        }
    };

    const handlePhoneChange = (value) => {
        setPhone(value);
        if (!value || !/^\d+$/.test(value)) {
            setPhoneError(t('phoneNumberError'));
        } else {
            setPhoneError("");
        }
    };

    const handleSpecialityChange = (value) => {
        setSpeciality(value);
        if (!value) {
            setSpecialityError(t('specialtyError'));
        } else {
            setSpecialityError("");
        }
    };

    return (
        <Form className="form" onSubmit={handleSubmit}>
            <Row>
                <Col md={6}>
                    <Form.Group className="mb-3" controlId="formBasicName">
                        <Form.Control
                            type="text"
                            placeholder={t('fullName')}
                            value={full_name}
                            onChange={(e) => handleFullNameChange(e.target.value)}
                        />
                        {fullNameError && (
                            <div className="text-danger ">{fullNameError}</div>
                        )}
                    </Form.Group>
                </Col>

                <Col md={6}>
                    <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Control
                            type="email"
                            placeholder={t('email')}
                            value={email}
                            onChange={(e) => handleEmailChange(e.target.value)}
                        />
                        {emailError && (
                            <div className=" text-danger">{emailError}</div>
                        )}
                    </Form.Group>
                </Col>
                <Col md={6}>
                    <Form.Group className="mb-3" controlId="formBasicPhone">
                        <Form.Control
                            type="tel"
                            placeholder={t('number')}
                            value={phone}
                            onChange={(e) => handlePhoneChange(e.target.value)}
                        />
                        {phoneError && (
                            <div className=" text-danger ">{phoneError}</div>
                        )}
                    </Form.Group>
                </Col>
                <Col md={6}>
                    <Form.Group className="mb-3" controlId="formBasicSpecialty">
                        <Form.Control
                            type="text"
                            placeholder={t('specialty')}
                            value={speciality}
                            onChange={(e) => handleSpecialityChange(e.target.value)}
                        />
                        {specialityError && (
                            <div className=" text-danger">{specialityError}</div>
                        )}
                    </Form.Group>
                </Col>
                <Col
                    md={12}
                    className={`file mb-3 ${fileUploaded ? "active" : ""}`}
                >
                    <Form.Group controlId="formBasicFile">
                        <Form.Control
                            type="file"
                            accept=".pdf , .doc , .docx,"
                            onChange={handleFileChange}
                        />
                    </Form.Group>
                    <small>{t('UPLOADRESUME')} </small>
                    <div className="resume  align-items-center justify-content-center gap-3">
                        <img src={fileIcon} alt=" file icon" />
                        <p className="mb-0">{fileName}</p>
                    </div>
                    <div className="upload  align-items-center gap-2">
                        <img src={uploadIcon} alt=" upload icon " />
                        <p className="mb-0">{t('UploadAgain')}</p>
                    </div>
                </Col>
                {fileError && (
                    <div className=" text-danger mb-3 ">{fileError}</div>
                )}

                <Button className="d-flex align-items-center justify-content-center" type="submit">
                    {isLoading ? <Loader borderCol='#000' /> : t('Apply')}
                </Button>
            </Row>
        </Form>
    )
}

export default JobFrom