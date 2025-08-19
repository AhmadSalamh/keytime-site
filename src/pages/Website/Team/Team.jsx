import Header from "../../../components/Header/Header";
import { useTranslation } from "react-i18next";
import img from "../../../assets/images/team/Img.png";
import line from "../../../assets/images/team/Line.png";

import hail from "../../../assets/images/team/Mr Hail Image.png";
import Ali from "../../../assets/images/team/Alishammari.jpg";
import Ahmad from "../../../assets/images/team/Ahmad.png";
import Ahmad_ from "../../../assets/images/team/Ahmad_.png";
import Jihad from "../../../assets/images/team/jihad.png"
import Hussam from "../../../assets/images/team/Hussam.png";
import MohamedAhmed from "../../../assets/images/team/MohamedAhmed.png";

import Talal from "../../../assets/images/team/Talal.png";
import Moamen from "../../../assets/images/team/Moamen.png";
import Abd from "../../../assets/images/team/Abd el majeed.png";
import Muhanad from "../../../assets/images/team/Muhanad.png";
import Muhamad from "../../../assets/images/team/Muhamad.png";

import Ahmadkamel from "../../../assets/images/team/Ahmad kamel.png";
import Okab from "../../../assets/images/team/Okab_.png";
import Mhamad from "../../../assets/images/team/Mhamad.png";
import Majd from "../../../assets/images/team/Majd.png";
import Ruba from "../../../assets/images/team/Ruba.png";

import Hajar from "../../../assets/images/team/Hajar.png";
import Hamza from "../../../assets/images/team/Hamza.png";
import Wejdan from "../../../assets/images/team/Wejdan.png";
import abdelaziz from "../../../assets/images/team/abdelaziz.png";
import Abdullah from "../../../assets/images/team/Abdullah.png";
import Mahmoud from "../../../assets/images/team/Mahmoud.png";
import Karim from "../../../assets/images/team/Karim.png";
import Pavel from "../../../assets/images/team/Pavel.png";

import Rachad from "../../../assets/images/team/Rachad.png";
import Jad from "../../../assets/images/team/Jad.png";
import Asmaa from "../../../assets/images/team/Asma.jpg";
import Sally from "../../../assets/images/team/Sally.jpg";
import Lexie from "../../../assets/images/team/Lexie.png";
import Rama from "../../../assets/images/team/Rama.png";
import Amina from "../../../assets/images/team/Amina.png";

import Mazen from "../../../assets/images/team/mazen.png";
import Judy from "../../../assets/images/team/judy.png";

import Tahani from "../../../assets/images/team/Tahani.png";
import AliSh from "../../../assets/images/team/Ali-sh.png";
import Ziad from "../../../assets/images/team/Ziad.png";
import Faisal from "../../../assets/images/team/Faisal.png";
import Manal from "../../../assets/images/team/Manal.png";
import Jury from "../../../assets/images/team/Jury.png";
import Alanoud from "../../../assets/images/team/Alanoud.png";
import Salma from "../../../assets/images/team/Salma.png";

import saad from "../../../assets/images/team/saad.png";
import abdsha from "../../../assets/images/team/abd-sha.png";
import moshal from "../../../assets/images/team/moshal.png";

import mohamadAbbas from "../../../assets/images/team/mohamadAbbas.png";
import ammar from "../../../assets/images/team/ammar.png";
import damana from "../../../assets/images/team/damana.png";




import defualtWomen from "../../../assets/images/team/defualt-women.png";
import defualtman from "../../../assets/images/team/defualt-man.png";

import MohamedKhalf from '../../../assets/images/team/MhamadKhalaf.png'

import "./Team.scss";
import { useEffect, useState } from "react";
import { fetchApi } from "../../../fetchApi";

