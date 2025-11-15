import FileUploadZone from "./FileUploadZone";
import { VideoDetailsForm } from "./VideoDetailsForm";
import { UploadButton } from "./UploadButton";
import { AlertMessage } from "./AlertMessage";
import { PageHeader } from "./PageHeader";
import { useVideoUpload } from "../../hooks/useVideoUpload";

export default function VideoUploadPage() {
  const {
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
  } = useVideoUpload();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <PageHeader />

        {uploadStatus?.success && (
          <AlertMessage
            type="success"
            message={uploadStatus.message}
            videoId={uploadStatus.video.videoId}
          />
        )}

        {error && <AlertMessage type="error" message={error} />}

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <FileUploadZone
            file={file}
            onFileSelect={setFile}
            onFileRemove={() => {
              setFile(null);
              setError(null);
            }}
            disabled={uploading}
          />

          <VideoDetailsForm
            title={title}
            description={description}
            onTitleChange={setTitle}
            onDescriptionChange={setDescription}
            disabled={uploading}
          />

          <UploadButton
            uploading={uploading}
            disabled={!file}
            onClick={uploadVideo}
          />
        </div>
      </div>
    </div>
  );
}
