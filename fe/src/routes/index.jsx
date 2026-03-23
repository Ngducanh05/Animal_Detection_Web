import React from "react";
import { createBrowserRouter } from "react-router-dom";
import { LoginCallback } from "@okta/okta-react";
import AppLayout from "../components/layout/AppLayout";
import { RequiredAuth } from "./RequiredAuth"; // Đảm bảo file này tồn tại ở src/routes/RequiredAuth.jsx

// Import các trang
import HomePage from "../pages/HomePage";
import ImageDetectionPage from "../pages/ImageDetectionPage";
import VideoDetectionPage from "../pages/VideoDetectionPage";
import RealtimeDetectionPage from "../pages/RealtimeDetectionPage";
import HistoryPage from "../pages/HistoryPage";
import DashboardPage from "../pages/DashboardPage";
import AboutPage from "../pages/AboutPage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

export const router = createBrowserRouter([
  // --- NHÓM 1: AUTH ---
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/login/callback", element: <LoginCallback /> },

  // --- NHÓM 2: APP ---
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "about", element: <AboutPage /> }, // Trang công khai
      
      // Bọc các trang cần đăng nhập trong RequiredAuth
      {
        element: <RequiredAuth />,
        children: [
          { index: true, element: <HomePage /> },
          { path: "detect/image", element: <ImageDetectionPage /> },
          { path: "detect/video", element: <VideoDetectionPage /> },
          { path: "detect/realtime", element: <RealtimeDetectionPage /> },
          { path: "history", element: <HistoryPage /> },
          { path: "dashboard", element: <DashboardPage /> },
        ],
      },
    ],
  },
]);