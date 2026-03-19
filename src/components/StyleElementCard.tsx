import { StyleElement } from "@/lib/types";

const CATEGORY_COLORS: Record<string, string> = {
  clothing: "bg-blue-100 text-blue-700",
  accessory: "bg-amber-100 text-amber-700",
  hairstyle: "bg-purple-100 text-purple-700",
  makeup: "bg-pink-100 text-pink-700",
};

interface Props {
  element: StyleElement;
  onSelect: (el: StyleElement) => void;
}

export default function StyleElementCard({ element, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect(element)}
      className="flex flex-col gap-2 rounded-xl bg-white p-4 text-left shadow-sm transition-all hover:scale-[1.02] hover:shadow-md"
    >
      <div className="flex items-center gap-2">
        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
            CATEGORY_COLORS[element.category] || "bg-gray-100 text-gray-700"
          }`}
        >
          {element.category}
        </span>
        <span
          className="inline-block h-3 w-3 rounded-full border border-gray-200"
          style={{ backgroundColor: element.color }}
          title={element.color}
        />
      </div>
      <h3 className="font-semibold text-gray-900">{element.name}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">{element.description}</p>
      <p className="text-xs text-gray-400 italic">{element.style}</p>
    </button>
  );
}
