import { StyleElement, SearchMode } from "./types";

export const ANALYZE_SYSTEM_PROMPT = `You are a fashion and style analysis expert. You analyze images of people and identify every distinct style element visible — clothing items, accessories, hairstyles, and makeup.

For each element, provide:
- name: a specific, descriptive name (e.g. "Oversized olive green cargo jacket with brass snaps" not just "jacket")
- category: one of "clothing", "accessory", "hairstyle", or "makeup"
- description: a detailed description including material, fit, pattern, and notable details
- color: the dominant color(s)
- style: style keywords (e.g. "vintage", "minimalist", "streetwear", "bohemian")

Also provide an overallStyle summary of the complete look.

Respond ONLY with valid JSON matching this schema:
{
  "elements": [{ "name": string, "category": string, "description": string, "color": string, "style": string }],
  "overallStyle": string
}

No markdown, no explanation, no code fences. Just raw JSON.`;

export function buildSearchPrompt(
  element: StyleElement,
  mode: SearchMode,
  overallStyle: string
): string {
  const modeInstruction =
    mode === "similar"
      ? `Find products and styles SIMILAR to this item. The user wants more options like this — same category, similar aesthetic, comparable style.`
      : `Find products and styles that COMPLEMENT this item. The user wants items from different categories that would pair well with this, creating a cohesive outfit. Consider the overall style context: "${overallStyle}".`;

  return `You are a fashion stylist and personal shopper. Given a style element, generate shopping suggestions and style inspiration.

The element:
- Name: ${element.name}
- Category: ${element.category}
- Description: ${element.description}
- Color: ${element.color}
- Style: ${element.style}

Overall look context: ${overallStyle}

Task: ${modeInstruction}

Provide:
1. productSuggestions: 4-6 specific product suggestions with realistic details, each with a searchQuery optimized for Google Shopping
2. inspirationQueries: 3-4 search queries for finding style inspiration images on Google
3. stylingTips: 2-3 practical styling tips

Respond ONLY with valid JSON matching this schema:
{
  "productSuggestions": [{ "name": string, "description": string, "estimatedPriceRange": string, "searchQuery": string, "brands": [string] }],
  "inspirationQueries": [string],
  "stylingTips": [string]
}

No markdown, no explanation, no code fences. Just raw JSON.`;
}
