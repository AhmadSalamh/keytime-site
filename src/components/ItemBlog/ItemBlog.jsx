import { useRef, useEffect } from "react";
import "./itemBlog.scss";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import ArticleStructuredData from "../ArticleStructuredData/ArticleStructuredData";

const ItemBlog = ({ blog, linkName }) => {
  const { t, i18n } = useTranslation("blogs");
  const myRef = useRef(null);

  const keywords =
    i18n.language === "ar"
      ? blog.arabic_key_word.map((item) => item.keyword).join(", ")
      : blog.key_word.map((item) => item.keyword).join(", ");

  const formattedTitle = blog.title.replace(/\s+/g, "_");

  useEffect(() => {
    const title = i18n.language === "ar" ? blog.title_ar : blog.title;
    const modifiedHtmlString = title.replace(/{{position}}/g, title);
    if (myRef.current) {
      myRef.current.innerHTML = modifiedHtmlString;
    }
  }, [i18n.language, blog.title, blog.title_ar]);

  return (
    <>
      <ArticleStructuredData
        title={blog.title}
        description={blog.googleDescription}
        url={blog.url}
        imageUrl={blog.img}
        datePublished={blog.created_at}
        type="Article"
      />
      <Helmet>
        <meta name="keywords" content={keywords} />
      </Helmet>
      <div className="blog-item">
        <img src={blog.img} alt={blog.alt} />
        <div>
          <h2 ref={myRef}></h2>
          <p>{new Date(blog.created_at).toLocaleDateString()}</p>
          <Link to={`/${linkName}/${blog.id}/${formattedTitle}`}>
            {t("ReadMore")}
          </Link>
        </div>
      </div>
    </>
  );
};

export default ItemBlog;
