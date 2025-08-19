import "./blogs.scss";
import Header from "../../../components/Header/Header";
import ItemBlog from "../../../components/ItemBlog/ItemBlog";
import DotsPattern from "../../../assets/images/blogs/DotsPattern.png";
import squareShape from "../../../assets/images/blogs/squareshape.png";
import BlurredGreenBall from "../../../assets/images/blogs/Blurred-green-ball.png";
import { fetchApi } from "../../../fetchApi";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import video from '../../../assets/videos/Blog.mp4'
import { Helmet } from "react-helmet";
import SuspenseLoader from "../../../components/Loader/SuspenseLoader";
import Loader from "../../../components/Loader/Loader";

const Blogs = () => {
  const { t } = useTranslation('blogs');
  const [blogs, setBlogs] = useState([]);
  const [links, setLinks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true); // State to track loading


  const getBlogs = async (pageNumber) => {
    const { data } = await fetchApi.get(`/blogs?page=${pageNumber}&limit=4`);
    setBlogs(data.data);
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



  document.title = document.documentElement.lang === "ar" ? 'KeyTime| المدونة - ارفع مستوى أعمالك التجارية بين الشركات (B2B).' : 'KeyTime | Blog- elevate your B2B business'

  useEffect(() => {
    getBlogs(currentPage);
  }, [currentPage]);

  return (
    <div className="wrapper">
      <SuspenseLoader />

      <Helmet>
        <meta name="title" content={document.documentElement.lang === "ar" ? 'KeyTime| المدونة - ارفع مستوى أعمالك التجارية بين الشركات (B2B).' : 'KeyTime | Blog- elevate your B2B business'} />
        <meta name="description" content={document.documentElement.lang === "ar" ? 'اكتشف رؤى الإتصالات والتسويق في مدونات Keytime. قم بتطوير عملك B2B حسب ما هو جديد في مجال مشروعك و استفد من النصائح الإستراتيجية.' : `Discover telecom and marketing insights in Keytime's blogs. Elevate your B2B business with industry trends and strategic tips.`} />
      </Helmet>
      <div className="wrapper__container">
        <div className="blogs">
          <Header video={video} />
          <section className="blogs__list">
            <h1>{t('BlogsTitle')}</h1>
            <h2>
              {t('subBlogsTile')}
            </h2>
            <img src={DotsPattern} alt="DotsPattern" />
            <img src={squareShape} alt="squareShape" />
            <img src={BlurredGreenBall} alt="BlurredGreenBall" />

            {
              loading && <Loader />
            }

            {

              !loading && (
                <>
                  <div className="">
                    {blogs.map((blog) => (
                      <ItemBlog key={blog.id} linkName="blogs" blog={blog} />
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

export default Blogs;
