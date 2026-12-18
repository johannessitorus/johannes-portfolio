
import { useEffect } from "react";
import { useLocation } from "react-router";
import { portfolio } from "../data/portfolio";

const pageTitles = {
  "/": "Home",
  "/about": "About",
  "/projects": "Projects",
  "/certifications": "Certifications",
  "/contact": "Contact",
};

export default function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const slug = path.match(/^\/projects\/([^/]+)$/i)?.[1];
    const project = portfolio.projects.find((item) => item.slug === slug);
    const page = slug
      ? project?.title || "Project Not Found"
      : pageTitles[path.toLowerCase()] || "Page Not Found";

    document.title =
      `${page} | Johannes Christian Pratama Sitorus`;
  }, [pathname]);

  return null;
}
