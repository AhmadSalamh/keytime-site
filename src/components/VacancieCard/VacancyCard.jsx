import { useState } from "react";
import Button from "../Button/Button";
import "./VacancyCard.scss";
import person from "../../assets/images/join-us/person.svg";
import experience from "../../assets/images/join-us/experience.svg";
import { useTranslation } from "react-i18next";

const VacancyCard = ({ job }) => {
  const [isVisibility, setIsVisibility] = useState(false);
  const { t } = useTranslation('join');

  return (
    <div className="vacancy-card">
      <div>
        <div>
          <img src={person} alt=" Person icon" />
          <span>{t('Position')}</span>
        </div>
        <h2>
          {document.documentElement.lang === "ar" ? job.position_ar : job.position}
        </h2>
        <button
          onClick={() => setIsVisibility(true)}
          className={`btn d-flex align-items-center gap-1 p-0 ${isVisibility ? "hide" : "show"
            }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="103"
            height="3"
            viewBox="0 0 103 3"
          >
            <line
              id="Line"
              x1="103"
              transform="translate(0 1.5)"
              fill="none"
              stroke="#49a38b"
              strokeWidth="3"
            />
          </svg>
          <span>{t('showMore')}</span>
        </button>
      </div>
      <hr />
      <div>
        <div>
          <img src={experience} alt=" Experience icon" />
          <span>{t('Experience')}</span>
        </div>
        <h2>
          {document.documentElement.lang === "ar"
            ? job.experience_ar
            : job.experience
          }
        </h2>
      </div>
      <Button text={t('Apply')} url={`/jobs/${job.id}`} />
      <section className={`w-100 ${isVisibility ? "show" : "hide"}`}>
        <article>
          <p>
            {
              document.documentElement.lang === "ar" ? job.description_ar : job.description
            }
          </p>
        </article>
        <button
          onClick={() => setIsVisibility(false)}
          className="btn d-flex align-items-center p-0 gap-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="103"
            height="3"
            viewBox="0 0 103 3"
          >
            <line
              id="Line"
              x1="103"
              transform="translate(0 1.5)"
              fill="none"
              stroke="#49a38b"
              strokeWidth="3"
            />
          </svg>
          <span>{t('showLess')}</span>
        </button>
      </section>
    </div>
  );
};

export default VacancyCard;