const Team = () => {
    const [myTeam, setMyTeam] = useState([]);

    const { t } = useTranslation("team");
    document.title = "Our Team";

    const getTeams = async () => {
        const response = await fetchApi.get("/team");
        setMyTeam(response.data);
    };

    const managmentTeamData = t('managmentTeam', { returnObjects: true });
    const firstMember = managmentTeamData?.[0] || {};
    const { ahoud_name, ahoud_specialization, ahoud_certificate, ahoud_experiance_in, ahoud_skills = [] } = firstMember;


    useEffect(() => {
        getTeams();
    }, []);

    return (
        <div className="wrapper">
            <div className="wrapper__container">
                <div className="team">
                    <Header bgImg={img} />
                    <h1> {t("title")}</h1>
                    <div className="team__content">
                        <ul>
                            <li>
                                <h2>
                                    <img src={line} alt="" />
                                    <span>{t("titleSection-one")}</span>
                                </h2>

                                <div>
                                    <figure>
                                        <img src={hail} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-1")}</h6>

                                            <span>{t("jobTitle-1")} </span>

                                            <p>{t("desc-1-1")}</p>
                                            <p>{t("desc-1-2")}</p>
                                            <p>{t("desc-1-3")}</p>
                                            <p>{t("desc-1-4")}</p>
                                            <p>{t("desc-1-5")}</p>
                                            <p>{t("desc-1-6")}</p>
                                            {/* <p>{t("desc-1-4")}</p> */}
                                        </figcaption>
                                    </figure>
                                    <figure>
                                        <img src={Ali} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-2")}</h6>
                                            <span>{t("jobTitle-2")} </span>

                                            <p>{t("desc-2-1")}</p>
                                            <p>{t("desc-2-2")}</p>
                                            <p>{t("desc-2-3")}</p>
                                            <p>{t("desc-2-4")}</p>
                                        </figcaption>
                                    </figure>
                                    {/*<figure style={{ color: "white", textAlign: "center" }}>
                                        <h5 style={{ height: "100%", backgroundColor: "black", opacity: "0.5", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: '0', width: '100%' }}>
                                            {t("titleSection-e")}
                                        </h5>
                                    </figure>*/}

                                    <figure>
                                        <img src={Hussam} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-4")}</h6>

                                            <span>{t("jobTitle-4")} </span>

                                            <p>{t("desc-4-1")}</p>
                                            <p>{t("desc-4-2")}</p>
                                            <p>{t("desc-4-3")}</p>
                                        </figcaption>
                                    </figure>
                                </div>
                            </li>

                            <li>
                                <h2>
                                    <img src={line} alt="" />
                                    <span>{t("titleSection-two")}</span>
                                </h2>
                                <div>
                                    <figure>
                                        <img src={Talal} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-5")}</h6>
                                            <span>{t("jobTitle-5")} </span>

                                            <p>{t("desc-5-1")}</p>
                                            <p>{t("desc-5-2")}</p>
                                            <p>{t("desc-5-3")}</p>
                                        </figcaption>
                                    </figure>

                                    <figure>
                                        <img src={MohamedKhalf} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-60")}</h6>
                                            <span>{t("jobTitle-26")} </span>

                                            <p>{t("desc-75-4")}</p>
                                            <p>{t("desc-72-1")}</p>
                                            <p>{t("desc-73-2")}</p>
                                            <p>{t("desc-74-3")}</p>
                                        </figcaption>
                                    </figure>

                                    <figure>
                                        <img src={Muhamad} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-9")}</h6>
                                            <span>{t("jobTitle-7")} </span>

                                            <p>{t("desc-9-1")}</p>
                                            <p>{t("desc-9-2")}</p>
                                        </figcaption>
                                    </figure>

                                    <figure>
                                        <img src={Ahmad_} alt="" />
                                        <figcaption>
                                            <h6>{t('techTeamMembers', { returnObjects: true })[0]["name"]}</h6>
                                            <span>{t('techTeamMembers', { returnObjects: true })[0]["position"]}</span>
                                            <p>{t('techTeamMembers', { returnObjects: true })[0]["education"][0]}</p>
                                            <p>{t('techTeamMembers', { returnObjects: true })[0]["education"][1]}</p>
                                            <p>{t('techTeamMembers', { returnObjects: true })[0]["education"][2]}</p>
                                            <p>{t('techTeamMembers', { returnObjects: true })[0]["certAndExp"][0]}</p>
                                            <p>{t('techTeamMembers', { returnObjects: true })[0]["certAndExp"][1]}</p>
                                            <p>{t('techTeamMembers', { returnObjects: true })[0]["certAndExp"][2]}</p>
                                            <p>{t('techTeamMembers', { returnObjects: true })[0]["certAndExp"][3]}</p>
                                        </figcaption>
                                    </figure>

                                    <figure>
                                        <img src={Jihad} alt="" />
                                        <figcaption>
                                            <h6>{t('techTeamMembers', { returnObjects: true })[1]["name"]}</h6>
                                            <span>{t('techTeamMembers', { returnObjects: true })[1]["position"]}</span>
                                            <p>{t('techTeamMembers', { returnObjects: true })[1]["experience"]}</p>
                                        </figcaption>
                                    </figure>

                                    <figure>
                                        <img src={defualtWomen} alt="" />
                                        <figcaption>
                                            <h6>{t('techTeamMembers', { returnObjects: true })[2]["name"]}</h6>
                                            <span>{t('techTeamMembers', { returnObjects: true })[2]["position"]}</span>
                                            <p>{t('techTeamMembers', { returnObjects: true })[2]["education"]}</p>
                                            <p>{t('techTeamMembers', { returnObjects: true })[2]["certAndExp"]}</p>
                                        </figcaption>
                                    </figure>
                                    {/* <figure>
                                        <img src={ammar} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-53")}</h6>
                                            <span>{t("jobTitle-20")} </span>

                                            <p>{t("desc-54-1")}</p>
                                            <p>{t("desc-54-2")}</p>
                                            <p>{t("desc-54-3")}</p>
                                        </figcaption>
                                    </figure>
                                    <figure>
                                        <img src={damana} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-54")}</h6>
                                            <span>{t("jobTitle-21")} </span>

                                            <p>{t("desc-55-1")}</p>
                                            <p>{t("desc-55-2")}</p>
                                            <p>{t("desc-55-3")}</p>
                                        </figcaption>
                                    </figure> */}
                                </div>
                            </li>

                            <li>
                                <h2>
                                    <img src={line} alt="" />
                                    <span>{t("titleSection-three")}</span>
                                </h2>
                                <div>

                                    <figure>
                                        <img src={Mhamad} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-11")}</h6>

                                            <span>{t("jobTitle-9")} </span>

                                            <p>{t("desc-11-1")}</p>
                                            <p>{t("desc-5-3")}</p>
                                            <p>{t("desc-11-2")}</p>
                                            <p>{t("desc-11-3")}</p>
                                        </figcaption>
                                    </figure>

                                    <figure>
                                        <img src={defualtWomen} alt="" />
                                        <figcaption>
                                            <h6>{ahoud_name}</h6>
                                            <span>{ahoud_specialization} </span>
                                            <p>{ahoud_certificate}</p>
                                            <p>{ahoud_experiance_in}</p>

                                            {ahoud_skills.map((skill, index) => (
                                                <p key={index}>{skill}</p>
                                            ))}
                                        </figcaption>
                                    </figure>
                                </div>
                            </li>

                            <li>
                                <h2>
                                    <img src={line} alt="" />
                                    <span>{t("titleSection-four")}</span>
                                </h2>
                                <div>
                                    <figure>
                                        <img src={Hamza} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-15")}</h6>

                                            <span>{t("jobTitle-11")} </span>

                                            <p>{t("desc-15-1")}</p>
                                            <p>{t("desc-15-2")}</p>
                                        </figcaption>
                                    </figure>
                                    <figure>
                                        <img src={Wejdan} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-16")}</h6>

                                            <span>{t("jobTitle-11")} </span>

                                            <p>{t("desc-16-1")}</p>
                                            <p>{t("desc-16-2")}</p>
                                        </figcaption>
                                    </figure>

                                    <figure>
                                        <img src={Judy} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-59")}</h6>
                                            <span>{t("jobTitle-25")}</span>
                                            <p>{t("desc-66-1")}</p>
                                            <p>{t("desc-67-2")}</p>
                                            <p>{t("desc-68-3")}</p>
                                            <p>{t("desc-69-4")}</p>
                                            <p>{t("desc-70-5")}</p>
                                            <p>{t("desc-71-6")}</p>
                                        </figcaption>
                                    </figure>
                                    {/* <figure>
                                        <img src={Mahmoud} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-17")}</h6>

                                            <span>{t("jobTitle-12")} </span>

                                            <p>{t("desc-17-1")}</p>
                                            <p>{t("desc-17-2")}</p>
                                        </figcaption>
                                    </figure> ----*/}

                                    <figure>
                                        <img src={Pavel} alt="" />
                                        <figcaption>
                                            <h6>{t("titleName-21")}</h6>

                                            <span>{t("jobTitle-13")} </span>

                                            <p>{t("desc-21-1")}</p>
                                            <p>{t("desc-21-2")}</p>
                                        </figcaption>
                                    </figure>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Team;
