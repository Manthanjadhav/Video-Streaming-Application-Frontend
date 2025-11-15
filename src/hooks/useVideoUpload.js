import { useState } from "react";

export function useVideoUpload() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [error, setError] = useState(null);

  const validateForm = () => {
    if (!file) {
      setError("Please select a video file");
      return false;
    }
    if (!title.trim()) {
      setError("Please enter a video title");
      return false;
    }
    if (!description.trim()) {
      setError("Please enter a video description");
      return false;
    }
    return true;
  };

  const uploadVideo = async () => {
    if (!validateForm()) return;

    setUploading(true);
    setError(null);
    setUploadStatus(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);

    try {
      const response = await fetch("http://localhost:8080/api/v1/videos", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setUploadStatus({
          success: true,
          message: "Video uploaded successfully!",
          video: data,
        });
        // Reset form
        setFile(null);
        setTitle("");
        setDescription("");
      } else {
        setError(data.message || "Upload failed. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
      console.error("Upload error:", err);
    } finally {
      setUploading(false);
    }
  };

  return {
    file,
    title,
    description,
    uploading,
    uploadStatus,
    error,
    setFile,
    setTitle,
    setDescription,
    setError,
    uploadVideo,
  };
}
