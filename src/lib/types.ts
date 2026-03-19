export interface StyleElement {
  id: string;
  name: string;
  category: "clothing" | "accessory" | "hairstyle" | "makeup";
  description: string;
  color: string;
  style: string;
}

export interface AnalyzeResponse {
  elements: StyleElement[];
  overallStyle: string;
}

export type SearchMode = "similar" | "complementary";

export interface ProductSuggestion {
  name: string;
  description: string;
  estimatedPriceRange: string;
  searchQuery: string;
  brands: string[];
}

export interface SearchResponse {
  productSuggestions: ProductSuggestion[];
  inspirationQueries: string[];
  stylingTips: string[];
}

export type FlowStep = "upload" | "elements" | "action" | "results";
