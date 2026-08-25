import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import IsPrivate from "./components/IsPrivate";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import LibraryPage from "./pages/LibraryPage";
import BrowsePage from "./pages/BrowsePage";
import MediaDetailsPage from "./pages/MediaDetailsPage";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/signup" element={<SignupPage />} />

        <Route path="/browse" element={<BrowsePage />} />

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