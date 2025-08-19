import "../Blogs/blogs.scss";
import Header from "../../../components/Header/Header";
import DotsPattern from "../../../assets/images/blogs/DotsPattern.png";
import squareShape from "../../../assets/images/blogs/squareshape.png";
import BlurredGreenBall from "../../../assets/images/blogs/Blurred-green-ball.png";
import { fetchApi } from "../../../fetchApi";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import img from '../../../assets/images/blogs/newsbg.jpeg';
import { Helmet } from "react-helmet";
import SuspenseLoader from "../../../components/Loader/SuspenseLoader";
import Loader from "../../../components/Loader/Loader";

const News = () => {
  const { t ,i18n} = useTranslation('blogs');
  const [news, setNews] = useState([]);
  const [links, setLinks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true); // State to track loading


  const getNews = async (pageNumber) => {
    const { data } = await fetchApi.get(`/news?page=${pageNumber}&limit=4`);
    setNews(data.data);
    setLinks(data.links);
    setLoading(false); // Set loading to false when data is fetched

  };

  const handlePagination = (link) => {

    if (!link.url || link.active) return;

    const urlParams = new URLSearchParams(link.url.split('?')[1]);
    const page = urlParams.get('page');
    if (page) {
      console.log("Navigating to page:", page); // Debugging line
      setCurrentPage(parseInt(page));
    }
  };

  useEffect(() => {
    getNews(currentPage);
  }, [currentPage]);

  document.title = document.documentElement.lang === "ar" ? 'Key Time | الأخبار - ابق على اطلاع بتحديثات خدماتنا' : 'KeyTime | News - keep updated with our services updates';

  return (
    <div className="wrapper">
      <SuspenseLoader />

      <Helmet>
        <meta name="title" content={document.documentElement.lang === "ar" ? 'Key Time | الأخبار - ابق على اطلاع بتحديثات خدماتنا' : 'KeyTime | News - keep updated with our services updates'} />
        <meta name="description" content={document.documentElement.lang === "ar" ? 'ابق على إطلاع دائم بآخر الأخبار عبر صفحتنا الويب المخصصة. اعثر على أبرز ما يحدث في سوق العمل و إعلانات الشركات المنافسة في مكان واحد.' : `Stay updated with breaking news on our dedicated web page. Find industry highlights & company announcements in one convenient place.`} />
      </Helmet>
      <div className="wrapper__container">
        <div className="news">
          <Header bgImg={img} />
          <section className="news__list">
            <h1>{t('NewsTitle')}</h1>
            <h2>{t('subNewsTile')}</h2>
            <img src={DotsPattern} alt="dots-pattern icon" />
            <img src={squareShape} alt="square-shape icon" />
            <img src={BlurredGreenBall} alt="blurred-green-ball icon" />

            {
              loading && <Loader />
            }

            {
              !loading && (
                <>
                  <div className="">
                    {news.map((item) => (
                      <div className="news__list__item" key={item.id}>
                        <div className="d-flex gap-2 mb-3" dangerouslySetInnerHTML={{
                          __html: t('blogContent', { content: i18n.language === "ar" ? item.blog_ar : item.blog })

                        }} />
                        <p className="news__date">{new Date(item.new_date).toLocaleDateString()}</p>
                      </div>
                    ))}
                  </div>

                  <ul className="pagination list-unstyled d-flex justify-content-center align-items-center">
                    {links.map((link) => (
                      <li key={link.label}>

                        <span
                          className={link.active ? 'active' : ''}
                          onClick={() => handlePagination(link)}
                        >
                          {link.label === 'Next &raquo;' ? (
                            <>Next &raquo;</>
                          ) : link.label === '&laquo; Previous' ? (
                            <>&laquo; Prev</>
                          ) : (
                            link.label
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )
            }



          </section>
        </div>
      </div>
    </div>
  );
};

export default News;
