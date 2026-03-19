import { ProductSuggestion } from "@/lib/types";

export default function ProductCard({ product }: { product: ProductSuggestion }) {
  const shopUrl = `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(
    product.searchQuery
  )}`;

  return (
    <div className="flex flex-col justify-between rounded-xl bg-white p-4 shadow-sm">
      <div className="space-y-2">
        <h4 className="font-semibold text-gray-900">{product.name}</h4>
        <p className="text-sm text-gray-600">{product.description}</p>
        <p className="text-sm font-medium text-indigo-600">
          {product.estimatedPriceRange}
        </p>
        <div className="flex flex-wrap gap-1">
          {product.brands.map((brand) => (
            <span
              key={brand}
              className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
      <a
        href={shopUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
      >
        Search for this
      </a>
    </div>
  );
}
