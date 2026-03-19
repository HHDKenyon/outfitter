import { StyleElement, SearchMode, SearchResponse } from "@/lib/types";
import ProductCard from "./ProductCard";

interface Props {
  element: StyleElement;
  mode: SearchMode;
  results: SearchResponse;
  onBack: () => void;
  onReset: () => void;
}

export default function ResultsPanel({
  element,
  mode,
  results,
  onBack,
  onReset,
}: Props) {
  return (
    <div className="space-y-8">
      <div className="rounded-xl bg-indigo-50 p-4">
        <p className="text-sm text-indigo-600">
          {mode === "similar" ? "Items similar to" : "Items that complement"}{" "}
          <span className="font-semibold">{element.name}</span>
        </p>
      </div>

      {/* Product Suggestions */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Product Suggestions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.productSuggestions.map((product, i) => (
            <ProductCard key={i} product={product} />
          ))}
        </div>
      </section>

      {/* Styling Tips */}
      {results.stylingTips.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">Styling Tips</h2>
          <ul className="space-y-2">
            {results.stylingTips.map((tip, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-700">
                <span className="mt-0.5 text-indigo-500">&#10003;</span>
                {tip}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Inspiration Search Links */}
      {results.inspirationQueries.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-gray-900">
            Search for Inspiration
          </h2>
          <div className="flex flex-wrap gap-2">
            {results.inspirationQueries.map((query, i) => (
              <a
                key={i}
                href={`https://www.google.com/search?q=${encodeURIComponent(
                  query
                )}&tbm=isch`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
              >
                {query}
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          &larr; Try a different search
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
        >
          Start Over
        </button>
      </div>
    </div>
  );
}
