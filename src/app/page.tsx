"use client";

import { useStyleFlow } from "@/hooks/useStyleFlow";
import ImageUploader from "@/components/ImageUploader";
import StyleElementList from "@/components/StyleElementList";
import ActionSelector from "@/components/ActionSelector";
import ResultsPanel from "@/components/ResultsPanel";

const STEPS = ["Upload", "Elements", "Action", "Results"] as const;
const STEP_MAP = { upload: 0, elements: 1, action: 2, results: 3 };

export default function Home() {
  const flow = useStyleFlow();
  const currentIdx = STEP_MAP[flow.step];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Style Inspiration
            </h1>
            <p className="text-sm text-gray-500">
              Upload a look. Discover what to wear next.
            </p>
          </div>
          {flow.step !== "upload" && (
            <button
              onClick={flow.reset}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50"
            >
              Start over
            </button>
          )}
        </div>
      </header>

      {/* Step indicator */}
      <div className="mx-auto max-w-5xl px-4 py-6">
        <div className="mb-8 flex items-center justify-center gap-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                  i <= currentIdx
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`text-sm ${
                  i <= currentIdx
                    ? "font-medium text-gray-900"
                    : "text-gray-400"
                }`}
              >
                {label}
              </span>
              {i < STEPS.length - 1 && (
                <div
                  className={`h-px w-8 ${
                    i < currentIdx ? "bg-indigo-600" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Flow content */}
        {flow.step === "upload" && (
          <ImageUploader
            onUpload={flow.uploadImage}
            isLoading={flow.isLoading}
            preview={flow.imagePreview}
            error={flow.error}
          />
        )}

        {flow.step === "elements" && flow.analyzeResult && (
          <StyleElementList
            elements={flow.analyzeResult.elements}
            overallStyle={flow.analyzeResult.overallStyle}
            onSelect={flow.selectElement}
            imagePreview={flow.imagePreview}
            onBack={flow.goBack}
          />
        )}

        {flow.step === "action" && flow.selectedElement && (
          <ActionSelector
            element={flow.selectedElement}
            onChoose={flow.chooseMode}
            onBack={flow.goBack}
            isLoading={flow.isLoading}
            error={flow.error}
          />
        )}

        {flow.step === "results" &&
          flow.selectedElement &&
          flow.searchMode &&
          flow.searchResult && (
            <ResultsPanel
              element={flow.selectedElement}
              mode={flow.searchMode}
              results={flow.searchResult}
              onBack={flow.goBack}
              onReset={flow.reset}
            />
          )}
      </div>

      <footer className="py-8 text-center text-xs text-gray-400">
        Powered by Claude
      </footer>
    </div>
  );
}
