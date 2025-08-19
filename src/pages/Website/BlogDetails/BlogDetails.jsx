import "./blogdetails.scss";
import Header from "../../../components/Header/Header";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchApi } from "../../../fetchApi";
import { Helmet } from "react-helmet";
import ArticleStructuredData from "../../../components/ArticleStructuredData/ArticleStructuredData";
import SuspenseLoader from "../../../components/Loader/SuspenseLoader";
import { useTranslation } from "react-i18next";


const BlogDetails = () => {
  const { t, i18n } = useTranslation("blogs");

  const param = useParams("id");
  const [blogDetails, setBlogDetails] = useState([]);
  const [keyWords, setKeyWords] = useState([])

  const getBlogDetails = async () => {
    const { data } = await fetchApi.get(`/blogs/${param.id}`);
    setBlogDetails(data);

    const mykeyWords = i18n.language === "ar" ? data[0].arabic_key_word.map((item) => item.keyword).join(", ") : data[0].key_word.map((item) => item.keyword).join(", ");
    setKeyWords(mykeyWords)
    document.title = data[0].googleTitle
  };

  useEffect(() => {
    getBlogDetails();
  }, []);

  return (
    <div className="wrapper">
      <SuspenseLoader />
      <ArticleStructuredData
        title={blogDetails.title}
        description={blogDetails.googleDescription}
        url={`https://beta.keytime.sa/api/blogs/${param.id}`}
        imageUrl={blogDetails.img}
        datePublished={blogDetails.created_at}
        type="Article"
      />
      <Helmet>
        <meta name="description" content={i18n.language === "ar" ? blogDetails.length > 0 && blogDetails[0].googleDescription_ar : blogDetails.length > 0 && blogDetails[0].googleDescription} />
        <meta name="title" content={i18n.language === "ar" ? blogDetails.length > 0 && blogDetails[0].googleTitle_ar : blogDetails.length > 0 && blogDetails[0].googleTitle} />
        <meta name="keywords" content={blogDetails.length > 0 && keyWords} />
      </Helmet>

      <div className="wrapper__container">
        <div className="blog-details">
          <Header
            bgImg={blogDetails.length > 0 && blogDetails[0].img} // Added closing curly brace
            desc={i18n.language === "ar" ? blogDetails.length > 0 && blogDetails[0].title_ar : blogDetails.length > 0 && blogDetails[0].title}
            arrowBack={true}
            url="/blogs"
          />
          <section className="blog-details__content">
            <ul>
              <li>
                {/* <span>1</span> */}
                {blogDetails.length > 0 && (
                  <p dangerouslySetInnerHTML={{

                    __html: t('blogContent', { content: i18n.language === "ar" ? blogDetails[0].blog_ar : blogDetails[0].blog })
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

export default BlogDetails;
