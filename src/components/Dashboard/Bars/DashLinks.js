import { faBlogger } from "@fortawesome/free-brands-svg-icons";
import {
  faUsers,
  faBriefcase,
  faCodePullRequest,
  faHandshake,
  faNewspaper,
  faBuilding,
} from "@fortawesome/free-solid-svg-icons";
import { ADMIN, SUPERADMIN } from "../../../pages/Auth/UserType";

export const DashLinks = [
  {
    name: "Admins",
    path: "/dashboard/admins",
    icon: faUsers,
    roles: [SUPERADMIN],
  },
  {
    name: "Blog",
    path: "/dashboard/blogs",
    icon: faBlogger,
    roles: [ADMIN, SUPERADMIN],
  },
  {
    name: "Jobs",
    path: "/dashboard/jobs",
    icon: faBriefcase,
    roles: [ADMIN, SUPERADMIN],
  },
  {
    name: "Job Requests",
    path: "/dashboard/job-requests",
    icon: faCodePullRequest,
    roles: [ADMIN, SUPERADMIN],
  },
  {
    name: "Partners",
    path: "/dashboard/partners",
    icon: faHandshake,
    roles: [ADMIN, SUPERADMIN],
  },
  {
    name: "News",
    path: "/dashboard/news",
    icon: faNewspaper,
    roles: [ADMIN, SUPERADMIN],
  },
  // {
  //   name: "Team",
  //   path: "/dashboard/team",
  //   icon: faBuilding,
  //   roles: [ADMIN, SUPERADMIN],
  // },
];
