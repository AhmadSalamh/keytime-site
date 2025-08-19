import { Outlet, createBrowserRouter, useLocation } from "react-router-dom";
import whatsapp from "../src/assets/images/home/whats-icon.svg";
import Home from "./pages/Website/Home/Home";
import CloudService from "./pages/Website/Service/CloudService";
import CrmService from "./pages/Website/Service/CrmService";
import CallCenterService from "./pages/Website/Service/CallCenter";
import LiveChat from "./pages/Website/Service/LiveChat";
import VideoConferencing from "./pages/Website/Service/VideoConferencing";
import Blogs from "./pages/Website/Blogs/Blogs";
import BlogDetails from "./pages/Website/BlogDetails/BlogDetails";
import JoinUs from "./pages/Website/JoinUs/JoinUs";
import JobOpening from "./pages/Website/JobOpening/JobOpening";
import Partners from "./pages/Website/Partners/Partners";
import Integration from "./pages/Website/Integration/Integration";
import WhoWeAre from "./pages/Website/WhoWeAre/WhoWeAre";
import Dashboard from "./pages/Dashboard/Dashboard";
import Admins from "./pages/Dashboard/Admins/Admin";
import Login from "./pages/Auth/Login";
import AddAdmin from "./pages/Dashboard/Admins/AddAdmin";
import UpdateAdmin from "./pages/Dashboard/Admins/UpdateAdmin";
import Faq from "./pages/Website/Faq/Faq";
import Policy from "./pages/Website/Policy/Policy"
import RequireAuth from "./pages/Auth/RequireAuth";
import { ADMIN, SUPERADMIN } from "./pages/Auth/UserType";
import News from "./pages/Website/News/News";
import NewsDetails from "./pages/Website/NewsDetails/NewsDetails";
import VoipSolutions from "./pages/Website/Service/VoipSolutions";
import Cybersecurity from "./pages/Website/Service/Cybersecurity";
import Jobs from "./pages/Dashboard/Jobs/Jobs";
import UpdateJob from "./pages/Dashboard/Jobs/UpdateJob";
import AddJob from "./pages/Dashboard/Jobs/AddJob";
import JobsRequests from "./pages/Dashboard/Jobs Requests/JobsRequests";
import JobRequest from "./pages/Dashboard/Jobs Requests/JobRequest";
import DashPartners from "./pages/Dashboard/Partners/DashPartner";
import UpdatePartner from "./pages/Dashboard/Partners/UpdatePartner";
import AddPartner from "./pages/Dashboard/Partners/AddPartner";
import DashBlogs from "./pages/Dashboard/Blog/Blogs";
import UpdateBlog from "./pages/Dashboard/Blog/UpdateBlog";
import AddBlog from "./pages/Dashboard/Blog/AddBlog";
import { Suspense, useEffect, useState } from "react";
import DashNews from "./pages/Dashboard/News/News";
import UpdateNews from "./pages/Dashboard/News/UpdateNews";
import AddNews from "./pages/Dashboard/News/AddNews";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetCode from "./pages/Auth/ResetCode";
import ReactGA from "react-ga";
import Team from "./pages/Website/Team/Team";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import KtChat from "./components/chat/ktchat";
import DigitalMarketing from "./pages/Website/DigitalMarketing/DigitalMarketing";
import ContactUS from "./pages/Website/Contact/Contact.-us";
import DashTeam from "./pages/Dashboard/Team/DashTeam";
import UpdateTeam from "./pages/Dashboard/Team/UpdateTeam";
import AddTeam from "./pages/Dashboard/Team/AddTeam";
const TRACKING_ID = "BpHr0Y1aaX6hvuIQd13Q0Z80TmObr3r6WxuVCYDq2Ew"; // OUR_TRACKING_ID

ReactGA.initialize(TRACKING_ID);

