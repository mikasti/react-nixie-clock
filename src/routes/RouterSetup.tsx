import React from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import MainClockPage from "../components/timer/MainClockPage";

const routerSetup = createBrowserRouter([
  {
    path: "/",
    children: [
      { index: true, element: <Navigate to="/timer" replace /> },
      { path: "timer", element: <MainClockPage /> },
    ],
  },
]);

export default routerSetup;
