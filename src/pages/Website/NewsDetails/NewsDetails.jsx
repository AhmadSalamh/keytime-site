import "../BlogDetails/blogdetails.scss";
import Header from "../../../components/Header/Header";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchApi } from "../../../fetchApi";
import { Helmet } from "react-helmet";
import ArticleStructuredData from "../../../components/ArticleStructuredData/ArticleStructuredData";


const NewsDetails = () => {
  const param = useParams("id");
  const [newDetails, setBlogDetails] = useState([]);
  const [keyWords, setKeyWords] = useState([])

  const getNewsDetails = async () => {
    const { data } = await fetchApi.get(`/news/${param.id}`);
    setBlogDetails(data);
    const mykeyWords = document.documentElement.lang === "ar" ? data[0].arabic_key_word.map((item) => item.keyword).join(", ") : data[0].key_word.map((item) => item.keyword).join(", ");

    setKeyWords(mykeyWords)
    document.title = data[0].googleTitle
  };

  useEffect(() => {
    getNewsDetails();
  }, []);

  return (
    <div className="wrapper">
      <ArticleStructuredData
        title={newDetails.title}
        description={newDetails.googleDescription}
        url={`https://beta.keytime.sa/api/news/${param.id}`}
        imageUrl={newDetails.img}
        datePublished={newDetails.created_at}
        type="news"
      />
      <Helmet>
        <meta name="description" content={document.documentElement.lang === "ar" ? newDetails.length > 0 && newDetails[0].googleDescription_ar : newDetails.length > 0 && newDetails[0].googleDescription} />
        <meta name="title" content={document.documentElement.lang === "ar" ? newDetails.length > 0 && newDetails[0].googleTitle_ar : newDetails.length > 0 && newDetails[0].googleTitle} />
        <meta name="keywords" content={newDetails.length > 0 && keyWords} />
      </Helmet>
      <div className="wrapper__container">
        <div className="news-details">
          <Header
            bgImg={newDetails.length > 0 && newDetails[0].img} // Added closing curly brace
            arrowBack={true}
            url="/news"
            desc={document.documentElement.lang === "ar" ? newDetails.length > 0 && newDetails[0].title_ar : newDetails.length > 0 && newDetails[0].title}
          />
          <section className="news-details__content">
            <ul>
              <li>

                {newDetails.length > 0 && (
                  <p dangerouslySetInnerHTML={{
                    __html: document.documentElement.lang === "ar"
                      ? newDetails[0].blog_ar
                      : newDetails[0].blog,
                  }}></p>
                )}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default NewsDetails;
