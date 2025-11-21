import { OpenAI } from "openai/client"
import { zodTextFormat } from "openai/helpers/zod"
import { z } from "zod"

let client: OpenAI;
function getClient() {
  return client ??= new OpenAI({
    baseURL: import.meta.env.VITE_OPENAI_API_URL,
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true, // to keep it simple for the task
  });
}

const Flashcard = z.object({
  front: z.string().describe("A question for the user to answer"),
  back: z.string().describe("The correct answer to the question"),
});

export async function generateCards(notes: string) {
  const response = await getClient().responses.parse({
    model: "gpt-4.1-nano",
    instructions: "You are an expert in creating educational materials. Create flashcards from the user-provided notes.",
    input: notes,
    text: {
      format: zodTextFormat(z.object({
        cards: Flashcard.array().describe("A list of flashcards relating to the notes")
      }), 'cards')
    }
  });
  return response.output_parsed?.cards;
}