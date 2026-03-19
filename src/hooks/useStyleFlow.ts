"use client";

import { useState, useCallback } from "react";
import {
  FlowStep,
  StyleElement,
  SearchMode,
  AnalyzeResponse,
  SearchResponse,
} from "@/lib/types";

export function useStyleFlow() {
  const [step, setStep] = useState<FlowStep>("upload");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [analyzeResult, setAnalyzeResult] = useState<AnalyzeResponse | null>(null);
  const [selectedElement, setSelectedElement] = useState<StyleElement | null>(null);
  const [searchMode, setSearchMode] = useState<SearchMode | null>(null);
  const [searchResult, setSearchResult] = useState<SearchResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = useCallback(async (file: File) => {
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setError(null);
    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setAnalyzeResult(data);
      setStep("elements");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const selectElement = useCallback((element: StyleElement) => {
    setSelectedElement(element);
    setStep("action");
  }, []);

  const chooseMode = useCallback(
    async (mode: SearchMode) => {
      if (!selectedElement || !analyzeResult) return;

      setSearchMode(mode);
      setError(null);
      setIsLoading(true);

      try {
        const res = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            element: selectedElement,
            mode,
            overallStyle: analyzeResult.overallStyle,
          }),
        });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Search failed");
        }

        setSearchResult(data);
        setStep("results");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        setIsLoading(false);
      }
    },
    [selectedElement, analyzeResult]
  );

  const goBack = useCallback(() => {
    setError(null);
    if (step === "results") {
      setSearchResult(null);
      setSearchMode(null);
      setStep("action");
    } else if (step === "action") {
      setSelectedElement(null);
      setStep("elements");
    } else if (step === "elements") {
      setAnalyzeResult(null);
      setImagePreview(null);
      setImageFile(null);
      setStep("upload");
    }
  }, [step]);

  const reset = useCallback(() => {
    setStep("upload");
    setImagePreview(null);
    setImageFile(null);
    setAnalyzeResult(null);
    setSelectedElement(null);
    setSearchMode(null);
    setSearchResult(null);
    setIsLoading(false);
    setError(null);
  }, []);

  return {
    step,
    imagePreview,
    imageFile,
    analyzeResult,
    selectedElement,
    searchMode,
    searchResult,
    isLoading,
    error,
    uploadImage,
    selectElement,
    chooseMode,
    goBack,
    reset,
  };
}
