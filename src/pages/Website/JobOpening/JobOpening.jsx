import Header from "../../../components/Header/Header";
import person from "../../../assets/images/join-us/person.svg";
import experience from "../../../assets/images/join-us/experience.svg";
import "./JobOpening.scss";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchApi } from "../../../fetchApi";
import img from '../../../assets/images/join-us/Joinus.jpg'
import { useTranslation } from "react-i18next";
import JobFrom from "../../../components/JobFrom/JobFrom";


const JobOpening = () => {
  const { t } = useTranslation('join');
  const param = useParams("id");
  const [jobDetails, setJobDetails] = useState({});

  const getJobDetails = async () => {
    const { data } = await fetchApi.get(`/jobs/${param.id}`);
    setJobDetails(data);
  };

  useEffect(() => {
    getJobDetails();
    document.title = `jobs/${jobDetails.position}`


  }, []);

  return (
    <div className="wrapper">
      <div className="wrapper__container">
        <div className="job-opening">
          <Header
            bgImg={img}
          />
          <section className="join-us__content">
            <h1>{t('title')}</h1>
            <h2>{t('OpenVacancies')}</h2>
            <section>
              <div className="d-flex flex-column justify-content-center justify-content-md-start flex-md-row  align-items-center mb-4">
                <div className="w-50">
                  <div className="d-flex justify-content-center justify-content-md-start  align-items-center gap-3 mb-2">
                    <img src={person} alt=" Person icon" />
                    <span>{t('Position')} </span>
                  </div>
                  <h2>
                    {document.documentElement.lang === "ar"
                      ? jobDetails.position_ar
                      : jobDetails.position}
                  </h2>
                </div>
                <div className="w-50">
                  <div className="d-flex justify-content-center justify-content-md-start align-items-center gap-3 mb-2">
                    <img src={experience} alt=" Experience icon" />
                    <span> {t('Experience')} </span>
                  </div>
                  <h2>
                    {document.documentElement.lang === "ar"
                      ? jobDetails.experience_ar
                      : jobDetails.experience}
                  </h2>
                </div>
              </div>
              <JobFrom />
            </section>
          </section>
        </div>
      </div>
    </div>
  );
};

export default JobOpening;
