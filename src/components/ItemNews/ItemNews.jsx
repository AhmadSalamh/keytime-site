import { useEffect, useState } from "react";
import "./ItemNews.scss";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";
import ArticleStructuredData from "../ArticleStructuredData/ArticleStructuredData";

const ItemNews = ({ blog }) => {
  const [blogDetails, setBlogDetails] = useState([]);
  const get = () => {
    setBlogDetails(blog.blog.blog)
    console.log();
  }

  useEffect(() => {
    get()
  }, []);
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
      <div className="news-item">
        {blog.length > 0 && (
          <p dangerouslySetInnerHTML={{
            __html: document.documentElement.lang === "ar"
              ? blog.blog_ar
              : blog.blog,
          }}></p>
        )}
      </div>
    </>
  );
};

export default ItemNews;
