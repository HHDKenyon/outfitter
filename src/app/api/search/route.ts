import { NextRequest, NextResponse } from "next/server";
import anthropic from "@/lib/anthropic";
import { buildSearchPrompt } from "@/lib/prompts";
import { StyleElement, SearchMode, SearchResponse } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { element, mode, overallStyle } = body as {
      element: StyleElement;
      mode: SearchMode;
      overallStyle: string;
    };

    if (!element || !mode || !overallStyle) {
      return NextResponse.json(
        { error: "Missing required fields: element, mode, overallStyle" },
        { status: 400 }
      );
    }

    const prompt = buildSearchPrompt(element, mode, overallStyle);

    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 2048,
      messages: [{ role: "user", content: prompt }],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "";
    const parsed: SearchResponse = JSON.parse(text);

    return NextResponse.json(parsed);
  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json(
      { error: "Failed to generate suggestions. Please try again." },
      { status: 500 }
    );
  }
}
