"use client";

import { StyleElement, SearchMode } from "@/lib/types";
import LoadingSpinner from "./LoadingSpinner";

interface Props {
  element: StyleElement;
  onChoose: (mode: SearchMode) => void;
  onBack: () => void;
  isLoading: boolean;
  error: string | null;
}

export default function ActionSelector({
  element,
  onChoose,
  onBack,
  isLoading,
  error,
}: Props) {
  if (isLoading) {
    return <LoadingSpinner message="Finding recommendations..." />;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <p className="text-sm text-gray-500">Selected element</p>
        <h3 className="text-lg font-bold text-gray-900">{element.name}</h3>
        <p className="mt-1 text-sm text-gray-600">{element.description}</p>
      </div>

      <h2 className="text-center text-xl font-bold text-gray-900">
        What are you looking for?
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onChoose("similar")}
          className="flex flex-col items-center gap-3 rounded-xl bg-white p-6 shadow-sm transition-all hover:scale-[1.02] hover:shadow-md hover:ring-2 hover:ring-indigo-500"
        >
          <svg className="h-10 w-10 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
          <span className="text-lg font-semibold text-gray-900">
            Find Similar
          </span>
          <span className="text-center text-sm text-gray-500">
            More items like this {element.category}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onChoose("complementary")}
          className="flex flex-col items-center gap-3 rounded-xl bg-white p-6 shadow-sm transition-all hover:scale-[1.02] hover:shadow-md hover:ring-2 hover:ring-indigo-500"
        >
          <svg className="h-10 w-10 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.421 48.421 0 01-4.185-.408c-.009-.003-.018-.006-.028-.008a2.005 2.005 0 00-.234-.015c-1.15 0-2.084.933-2.084 2.083v.001c0 .329.101.645.289.918.188.272.449.492.75.636a.64.64 0 01.243.848c-.395.726-.598 1.54-.598 2.386 0 2.761 2.239 5 5 5s5-2.239 5-5c0-.846-.202-1.66-.598-2.386a.64.64 0 01.243-.848c.301-.144.562-.364.75-.636.188-.273.289-.589.289-.918v-.001c0-1.15-.934-2.083-2.084-2.083a2.02 2.02 0 00-.233.015l-.028.008a48.422 48.422 0 01-4.185.408.64.64 0 01-.657-.643v0z" />
          </svg>
          <span className="text-lg font-semibold text-gray-900">
            Find Complementary
          </span>
          <span className="text-center text-sm text-gray-500">
            Items that pair well with this {element.category}
          </span>
        </button>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={onBack}
        className="text-sm text-gray-500 hover:text-gray-700"
      >
        &larr; Back to elements
      </button>
    </div>
  );
}
