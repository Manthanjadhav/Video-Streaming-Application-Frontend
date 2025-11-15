import { CheckCircle, AlertCircle } from "lucide-react";

export function AlertMessage({ type, message, videoId }) {
  const isSuccess = type === "success";

  return (
    <div
      className={`mb-6 p-4 ${
        isSuccess ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"
      } border rounded-lg flex items-start gap-3`}
    >
      {isSuccess ? (
        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
      ) : (
        <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
      )}
      <div>
        <p
          className={`${
            isSuccess ? "text-green-800" : "text-red-800"
          } font-medium`}
        >
          {message}
        </p>
        {videoId && (
          <p className="text-green-700 text-sm mt-1">Video ID: {videoId}</p>
        )}
      </div>
    </div>
  );
}