const Layout = () => {
  const location = useLocation();
  useEffect(() => {
    ReactGA.pageview(location.pathname + location.search);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location]);

  return (
    <Suspense>
      <div className="myApp">
        <Navbar />
        <Outlet />966920008298
        <Footer />
        <KtChat />
        <a href="https://api.whatsapp.com/send/?phone=966920008298&text&type=phone_number&app_absent=0"
          target="_blank"
          className=" position-fixed"
          style={{ zIndex: "9998", right: "26px", bottom: "105px" }}>
          <img src={whatsapp} width={"48px"} height={"48px"} alt="whatsapp" />
        </a>
      </div>
    </Suspense>
  );
};
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/who-we-are",
        element: <WhoWeAre />,
      },
      {
        path: "/our-team",
        element: <Team />,
      },
      {
        path: "/cloud-call-center",
        element: <CloudService />,
      },
      {
        path: "/service/digital-marketing",
        element: <DigitalMarketing />,
      },
      {
        path: "/service/crm-service",
        element: <CrmService />,
      },
      {
        path: "/service/call-center-outsourcing",
        element: <CallCenterService />,
      },
      {
        path: "/service/live-chat-and-chatbots",
        element: <LiveChat />,
      },
      {
        path: "/contact-us",
        element: <ContactUS />,
      },
      {
        path: "/service/video-conferencing",
        element: <VideoConferencing />,
      },
      {
        path: "/service/voip-solutions",
        element: <VoipSolutions />,
      },
      {
        path: "/service/Cybersecurity",
        element: <Cybersecurity />,
      },

      {
        path: "/blogs",
        element: <Blogs />,
      },
      {
        path: "/blogs/:id/:title",
        element: <BlogDetails />,
      },
      {
        path: "/news",
        element: <News />,
      },
      {
        path: "/news/:id/:title",
        element: <NewsDetails />,
      },
      {
        path: "/jobs",
        element: <JoinUs />,
      },
      {
        path: "/jobs/:id",
        element: <JobOpening />,
      },
      {
        path: "/partners",
        element: <Partners />,
      },
      {
        path: "/why-us",
        element: <Integration />,
      },
      {
        path: "/faq",
        element: <Faq />,
      },
      {
        path: "/policy",
        element: <Policy />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "login/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "login/forgot-password/reset-code",
        element: <ResetCode />,
      },
    ],
  },
  {
    element: <RequireAuth allowedRoles={[SUPERADMIN, ADMIN]} />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
        children: [
          {
            element: <RequireAuth allowedRoles={[SUPERADMIN]} />,
            children: [
              {
                path: "admins",
                element: <Admins />,
              },
              {
                path: "admins/add",
                element: <AddAdmin />,
              },
              {
                path: "admins/:id",
                element: <UpdateAdmin />,
              },
            ],
          },
          {
            path: "jobs",
            element: <Jobs />,
          },
          {
            path: "jobs/:id",
            element: <UpdateJob />,
          },
          {
            path: "jobs/add",
            element: <AddJob />,
          },
          {
            path: "job-requests",
            element: <JobsRequests />,
          },
          {
            path: "job-requests/:id",
            element: <JobRequest />,
          },
          {
            path: "partners",
            element: <DashPartners />,
          },
          {
            path: "partners/:id",
            element: <UpdatePartner />,
          },
          {
            path: "partners/add",
            element: <AddPartner />,
          },
          {
            path: "blogs",
            element: <DashBlogs />,
          },
          {
            path: "blogs/:id",
            element: <UpdateBlog />,
          },
          {
            path: "blogs/add",
            element: <AddBlog />,
          },
          {
            path: "news",
            element: <DashNews />,
          },
          {
            path: "news/:id",
            element: <UpdateNews />,
          },
          {
            path: "news/add",
            element: <AddNews />,
          },
          {
            path: "team",
            element: <DashTeam />,
          },
          {
            path: "team/:id",
            element: <UpdateTeam />,
          },
          {
            path: "team/add",
            element: <AddTeam />,
          },
        ],
      },
    ],
  },
]);
