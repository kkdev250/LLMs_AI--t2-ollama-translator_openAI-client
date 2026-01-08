import { NextRequest } from "next/server";
import { translateText } from "@/app/actions/ollamaActions";

export async function POST(req: NextRequest) {
  const { text, targetLanguage } = await req.json();
  const translation = await translateText({ text, targetLanguage });
  return new Response(JSON.stringify({ translation }), {
    headers: { "Content-Type": "application/json" },
  });
}
