import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { AboutPage, ContactPage, ElmoPage } from "./InnerPages.jsx";
import "./styles.css";

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const routes = {
  "/about": { title: "About WCB Robotics | WCB Robotics", component: <AboutPage /> },
  "/about-us": { title: "About WCB Robotics | WCB Robotics", component: <AboutPage /> },
  "/contact": { title: "Contact WCB Robotics | WCB Robotics", component: <ContactPage /> },
  "/contact-us": { title: "Contact WCB Robotics | WCB Robotics", component: <ContactPage /> },
  "/elmo": { title: "ELMO — Autonomous facade care | WCB Robotics", component: <ElmoPage /> },
};
const route = routes[path] ?? {
  title: "ELMO — A new view on facade care | WCB Robotics",
  component: <App />,
};

document.title = route.title;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>{route.component}</React.StrictMode>,
);
