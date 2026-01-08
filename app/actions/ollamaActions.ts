"use server";

import OpenAI from 'openai';

const token = 'ollama';
const endpoint = 'http://localhost:11434/v1';
const model = 'gemma3:1b-it-qat';
const client = new OpenAI({ baseURL: endpoint, apiKey: token });

export async function translateText({ text, targetLanguage }: { text: string; targetLanguage: string; }) {
  const instructions = `You are a translation engine. Translate the given text to ${targetLanguage}. Return only the translated text without any additional commentary or formatting.`
  const response = await client.responses.create({
    model,
    instructions,
    input: text,
  });
  // console.log('Full response: ', response);
  console.log('usage:', response.usage);
  return response.output_text;
}

export async function* translateTextStream({ text, targetLanguage }: { text: string; targetLanguage: string; }) {
  const instructions = `You are a translation engine. Translate the given text to ${targetLanguage}. Return only the translated text without any additional commentary or formatting.`
  const stream = await client.responses.create({
    model,
    instructions,
    input: text,
    stream: true,
  });
  for await (const part of stream) {
    // console.log('Part received: ', part);
    if (part.type === 'response.output_text.delta') {
      yield part.delta;
    }
    if (part.type === 'response.completed') {
      console.log('usage:', part.response.usage);
    }
  }
}
