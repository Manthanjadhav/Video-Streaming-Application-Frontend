import { useNavigate } from "react-router-dom";
import { Film } from "lucide-react";

export default function VideoCard({ video }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/video/${video.videoId}`)}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow cursor-pointer overflow-hidden group"
    >
      <div className="relative bg-gradient-to-br from-purple-400 to-blue-500 h-48 flex items-center justify-center">
        <Film className="w-16 h-16 text-white opacity-50" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
          {video.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2">
          {video.description}
        </p>
      </div>
    </div>
  );
}
