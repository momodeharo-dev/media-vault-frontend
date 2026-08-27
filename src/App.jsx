import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import IsPrivate from "./components/IsPrivate";
import Notification from "./components/Notification";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import LibraryPage from "./pages/LibraryPage";
import BrowsePage from "./pages/BrowsePage";
import MediaDetailsPage from "./pages/MediaDetailsPage";

import "./components/notification.css";

function App() {
  const [notification, setNotification] = useState({
    message: "",
    type: "success",
  });

  useEffect(() => {
    const originalAlert = window.alert;

    let notificationTimer;

    window.alert = (message) => {
      const messageText = String(message);

      const lowerMessage = messageText.toLowerCase();

      const isError =
        lowerMessage.includes("error") ||
        lowerMessage.includes("invalid") ||
        lowerMessage.includes("required") ||
        lowerMessage.includes("failed") ||
        lowerMessage.includes("already");

      setNotification({
        message: messageText,
        type: isError ? "error" : "success",
      });

      clearTimeout(notificationTimer);

      notificationTimer = setTimeout(() => {
        setNotification({
          message: "",
          type: "success",
        });
      }, 3000);
    };

    return () => {
      window.alert = originalAlert;

      clearTimeout(notificationTimer);
    };
  }, []);

  const closeNotification = () => {
    setNotification({
      message: "",
      type: "success",
    });
  };

  return (
    <>
      <Navbar />

      <Notification
        message={notification.message}
        type={notification.type}
        onClose={closeNotification}
      />

      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/signup"
          element={<SignupPage />}
        />

        <Route
          path="/browse"
          element={<BrowsePage />}
        />

        <Route
          path="/media/:mediaId"
          element={<MediaDetailsPage />}
        />

        <Route
          path="/library"
          element={
            <IsPrivate>
              <LibraryPage />
            </IsPrivate>
          }
        />
      </Routes>
    </>
  );
}

export default App;