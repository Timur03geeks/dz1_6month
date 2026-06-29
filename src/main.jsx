import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, Router } from "react-router-dom";
import { router } from "./router/router.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
)