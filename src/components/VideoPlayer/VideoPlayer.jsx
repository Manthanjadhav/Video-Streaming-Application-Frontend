import React from "react";

export default function VideoPlayer({ videoId }) {
  if (!videoId) {
    return (
      <div className="w-full bg-black text-white p-4 rounded">
        Invalid video source
      </div>
    );
  }

  const streamUrl = `http://localhost:8080/api/v1/videos/stream/${videoId}`;

  return (
    <div className="relative w-full bg-black rounded-xl overflow-hidden">
      <video
        className="w-full h-full rounded-xl"
        controls
        autoPlay
        src={streamUrl}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
