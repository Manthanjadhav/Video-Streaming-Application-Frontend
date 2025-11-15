import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Film } from "lucide-react";
import VideoPlayer from "../components/VideoPlayer/VideoPlayer"; // <- import component

export default function VideoPlayerPage() {
  const { videoId } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/v1/videos/${videoId}`
        );
        if (response.ok) {
          const data = await response.json();
          setVideo(data);
        }
      } catch (err) {
        console.error("Failed to fetch video:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [videoId]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse">
          <div className="bg-gray-300 h-96"></div>
          <div className="p-6">
            <div className="bg-gray-300 h-8 rounded mb-4"></div>
            <div className="bg-gray-300 h-4 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <Film className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Video not found
          </h3>
          <button
            onClick={() => navigate("/")}
            className="mt-4 text-purple-600 hover:text-purple-700"
          >
            Go back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        {/* 🔥 VIDEO PLAYER COMPONENT */}
        <VideoPlayer videoId={video.videoId} />

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {video.title}
          </h1>
          <p className="text-gray-600 leading-relaxed">{video.description}</p>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Video ID:</span>
                <span className="ml-2 text-gray-900 font-mono">
                  {video.videoId}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Content Type:</span>
                <span className="ml-2 text-gray-900">{video.contentType}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
