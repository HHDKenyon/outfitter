import { StyleElement } from "@/lib/types";
import StyleElementCard from "./StyleElementCard";

interface Props {
  elements: StyleElement[];
  overallStyle: string;
  onSelect: (el: StyleElement) => void;
  imagePreview: string | null;
  onBack: () => void;
}

export default function StyleElementList({
  elements,
  overallStyle,
  onSelect,
  imagePreview,
  onBack,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6 md:flex-row">
        {imagePreview && (
          <div className="shrink-0">
            <img
              src={imagePreview}
              alt="Uploaded"
              className="h-48 w-auto rounded-xl object-cover shadow-sm md:h-64"
            />
          </div>
        )}
        <div className="flex-1 space-y-3">
          <h2 className="text-xl font-bold text-gray-900">
            Style Elements Found
          </h2>
          <p className="text-sm text-gray-600">
            Overall vibe:{" "}
            <span className="font-medium text-indigo-600">{overallStyle}</span>
          </p>
          <p className="text-sm text-gray-500">
            Click on an element to explore it further.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {elements.map((el) => (
          <StyleElementCard key={el.id} element={el} onSelect={onSelect} />
        ))}
      </div>

      <button
        type="button"
        onClick={onBack}
        className="text-sm text-gray-500 hover:text-gray-700"
      >
        &larr; Upload a different image
      </button>
    </div>
  );
}
