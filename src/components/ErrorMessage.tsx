import React from "react";
import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorMessage({
  message = "Something went wrong while fetching data.",
  onRetry,
}: ErrorMessageProps) {
  return (
    <div className="my-8 mx-auto max-w-lg p-6 bg-red-50 border border-red-200 rounded-xl text-center">
      <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center rounded-full bg-red-100 text-red-600">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-semibold text-red-800 mb-1">
        Error Occurred
      </h3>
      <p className="text-sm text-red-600 mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
