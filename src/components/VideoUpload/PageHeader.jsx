import { Film } from "lucide-react";

export function PageHeader() {
  return (
    <div className="text-center mb-8">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 rounded-full mb-4">
        <Film className="w-8 h-8 text-white" />
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-2">Upload Video</h1>
      <p className="text-gray-600">Share your content with the world</p>
    </div>
  );
}
