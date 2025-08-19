import arrowDown from "../../assets/images/home/arrow-down.png";
import SocailIcon from "../../components/SocailIcon/SocailIcon";
import Loader from "../../components/Loader/Loader";
import { fetchApi } from "../../fetchApi";
import ReCAPTCHA from 'react-google-recaptcha';

import Swal from 'sweetalert2';
import { useState } from "react";
import withReactContent from 'sweetalert2-react-content';
import { useTranslation } from "react-i18next";
import './Contact.scss'
import axios from "axios";


const Contact = () => {
    const { t } = useTranslation('home');

    const [formValues, setFormValues] = useState({
        full_name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
    });
    const [formErrors, setFormErrors] = useState({});

    const [isLoading, setIsLoading] = useState(false);

    const MySwal = withReactContent(Swal);

    const [captchaToken, setCaptchaToken] = useState(null);

    const handleCaptchaChange = (token) => {
        setCaptchaToken(token);
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormValues({ ...formValues, [id]: value });

        // Perform validation on change for the current field only
        const fieldError = validateField(id, value);

        setFormErrors({ ...formErrors, [id]: fieldError }); // Update error for the current field
    };

    const validateField = (id, value) => {
        switch (id) {
            case "full_name":
                if (!value.trim()) return t("fullNameError");
                break;
            case "email":
                if (!value) return t("emailError");
                else if (!/\S+@\S+\.\S+/.test(value)) return t("invalidEmailError");
                break;
            case "phone":
                if (!value.trim()) return t('phoneNumberError');
                if (!/^\d+$/.test(value))
                    return t("invalidPhoneNumberError");
                break;
            case "company":
                if (!value.trim()) return t("companyNameError");
                break;
            case "service":
                if (!value) return t("requiredServicerError");
                break;
            case "message":
                if (!value.trim()) return t("messageError");
                break;
            default:
                return "";
        }
    };

    const validateForm = () => {
        let errors = {};
        if (!formValues.full_name.trim()) {
            errors.full_name = t("fullNameError");
        }
        if (!formValues.email) {
            errors.email = t("emailError");
        } else if (!/\S+@\S+\.\S+/.test(formValues.email)) {
            errors.email = t("invalidEmailError");
        }
        if (!formValues.phone.trim()) {
            errors.phone = t('phoneNumberError');
        } else if (!/^\d{10}$/.test(formValues.phone)) {
            errors.phone = t("invalidPhoneNumberError");
        }
        if (!formValues.company.trim()) {
            errors.company = t("companyNameError");
        }
        if (!formValues.service) {
            errors.service = t("requiredServicerError");
        }
        if (!formValues.message.trim()) {
            errors.message = t("messageError");
        }
        return errors;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        const errors = validateForm();

        if (!captchaToken) {
            errors.captcha = t("captchaError");
        }

        if (Object.keys(errors).length === 0) {
            console.log("Form is valid");
            try {
                setIsLoading(true);
                const formDataWithKey = {
                    key: "f3784703956d3f2dbe4037f15eb0a7a1",
                    name: formValues.full_name,
                    email: formValues.email,
                    mobile: formValues.phone,
                    company: formValues.company,
                    service: formValues.service,
                    msg: formValues.message,
                    'g-recaptcha-response': captchaToken // Add the captcha token here
                };
                const response = await axios.post("https://crm.kt-crm.online/ws/addWebLead.php", formDataWithKey, {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
                setIsLoading(false);
                console.log(response); // Log the full response object
                MySwal.fire({
                    title: t('Success'),
                    text: t('successfully'),
                    icon: 'success',
                    confirmButtonText: t('confirmButtonText')
                });
            } catch (error) {
                console.log(error);
                setIsLoading(false);
                MySwal.fire({
                    title: t('Error'),
                    text: t('Failed'),
                    icon: 'error',
                    confirmButtonText: t('confirmButtonText')
                });
            }
        } else {
            console.log("Form is invalid");
            setFormErrors(errors); // Set errors for the entire form
        }
    };

    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="row">
                    <div className="col-xl-7">
                        <div className="contact__section position-relative">
                            <h2>{t('contactTitle')}</h2>
                            <div className="contact__details">
                                <div className="phone-number">
                                    <a href="tel:+966920008298"  style={{opacity:1}}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="67.906" height="67.906" viewBox="0 0 67.906 67.906">
                                            <g id="Phone_icon" data-name="Phone icon" transform="translate(0 0)">
                                                <path id="Icon_feather-phone" data-name="Icon feather-phone" d="M28.254,21.819V25.6a2.523,2.523,0,0,1-2.75,2.523,24.962,24.962,0,0,1-10.886-3.872A24.6,24.6,0,0,1,7.05,16.686,24.962,24.962,0,0,1,3.178,5.75,2.523,2.523,0,0,1,5.688,3H9.472a2.523,2.523,0,0,1,2.523,2.17,16.2,16.2,0,0,0,.883,3.544,2.523,2.523,0,0,1-.568,2.661l-1.6,1.6a20.182,20.182,0,0,0,7.568,7.568l1.6-1.6a2.523,2.523,0,0,1,2.661-.568,16.2,16.2,0,0,0,3.544.883,2.523,2.523,0,0,1,2.17,2.561Z" transform="translate(19.203 18.28)" fill="#fff" />
                                                <g id="Rectangle_663" data-name="Rectangle 663" transform="translate(33.953 0) rotate(45)" fill="none" stroke="#fff" strokeWidth="1">
                                                    <rect width="48.017" height="48.017" rx="14" stroke="none" />
                                                    <rect x="0.5" y="0.5" width="47.017" height="47.017" rx="13.5" fill="none" />
                                                </g>
                                            </g>
                                        </svg>
                                    </a>
                                    <a href="https://api.whatsapp.com/send/?phone=966920008298&text&type=phone_number&app_absent=0" style={{opacity:1}} target="_blank">
                                        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="67.906" height="67.906" viewBox="0 0 67.906 67.906">
                                            <defs>
                                                <clipPath id="clipPath">
                                                    <rect id="Rectangle_5327" data-name="Rectangle 5327" width="26.389" height="26.593" fill="none" />
                                                </clipPath>
                                            </defs>
                                            <g id="Group_12830" data-name="Group 12830" transform="translate(-301.543 -5333.787)">
                                                <g id="Rectangle_663" data-name="Rectangle 663" transform="translate(335.496 5333.787) rotate(45)" fill="none" stroke="#fff" strokeWidth="1">
                                                    <rect width="48.017" height="48.017" rx="14" stroke="none" />
                                                    <rect x="0.5" y="0.5" width="47.017" height="47.017" rx="13.5" fill="none" />
                                                </g>
                                                <g id="Group_12829" data-name="Group 12829" transform="translate(323.301 5352.849)" clipPath="url(#clipPath)">
                                                    <path id="Path_6784" data-name="Path 6784" d="M19.508,15.9c-.325-.178-1.92-1.039-2.219-1.16s-.518-.185-.751.138-.894,1.043-1.094,1.256-.4.234-.721.056a9.055,9.055,0,0,1-2.6-1.741,9.938,9.938,0,0,1-1.753-2.359c-.182-.338,0-.511.17-.669.154-.143.345-.375.518-.561a2.257,2.257,0,0,0,.35-.539.607.607,0,0,0-.006-.58c-.076-.168-.676-1.82-.927-2.493s-.53-.572-.723-.58-.412-.042-.632-.051a1.213,1.213,0,0,0-.9.38A3.705,3.705,0,0,0,6.964,9.711a6.425,6.425,0,0,0,1.222,3.47c.157.227,2.149,3.754,5.46,5.2s3.331,1.009,3.938.976a3.348,3.348,0,0,0,2.292-1.489,2.768,2.768,0,0,0,.252-1.564c-.078-.141-.3-.232-.619-.41m-6.075,7.841A10.719,10.719,0,0,1,7.5,21.955L3.357,23.282l1.347-4a10.78,10.78,0,1,1,8.73,4.462M13.433,0A12.956,12.956,0,0,0,2.339,19.644L0,26.593l7.172-2.3A12.956,12.956,0,1,0,13.433,0" transform="translate(0 0)" fill="#fff" fillRule="evenodd" />
                                                </g>
                                            </g>
                                        </svg>
                                    </a>

                                    <a href="https://api.whatsapp.com/send/?phone=966920008298&text&type=phone_number&app_absent=0" 
                                        target="_blanck"
                                    >
                                        <bdi dir="ltr">920008298</bdi>
                                    </a>
                                </div>
                                <div className="address">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="67.906" height="67.906" viewBox="0 0 67.906 67.906">
                                        <g id="Address_icon" data-name="Address icon" transform="translate(0)">
                                            <g id="Rectangle_663" data-name="Rectangle 663" transform="translate(33.953) rotate(45)" fill="none" stroke="#fff" strokeWidth="1">
                                                <rect width="48.017" height="48.017" rx="14" stroke="none" />
                                                <rect x="0.5" y="0.5" width="47.017" height="47.017" rx="13.5" fill="none" />
                                            </g>
                                            <path id="Icon_metro-location" data-name="Icon metro-location" d="M17.09,1.928a8.735,8.735,0,0,0-8.735,8.735c0,8.735,8.735,19.218,8.735,19.218S25.826,19.4,25.826,10.663A8.735,8.735,0,0,0,17.09,1.928Zm0,14.086a5.35,5.35,0,1,1,5.35-5.35A5.35,5.35,0,0,1,17.09,16.014Zm-3.385-5.35a3.385,3.385,0,1,1,3.385,3.385A3.385,3.385,0,0,1,13.705,10.663Z" transform="translate(17.289 18.261)" fill="#fff" />
                                        </g>
                                    </svg>



                                    <address>
                                        <a target="_blank" href="https://www.google.com/maps/place/Key+Time/@32.339399,-12.97097,3z/data=!4m6!3m5!1s0x3e2f0175b38200a1:0x9cf110d5cb2fb158!8m2!3d24.7487546!4d46.7765303!16s%2Fg%2F11m2733b02?entry=ttu">
                                            {t('locationTitle')}
                                        </a>
                                    </address>
                                </div>
                                <div className="email">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="67.906" height="67.906" viewBox="0 0 67.906 67.906">
                                        <g id="Email_icon" data-name="Email icon" transform="translate(0 0)">
                                            <g id="Rectangle_663" data-name="Rectangle 663" transform="translate(33.953 0) rotate(45)" fill="none" stroke="#fff" strokeWidth="1">
                                                <rect width="48.017" height="48.017" rx="14" stroke="none" />
                                                <rect x="0.5" y="0.5" width="47.017" height="47.017" rx="13.5" fill="none" />
                                            </g>
                                            <path id="Icon_simple-email" data-name="Icon simple-email" d="M24.8,11.78a13.163,13.163,0,0,1-.424,2.855,8.261,8.261,0,0,1-1.11,2.507,5.857,5.857,0,0,1-1.882,1.781,5.311,5.311,0,0,1-2.748.678,3.984,3.984,0,0,1-1.987-.486A3.4,3.4,0,0,1,15.3,17.738a4.256,4.256,0,0,1-3.6,1.809,3.662,3.662,0,0,1-3.144-1.691A5.534,5.534,0,0,1,7.778,15.9a8.446,8.446,0,0,1-.1-2.555,11.869,11.869,0,0,1,.778-3.129,8.505,8.505,0,0,1,1.439-2.4A6.086,6.086,0,0,1,11.87,6.289a5.518,5.518,0,0,1,2.405-.534,7.479,7.479,0,0,1,1.439.123,5.889,5.889,0,0,1,1.116.335,6.037,6.037,0,0,1,.925.488c.282.182.566.37.848.561l-.7,8.038a2.672,2.672,0,0,0,.021.941,1.317,1.317,0,0,0,.287.581,1.033,1.033,0,0,0,.466.3,1.729,1.729,0,0,0,1.636-.322,3.488,3.488,0,0,0,.877-1.116,7.19,7.19,0,0,0,.59-1.678,11.512,11.512,0,0,0,.258-2.089,13.352,13.352,0,0,0-.329-3.9,7.761,7.761,0,0,0-1.445-3.021,6.71,6.71,0,0,0-2.59-1.946A9.4,9.4,0,0,0,13.9,2.357a8.332,8.332,0,0,0-3.732.813A8.563,8.563,0,0,0,7.336,5.426,10.823,10.823,0,0,0,5.48,8.818,15.287,15.287,0,0,0,4.7,13.045a14.054,14.054,0,0,0,.4,4.313,7.789,7.789,0,0,0,1.576,3.091A6.576,6.576,0,0,0,9.343,22.3a10.241,10.241,0,0,0,3.684.616,12.619,12.619,0,0,0,2.418-.26c.4-.08.777-.175,1.137-.281a8.558,8.558,0,0,0,.979-.351l.506,2.274a5.612,5.612,0,0,1-1.1.542,10.547,10.547,0,0,1-1.3.375,12.636,12.636,0,0,1-2.7.3,14.185,14.185,0,0,1-4.931-.794,9.076,9.076,0,0,1-3.595-2.364,9.927,9.927,0,0,1-2.158-3.9,16.647,16.647,0,0,1-.6-5.418,16.523,16.523,0,0,1,1.037-5.2,12.868,12.868,0,0,1,2.5-4.131A11.381,11.381,0,0,1,9.028.989,11.929,11.929,0,0,1,13.963,0a12.454,12.454,0,0,1,4.781.856A9.3,9.3,0,0,1,22.2,3.265a9.883,9.883,0,0,1,2.048,3.721A14.227,14.227,0,0,1,24.8,11.78ZM11.1,13.343a5.426,5.426,0,0,0,.281,2.691,1.443,1.443,0,0,0,1.388.909,1.533,1.533,0,0,0,.475-.088,1.7,1.7,0,0,0,.547-.329,2.92,2.92,0,0,0,.555-.67,5.141,5.141,0,0,0,.51-1.132L15.4,8.478a3.259,3.259,0,0,0-.848-.112,2.934,2.934,0,0,0-1.411.324,2.794,2.794,0,0,0-1,.951A5.582,5.582,0,0,0,11.48,11.2a13.259,13.259,0,0,0-.376,2.137Z" transform="translate(20.712 21.192)" fill="#fff" />
                                        </g>
                                    </svg>
                                    <a href="mailto:sales@keytime.sa">sales@keytime.sa</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-5">
                        <h2>{t("footerTitle")}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <input
                                    type="text"
                                    id="company"
                                    placeholder={t('companyName')}
                                    value={formValues.company}
                                    onChange={handleChange}
                                />
                                {formErrors.company && (
                                    <p className="text-danger mt-2">{formErrors.company}</p>
                                )}
                            </div>
                            <div className="form-group">
                                <input
                                    type="text"
                                    id="full_name"
                                    placeholder={t("fullName")}
                                    value={formValues.full_name}
                                    onChange={handleChange}
                                />
                                {formErrors.full_name && (
                                    <p className="text-danger mt-2">{formErrors.full_name}</p>
                                )}
                            </div>
                            <div className="form-group">
                                <input
                                    type="number"
                                    id="phone"
                                    placeholder={t('phoneNumber')}
                                    value={formValues.phone}
                                    onChange={handleChange}
                                />
                                {formErrors.phone && (
                                    <p className="text-danger mt-2">{formErrors.phone}</p>
                                )}
                            </div>
                            <div className="form-group">
                                <input
                                    type="email"
                                    id="email"
                                    placeholder={t('email')}
                                    value={formValues.email}
                                    onChange={handleChange}
                                />
                                {formErrors.email && (
                                    <p className="text-danger mt-2">{formErrors.email}</p>
                                )}
                            </div>


                            <div className="form-group select-services">
                                <img src={arrowDown} alt="arrowDown" />
                                <select
                                    id="service"
                                    value={formValues.service}
                                    onChange={handleChange}
                                >
                                    <option value="">{t('requiredServices')}</option>
                                    <option value={t("callCenter")}>{t('callCenter')}</option>
                                    <option value={t("Cloud call center")}>{t('Cloud call center')}</option>
                                    <option value={t("CRM")}>{t('CRM')}</option>
                                    <option value={t("Livechat")}>{t('Livechat')}</option>
                                    <option value={t("Video Conferencing")}>{t('Video Conferencing')}</option>
                                    <option value={t("VOIP SOLUTIONS")}>{t('VOIP SOLUTIONS')}</option>
                                    <option value={t("CYBERSECURITY")}>{t('CYBERSECURITY')}</option>
                                    <option value={t("Digital Marketing")}>{t('Digital Marketing')}</option>

                                </select>
                                {formErrors.service && (
                                    <p className="text-danger mt-2">{formErrors.service}</p>
                                )}
                            </div>
                            <div className="form-group">
                                <textarea
                                    id="message"
                                    placeholder={t('message')}
                                    value={formValues.message}
                                    onChange={handleChange}
                                ></textarea>
                                {formErrors.message && (
                                    <p className="text-danger mt-2">{formErrors.message}</p>
                                )}
                            </div>
                            <div className="form-group">
                                <ReCAPTCHA
                                    sitekey="6LemdlgpAAAAAB0XOsdQCzR_kGQt2_1OzWvs3V9p"
                                    onChange={handleCaptchaChange}
                                />
                                {formErrors.captcha && (
                                    <p className="text-danger mt-2">{formErrors.captcha}</p>
                                )}
                            </div>
                            <button type="submit" className="submit-btn position-relative">
                                {
                                    isLoading ? <Loader /> : t('send')
                                }
                            </button>

                            {

                            }
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact