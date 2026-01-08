import { NextRequest } from "next/server";
import { translateTextStream } from "@/app/actions/ollamaActions";

export async function POST(req: NextRequest) {
  const { text, targetLanguage } = await req.json();
  const stream = translateTextStream({ text, targetLanguage });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
