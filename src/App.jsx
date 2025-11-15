import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import HomePage from "./pages/HomePage";
import AllVideosPage from "./pages/AllVideosPage";
import VideoUploadPage from "./components/VideoUpload/VideoUploadPage";
import VideoPlayerPage from "./pages/VideoPlayerPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="videos" element={<AllVideosPage />} />
          <Route path="upload" element={<VideoUploadPage />} />
          <Route path="video/:videoId" element={<VideoPlayerPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
