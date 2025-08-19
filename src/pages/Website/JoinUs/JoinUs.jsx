import { useEffect, useState } from "react";
import Header from "../../../components/Header/Header";
import VacancyCard from "../../../components/VacancieCard/VacancyCard";
import "./joinUs.scss";
import { fetchApi } from "../../../fetchApi";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet";
import SuspenseLoader from "../../../components/Loader/SuspenseLoader";
import img from '../../../assets/images/join-us/Joinus.jpg'
import JobFrom from "../../../components/JobFrom/JobFrom";

const JoinUs = () => {
  const [jobs, setJobs] = useState([]);
  const { t } = useTranslation('join');
  document.title = "Join Us"


  const getJobs = async () => {
    const { data } = await fetchApi.get("/jobs");
    setJobs(data);
  };
  useEffect(() => {
    getJobs();
    console.log(jobs);
  }, []);

  return (
    <div className="wrapper">
      <SuspenseLoader />

      <Helmet>
        <meta name="title" content={document.documentElement.lang === "ar" ? 'انضم الينا | KeyTime' : 'KeyTime |Join Us '} />
        <meta name="description" content={document.documentElement.lang === "ar" ? 'كن جزءًا من مجتمع ديناميكي مبتكر الحلول لخدمات الإنصالات والتسويق.' : `Become part of a dynamic community driving innovation in telecom and marketing solutions.`} />
      </Helmet>
      <div className="wrapper__container">
        <div className="join-us">
          <Header
            bgImg={img}

          />
          <section className="join-us__content">
            <h1>{t('title')}</h1>
            <JobFrom />
            {
              jobs.length > 0 && (
                <>
                  <h2>{t('OpenVacancies')}</h2>
                  <div className="join-us__vacancies ">
                    {jobs.map((job) => (
                      <VacancyCard job={job} key={job.id} />
                    ))}
                  </div>
                </>
              )
            }

          </section>
        </div>
      </div>
    </div>
  );
};

export default JoinUs;
