"use client";

import { useRef, useState, useCallback } from "react";
import LoadingSpinner from "./LoadingSpinner";

interface Props {
  onUpload: (file: File) => void;
  isLoading: boolean;
  preview: string | null;
  error: string | null;
}

export default function ImageUploader({ onUpload, isLoading, preview, error }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        return;
      }
      onUpload(file);
    },
    [onUpload]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  if (isLoading && preview) {
    return (
      <div className="relative mx-auto max-w-lg overflow-hidden rounded-2xl">
        <img src={preview} alt="Uploaded" className="w-full opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingSpinner message="Analyzing your image..." />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex w-full cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 border-dashed p-12 transition-colors ${
          isDragging
            ? "border-indigo-500 bg-indigo-50"
            : "border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50"
        }`}
      >
        <svg
          className="h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
          />
        </svg>
        <div className="text-center">
          <p className="text-lg font-medium text-gray-700">
            Drop an image here or click to browse
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Upload a photo of an outfit, hairstyle, or makeup look
          </p>
          <p className="mt-1 text-xs text-gray-400">
            JPEG, PNG, WebP, or GIF — max 5MB
          </p>
        </div>
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
