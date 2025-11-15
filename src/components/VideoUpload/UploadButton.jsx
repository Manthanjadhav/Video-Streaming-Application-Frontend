import { Upload } from "lucide-react";

export function UploadButton({ uploading, disabled, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={uploading || disabled}
      className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
    >
      {uploading ? (
        <>
          <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
          Uploading...
        </>
      ) : (
        <>
          <Upload className="w-5 h-5" />
          Upload Video
        </>
      )}
    </button>
  );
}
